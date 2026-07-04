-- Unknown Movement — launch catalog seed
-- Drops, products, per-size stock, and journal notes for Chapter 00/01.

-- ============================================================
-- Drops
-- ============================================================

insert into public.drops (slug, number, name, concept, story, status, image, season) values
(
  'first-light', '01', 'First Light',
  'For the hour before the world wakes.',
  $$First Light is a chapter about beginnings. The empty road at 5 a.m. The click of a cleat in the dark. The first drop exists for the riders who were already out there before anyone was watching — pieces engineered to disappear once the ride begins, in a palette taken from dawn: bone, stone, and black. Produced once. Released once. When it closes, it becomes archive.$$,
  'live',
  'https://images.unsplash.com/photo-1475666675596-cca2035b3d79?w=2200&q=80&auto=format&fit=crop',
  'Chapter 01 · 2025'
),
(
  'prologue', '00', 'Prologue',
  'The beginning nobody saw.',
  $$Prologue was the quiet start — a small run of pieces made before the brand had a name anyone knew. It sold out without a campaign, carried by riders who understood it immediately. It will not return. It lives here as memory: photography, story, and the first proof that restraint travels.$$,
  'archived',
  'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=2000&q=80&auto=format&fit=crop',
  'Chapter 00 · 2025'
);

-- ============================================================
-- Products
-- ============================================================

insert into public.products
  (slug, name, category, drop_slug, price_cents, statement, story, fit, details, conditions, sizes, care, image, women, sold_out, sort_order)
