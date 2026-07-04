import type { Drop, Note, Product } from "./types";

export type { Category, Drop, Note, Product } from "./types";

const u = (id: string, w = 1600, q = 80) =>
  `https://images.unsplash.com/${id}?w=${w}&q=${q}&auto=format&fit=crop`;

export const images = {
  heroDawn: u("photo-1475666675596-cca2035b3d79", 2200),
  quietRoad: u("photo-1502224562085-639556652f33", 2200),
  climb: u("photo-1471506480208-91b3a4cc78be", 2000),
  womenClimb: u("photo-1486218119243-13883505764c", 2000),
  riderSolo: u("photo-1541625602330-2277a4c46182"),
  riderRoad: u("photo-1485965120184-e220f721d03e"),
  peloton: u("photo-1517649763962-0c623066013b"),
  bikeDetail: u("photo-1501147830916-ae44a90898dd"),
  wheelDetail: u("photo-1532298229144-0ec0c57515c7"),
  frameDetail: u("photo-1559348349-86f1f65817fe"),
  duskRange: u("photo-1500534623283-312aade485b7", 2000),
  runnerDawn: u("photo-1476480862126-209bfaa8edc8", 2000),
  riderDawn: u("photo-1518310383802-640c2de311b2", 2000),
  unknownHourRoad: u("photo-1506744038136-46273834b3fb", 2200),
  coffee: u("photo-1495474472287-4d71bcdd2085"),
};

export const drops: Drop[] = [
  {
    slug: "first-light",
    number: "01",
    name: "First Light",
    concept: "For the hour before the world wakes.",
    story:
      "First Light is a chapter about beginnings. The empty road at 5 a.m. The click of a cleat in the dark. The first drop exists for the riders who were already out there before anyone was watching — pieces engineered to disappear once the ride begins, in a palette taken from dawn: bone, stone, and black. Produced once. Released once. When it closes, it becomes archive.",
    status: "live",
    image: images.heroDawn,
    season: "Chapter 01 · 2025",
  },
  {
    slug: "prologue",
    number: "00",
    name: "Prologue",
    concept: "The beginning nobody saw.",
    story:
      "Prologue was the quiet start — a small run of pieces made before the brand had a name anyone knew. It sold out without a campaign, carried by riders who understood it immediately. It will not return. It lives here as memory: photography, story, and the first proof that restraint travels.",
    status: "archived",
    image: images.duskRange,
    season: "Chapter 00 · 2025",
  },
];

const jerseyDetails = [
  "Hem — built to sit cleanly on the body and hold the silhouette without unnecessary bulk.",
  "Stitches — chosen for durability, comfort, and movement. Visible only when they add purpose.",
  "Panels — placed to follow the riding position rather than flat standing posture.",
  "Pockets — three rear pockets, tensioned to carry without sag.",
  "Gripper — soft silicone band that holds without marking the skin.",
  "Zipper — low-profile camlock, quiet under the chin.",
  "Branding — minimal placement. The rider is seen before the logo.",
];

