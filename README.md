# Maison Verelle: five fragrances, five worlds

A demo perfume website. One full-screen "world" per fragrance, with the same signature bottle in every world (a stepped
art-deco gold cap, a V engraved on the gold collar). Only the colour of the perfume and the world around it change.
The brand, the names, the copy and the prices are invented.

| # | Fragrance | Family | World |
|---|---|---|---|
| 01 | Velvet Rose | Floral | magenta-crimson, velvet roses, jasmine, falling petals |
| 02 | Tidal Salt | Aquatic | electric blue, a curling wave, lime, sea spray |
| 03 | Ember Oud | Woody amber | blazing amber, smoke, oud wood, saffron, embers |
| 04 | Cashmere Vanilla | Gourmand | luminous ivory, cream silk, vanilla pods, orchids |
| 05 | Night Orchid | Amber oriental | glowing violet, black orchids, incense, amethyst |

## What the page does
- **The stage:** the worlds change by themselves every 7 seconds. Visitors can take over with the arrows, the dots, the numbered list,
  the keyboard (left and right) or a swipe. Each change has a bright light-bloom flash and a cross-fade.
- **Over each world:**
  - the name in huge outlined letters behind;
  - floating particles of that world (petals, drops, embers, flecks of vanilla, violet sparks);
  - a slight mouse parallax.
- **Left:** the fragrance number and family, the name, a tagline, a short text, the notes, and Discover the scent.
- **Right:** top, heart and base notes; sizes of 30, 50 and 100 ml with the price; Add to bag; a wishlist heart; the list of all five.
- **Below:**
  - the collection (five cards);
  - Our Story;
  - a three-question scent quiz that recommends a world;
  - three gift sets;
  - the newsletter.
- **The bag:** a drawer with lines, remove and a subtotal. Checkout only shows a "demo" message.
- **Phone:** the picture fills the top of the screen, cropped on the bottle; the words, sizes, price and Add to bag sit below; swipe between worlds.

## Files
- `index.html`, `styles.css`, `app.js`, and `config.js` (all the words, notes, prices, colours and particles).
- `assets/worlds/<id>-2400.webp` (computers), `-1280.webp` (phones) and `-thumb.webp` (cards). They're made by `tools/verelle/web_images.py`
  from the originals in `verelle-originals/chosen/`.
- `guide.html` holds the Higgsfield prompts, from `tools/verelle/make_guide.py`; the bottle prompt is in `tools/verelle/make_guide_bottle.py`.
  It isn't linked from the site.

## Making the pictures
The user makes every picture by hand in Higgsfield, with Nano Banana Pro:
1. One master bottle on black.
2. Then each world at 16:9, with the bottle picture uploaded as the reference and only the liquid colour changed.

Phone-shaped (9:16) prompts are also in the guide, but the site currently crops the 16:9 pictures on the bottle.

## Preview
`python tools/serve.py 5206 verelle-perfume`, then open http://localhost:5206 (the launch entry is named `verelle-perfume`).