values
(
  'first-light-jersey', 'First Light Jersey', 'Cycling', 'first-light', 12800,
  $$A jersey designed to disappear when the ride begins.$$,
  $$Made for the rider who values restraint, silhouette, and long hours in motion. Every panel, stitch, hem, pocket, and mark is placed with intent. This is the centre of the First Light chapter — a minimal cycling jersey that looks sharp next to a premium bike without copying it.$$,
  $$Close enough to perform. Comfortable enough to be lived in. A performance cut that follows the riding position, not the mirror.$$,
  array[
    $$Hem — built to sit cleanly on the body and hold the silhouette without unnecessary bulk.$$,
    $$Stitches — chosen for durability, comfort, and movement. Visible only when they add purpose.$$,
    $$Panels — placed to follow the riding position rather than flat standing posture.$$,
    $$Pockets — three rear pockets, tensioned to carry without sag.$$,
    $$Gripper — soft silicone band that holds without marking the skin.$$,
    $$Zipper — low-profile camlock, quiet under the chin.$$,
    $$Branding — minimal placement. The rider is seen before the logo.$$
  ],
  $$Heat, wind, long rides, training blocks, coffee rolls, and race days. Built for repeated use, not a single season.$$,
  array['XS','S','M','L','XL','XXL'],
  $$Cold machine wash. Hang to dry. No softener, no tumble, no iron. Respect the piece and it will return the favour.$$,
  'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=1600&q=80&auto=format&fit=crop',
  false, false, 1
),
(
  'first-light-bib-shorts', 'First Light Bib Shorts', 'Cycling', 'first-light', 15800,
  $$Engineered to be forgotten at kilometre one.$$,
  $$Cycling bib shorts built around a single test: do they disappear when you start moving? Compression where it works, freedom where it matters, and a chamois selected for long hours rather than showroom softness.$$,
  $$Firm, supportive compression through the leg with an upright-friendly bib that never pulls. True to size.$$,
  array[
    $$Chamois — dual-density, positioned for hours in the drops, not minutes on a scale.$$,
    $$Leg gripper — wide, soft band that stays put without squeezing.$$,
    $$Straps — flat-laid mesh that vanishes under a jersey.$$,
    $$Panels — cut for the pedal stroke, seams routed away from pressure points.$$,
    $$Stitching — flatlock throughout for zero abrasion.$$,
    $$Branding — a single quiet mark on the left thigh.$$
  ],
  $$Long rides, climbing days, trainer sessions, and back-to-back training weeks.$$,
  array['XS','S','M','L','XL','XXL'],
  $$Cold wash after every ride. Hang to dry in shade. Never tumble dry a chamois.$$,
  'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1600&q=80&auto=format&fit=crop',
  false, false, 2
),
(
  'first-light-gilet', 'First Light Gilet', 'Cycling', 'first-light', 11800,
  $$Quiet protection for the coldest hour of the ride.$$,
  $$The hour before sunrise is the coldest one. The First Light Gilet exists for exactly that window — wind protection that packs to nothing and vanishes into a rear pocket when the light arrives.$$,
  $$Trim over a jersey without ballooning. Long enough at the back to cover the pockets.$$,
  array[
    $$Shell — windproof front panel with a breathable mesh back.$$,
    $$Packability — folds into its own chest pocket, smaller than a fist.$$,
    $$Hem — dropped tail with a silicone gripper to hold position.$$,
    $$Zipper — full-length, glove-friendly pull.$$,
    $$Branding — tonal mark on the chest. Nothing else.$$
  ],
  $$Dawn starts, descents, changing weather, and shoulder seasons.$$,
  array['XS','S','M','L','XL','XXL'],
  $$Cold wash, hang dry. Do not iron the windproof panel.$$,
  'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=2000&q=80&auto=format&fit=crop',
  false, false, 3
),
(
  'first-light-base-layer', 'First Light Base Layer', 'Cycling', 'first-light', 6400,
  $$The layer nobody sees. The one you feel most.$$,
  $$Unseen work is a theme of this brand, and the base layer is its clearest product expression: the piece nobody sees that decides how the whole kit feels.$$,
  $$Second-skin. Size down if between sizes.$$,
  array[
    $$Fabric — fine-gauge knit that moves sweat before you notice it.$$,
    $$Seams — bonded shoulder seams, nothing under the straps.$$,
    $$Hem — sits flat under bibs without stacking.$$
  ],
  $$Under every jersey, in every season. Heat management first.$$,
  array['XS','S','M','L','XL'],
  $$Cold wash, hang dry. No softener — it kills wicking.$$,
  'https://images.unsplash.com/photo-1559348349-86f1f65817fe?w=1600&q=80&auto=format&fit=crop',
  false, false, 4
),
(
  'first-light-cap', 'First Light Cap', 'Cycling', 'first-light', 3600,
  $$A small piece of discipline, worn quietly.$$,
  $$The cycling cap is the most honest object in the sport: functional, traditional, and impossible to fake. Ours carries the circle mark and nothing else.$$,
  $$One size, adjustable band. Sits low and stays put under a helmet.$$,
  array[
    $$Fabric — lightweight cotton twill with a soft-touch finish.$$,
    $$Peak — short and stiff, dawn-glare ready.$$,
    $$Branding — embroidered circle mark, tone on tone.$$
  ],
  $$Under the helmet, over coffee, and everywhere in between.$$,
  array['One Size'],
  $$Hand wash. Reshape and air dry.$$,
  'https://images.unsplash.com/photo-1475666675596-cca2035b3d79?w=2200&q=80&auto=format&fit=crop',
  false, false, 5
),
(
  'first-light-socks', 'First Light Socks', 'Cycling', 'first-light', 2200,
  $$Considered down to the last stitch.$$,
  $$Socks are where kits usually get loud. Ours stay quiet — a clean cuff at race height with a single mark at the ankle.$$,
  $$Anatomical left/right knit. Mid-crew cuff.$$,
  array[
    $$Knit — compressive arch band, ventilated bridge.$$,
    $$Cuff — holds height without strangling the calf.$$,
    $$Branding — one circle mark, one word. Done.$$
  ],
  $$Every ride. Every discipline.$$,
  array['S/M','L/XL'],
  $$Machine wash cold. Air dry.$$,
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1600&q=80&auto=format&fit=crop',
  false, false, 6
),
(
  'womens-first-light-jersey', 'Women''s First Light Jersey', 'Women''s Cycling', 'first-light', 12800,
  $$Built independently. Never adapted.$$,
  $$This is not the men's jersey resized. It began as its own pattern: independent proportion, paneling, length, and support, designed around female riders as serious endurance athletes. The message is not softer. It is sharper.$$,
  $$Female-specific cut and length. Close through the torso, engineered for the riding position, confident in silhouette.$$,
  array[
    $$Pattern — drafted independently from a female fit block, not graded down.$$,
    $$Length — cut for coverage and confidence in the drops.$$,
    $$Panels — shaped for movement, not resizing.$$,
    $$Pockets — three rear pockets tensioned for real loads.$$,
    $$Gripper — soft hold that respects the body.$$,
    $$Branding — minimal. The rider is seen before the logo.$$
  ],
  $$Long rides, training blocks, race days, and every quiet morning in between.$$,
  array['XXS','XS','S','M','L','XL'],
  $$Cold machine wash. Hang to dry. No softener, no tumble.$$,
  'https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?w=2000&q=80&auto=format&fit=crop',
  true, false, 7
),
(
  'womens-first-light-bib-shorts', 'Women''s First Light Bib Shorts', 'Women''s Cycling', 'first-light', 15800,
  $$Performance was never meant to be resized.$$,
  $$Developed with independent fit logic from the first sketch: proportion, support, compression, and silhouette built for women, with a women's-specific chamois and a strap system designed for real stops on real rides.$$,
  $$Supportive compression with a women's-specific rise and strap layout. True to size.$$,
  array[
    $$Chamois — women's-specific density map and width.$$,
    $$Straps — halter-adjacent routing for comfort stops without a wrestling match.$$,
    $$Leg gripper — wide and soft, no sausage lines.$$,
    $$Seams — flatlocked and routed away from pressure.$$,
    $$Branding — one quiet mark.$$
  ],
  $$Climbing days, long weekends, trainer blocks, race mornings.$$,
  array['XXS','XS','S','M','L','XL'],
  $$Cold wash after every ride. Hang to dry in shade.$$,
  'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=2000&q=80&auto=format&fit=crop',
  true, false, 8
),
(
  'first-light-tri-suit', 'First Light Tri Suit', 'Triathlon', 'first-light', 21400,
  $$One suit. Three disciplines. Zero noise.$$,
  $$The endurance extension of the First Light chapter — a triathlon kit that carries the same minimal, engineered language through the swim, the bike, and the run. Cycling is our centre. This is proof the feeling travels.$$,
  $$Race fit throughout. Compressive but breathable, built for transition speed.$$,
  array[
    $$Fabric — hydrodynamic front panel, quick-dry throughout.$$,
    $$Chamois — tri-specific pad that disappears on the run.$$,
    $$Pockets — two rear stash pockets for race nutrition.$$,
    $$Leg bands — raw-cut edges that stay flat all day.$$
  ],
  $$Race day, brick sessions, open-water mornings.$$,
  array['XS','S','M','L','XL'],
  $$Rinse after swimming. Cold wash. Hang dry.$$,
  'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=2000&q=80&auto=format&fit=crop',
  false, false, 9
),
(
  'before-the-noise-run-tee', 'Before The Noise Run Tee', 'Run', 'first-light', 5800,
  $$I was here before the noise.$$,
  $$Run merch, done with restraint. A training tee carrying the ritual phrase in one quiet line across the back — for the runners who start in the dark and finish before the world notices.$$,
  $$Relaxed athletic cut. Sits clean without clinging.$$,
  array[
    $$Fabric — featherweight knit with mechanical stretch.$$,
    $$Seams — offset shoulder seams, nothing under a pack strap.$$,
    $$Print — single line of type. No graphics. No shouting.$$
  ],
  $$Dawn runs, easy days, travel, coffee afterwards.$$,
  array['XS','S','M','L','XL','XXL'],
  $$Machine wash cold, inside out. Air dry.$$,
  'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=2000&q=80&auto=format&fit=crop',
  false, false, 10
),
(
  'unknown-hour-ride-card', 'Unknown Hour Ride Card', 'Ritual Objects', 'first-light', 800,
  $$A ritual, printed. Start quiet. Move with intent.$$,
  $$A letterpress card carrying the rules of The Unknown Hour: start before sunrise, move for sixty minutes, share one image or one sentence. Kept in a jersey pocket, a wallet, or on a wall — a small object that marks belonging.$$,
  $$86 × 54 mm. Fits a jersey pocket exactly.$$,
  array[
    $$Stock — heavyweight recycled cotton paper.$$,
    $$Print — single-colour letterpress, black on bone.$$,
    $$Back — space for a date, a route, and one line.$$
  ],
  $$Every Unknown Hour, monthly and annual.$$,
  array['One Size'],
  $$Keep it dry, or don't. Wear is memory.$$,
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80&auto=format&fit=crop',
  false, false, 11
),
(
  'first-light-patch', 'First Light Patch', 'Ritual Objects', 'first-light', 1200,
  $$Proof of showing up. Not a badge of status.$$,
  $$A woven patch tied to the First Light chapter, earned in spirit by the riders who were out before sunrise. The mark is a symbol of intent — sewn onto musettes, caps, and jacket sleeves.$$,
  $$60 mm circle. Iron-on backing, sew-on recommended.$$,
  array[
    $$Weave — high-density thread, black and bone only.$$,
    $$Mark — the circle, the rising form, the dot.$$,
    $$Edge — merrowed border built to outlast the garment.$$
  ],
  $$Wherever the movement goes.$$,
  array['One Size'],
  $$Sew it on and forget about it.$$,
  'https://images.unsplash.com/photo-1559348349-86f1f65817fe?w=1600&q=80&auto=format&fit=crop',
  false, false, 12
),
(
  'prologue-jersey', 'Prologue Jersey', 'Cycling', 'prologue', 12400,
  $$The first piece. Produced once. Gone.$$,
  $$The jersey that started the movement — a small first run in black and bone, sold quietly and never repeated. Archived here with its story intact.$$,
  $$Performance cut, first-generation fit block.$$,
  array[
    $$Hem — clean silhouette hold, first iteration.$$,
    $$Panels — riding-position cut.$$,
    $$Branding — the circle mark, chest-left, and nothing else.$$
  ],
  $$It saw dawns. That was the point.$$,
  array['Sold Out'],
  $$Cold wash. Hang dry.$$,
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1600&q=80&auto=format&fit=crop',
  false, true, 13
),
(
  'prologue-cap', 'Prologue Cap', 'Cycling', 'prologue', 3400,
  $$The quiet timestamp. EST 2025.$$,
  $$The first ritual object — a plain cap with the mark and the year. It went to the first hundred riders and stayed with them.$$,
  $$One size, adjustable band.$$,
  array[
    $$Fabric — cotton twill, black on black.$$,
    $$Embroidery — EST 2025 under the peak, hidden from everyone but the wearer.$$
  ],
  $$Archive only.$$,
  array['Sold Out'],
  $$Hand wash. Air dry.$$,
  'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1600&q=80&auto=format&fit=crop',
  false, true, 14
);

