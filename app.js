/* Maison Verelle: draws the five worlds from config.js and runs the slider, the orb-and-haze change between worlds (as in the reference reel),
   the floating particles, the size and price panel, the bag, the scent quiz and the gift sets. No libraries. */
(() => {
  const C = window.VERELLE, F = C.fragrances, N = F.length;
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const money = (v) => C.brand.currency + v.toLocaleString('en-IN');
  const pic = (f, w) => `assets/worlds/${f.id}-${w}.webp`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DWELL = 7000;                                     // ms each world stays before the next, unless the visitor takes over

  let cur = 0, size = 50, busy = false, timer = null, paused = false;
  const bag = [], wish = new Set();

  /* ---------- build ---------- */
  C.nav.forEach((n) => { const a = el('a', '', n.label); a.href = n.href; $('nav').append(a); });
  $('demoNote').textContent = C.brand.demo;
  $('countAll').textContent = String(N).padStart(2, '0');

  F.forEach((f, i) => {
    const p = el('picture');
    p.innerHTML = `<source media="(max-width: 767px)" srcset="${pic(f, 1280)}"><img src="${pic(f, 2400)}" alt="${f.name}, the ${f.family.toLowerCase()} fragrance by Maison Verelle" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;
    const im = p.querySelector('img');
    im.style.setProperty('--bx', (f.bottleX * 100).toFixed(1) + '%');                          // phones: crop on the bottle
    im.style.setProperty('--dx', f.bottleX > 0.58 ? '100%' : '50%');                           // computers: pull an off-centre bottle left
    $('worlds').append(p);
    const d = el('button', 'dot'); d.type = 'button'; d.setAttribute('role', 'tab'); d.setAttribute('aria-label', f.name);
    d.addEventListener('click', () => go(i, true)); $('dots').append(d);
    const li = el('li'), b = el('button', '', `<small>${f.no}</small>${f.name}`); b.type = 'button';
    b.addEventListener('click', () => go(i, true)); li.append(b); $('index').append(li);
    const card = el('button', 'card'); card.type = 'button'; card.style.setProperty('--c', f.accent);
    card.innerHTML = `<img src="${pic(f, 'thumb')}" alt="" loading="lazy"><div class="card-body"><span class="card-no">${f.no} · ${f.family.toUpperCase()}</span><h3>${f.name}</h3><p>${f.tagline}</p><p class="from">From ${money(f.prices[30])}</p></div>`;
    card.addEventListener('click', () => { go(i, true); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
    $('cards').append(card);
  });
  // warm the cache for the other worlds once the first is shown
  addEventListener('load', () => F.forEach((f) => { const i = new Image(); i.src = innerWidth < 768 ? pic(f, 1280) : pic(f, 2400); }));

  function sizes(box) {
    box.innerHTML = '';
    [30, 50, 100].forEach((s) => {
      const b = el('button', 'size', s + ' ml'); b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.s = s;
      b.addEventListener('click', () => { size = s; paint(); }); box.append(b);
    });
  }
  sizes($('sizes')); sizes($('sizesPhone'));

  /* ---------- show one world ---------- */
  function paint() {
    const f = F[cur];
    document.querySelectorAll('.size').forEach((b) => b.setAttribute('aria-checked', String(+b.dataset.s === size)));
    $('price').innerHTML = `${money(f.prices[size])}<small>${size} ML · EXTRAIT</small>`;
    $('pricePhone').textContent = money(f.prices[size]);
    $('heartBtn').setAttribute('aria-pressed', String(wish.has(f.id)));
  }
  function words(f) {
    $('eyebrow').innerHTML = `Fragrance <b>${f.no}</b>${f.family}`;
    $('name').textContent = f.name; $('tagline').textContent = f.tagline; $('text').textContent = f.text;
    $('notesLine').innerHTML = [f.notes.top, f.notes.heart, f.notes.base].join('<i>·</i>');
    $('notes').innerHTML = `<dt>Top</dt><dd>${f.notes.top}</dd><dt>Heart</dt><dd>${f.notes.heart}</dd><dt>Base</dt><dd>${f.notes.base}</dd>`;
    $('countNow').textContent = f.no;
  }
  function theme(f) {
    const s = document.body.style;
    s.setProperty('--accent', f.accent); s.setProperty('--shade', f.shade); s.setProperty('--glow', f.glow);
    document.body.dataset.theme = f.theme;
    document.querySelector('meta[name="theme-color"]').content = `rgb(${f.shade})`;
  }
  function marks() {
    [...$('worlds').children].forEach((p, i) => p.classList.toggle('on', i === cur));
    [...$('dots').children].forEach((d, i) => { d.setAttribute('aria-selected', String(i === cur)); d.classList.toggle('done', i < cur); });
    [...$('index').querySelectorAll('button')].forEach((b, i) => b.setAttribute('aria-current', String(i === cur)));
  }
  /* where the bottle sits on screen (the picture is cropped by "cover"), for the glow, the rays and the orb */
  function bottle(f) {
    const st = $('stage'), w = st.clientWidth, h = innerWidth < 768 ? $('worlds').clientHeight : st.clientHeight;
    const iw = 2752, ih = 1536, s = Math.max(w / iw, h / ih), rw = iw * s, rh = ih * s;
    const pos = innerWidth < 768 ? f.bottleX : (f.bottleX > 0.58 ? 1 : 0.5);
    const x = (w - rw) * pos + f.bottleX * rw, top = (h - rh) / 2;
    return { x, cap: top + rh * 0.2, mid: top + rh * 0.52 };
  }
  function place(f) {
    const b = bottle(f), st = $('stage').style;
    st.setProperty('--hx', b.x + 'px'); st.setProperty('--hy', b.mid + 'px'); st.setProperty('--ry', b.cap + 'px');
  }
  addEventListener('resize', () => place(F[cur]));
  function go(i, byHand) {
    i = (i + N) % N;
    if (byHand) { paused = true; $('stage').classList.add('paused'); }
    if (i === cur || busy) return;
    busy = true; const from = F[cur]; cur = i; const f = F[cur];
    $('copy').classList.remove('in'); $('copy').classList.add('out'); $('panel').classList.add('out');
    if (reduced) {
      theme(f); marks(); words(f); paint(); place(f); $('ghost').textContent = f.name;
      $('copy').classList.remove('out'); $('copy').classList.add('in'); $('panel').classList.remove('out'); busy = false; return;
    }
    // 1. an orb in the next world's colour lights up at the cap of the bottle on show; the old name flares away
    const w = $('wash'), b = bottle(from), haze = f.glow.split(',').map((v) => Math.round(255 - (255 - +v) * 0.28)).join(', ');
    w.style.setProperty('--ox', b.x + 'px'); w.style.setProperty('--oy', b.cap + 'px'); w.style.setProperty('--tint', f.glow); w.style.setProperty('--haze', haze);
    w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
    const g = $('ghost'); g.classList.remove('enter'); void g.offsetWidth; g.classList.add('leave');
    $('stage').classList.add('moving');
    // 2. under the brightest haze the world changes: colours, picture (it comes into focus out of the light), particles
    setTimeout(() => {
      theme(f); marks(); motes.set(f.motes); place(f);
      g.textContent = f.name; g.classList.remove('leave'); void g.offsetWidth; g.classList.add('enter');
    }, 560);
    // 3. the words come back, one line after another
    setTimeout(() => { words(f); paint(); $('copy').classList.remove('out'); $('copy').classList.add('in'); $('panel').classList.remove('out'); }, 820);
    setTimeout(() => { $('stage').classList.remove('moving'); busy = false; schedule(); }, 1350);
  }
  function schedule() {
    clearTimeout(timer);
    if (paused || reduced) return;
    $('stage').style.setProperty('--dwell', DWELL + 'ms');
    timer = setTimeout(() => go(cur + 1), DWELL);
  }

  /* ---------- controls ---------- */
  $('prev').addEventListener('click', () => go(cur - 1, true));
  $('next').addEventListener('click', () => go(cur + 1, true));
  addEventListener('keydown', (e) => {
    if (e.target.closest('input')) return;
    if (scrollY > innerHeight * 0.6) return;
    if (e.key === 'ArrowRight') go(cur + 1, true);
    if (e.key === 'ArrowLeft') go(cur - 1, true);
  });
  let tx = null;
  $('stage').addEventListener('touchstart', (e) => { tx = e.touches[0].clientX; }, { passive: true });
  $('stage').addEventListener('touchend', (e) => {
    if (tx == null) return; const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1), true);
  });
  $('discoverBtn').addEventListener('click', () => $('collection').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));
  // gentle parallax on the picture with the mouse
  if (!reduced && matchMedia('(pointer: fine)').matches) {
    $('stage').addEventListener('mousemove', (e) => {
      const x = (e.clientX / innerWidth - 0.5) * -18, y = (e.clientY / innerHeight - 0.5) * -12;
      $('worlds').style.setProperty('--px', x.toFixed(1) + 'px'); $('worlds').style.setProperty('--py', y.toFixed(1) + 'px');
    });
  }
  // the header turns solid below the stage
  const bar = $('bar');
  const onScroll = () => { bar.classList.toggle('solid', scrollY > innerHeight * 0.75); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // stop changing worlds while the stage is off screen
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) clearTimeout(timer); else schedule(); motes.run(e.isIntersecting); }, { threshold: 0.2 }).observe($('stage'));
  $('menuBtn').addEventListener('click', () => { const o = $('nav').classList.toggle('open'); $('menuBtn').setAttribute('aria-expanded', String(o)); });
  $('nav').addEventListener('click', (e) => { if (e.target.closest('a')) { $('nav').classList.remove('open'); $('menuBtn').setAttribute('aria-expanded', 'false'); } });
  document.querySelectorAll('[data-demo]').forEach((b) => b.addEventListener('click', () => toast(b.dataset.demo)));

  /* ---------- bag and wishlist ---------- */
  function add(item) {
    const same = bag.find((l) => l.key === item.key);
    if (same) same.qty++; else bag.push({ ...item, qty: 1 });
    drawBag(); toast(`Added ${item.name}${item.size ? ' · ' + item.size + ' ml' : ''} to your bag`);
    const c = $('bagCount'); c.hidden = false; c.animate?.([{ transform: 'scale(1.5)' }, { transform: 'scale(1)' }], 400);
  }
  function addCurrent() { const f = F[cur]; add({ key: f.id + size, name: f.name, size, price: f.prices[size], img: pic(f, 'thumb') }); }
  $('addBtn').addEventListener('click', addCurrent); $('addPhone').addEventListener('click', addCurrent);
  function drawBag() {
    const n = bag.reduce((s, l) => s + l.qty, 0);
    $('bagCount').textContent = n; $('bagCount').hidden = !n;
    $('lines').innerHTML = n ? '' : '<li class="empty">Your bag is empty.</li>';
    bag.forEach((l, i) => {
      const li = el('li', 'line', `<img src="${l.img}" alt=""><div><b>${l.name}</b><small>${l.size ? l.size + ' ml · ' : ''}${l.qty} × ${money(l.price)}</small></div><button class="rm" type="button">Remove</button>`);
      li.querySelector('.rm').addEventListener('click', () => { bag.splice(i, 1); drawBag(); }); $('lines').append(li);
    });
    $('subtotal').textContent = money(bag.reduce((s, l) => s + l.qty * l.price, 0));
  }
  function openBag(o) {
    $('drawer').classList.toggle('open', o); $('drawer').setAttribute('aria-hidden', String(!o)); $('scrim').hidden = !o;
    if (o) $('closeBag').focus();
  }
  $('bagBtn').addEventListener('click', () => openBag(true));
  $('closeBag').addEventListener('click', () => openBag(false)); $('scrim').addEventListener('click', () => openBag(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') openBag(false); });
  $('checkout').addEventListener('click', () => toast('This is a demo: there is no real checkout.'));
  $('heartBtn').addEventListener('click', () => {
    const id = F[cur].id; wish.has(id) ? wish.delete(id) : wish.add(id); paint();
    $('wishCount').textContent = wish.size; $('wishCount').hidden = !wish.size;
    toast(wish.has(id) ? `${F[cur].name} saved to your wishlist` : `${F[cur].name} removed from your wishlist`);
  });
  $('wishBtn').addEventListener('click', () => toast(wish.size ? 'Saved: ' + [...wish].map((id) => F.find((f) => f.id === id).name).join(', ') : 'Your wishlist is empty. Tap the heart on a fragrance.'));
  let tt; function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('show'), 2600); }
  drawBag();

  /* ---------- story ---------- */
  const S = C.story;
  $('storyEyebrow').textContent = S.eyebrow;
  $('storyTitle').innerHTML = S.title[0] + '<em>' + S.title[1] + '</em>' + S.title[2];
  $('storyText').innerHTML = S.text.map((t) => `<p>${t}</p>`).join('');
  $('pillars').innerHTML = S.pillars.map((p) => `<div class="pillar"><b>${p.title}</b><span>${p.text}</span></div>`).join('');

  /* ---------- quiz ---------- */
  const Q = C.quiz; let answers = [];
  $('quizEyebrow').textContent = Q.eyebrow; $('quizTitle').textContent = Q.title;
  function quiz() {
    const box = $('quiz'); box.innerHTML = '';
    if (answers.length < Q.questions.length) {
      const q = Q.questions[answers.length];
      box.append(el('p', 'q-step', `QUESTION ${answers.length + 1} OF ${Q.questions.length}`), el('p', 'q-text', q.q));
      const row = el('div', 'answers');
      q.a.forEach((a) => { const b = el('button', 'answer', a.t); b.type = 'button'; b.addEventListener('click', () => { answers.push(a.f); quiz(); }); row.append(b); });
      box.append(row); return;
    }
    const score = {}; answers.forEach((f, i) => { score[f] = (score[f] || 0) + (i === 0 ? 1.1 : 1); });
    const best = F.find((f) => f.id === Object.keys(score).sort((a, b) => score[b] - score[a])[0]); const i = F.indexOf(best);
    const r = el('div', 'result', `<img src="${pic(best, 'thumb')}" alt=""><div><p class="kicker">Your world</p><h3>${best.name}</h3><p class="tl">${best.tagline}</p><p>${best.text}</p>
      <div class="actions"><button class="btn" type="button" data-go>Step into ${best.name}</button><button class="again" type="button" data-again>Start again</button></div></div>`);
    r.querySelector('[data-go]').addEventListener('click', () => { go(i, true); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); });
    r.querySelector('[data-again]').addEventListener('click', () => { answers = []; quiz(); });
    box.append(r);
  }
  quiz();

  /* ---------- gifts ---------- */
  const G = C.gifts;
  $('giftEyebrow').textContent = G.eyebrow; $('giftTitle').textContent = G.title;
  G.sets.forEach((g) => {
    const card = el('article', 'gift', `<div class="gift-pics">${g.uses.map((id) => `<img src="${pic(F.find((f) => f.id === id), 'thumb')}" alt="" loading="lazy">`).join('')}</div>
      <div class="gift-body"><h3>${g.name}</h3><p>${g.text}</p><div class="gift-row"><b>${money(g.price)}</b><button class="btn solid" type="button">Add to bag</button></div></div>`);
    card.querySelector('button').addEventListener('click', () => add({ key: g.id, name: g.name, price: g.price, img: pic(F.find((f) => f.id === g.uses[0]), 'thumb') }));
    $('giftGrid').append(card);
  });

  /* ---------- floating particles, one kind per world ---------- */
  const motes = (() => {
    const cv = $('motes'), cx = cv.getContext('2d'); let ps = [], spec = null, on = true, raf = 0, w = 0, h = 0, dpr = 1;
    const fit = () => { dpr = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    addEventListener('resize', fit);
    const born = (k, anywhere) => ({
      x: Math.random() * w, y: anywhere ? Math.random() * h : (k === 'ember' || k === 'drop' && Math.random() < .5 ? h + 20 : -20),
      r: k === 'petal' ? 6 + Math.random() * 9 : k === 'ember' ? 1.2 + Math.random() * 2.4 : k === 'spark' ? 1.5 + Math.random() * 3 : 1.5 + Math.random() * 4,
      vx: (Math.random() - 0.5) * (k === 'petal' ? 0.6 : 0.3), vy: k === 'ember' ? -(0.35 + Math.random() * 0.8) : k === 'drop' ? (Math.random() < .5 ? -1 : 1) * (0.15 + Math.random() * 0.4) : 0.25 + Math.random() * 0.6,
      a: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.03, life: Math.random() * 1000, o: 0.35 + Math.random() * 0.55
    });
    function set(s) { spec = s; const n = Math.round(s.count * (innerWidth < 768 ? 0.55 : 1)); ps = Array.from({ length: n }, () => born(s.kind, true)); }
    function draw() {
      cx.clearRect(0, 0, w, h); const k = spec.kind, c = spec.color;
      for (const p of ps) {
        p.x += p.vx + Math.sin((p.life += 1) / 60) * 0.25; p.y += p.vy; p.a += p.va;
        if (p.y > h + 30 || p.y < -30 || p.x < -30 || p.x > w + 30) Object.assign(p, born(k, false));
        const tw = k === 'spark' ? 0.5 + 0.5 * Math.sin(p.life / 14) : 1;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.globalAlpha = p.o * tw;
        if (k === 'petal') {
          cx.fillStyle = `rgba(${c}, .9)`; cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); cx.fill();
          cx.fillStyle = 'rgba(255,255,255,.12)'; cx.beginPath(); cx.ellipse(-p.r * .25, -p.r * .12, p.r * .45, p.r * .2, 0, 0, Math.PI * 2); cx.fill();
        } else if (k === 'drop') {
          cx.strokeStyle = `rgba(${c}, .8)`; cx.lineWidth = 1; cx.beginPath(); cx.arc(0, 0, p.r, 0, Math.PI * 2); cx.stroke();
          cx.fillStyle = 'rgba(255,255,255,.7)'; cx.beginPath(); cx.arc(-p.r * .35, -p.r * .35, p.r * .28, 0, Math.PI * 2); cx.fill();
        } else if (k === 'ember') {
          const g = cx.createRadialGradient(0, 0, 0, 0, 0, p.r * 4); g.addColorStop(0, `rgba(255,240,200,1)`); g.addColorStop(.3, `rgba(${c}, .8)`); g.addColorStop(1, `rgba(${c}, 0)`);
          cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, p.r * 4, 0, Math.PI * 2); cx.fill();
        } else if (k === 'spark') {
          cx.fillStyle = `rgba(${c}, 1)`; const r = p.r * (1 + tw); cx.beginPath();
          for (let j = 0; j < 8; j++) { const rr = j % 2 ? r * 0.22 : r; cx.lineTo(Math.cos(j * Math.PI / 4) * rr, Math.sin(j * Math.PI / 4) * rr); } cx.closePath(); cx.fill();
        } else {
          const g = cx.createRadialGradient(0, 0, 0, 0, 0, p.r * 2); g.addColorStop(0, `rgba(${c}, .9)`); g.addColorStop(1, `rgba(${c}, 0)`);
          cx.fillStyle = g; cx.beginPath(); cx.arc(0, 0, p.r * 2, 0, Math.PI * 2); cx.fill();
        }
        cx.restore();
      }
      raf = requestAnimationFrame(draw);
    }
    function run(v) { on = v && !reduced; cancelAnimationFrame(raf); if (on && spec) raf = requestAnimationFrame(draw); else cx.clearRect(0, 0, w, h); }
    fit();
    return { set, run };
  })();

  /* ---------- start ---------- */
  theme(F[0]); words(F[0]); paint(); marks(); place(F[0]); $('ghost').textContent = F[0].name; $('ghost').classList.add('enter'); motes.set(F[0].motes); motes.run(true);
  $('copy').classList.add('in');
  schedule();
})();
