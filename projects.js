// Plays the project pages described in pages.js.
// Backgrounds stay still. As the page scrolls, each piece arrives once, on its own, when it comes into view:
// text rises line by line out of a mask, cards and photos lift and fade, framed photos settle from a slight zoom.
// MOTION holds every timing, so the whole site can be tuned here. Seconds, and px at the 1440 design width.
const MOTION = {
  ease: 'cubic-bezier(.22,1,.36,1)',                        // the curve from the Figma prototype
  line:  { time: .85, step: .075 },
  card:  { time: .85, step: .08, rise: 28 },
  photo: { time: 1, step: .1, rise: 40 },
  frame: { time: 1.2, step: .1, rise: 40 },
  shade: { time: 1.2, step: 0 },
  start: .9,                                                // a piece starts when its top edge is this far down the window (0 to 1)
  spread: .6,                                               // longest wait inside one group that appears together
  glide: 11,                                                // scroll smoothing, the same value the cube scenes use
};
const KIND = { ln: 'line', bl: 'card', ph: 'photo', win: 'frame', with: 'frame', fd: 'shade' };
const cq = (v) => (v / 14.4).toFixed(3) + 'cqw';
function layer(l, wait) {                                   // one piece: a picture (or part of one), a gradient, or a window holding pieces
  const e = document.createElement('div'), s = e.style, [x, y, w, h] = l.b; e.className = 'l';
  s.cssText = `left:${cq(x)};top:${cq(y)};width:${cq(w)};height:${cq(h)}`;
if (l.h) e.classList.add('pc', l.h); if (l.s) s.setProperty('--s', l.s);
  if (l.r) s.borderRadius = cq(l.r);
  if (l.k) s.overflow = 'hidden';
  if (l.m) s.maskImage = s.webkitMaskImage = l.m;
  if (l.g) s.background = l.g;
  if (l.t) { e.textContent = l.t; s.font = Array.isArray(l.tf) ? `${l.tf[0]} ${cq(l.tf[1])}/${l.tf[2]} ${l.tf[3]},system-ui,sans-serif` : l.tf; s.color = l.tc; s.textAlign = l.ta || 'center'; s.letterSpacing = (l.ls ?? -.02) + 'em'; s.whiteSpace = 'nowrap'; }
  if (l.e) s.border = `${cq(l.e[0])} solid ${l.e[1]}`;                                        // an outline
  if (l.o) s.boxShadow = `0 ${cq(l.o[0])} ${cq(l.o[1])} #0008`;
  if (l.a) { e.setAttribute('role', 'heading'); e.setAttribute('aria-level', l.a); }
  if (l.alt) { e.setAttribute('role', 'img'); e.setAttribute('aria-label', l.alt); }
  if (l.css) s.cssText += ';' + l.css;                        // a shape drawn in code
  if (l.cls) e.classList.add(l.cls);                        // a loop from the Figma prototype, see ui.css
  if (l.x) { e.textContent = l.x; if (l.hd) { e.setAttribute('role', 'heading'); e.setAttribute('aria-level', l.hd); } }   // real text
  if (l.f) wait.push([e, l]);
  if (l.c) l.c.forEach((c) => e.append(layer(c, wait)));
  return e;
}
function load(wait) {                                       // fetch the pictures of a section shortly before it is needed
  const files = [...new Set(wait.map(([, l]) => l.f))];
  return Promise.all(files.map((f) => { const i = new Image(); i.src = 'pages/' + f; return i.decode().catch(() => {}); })).then(() => wait.forEach(([e, l]) => { e.style.background = `url(pages/${l.f}) ${l.fit ? (l.fit.includes(' ') ? '' : '50% ') + l.fit + '/cover' : `${cq(-l.u[0])} ${cq(-l.u[1])}/${cq(l.W)} ${cq(l.H)}`} no-repeat`; }));
}
// Smooth wheel scrolling for a project page, with the same two-step easing as the cube scenes. Touch, keys and the scroll bar stay native.
function glider(root) {
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, end = () => root.scrollHeight - root.clientHeight; let to = 0, mid = 0, at = 0, run = 0, last = 0, ride = null;
  const stop = () => { cancelAnimationFrame(run); run = 0; ride = null; };
  const step = (now) => {
    const dt = Math.min(.05, Math.max(.001, (now - last) / 1000)), k = 1 - Math.exp(-dt * MOTION.glide); last = now;
    if (ride) { const t = Math.min(1, (now - ride.t) / ride.ms); at = mid = ride.a + (to - ride.a) * (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2); if (t === 1) ride = null; }
    else { mid += (to - mid) * k; at += (mid - at) * k; if (Math.abs(to - at) < .4) at = mid = to; }
    root.scrollTop = at; run = at === to && !ride ? 0 : requestAnimationFrame(step);
  };
  const go = () => { if (!run) { last = performance.now(); run = requestAnimationFrame(step); } };
  root.addEventListener('wheel', (e) => {
    if (still || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault();
    if (!run) to = mid = at = root.scrollTop; ride = null; to = Math.max(0, Math.min(end(), to + e.deltaY * [1, 32, root.clientHeight * .9][e.deltaMode])); go();
  }, { passive: false });
  for (const t of ['touchstart', 'keydown', 'mousedown']) root.addEventListener(t, stop, { passive: true });
  return { stop, to(y) { y = Math.max(0, Math.min(end(), y)); if (still) { root.scrollTop = y; return; } at = root.scrollTop; to = y; ride = { a: at, t: performance.now(), ms: Math.min(1600, 700 + Math.abs(y - at) * .12) }; go(); } };
}

// Fills `sheet` with a project page. open(name) opens another project.
function buildPage(sheet, project, open, root) {
  const [name, what, file] = project, page = PAGES[file], make = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };
  const glide = root.glide ||= glider(root); glide.stop();
  document.documentElement.classList.toggle('loops', !!(page && page.loops)); document.documentElement.classList.toggle('m3', !!(page && page.m3));    // a page with looping motion keeps the pause button
  sheet.replaceChildren(); sheet.style.background = page ? page.bg : '#000';
  if (!page) { sheet.append(make('div', 'soon', `<img src="${file}.jpg" alt=""><h3>${name}</h3><p>${what}</p><p class="note">Project page coming soon</p>`)); if (NEXT[file]) nextCubes(sheet.appendChild(make('div', 'nextbox')), file, open, root); return null; }
  let dead = false; const flows = [], sets = [], still = [], put = (where, l) => { const w = [], e = layer(l, w); where.append(e); if (w.length) still.push({ e, w }); return e; };
  const addSet = (where, s) => {
    const e = make('section', 'set'), w = []; e.setAttribute('aria-label', s.n);
    e.style.cssText = `left:${cq(s.b[0])};top:${cq(s.b[1])};width:${cq(s.b[2])};height:${cq(s.b[3])}`; if (s.cls) { e.classList.add(s.cls); e.style.setProperty('--w', 1440 / s.b[3]); }
    const pcs = s.l.map((l) => { const el = layer(l, w); e.append(el); return { el, l, y: l.b[1], h: l.b[3], x: l.b[0], w: l.b[2] }; });
    for (const [id, x, y, wd, h] of s.k || []) { const b = make('button', 'link'); b.style.cssText = `left:${cq(x)};top:${cq(y)};width:${cq(wd)};height:${cq(h)}`; b.setAttribute('aria-label', 'Open ' + PROJECTS.find((q) => q[2] === id)[0]); b.onclick = () => open(id); e.append(b); }
    where.append(e); sets.push({ e, w, pcs, left: pcs.length });
  };
  const segs = page.segs.map((g) => {
    const box = make('div', 'seg'); box.style.height = cq(g.h); sheet.append(box); if (g.fill) { box.classList.add('fill'); box.style.setProperty('--h', cq(g.h)); }
    if (g.flow) {                                             // a live player that fills one screen; it is built shortly before it scrolls into view
      box.classList.add('flow'); box.style.height = ''; box.setAttribute('role', 'region'); box.setAttribute('aria-label', g.n);
      const near = new IntersectionObserver((e) => { if (!e.at(-1).isIntersecting) return; near.disconnect(); if (!dead) flows.push(radarFlow(box.appendChild(make('div', 'flowbox')), root)); }, { root, rootMargin: '150% 0px' });
      near.observe(box); flows.push({ stop: () => near.disconnect() }); return box;
    }
    if (g.live) { box.style.height = ''; box.dataset.live = g.live; box.setAttribute('role', 'region'); box.setAttribute('aria-label', g.n); flows.push(liveSection(g.live, box.appendChild(make('div', 'livebox')), root)); return box; }          // a section built from live parts (metaphora-parts.js)
    if (g.next) { box.style.height = ''; if (g.bg) box.style.background = g.bg; box.setAttribute('role', 'region'); box.setAttribute('aria-label', g.n); flows.push(nextCubes(box.appendChild(make('div', 'nextbox' + (page.light && g.next === 'jugnu' ? ' ink' : ''))), g.next, open, root)); return box; }   // two cubes that lead to other projects (next.js)
    if (g.maps) { box.style.height = ''; box.id = 'jugnu-' + g.maps; box.setAttribute('role', 'region'); box.setAttribute('aria-label', g.n); flows.push(jugnuMap(g.maps, box.appendChild(make('div', 'mapbox')), root)); return box; }
    if (g.walk) {                                             // the scroll walkthrough, also built shortly before it scrolls into view
      box.classList.add('walk'); box.dataset.film = g.walk; box.style.setProperty('--run', WALK[g.walk] * WALK.px + 'px'); box.style.height = ''; box.setAttribute('role', 'region'); box.setAttribute('aria-label', g.n);
      const near = new IntersectionObserver((e) => { if (!e.at(-1).isIntersecting) return; near.disconnect(); if (!dead) flows.push(jugnuWalk(box.appendChild(make('div', 'walkbox')), box, root, g.walk)); }, { root, rootMargin: '200% 0px' });
      near.observe(box); flows.push({ stop: () => near.disconnect() }); return box;
    }
    if (!g.fold) { g.p.forEach((l) => put(box, l)); g.s.forEach((s) => addSet(box, s)); return box; }
    // a panel that opens on click and has its own close button further down
    const shut = make('div', 'pane'), full = make('div', 'pane full'); box.classList.add('fold'); box.append(shut, full); g.p.forEach((l) => put(shut, l)); g.P.forEach((l) => put(full, l)); g.s.forEach((s) => addSet(full, s));
    put(shut, g.a).classList.add('arrow'); if (g.A) put(full, g.A).classList.add('arrow', 'up');
    const button = (where, hit, label) => { const b = make('button', 'link'); b.style.cssText = `left:${cq(hit[0])};top:${cq(hit[1])};width:${cq(hit[2])};height:${cq(hit[3])}`; b.setAttribute('aria-label', label); where.append(b); return b; };
    const more = button(shut, g.hit, 'Expand ' + g.fold), less = button(full, g.hit2, 'Collapse ' + g.fold), set = (on) => { box.classList.toggle('open', on); box.style.height = cq(on ? g.H : g.h); shut.inert = on; full.inert = !on; };
    more.onclick = () => { set(true); setTimeout(look, 520); };
    less.onclick = () => { set(false); glide.stop(); root.scrollTop = box.offsetTop - 56; setTimeout(look, 520); }; set(false); return box;
  });
  // pages that hold still: each sits in a slightly taller box and sticks there. A page taller than the window scrolls normally (class tall)
  const stops = !page.stay ? segs : segs.map((box, i) => { const g = page.segs[i]; if (g.walk || g.next) return box; const w = make('div', 'pause-page'); w.style.setProperty('--stay', page.stay); w.style.background = box.style.background = g.p[0]?.g || ''; box.replaceWith(w); w.append(box); return w; });
  const fitPages = () => segs.forEach((box, i) => { const g = page.segs[i]; if (stops[i] === box) return; const room = root.clientHeight - 56; box.style.setProperty('--lift', g.fill || g.maps ? '0px' : Math.max(0, (room - g.h * root.clientWidth / 1440) / 2) + 'px'); stops[i].classList.toggle('tall', box.offsetHeight > room + 1); box.style.setProperty('--top', Math.min(56, root.clientHeight - box.offsetHeight) + 'px'); });
  if (page.stay) { const ro = new ResizeObserver(fitPages); segs.forEach((b) => ro.observe(b)); ro.observe(root); flows.push({ stop: () => ro.disconnect() }); fitPages(); }
  // ---- which sections to load, and which to play ----
  let asked = 0; const born = performance.now();
  const arrive = (q, wait, how) => { q.done = 1; const m = MOTION[KIND[q.l.h]], s = q.el.style; s.setProperty('--t', m.time + 's'); s.setProperty('--d', wait.toFixed(3) + 's'); q.el.classList.add(how || 'go'); };
  function look() {
    if (dead) return; asked = 0; const H = root.clientHeight, u = root.clientWidth / 1440, now = [], opening = performance.now() - born < 700, line = root.scrollTop + H > root.scrollHeight - 8 ? 1 : MOTION.start;   // at the very end everything left comes in
    for (const p of still) if (!p.on) { const r = p.e.getBoundingClientRect(); if (r.width && r.bottom > -H && r.top < H * 2.5) { p.on = 1; load(p.w); } }
    for (const s of sets) {
      if (!s.left || s.e.closest('.pane').inert) continue; const r = s.e.getBoundingClientRect(); if (r.bottom < -H && !s.ready && r.bottom < -H * 3 || r.top > H * 2.5) continue;
      if (!s.ready) { s.ready = load(s.w); s.ready.then(() => { s.ok = 1; ask(); }); } if (!s.ok) continue;
      for (const q of s.pcs) {
        if (q.done) continue; const top = r.top + q.y * u, low = top + q.h * u;
        if (low < 0) { arrive(q, 0, 'now'); s.left--; }                                    // already scrolled past: simply be there
        else if (top < H * line) { now.push({ q, s, top, low }); s.left--; }
      }
    }
    if (!now.length) return;
    // pieces that come in together follow reading order, close behind each other; anything lying on a photo waits for that photo
    now.sort((a, b) => Math.round((a.top - b.top) / (56 * u)) || a.q.x - b.q.x || a.top - b.top);
    let t = 0; for (const n of now) { n.wait = t; t += MOTION[KIND[n.q.l.h]].step; }
    const k = Math.min(1, MOTION.spread / (t || 1)), base = opening ? .4 : 0;
    now.forEach((n, i) => {
      let wait = n.wait * k; const l = n.q, on = now.find((o) => o !== n && o.s === n.s && /ph|win/.test(o.q.l.h) && s_in(l, o.q));
      if (on) wait = l.l.h === 'with' ? on.wait * k : Math.max(wait, on.wait * k + .18);
      if (opening && /ph|win/.test(l.l.h) && l.w * l.h > 3e5 && n.top < H * .6) arrive(l, 0, 'open');   // the opening photo is already there: it carries on the cube's growth and settles
      else arrive(l, l.l.h === 'fd' ? 0 : base + wait + (l.l.w || 0));                                    // shading leads
    });
  }
  const s_in = (a, b) => a.x + a.w / 2 > b.x && a.x + a.w / 2 < b.x + b.w && a.y + a.h / 2 > b.y && a.y + a.h / 2 < b.y + b.h;
  const ask = () => { if (!asked) asked = requestAnimationFrame(look); };
  page.segs.forEach((g, i) => { if (!g.fold) segs[i].classList.add('pane'); });
  root.addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); look();
  return { page, segs: stops, sets, look, stop() { dead = true; flows.forEach((f) => f.stop()); glide.stop(); root.removeEventListener('scroll', ask); removeEventListener('resize', ask); } };
}