-- ============================================================
-- Per-size stock for the live chapter
-- ============================================================

insert into public.product_variants (product_id, size, stock)
select
  p.id,
  s.size,
  case
    when p.slug = 'unknown-hour-ride-card' then 150
    when p.slug = 'first-light-patch' then 100
    when p.slug = 'first-light-cap' then 60
    when p.slug = 'first-light-socks' then 80
    else 24
  end
from public.products p
cross join lateral unnest(p.sizes) as s(size)
where p.sold_out = false;

-- ============================================================
-- Notes from the road
-- ============================================================

insert into public.notes (slug, title, category, date_label, published_at, dek, image, body) values
(
  'the-first-ones-out', 'The First Ones Out', 'Rider Stories', 'June 2025', '2025-06-15',
  $$A quiet profile of the riders who start at 5 a.m. — and why nobody ever sees their best work.$$,
  'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=2000&q=80&auto=format&fit=crop',
  array[
    $$Every city has them. The riders who clip in while the streetlights are still on, who know exactly which cafés open first, who have watched a hundred sunrises from the saddle and photographed almost none of them.$$,
    $$They are not training for attention. Most of them are not training for anything you could name. The ride is the point — the hour where the athlete belongs only to themselves, before the phone starts, before the noise begins.$$,
    $$Unknown Movement was built for these people. Not the podium, not the feed. The first ones out. Every strong athlete was unknown once, and the quiet place before recognition is where the real work happens.$$,
    $$If you recognise yourself in this, you already understand the brand. I was here before the noise.$$
  ]
),
(
  'she-sets-the-pace', 'She Sets The Pace', 'Women In Endurance', 'June 2025', '2025-06-08',
  $$On the riders the industry kept resizing, and what building independently actually means.$$,
  'https://images.unsplash.com/photo-1471506480208-91b3a4cc78be?w=2000&q=80&auto=format&fit=crop',
  array[
    $$For decades, women's cycling wear was an afterthought: the men's pattern, graded down, recoloured, and called a range. The riders wearing it were not an afterthought. They were doing the same climbs, the same distances, often with more resilience than the culture gave them credit for.$$,
    $$Building independently means the women's pattern starts as its own pattern. Proportion, paneling, length, support, compression, silhouette — each decided from zero, for the female body in the riding position.$$,
    $$It also means the photography changes. Strength, not posed softness. Real bodies in motion. Women riding at the front of the frame because that is where they ride.$$,
    $$Performance was never meant to be resized. The message is not softer. It is sharper.$$
  ]
),
(
  'design-notes-first-light', 'Design Notes: First Light', 'Design Notes', 'May 2025', '2025-05-20',
  $$Why the first drop has no colourways, no graphics, and a palette taken from a 5 a.m. road.$$,
  'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=1600&q=80&auto=format&fit=crop',
  array[
    $$The first decision was what to remove. Sponsor blocks, contrast panels, seasonal colourways — all gone. What remained had to justify itself: hem, seam, stitch, panel, zipper, gripper.$$,
    $$The palette came from the hour the drop is named after. Bone for the sky just before colour arrives. Stone for the road. Black for everything still asleep. The signal accent appears exactly once in the whole chapter — a single thread in the interior hem, where only the owner will ever find it.$$,
    $$The first test of every piece was silhouette. The second was movement. The third was durability. Nothing shipped that failed any of the three, and two pieces you will never see failed the first.$$,
    $$Moments, not collections. When First Light closes, it closes.$$
  ]
),
(
  'on-riding-before-sunrise', 'On Riding Before Sunrise', 'Training Reflections', 'May 2025', '2025-05-10',
  $$Not generic advice. A reflection on what the dark hour actually gives you.$$,
  'https://images.unsplash.com/photo-1502224562085-639556652f33?w=2200&q=80&auto=format&fit=crop',
  array[
    $$There is no fitness secret in riding before sunrise. The watts count the same at 5 a.m. as they do at noon. What changes is everything around the watts.$$,
    $$The roads are empty, so you hear your own breathing. The temperature is honest. There is nobody to perform for, which means the effort is entirely yours — no crowd, no spotlight, no need to explain why you ride.$$,
    $$Discipline built in private is different from discipline performed in public. It sits deeper. It survives bad weather, bad seasons, and bad years, because it never depended on witnesses.$$,
    $$Start quiet. Move for an hour. Finish with coffee, a note, or one image. That is the whole method.$$
  ]
),
(
  'coffee-is-part-of-the-ride', 'Coffee Is Part Of The Ride', 'Culture', 'April 2025', '2025-04-18',
  $$On the ritual that ends every Unknown Hour, and why the café table is part of cycling culture.$$,
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1600&q=80&auto=format&fit=crop',
  array[
    $$Cycling is one of the few sports where the finish line is a café table. The coffee is not a reward for the ride. It is the last kilometre of it.$$,
    $$The Unknown Hour ends the same way everywhere: sixty minutes of movement before sunrise, then coffee, reflection, or one image. No leaderboard collects the data. The proof is showing up.$$,
    $$There is something honest about a table of riders at 6:30 a.m., kit still on, saying almost nothing. Quiet belonging. That is the feeling every Unknown Movement event is measured against.$$,
    $$If the ride was the work, the coffee is the signature.$$
  ]
),
(
  'the-comeback-nobody-watched', 'The Comeback Nobody Watched', 'Rider Stories', 'March 2025', '2025-03-12',
  $$A story about failure, a long winter, and the discipline of beginning again in private.$$,
  'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=2000&q=80&auto=format&fit=crop',
  array[
    $$The injury was ordinary, which somehow made it worse. No dramatic crash, no story worth telling — just a body that stopped cooperating and a winter of watching other people ride.$$,
    $$The comeback happened the way real comebacks do: privately, slowly, and without an audience. Twenty minutes on the trainer. Then forty. Then the first cold ride outside, slower than every previous version of yourself, before sunrise so nobody would see it.$$,
    $$That is the version of sport the feed never shows — the unseen work that builds the athlete. The kit from that winter is worn through at the cuffs now. It stays in the drawer anyway. Some pieces become memory.$$,
    $$Every strong athlete was unknown once. Some of them twice.$$
  ]
);
