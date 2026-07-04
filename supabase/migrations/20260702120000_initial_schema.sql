-- Unknown Movement — initial schema
-- Catalog (drops, products, variants, notes), community capture
-- (drop list, contact, unknown hour), and orders placed through the
-- security-definer place_order() function.

-- ============================================================
-- Catalog
-- ============================================================

create table public.drops (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  number      text not null,
  name        text not null,
  concept     text not null default '',
  story       text not null default '',
  status      text not null default 'archived' check (status in ('live', 'archived')),
  image       text not null default '',
  season      text not null default '',
  created_at  timestamptz not null default now()
);

create table public.products (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        text not null,
  category    text not null check (category in ('Cycling', 'Women''s Cycling', 'Triathlon', 'Run', 'Ritual Objects')),
  drop_slug   text not null references public.drops (slug) on update cascade,
  price_cents integer not null check (price_cents >= 0),
  statement   text not null default '',
  story       text not null default '',
  fit         text not null default '',
  details     text[] not null default '{}',
  conditions  text not null default '',
  sizes       text[] not null default '{}',
  care        text not null default '',
  image       text not null default '',
  women       boolean not null default false,
  sold_out    boolean not null default false,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now()
);

create index products_drop_slug_idx on public.products (drop_slug);
create index products_category_idx on public.products (category);

-- Stock is tracked per size. A product with every variant at zero is
-- treated as sold out ("moments, not collections" — no silent restocks).
create table public.product_variants (
  product_id  uuid not null references public.products (id) on delete cascade,
  size        text not null,
  stock       integer not null default 0 check (stock >= 0),
  primary key (product_id, size)
);

create table public.notes (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  category     text not null default '',
  date_label   text not null default '',
  published_at date not null default current_date,
  dek          text not null default '',
  image        text not null default '',
  body         text[] not null default '{}',
  created_at   timestamptz not null default now()
);

-- ============================================================
-- Community capture
-- ============================================================

create table public.drop_list_signups (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique check (position('@' in email) > 1),
  source      text not null default 'site',
  created_at  timestamptz not null default now()
);

create table public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null check (position('@' in email) > 1),
  topic       text not null default 'General',
  message     text not null,
  created_at  timestamptz not null default now()
);

create table public.unknown_hour_signups (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null check (position('@' in email) > 1),
  city        text not null,
  discipline  text not null check (discipline in ('ride', 'run', 'swim', 'tri', 'trainer')),
  mode        text not null check (mode in ('join', 'lead')),
  created_at  timestamptz not null default now()
);

-- ============================================================
-- Orders
-- ============================================================

create table public.orders (
  id           uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  email        text not null check (position('@' in email) > 1),
  name         text not null,
  address      jsonb not null default '{}'::jsonb,
  total_cents  integer not null check (total_cents >= 0),
  currency     text not null default 'usd',
  status       text not null default 'pending' check (status in ('pending', 'paid', 'fulfilled', 'cancelled')),
  created_at   timestamptz not null default now()
);

create table public.order_items (
  id               uuid primary key default gen_random_uuid(),
  order_id         uuid not null references public.orders (id) on delete cascade,
  product_id       uuid not null references public.products (id),
  product_name     text not null,
  size             text not null,
  qty              integer not null check (qty between 1 and 10),
  unit_price_cents integer not null check (unit_price_cents >= 0)
);

create index order_items_order_id_idx on public.order_items (order_id);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.drops enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.notes enable row level security;
alter table public.drop_list_signups enable row level security;
alter table public.contact_messages enable row level security;
alter table public.unknown_hour_signups enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

-- Catalog: public read, no public writes.
create policy "Public read drops"
  on public.drops for select to anon, authenticated using (true);
create policy "Public read products"
  on public.products for select to anon, authenticated using (true);
create policy "Public read product variants"
  on public.product_variants for select to anon, authenticated using (true);
create policy "Public read notes"
  on public.notes for select to anon, authenticated using (true);