export const products: Product[] = [
  {
    slug: "first-light-jersey",
    name: "First Light Jersey",
    category: "Cycling",
    drop: "first-light",
    price: 128,
    statement: "A jersey designed to disappear when the ride begins.",
    story:
      "Made for the rider who values restraint, silhouette, and long hours in motion. Every panel, stitch, hem, pocket, and mark is placed with intent. This is the centre of the First Light chapter — a minimal cycling jersey that looks sharp next to a premium bike without copying it.",
    fit: "Close enough to perform. Comfortable enough to be lived in. A performance cut that follows the riding position, not the mirror.",
    details: jerseyDetails,
    conditions:
      "Heat, wind, long rides, training blocks, coffee rolls, and race days. Built for repeated use, not a single season.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    care: "Cold machine wash. Hang to dry. No softener, no tumble, no iron. Respect the piece and it will return the favour.",
    image: "/products/jersey-mens.png",
  },
  {
    slug: "first-light-bib-shorts",
    name: "First Light Bib Shorts",
    category: "Cycling",
    drop: "first-light",
    price: 158,
    statement: "Engineered to be forgotten at kilometre one.",
    story:
      "Cycling bib shorts built around a single test: do they disappear when you start moving? Compression where it works, freedom where it matters, and a chamois selected for long hours rather than showroom softness.",
    fit: "Firm, supportive compression through the leg with an upright-friendly bib that never pulls. True to size.",
    details: [
      "Chamois — dual-density, positioned for hours in the drops, not minutes on a scale.",
      "Leg gripper — wide, soft band that stays put without squeezing.",
      "Straps — flat-laid mesh that vanishes under a jersey.",
      "Panels — cut for the pedal stroke, seams routed away from pressure points.",
      "Stitching — flatlock throughout for zero abrasion.",
      "Branding — a single quiet mark on the left thigh.",
    ],
    conditions:
      "Long rides, climbing days, trainer sessions, and back-to-back training weeks.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    care: "Cold wash after every ride. Hang to dry in shade. Never tumble dry a chamois.",
    image: "/products/bibs-mens.png",
  },
  {
    slug: "first-light-gilet",
    name: "First Light Gilet",
    category: "Cycling",
    drop: "first-light",
    price: 118,
    statement: "Quiet protection for the coldest hour of the ride.",
    story:
      "The hour before sunrise is the coldest one. The First Light Gilet exists for exactly that window — wind protection that packs to nothing and vanishes into a rear pocket when the light arrives.",
    fit: "Trim over a jersey without ballooning. Long enough at the back to cover the pockets.",
    details: [
      "Shell — windproof front panel with a breathable mesh back.",
      "Packability — folds into its own chest pocket, smaller than a fist.",
      "Hem — dropped tail with a silicone gripper to hold position.",
      "Zipper — full-length, glove-friendly pull.",
      "Branding — tonal mark on the chest. Nothing else.",
    ],
    conditions: "Dawn starts, descents, changing weather, and shoulder seasons.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    care: "Cold wash, hang dry. Do not iron the windproof panel.",
    image: "/products/gilet.png",
  },
  {
    slug: "first-light-base-layer",
    name: "First Light Base Layer",
    category: "Cycling",
    drop: "first-light",
    price: 64,
    statement: "The layer nobody sees. The one you feel most.",
    story:
      "Unseen work is a theme of this brand, and the base layer is its clearest product expression: the piece nobody sees that decides how the whole kit feels.",
    fit: "Second-skin. Size down if between sizes.",
    details: [
      "Fabric — fine-gauge knit that moves sweat before you notice it.",
      "Seams — bonded shoulder seams, nothing under the straps.",
      "Hem — sits flat under bibs without stacking.",
    ],
    conditions: "Under every jersey, in every season. Heat management first.",
    sizes: ["XS", "S", "M", "L", "XL"],
    care: "Cold wash, hang dry. No softener — it kills wicking.",
    image: "/products/baselayer.png",
  },
  {
    slug: "first-light-cap",
    name: "First Light Cap",
    category: "Cycling",
    drop: "first-light",
    price: 36,
    statement: "A small piece of discipline, worn quietly.",
    story:
      "The cycling cap is the most honest object in the sport: functional, traditional, and impossible to fake. Ours carries the circle mark and nothing else.",
    fit: "One size, adjustable band. Sits low and stays put under a helmet.",
    details: [
      "Fabric — lightweight cotton twill with a soft-touch finish.",
      "Peak — short and stiff, dawn-glare ready.",
      "Branding — embroidered circle mark, tone on tone.",
    ],
    conditions: "Under the helmet, over coffee, and everywhere in between.",
    sizes: ["One Size"],
    care: "Hand wash. Reshape and air dry.",
    image: "/products/cap-mens.png",
  },
  {
    slug: "first-light-socks",
    name: "First Light Socks",
    category: "Cycling",
    drop: "first-light",
    price: 22,
    statement: "Considered down to the last stitch.",
    story:
      "Socks are where kits usually get loud. Ours stay quiet — a clean cuff at race height with a single mark at the ankle.",
    fit: "Anatomical left/right knit. Mid-crew cuff.",
    details: [
      "Knit — compressive arch band, ventilated bridge.",
      "Cuff — holds height without strangling the calf.",
      "Branding — one circle mark, one word. Done.",
    ],
    conditions: "Every ride. Every discipline.",
    sizes: ["S/M", "L/XL"],
    care: "Machine wash cold. Air dry.",
    image: "/products/socks.png",
  },
  {
    slug: "womens-first-light-jersey",
    name: "Women's First Light Jersey",
    category: "Women's Cycling",
    drop: "first-light",
    price: 128,
    statement: "Built independently. Never adapted.",
    story:
      "This is not the men's jersey resized. It began as its own pattern: independent proportion, paneling, length, and support, designed around female riders as serious endurance athletes. The message is not softer. It is sharper.",
    fit: "Female-specific cut and length. Close through the torso, engineered for the riding position, confident in silhouette.",
    details: [
      "Pattern — drafted independently from a female fit block, not graded down.",
      "Length — cut for coverage and confidence in the drops.",
      "Panels — shaped for movement, not resizing.",
      "Pockets — three rear pockets tensioned for real loads.",
      "Gripper — soft hold that respects the body.",
      "Branding — minimal. The rider is seen before the logo.",
    ],
    conditions:
      "Long rides, training blocks, race days, and every quiet morning in between.",
    sizes: ["XXS", "XS", "S", "M", "L", "XL"],
    care: "Cold machine wash. Hang to dry. No softener, no tumble.",
    image: "/products/jersey-womens.png",
    women: true,
  },
  {
    slug: "womens-first-light-bib-shorts",
    name: "Women's First Light Bib Shorts",
    category: "Women's Cycling",
    drop: "first-light",
    price: 158,
    statement: "Performance was never meant to be resized.",
    story:
      "Developed with independent fit logic from the first sketch: proportion, support, compression, and silhouette built for women, with a women's-specific chamois and a strap system designed for real stops on real rides.",
    fit: "Supportive compression with a women's-specific rise and strap layout. True to size.",
    details: [
      "Chamois — women's-specific density map and width.",
      "Straps — halter-adjacent routing for comfort stops without a wrestling match.",
      "Leg gripper — wide and soft, no sausage lines.",
      "Seams — flatlocked and routed away from pressure.",
      "Branding — one quiet mark.",
    ],
    conditions: "Climbing days, long weekends, trainer blocks, race mornings.",
    sizes: ["XXS", "XS", "S", "M", "L", "XL"],
    care: "Cold wash after every ride. Hang to dry in shade.",
    image: "/products/bibs-womens.png",
    women: true,
  },
  {
    slug: "first-light-tri-suit",
    name: "First Light Tri Suit",
    category: "Triathlon",
    drop: "first-light",
    price: 214,
    statement: "One suit. Three disciplines. Zero noise.",
    story:
      "The endurance extension of the First Light chapter — a triathlon kit that carries the same minimal, engineered language through the swim, the bike, and the run. Cycling is our centre. This is proof the feeling travels.",
    fit: "Race fit throughout. Compressive but breathable, built for transition speed.",
    details: [
      "Fabric — hydrodynamic front panel, quick-dry throughout.",
      "Chamois — tri-specific pad that disappears on the run.",
      "Pockets — two rear stash pockets for race nutrition.",
      "Leg bands — raw-cut edges that stay flat all day.",
    ],
    conditions: "Race day, brick sessions, open-water mornings.",
    sizes: ["XS", "S", "M", "L", "XL"],
    care: "Rinse after swimming. Cold wash. Hang dry.",
    image: "/products/trisuit.png",
  },
  {
    slug: "before-the-noise-run-tee",
    name: "Before The Noise Run Tee",
    category: "Run",
    drop: "first-light",
    price: 58,
    statement: "I was here before the noise.",
    story:
      "Run merch, done with restraint. A training tee carrying the ritual phrase in one quiet line across the back — for the runners who start in the dark and finish before the world notices.",
    fit: "Relaxed athletic cut. Sits clean without clinging.",
    details: [
      "Fabric — featherweight knit with mechanical stretch.",
      "Seams — offset shoulder seams, nothing under a pack strap.",
      "Print — single line of type. No graphics. No shouting.",
    ],
    conditions: "Dawn runs, easy days, travel, coffee afterwards.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    care: "Machine wash cold, inside out. Air dry.",
    image: "/products/runtee.png",
  },
  {
    slug: "unknown-hour-ride-card",
    name: "Unknown Hour Ride Card",
    category: "Ritual Objects",
    drop: "first-light",
    price: 8,
    statement: "A ritual, printed. Start quiet. Move with intent.",
    story:
      "A letterpress card carrying the rules of The Unknown Hour: start before sunrise, move for sixty minutes, share one image or one sentence. Kept in a jersey pocket, a wallet, or on a wall — a small object that marks belonging.",
    fit: "86 × 54 mm. Fits a jersey pocket exactly.",
    details: [
      "Stock — heavyweight recycled cotton paper.",
      "Print — single-colour letterpress, black on bone.",
      "Back — space for a date, a route, and one line.",
    ],
    conditions: "Every Unknown Hour, monthly and annual.",
    sizes: ["One Size"],
    care: "Keep it dry, or don't. Wear is memory.",
    image: "/products/ridecard.png",
  },
  {
    slug: "first-light-patch",
    name: "First Light Patch",
    category: "Ritual Objects",
    drop: "first-light",
    price: 12,
    statement: "Proof of showing up. Not a badge of status.",
    story:
      "A woven patch tied to the First Light chapter, earned in spirit by the riders who were out before sunrise. The mark is a symbol of intent — sewn onto musettes, caps, and jacket sleeves.",
    fit: "60 mm circle. Iron-on backing, sew-on recommended.",
    details: [
      "Weave — high-density thread, black and bone only.",
      "Mark — the circle, the rising form, the dot.",
      "Edge — merrowed border built to outlast the garment.",
    ],
    conditions: "Wherever the movement goes.",
    sizes: ["One Size"],
    care: "Sew it on and forget about it.",
    image: "/products/patch.png",
  },
  {
    slug: "prologue-jersey",
    name: "Prologue Jersey",
    category: "Cycling",
    drop: "prologue",
    price: 124,
    statement: "The first piece. Produced once. Gone.",
    story:
      "The jersey that started the movement — a small first run in black and bone, sold quietly and never repeated. Archived here with its story intact.",
    fit: "Performance cut, first-generation fit block.",
    details: [
      "Hem — clean silhouette hold, first iteration.",
      "Panels — riding-position cut.",
      "Branding — the circle mark, chest-left, and nothing else.",
    ],
    conditions: "It saw dawns. That was the point.",
    sizes: ["Sold Out"],
    care: "Cold wash. Hang dry.",
    image: "/products/prologue-jersey.png",
    soldOut: true,
  },
  {
    slug: "prologue-cap",
    name: "Prologue Cap",
    category: "Cycling",
    drop: "prologue",
    price: 34,
    statement: "The quiet timestamp. EST 2025.",
    story:
      "The first ritual object — a plain cap with the mark and the year. It went to the first hundred riders and stayed with them.",
    fit: "One size, adjustable band.",
    details: [
      "Fabric — cotton twill, black on black.",
      "Embroidery — EST 2025 under the peak, hidden from everyone but the wearer.",
    ],
    conditions: "Archive only.",
    sizes: ["Sold Out"],
    care: "Hand wash. Air dry.",
    image: "/products/prologue-cap.png",
    soldOut: true,
  },
];

