// Next projects: two cubes near the end of every project page. Digital projects lead to digital ones, physical projects to physical ones.
// Runs after every page file. Change a pair here; the names are the ids used in world.js.
const NEXT = {
  nuvo: ['elara', 'seede'], elara: ['sketchreel', 'seede'], seede: ['morf', 'elara'], sketchreel: ['nuvo', 'elara'], morf: ['nuvo', 'seede'], render: ['nuvo', 'elara'],
  metaphora: ['songradar', 'jugnu'], songradar: ['jugnu', 'metaphora'], jugnu: ['metaphora', 'songradar'], medical: ['metaphora', 'jugnu'],
};
for (const id in NEXT) {
  const page = PAGES[id]; if (!page) continue;
  const last = page.segs.at(-1), old = (last.s || []).find((s) => s.k), box = { h: 0, next: id, n: 'Next projects', p: [], s: [], bg: { jugnu: '#e7e3ed', seede: 'url(pages/seede-ground.webp) 0 0/50cqw auto #42352a' }[id] };
  let nav = [...page.nav], step = 30; const end = nav.at(-1);
  if (old) {                                                  // Elara and SeeDe had two flat cards here: the cubes take their place and the contact lines follow
    const top = old.b[1], pcs = old.l.filter((l) => l.h !== 'ph'), up = pcs[0].b[1] - 24, ground = last.p.find((l) => l.g && l.b[1] + l.b[3] > top);
    last.s = last.s.filter((s) => s !== old); last.h = top; if (ground) ground.b = [...ground.b.slice(0, 3), top - ground.b[1]];
    const n = page.segs.push(box, { h: 230, p: ground ? [{ ...ground, b: [0, 0, 1440, 231] }] : [], s: [{ n: old.n.replace(/^(More projects\. |Next project and c)/, (m) => (m[0] === 'N' ? 'C' : '')), b: [0, 0, 1440, 230], l: pcs.map((l) => ({ ...l, b: [l.b[0], l.b[1] - up, l.b[2], l.b[3]] })) }] });
    nav.pop(); nav.push(['Next projects', n - 2, 0, end[3]], ['Contact', n - 1, 0, end[3] + step]);
  } else { const n = page.segs.push(box); nav.push(['Next projects', n - 1, 0, end[3] + step]); }
  page.nav = nav; page.pill = [page.pill[0], page.pill[1], page.pill[2] + step];
}
// Draws the cubes with the same shapes as the home page. kit: cuboid and HALO from index.html. Stops by itself when it is out of view or removed.
function nextCubes(host, id, open, root) {
  const { cuboid, HALO, calm } = self.CUBES, digital = PROJECTS.find((p) => p[2] === id)[3] === 'digital';
  host.innerHTML = `<h2>${digital ? 'More digital projects' : 'More physical projects'}</h2><p>${digital ? 'Playing with bits' : 'Playing with atoms'}</p><div class="nx-row"></div>`;
  const row = host.lastElementChild, cubes = NEXT[id].map((to, i) => {
    const [name, what] = PROJECTS.find((p) => p[2] === to), b = document.createElement('button'); b.className = 'nx'; b.setAttribute('aria-label', `Open ${name}, ${what}`);
    b.innerHTML = `<span class="nx-box"><svg aria-hidden="true"><path/></svg><span class="card"><img src="${to}.jpg" alt=""><span class="nx-cap"><b>${name}</b><i></i><span>${what}</span></span></span><svg aria-hidden="true"><g fill="none" stroke="#fff" stroke-linejoin="round">${HALO.map(() => '<path/>').join('')}</g><g fill="none" stroke="#fff" stroke-linejoin="round"><path/><path/></g></svg></span><span class="nx-cta">Open the cube to explore<i aria-hidden="true">↑</i></span>`;
    const [a, c] = b.querySelectorAll('svg'), o = { b, i, solid: a.firstElementChild, halo: [...c.children[0].children], lines: [...c.children[1].children], card: b.querySelector('.card'), box: b.firstElementChild, n: 0, on: 0, in: calm ? 1 : 0 };
    b.onpointerenter = () => { o.on = 1; }; b.onpointerleave = () => { o.on = document.activeElement === b && b.matches(':focus-visible') ? 1 : 0; }; b.onfocus = () => { if (b.matches(':focus-visible')) o.on = 1; }; b.onblur = () => { o.on = 0; };
    b.onclick = () => { if (o.go) return; o.go = 1; wake(); open(to, o); }; row.append(b); return o;
  });
  let S = 1, run = 0, last = 0, clock = 0, seen = false;
  const size = () => { const w = host.clientWidth, small = w < 600; S = small ? Math.min(1, (w - 84) / 392) : Math.min(1.1 * Math.max(1, w / 1440), (w - 144) / 940); for (const o of cubes) if (!o.gone) { o.box.style.width = 440 * S + 'px'; o.box.style.height = 424 * S + 'px'; } draw(0); };
  const ease = (t) => 1 - (1 - t) ** 3;
  function draw(dt) {
    const still = calm || document.documentElement.classList.contains('still'); if (!still) clock += dt;
    for (const o of cubes) {
      if (o.gone) continue;                                   // it is opening: index.html moves it now
      if (seen && o.in < 1) o.in = Math.min(1, o.in + dt / (1.1 + o.i * .25)); const k = calm ? 1 : 1 - Math.exp(-dt * 9); o.n += ((o.go ? 1 : o.on) - o.n) * (dt ? k : 0); o.z = (o.z || 0) + ((o.go ? 1 : 0) - (o.z || 0)) * (dt ? k : 0);
      const e = ease(o.in), side = o.i ? 1 : -1, z = S * (1 + .03 * o.n + .1 * o.z), A = 391.5 * z, H = 344.4 * z, D = A * .4, sway = calm ? 0 : 1;
      const th = ((-side * 19 + sway * Math.sin(clock * .45 + o.i * 2) * 4) * (1 - .6 * o.n) * (1 - .4 * o.z) - side * 70 * (1 - e)) * Math.PI / 180, pi = 12 * (1 - .5 * o.n) * Math.PI / 180;
      const cx = 220 * S, cy = 212 * S + sway * Math.sin(clock * .8 + o.i * 1.6) * 5 + (1 - e) * 90, q = cuboid(A, H, D, th, pi, cx, cy, 14 * z), glow = Math.max(.35 * e, o.n), v = Math.round(26 * glow) + 6, line = Math.round(200 + 55 * glow);
      o.pose = { z, th, pi, cx, cy, D, R: q.R, glow, side };
      o.box.style.opacity = Math.min(1, o.in * 2.5); o.solid.setAttribute('d', q.edge); o.solid.setAttribute('fill', `rgb(${v},${v},${v})`);
      o.lines[0].setAttribute('d', q.edge); o.lines[1].setAttribute('d', q.inner); o.lines[1].style.opacity = q.side; for (const l of o.lines) { l.setAttribute('stroke', `rgb(${line},${line},${line})`); l.setAttribute('stroke-width', 1.8 + glow * .6); }
      o.halo.forEach((l, j) => { l.setAttribute('d', q.edge); l.setAttribute('stroke-width', HALO[j][0] * Math.min(1.4, z)); l.setAttribute('stroke-opacity', HALO[j][1] * glow); });
      const s = o.card.style; s.visibility = q.c > .03 ? 'inherit' : 'hidden'; s.transform = `matrix(${z * q.c},${-z * q.s * q.sp},0,${z * q.cp},${q.tl.x},${q.tl.y})`; s.borderRadius = q.R / z + 'px';
    }
  }
  const tick = (now) => { run = 0; if (!seen || !host.isConnected) return; draw(Math.min(.04, (now - last) / 1000)); last = now; run = requestAnimationFrame(tick); };
  const wake = () => { if (!run && seen) { last = performance.now(); run = requestAnimationFrame(tick); } };
  const io = new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; wake(); }, { root, rootMargin: '0px 0px -12% 0px' }), ro = new ResizeObserver(size); io.observe(row); ro.observe(host); size();
  return { stop() { io.disconnect(); ro.disconnect(); cancelAnimationFrame(run); seen = false; } };
}