-- Community capture: insert-only for the public. Nobody can read the
-- lists back through the API (service role and dashboard only).
create policy "Public join drop list"
  on public.drop_list_signups for insert to anon, authenticated with check (true);
create policy "Public send contact message"
  on public.contact_messages for insert to anon, authenticated with check (true);
create policy "Public join unknown hour"
  on public.unknown_hour_signups for insert to anon, authenticated with check (true);

-- Orders: no direct public access at all. Orders are created exclusively
-- through the security-definer place_order() function below.

-- ============================================================
-- Checkout
-- ============================================================

-- Places an order atomically:
--   * prices come from the products table, never from the client
--   * stock is decremented per (product, size) with row locks
--   * a product whose variants all reach zero is marked sold out
-- Raises exceptions prefixed with ORDER: for user-safe messages.
create or replace function public.place_order(
  p_email   text,
  p_name    text,
  p_address jsonb,
  p_items   jsonb
) returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_order_id     uuid;
  v_order_number text;
  v_total_cents  integer := 0;
  v_item         jsonb;
  v_product      public.products%rowtype;
  v_qty          integer;
  v_size         text;
  v_stock        integer;
  v_item_count   integer;
begin
  if p_email is null or position('@' in p_email) <= 1 then
    raise exception 'ORDER: That email does not look right.';
  end if;
  if p_name is null or length(trim(p_name)) = 0 then
    raise exception 'ORDER: A name is required.';
  end if;
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'ORDER: The cart looks empty.';
  end if;

  v_item_count := jsonb_array_length(p_items);
  if v_item_count = 0 or v_item_count > 20 then
    raise exception 'ORDER: The cart looks empty.';
  end if;

  v_order_number := 'UM-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));

  insert into public.orders (order_number, email, name, address, total_cents)
  values (v_order_number, lower(trim(p_email)), trim(p_name), coalesce(p_address, '{}'::jsonb), 0)
  returning id into v_order_id;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    v_size := v_item->>'size';
    v_qty  := coalesce((v_item->>'qty')::integer, 0);

    if v_size is null or length(trim(v_size)) = 0 or v_qty < 1 or v_qty > 10 then
      raise exception 'ORDER: One of the pieces in the cart looks wrong.';
    end if;

    select * into v_product
    from public.products
    where slug = v_item->>'slug'
    for update;

    if not found then
      raise exception 'ORDER: A piece in the cart no longer exists.';
    end if;

    if v_product.sold_out then
      raise exception 'ORDER: % has become archive. The moment passed.', v_product.name;
    end if;

    if not (v_size = any (v_product.sizes)) then
      raise exception 'ORDER: Size % is not offered for %.', v_size, v_product.name;
    end if;

    -- Decrement stock when this product tracks variants.
    select stock into v_stock
    from public.product_variants
    where product_id = v_product.id and size = v_size
    for update;

    if found then
      if v_stock < v_qty then
        raise exception 'ORDER: % (%) has only % left.', v_product.name, v_size, v_stock;
      end if;

      update public.product_variants
      set stock = stock - v_qty
      where product_id = v_product.id and size = v_size;

      update public.products
      set sold_out = true
      where id = v_product.id
        and not exists (
          select 1 from public.product_variants
          where product_id = v_product.id and stock > 0
        );
    end if;

    insert into public.order_items (order_id, product_id, product_name, size, qty, unit_price_cents)
    values (v_order_id, v_product.id, v_product.name, v_size, v_qty, v_product.price_cents);

    v_total_cents := v_total_cents + v_product.price_cents * v_qty;
  end loop;

  update public.orders set total_cents = v_total_cents where id = v_order_id;

  return jsonb_build_object(
    'order_number', v_order_number,
    'total_cents', v_total_cents
  );
end;
$$;

revoke all on function public.place_order(text, text, jsonb, jsonb) from public;
grant execute on function public.place_order(text, text, jsonb, jsonb) to anon, authenticated;