export const notes: Note[] = [
  {
    slug: "the-first-ones-out",
    title: "The First Ones Out",
    category: "Rider Stories",
    date: "June 2025",
    dek: "A quiet profile of the riders who start at 5 a.m. — and why nobody ever sees their best work.",
    image: images.riderDawn,
    body: [
      "Every city has them. The riders who clip in while the streetlights are still on, who know exactly which cafés open first, who have watched a hundred sunrises from the saddle and photographed almost none of them.",
      "They are not training for attention. Most of them are not training for anything you could name. The ride is the point — the hour where the athlete belongs only to themselves, before the phone starts, before the noise begins.",
      "Unknown Movement was built for these people. Not the podium, not the feed. The first ones out. Every strong athlete was unknown once, and the quiet place before recognition is where the real work happens.",
      "If you recognise yourself in this, you already understand the brand. I was here before the noise.",
    ],
  },
  {
    slug: "design-notes-first-light",
    title: "Design Notes: First Light",
    category: "Design Notes",
    date: "May 2025",
    dek: "Why the first drop has no colourways, no graphics, and a palette taken from a 5 a.m. road.",
    image: images.bikeDetail,
    body: [
      "The first decision was what to remove. Sponsor blocks, contrast panels, seasonal colourways — all gone. What remained had to justify itself: hem, seam, stitch, panel, zipper, gripper.",
      "The palette came from the hour the drop is named after. Bone for the sky just before colour arrives. Stone for the road. Black for everything still asleep. The signal accent appears exactly once in the whole chapter — a single thread in the interior hem, where only the owner will ever find it.",
      "The first test of every piece was silhouette. The second was movement. The third was durability. Nothing shipped that failed any of the three, and two pieces you will never see failed the first.",
      "Moments, not collections. When First Light closes, it closes.",
    ],
  },
  {
    slug: "on-riding-before-sunrise",
    title: "On Riding Before Sunrise",
    category: "Training Reflections",
    date: "May 2025",
    dek: "Not generic advice. A reflection on what the dark hour actually gives you.",
    image: images.quietRoad,
    body: [
      "There is no fitness secret in riding before sunrise. The watts count the same at 5 a.m. as they do at noon. What changes is everything around the watts.",
      "The roads are empty, so you hear your own breathing. The temperature is honest. There is nobody to perform for, which means the effort is entirely yours — no crowd, no spotlight, no need to explain why you ride.",
      "Discipline built in private is different from discipline performed in public. It sits deeper. It survives bad weather, bad seasons, and bad years, because it never depended on witnesses.",
      "Start quiet. Move for an hour. Finish with coffee, a note, or one image. That is the whole method.",
    ],
  },
  {
    slug: "she-sets-the-pace",
    title: "She Sets The Pace",
    category: "Women In Endurance",
    date: "June 2025",
    dek: "On the riders the industry kept resizing, and what building independently actually means.",
    image: images.climb,
    body: [
      "For decades, women's cycling wear was an afterthought: the men's pattern, graded down, recoloured, and called a range. The riders wearing it were not an afterthought. They were doing the same climbs, the same distances, often with more resilience than the culture gave them credit for.",
      "Building independently means the women's pattern starts as its own pattern. Proportion, paneling, length, support, compression, silhouette — each decided from zero, for the female body in the riding position.",
      "It also means the photography changes. Strength, not posed softness. Real bodies in motion. Women riding at the front of the frame because that is where they ride.",
      "Performance was never meant to be resized. The message is not softer. It is sharper.",
    ],
  },
  {
    slug: "coffee-is-part-of-the-ride",
    title: "Coffee Is Part Of The Ride",
    category: "Culture",
    date: "April 2025",
    dek: "On the ritual that ends every Unknown Hour, and why the café table is part of cycling culture.",
    image: images.coffee,
    body: [
      "Cycling is one of the few sports where the finish line is a café table. The coffee is not a reward for the ride. It is the last kilometre of it.",
      "The Unknown Hour ends the same way everywhere: sixty minutes of movement before sunrise, then coffee, reflection, or one image. No leaderboard collects the data. The proof is showing up.",
      "There is something honest about a table of riders at 6:30 a.m., kit still on, saying almost nothing. Quiet belonging. That is the feeling every Unknown Movement event is measured against.",
      "If the ride was the work, the coffee is the signature.",
    ],
  },
  {
    slug: "the-comeback-nobody-watched",
    title: "The Comeback Nobody Watched",
    category: "Rider Stories",
    date: "March 2025",
    dek: "A story about failure, a long winter, and the discipline of beginning again in private.",
    image: images.duskRange,
    body: [
      "The injury was ordinary, which somehow made it worse. No dramatic crash, no story worth telling — just a body that stopped cooperating and a winter of watching other people ride.",
      "The comeback happened the way real comebacks do: privately, slowly, and without an audience. Twenty minutes on the trainer. Then forty. Then the first cold ride outside, slower than every previous version of yourself, before sunrise so nobody would see it.",
      "That is the version of sport the feed never shows — the unseen work that builds the athlete. The kit from that winter is worn through at the cuffs now. It stays in the drawer anyway. Some pieces become memory.",
      "Every strong athlete was unknown once. Some of them twice.",
    ],
  },
];

export const currentDrop = drops.find((d) => d.status === "live")!;

export function getDrop(slug: string) {
  return drops.find((d) => d.slug === slug);
}

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}

export function productsByDrop(slug: string) {
  return products.filter((p) => p.drop === slug);
}
