-- Unknown Movement — admin panel support
-- Status tracking for enquiries and Unknown Hour signups, order bookkeeping,
-- and indexes for the admin list views. The admin panel talks to the
-- database with the service role key (server-side only), which bypasses
-- RLS — so no new policies are needed and the public surface is unchanged.

-- Contact messages move through a simple workflow in the admin panel.
alter table public.contact_messages
  add column status text not null default 'new'
    check (status in ('new', 'read', 'replied', 'archived'));

-- Unknown Hour signups get followed up (especially ride leaders).
alter table public.unknown_hour_signups
  add column status text not null default 'new'
    check (status in ('new', 'contacted', 'archived'));

-- Track when an order last changed state.
alter table public.orders
  add column updated_at timestamptz not null default now();

create or replace function public.set_orders_updated_at()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create trigger orders_updated_at
  before update on public.orders
  for each row execute function public.set_orders_updated_at();

-- Admin list views sort newest-first.
create index orders_created_at_idx on public.orders (created_at desc);
create index contact_messages_created_at_idx on public.contact_messages (created_at desc);
create index unknown_hour_signups_created_at_idx on public.unknown_hour_signups (created_at desc);
create index drop_list_signups_created_at_idx on public.drop_list_signups (created_at desc);
