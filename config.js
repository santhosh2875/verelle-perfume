/* Maison Verelle: a demo perfume house (invented brand, names, copy and prices).
   Everything the page shows is set here; app.js only draws it.
   Each fragrance is one full-screen "world" made by hand in Higgsfield (Nano Banana Pro), same bottle in every one.
   bottleX: where the bottle sits across the picture (0 to 1), so the phone crop keeps it in view.
   theme:   "dark" (light text) or "light" (dark text) for the words over the picture.
   motes:   the particles that float over the world (petal, drop, ember, fleck, spark). */
window.VERELLE = {
  brand: { name: "Verelle", house: "Maison Verelle", currency: "₹", demo: "A demo website. Maison Verelle, its fragrances and prices are invented." },
  nav: [
    { label: "Fragrances", href: "#collection" },
    { label: "Our Story", href: "#story" },
    { label: "Discover Your Scent", href: "#discover" },
    { label: "Gift Sets", href: "#gifts" }
  ],
  fragrances: [
    {
      id: "velvet-rose", no: "01", name: "Velvet Rose", family: "Floral", tagline: "Desire, in full bloom.",
      text: "Dark velvet petals open slowly in the candlelight. Damask rose and night jasmine melt into warm white musk: romantic, deep and impossible to forget.",
      notes: { top: "Pink pepper", heart: "Damask rose", base: "White musk" },
      prices: { 30: 6200, 50: 8900, 100: 13500 }, theme: "dark", bottleX: 0.524,
      accent: "#ff5d8f", shade: "86, 6, 36", glow: "255, 120, 160", motes: { kind: "petal", color: "220, 30, 70", count: 26 }
    },
    {
      id: "tidal-salt", no: "02", name: "Tidal Salt", family: "Aquatic", tagline: "Where the sea meets the light.",
      text: "A wave breaks in brilliant blue. Sea salt, bergamot and crushed lime rush over sun-bleached driftwood: fresh, bright and wide awake.",
      notes: { top: "Bergamot & lime", heart: "Sea salt", base: "Driftwood" },
      prices: { 30: 5800, 50: 8400, 100: 12900 }, theme: "dark", bottleX: 0.507,
      accent: "#5fd4ff", shade: "4, 40, 92", glow: "150, 225, 255", motes: { kind: "drop", color: "200, 240, 255", count: 34 }
    },
    {
      id: "ember-oud", no: "03", name: "Ember Oud", family: "Woody amber", tagline: "Warmth that lingers.",
      text: "Smoke curls over glowing embers. Rare oud and threads of saffron burn slowly into golden amber: rich, regal and quietly magnetic.",
      notes: { top: "Saffron", heart: "Oud wood", base: "Golden amber" },
      prices: { 30: 7400, 50: 10900, 100: 16500 }, theme: "dark", bottleX: 0.638,
      accent: "#ffb547", shade: "70, 30, 4", glow: "255, 190, 90", motes: { kind: "ember", color: "255, 170, 60", count: 30 }
    },
    {
      id: "cashmere-vanilla", no: "04", name: "Cashmere Vanilla", family: "Gourmand", tagline: "Softness, redefined.",
      text: "Cream silk against bare skin. Bourbon vanilla and tonka wrap gently around white orchid: warm, tender and softly addictive.",
      notes: { top: "White orchid", heart: "Bourbon vanilla", base: "Tonka bean" },
      prices: { 30: 6400, 50: 9200, 100: 13900 }, theme: "light", bottleX: 0.505,
      accent: "#9a6b2f", shade: "250, 238, 220", glow: "255, 245, 225", motes: { kind: "fleck", color: "190, 150, 95", count: 24 }
    },
    {
      id: "night-orchid", no: "05", name: "Night Orchid", family: "Amber oriental", tagline: "Mystery after midnight.",
      text: "A violet glow at the edge of the night. Black orchid and incense drift over amethyst amber: sensual, hypnotic and otherworldly.",
      notes: { top: "Black orchid", heart: "Incense", base: "Violet amber" },
      prices: { 30: 7100, 50: 10400, 100: 15800 }, theme: "dark", bottleX: 0.505,
      accent: "#c58bff", shade: "40, 8, 80", glow: "200, 150, 255", motes: { kind: "spark", color: "230, 200, 255", count: 36 }
    }
  ],
  story: {
    eyebrow: "Our Story",
    title: ["Made to be ", "felt", ", not only worn."],
    text: [
      "Maison Verelle began with one idea: a fragrance should take you somewhere. Each of our five scents is a world of its own, from a garden of velvet roses to the light of a breaking wave.",
      "Every bottle is cut from heavy crystal and crowned with our stepped gold cap, the same in every world, so the only thing that changes is what is inside."
    ],
    pillars: [
      { title: "Rare ingredients", text: "Damask rose, aged oud, Bourbon vanilla: chosen at the source, season by season." },
      { title: "Hand-finished crystal", text: "Each bottle is polished by hand and closed with a solid stepped gold cap." },
      { title: "Extrait strength", text: "A high concentration of oils, so every scent stays with you from morning to night." }
    ]
  },
  quiz: {
    eyebrow: "Discover Your Scent",
    title: "Three questions. One world.",
    questions: [
      { q: "Your perfect evening is…", a: [
        { t: "Candlelight and a slow dinner", f: "velvet-rose" }, { t: "A walk by the sea at sunset", f: "tidal-salt" },
        { t: "A fireside and an old record", f: "ember-oud" }, { t: "A soft blanket and a good book", f: "cashmere-vanilla" },
        { t: "A party that ends at dawn", f: "night-orchid" } ] },
      { q: "Pick a colour…", a: [
        { t: "Deep crimson", f: "velvet-rose" }, { t: "Electric blue", f: "tidal-salt" }, { t: "Molten gold", f: "ember-oud" },
        { t: "Warm ivory", f: "cashmere-vanilla" }, { t: "Midnight violet", f: "night-orchid" } ] },
      { q: "You want to feel…", a: [
        { t: "Romantic", f: "velvet-rose" }, { t: "Free", f: "tidal-salt" }, { t: "Powerful", f: "ember-oud" },
        { t: "Comforted", f: "cashmere-vanilla" }, { t: "Mysterious", f: "night-orchid" } ] }
    ]
  },
  gifts: {
    eyebrow: "Gift Sets",
    title: "For someone who deserves a whole world.",
    sets: [
      { id: "discovery", name: "The Discovery Set", text: "All five worlds in 2 ml crystal vials, in a blush-lined gift box.", price: 2900, uses: ["velvet-rose", "tidal-salt", "ember-oud", "cashmere-vanilla", "night-orchid"] },
      { id: "duo", name: "The Signature Duo", text: "Any two 50 ml bottles, engraved with your initials on the gold collar.", price: 17500, uses: ["velvet-rose", "night-orchid"] },
      { id: "travel", name: "The Travel Atomiser", text: "A 10 ml refillable gold atomiser with the scent of your choice.", price: 3400, uses: ["ember-oud"] }
    ]
  }
};
