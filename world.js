// The cube scene after the About screen, as real 3D, so the camera can swing round it.
// Units: 1 = one grid step. Axes match cuboid(): a = along the main cube's front, y = up, z = out of its front.
// The arrangement was searched for by computer: no two blocks touch, nothing stands in front of the About
// screen while the camera turns, and blocks stay apart on screen. X, Y, d = place on screen (right, down, towards us).
// Each trio is a tower (hub) with two lower blocks, a and b, spaced around it (n sets the distance). The main cube is b of the first trio.
const TRIOS = [
  {hub: [4.35, 5.45, 3.65], n: 8, a: [5.43, 1.77, 4.74], b: [8.67, 6.08, 6.62], ja: -0.57, jb: 0.53, X: 22.15, Y: 38.08, d: 26.47},
  {hub: [3.78, 5.32, 3.21], n: 8, a: [4.91, 1.48, 5.96], b: [4.75, 5.28, 5.09], ja: -0.42, jb: 0.28, X: -16.91, Y: 1.68, d: -18.00},
  {hub: [3.77, 6.0, 4.26], n: 9, a: [4.91, 1.62, 5.83], b: [4.0, 1.67, 4.67], ja: 0.41, jb: -0.21, X: 13.2, Y: 3.3, d: -12.87},
];
const SINGLES = [
  {dim: [5.3, 3.39, 6.07], X: -14.77, Y: -12.41, d: 18.00},
  {dim: [4.94, 5.34, 3.28], X: -10.41, Y: -5.76, d: 2.58},
  {dim: [3.3, 6.82, 3.47], X: -3.06, Y: -12.33, d: 14.68},
  {dim: [3.2, 5.6, 4.65], X: 13.68, Y: -11.8, d: 15.95},
  {dim: [4.49, 5.97, 3.65], X: -21.27, Y: -5.21, d: -8.89},
];
function buildWorld() {
  const Q = 2.2, th = -Math.PI / 4, pi = Math.atan(Math.SQRT1_2), c = Math.cos(th), s = Math.sin(th), sp = Math.sin(pi), cp = Math.cos(pi);
  let shaped = 1e-3, tall = 0; // on phones the main cube is taller, so everything above and below it moves out by the difference
  const place = ({ X, Y: Y0, d }) => { const Y = Y0 + Math.sign(Y0) * tall; const V = Y * sp + d * cp; return [X * c - V * s, -Y * cp + d * sp, X * s + V * c]; };
  const add = (p, q) => p.map((v, i) => v + q[i]);
  const list = [], trios = [], block = (dim, group) => { const b = { id: list.length, dim, pos: [0, 0, 0], group, n: 0, v: 0, dx: 0, dy: 0 }; list.push(b); return b; };
  const hero = block([1, 1, 1], 0);
  TRIOS.forEach((t, k) => trios.push({ t, hub: block(t.hub, k), a: block(t.a, k), b: k ? block(t.b, k) : hero }));
  SINGLES.forEach((t, k) => { block(t.dim, 10 + k).t = t; });
  // The main cube takes the shape of the About screen, so the first trio is placed against its real size
  function fit(dim) {
    hero.dim = dim; tall = Math.max(0, dim[1] - 6.1) / 2;
    for (const b of list) if (b.t) b.pos = place(b.t);
    trios.forEach(({ t, hub, a, b }, k) => {
      const [A, H, D] = hub.dim, L = [A / 2 - Q / 2, H / 2, D / 2 - Q / 2], r = Q / 2 + 0.65 + 0.6 * (t.n - 1) - 0.8, top = L[1] - 0.5 * (t.n + 1);
      const pa = [L[0] + r + a.dim[0] / 2, top - a.dim[1] / 2, L[2] + t.ja * (a.dim[2] / 2 - 0.8)], pb = [L[0] + t.jb * (b.dim[0] / 2 - 0.8), top - b.dim[1] / 2, L[2] + r + b.dim[2] / 2];
      hub.pos = k ? place(t) : pb.map((v) => -v); a.pos = add(hub.pos, pa); b.pos = add(hub.pos, pb);
    });
    if (Math.abs(dim[0] / shaped - 1) > 0.04) { shaped = dim[0]; scatter(); } // not on every small resize
  }
  // ---- small wandering cubes ----
  // Each gets a random size, place, spin and way of moving. A place is only accepted if its whole path stays clear of the
  // other cubes and never passes in front of the About screen while the camera turns.
  const small = Array.from({ length: 42 }, (_, i) => { const b = block([1, 1, 1], 100 + i); b.small = true; return b; });
  function scatter() {
    let seed = 20261222; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }, rr = (a, b) => a + (b - a) * rnd();
    const big = list.filter((b) => !b.small), done = [];
    const eye = (p, k) => { const t = th * k, f = pi * Math.min(1, k), c1 = Math.cos(t), s1 = Math.sin(t), V = -p[0] * s1 + p[2] * c1; return [p[0] * c1 + p[2] * s1, V * Math.sin(f) - p[1] * Math.cos(f), V * Math.cos(f) + p[1] * Math.sin(f)]; };
    const shape = big.map((b) => { const e = eye(b.pos, 1), [A, H, D] = b.dim; return [e[0], e[1], (A + D) * 0.36, (A + D) * 0.21 + H * 0.41]; });
    for (const b of small) {
      const k = rnd(), u = k < 0.5 ? rr(0.35, 0.75) : k < 0.85 ? rr(0.75, 1.25) : rr(1.25, 1.8), tall = rnd() < 0.35 ? rr(1.5, 2.6) : rr(0.6, 1.2);
      b.real = [u * rr(0.8, 1.25), u * tall, u * rr(0.8, 1.25)]; const r = Math.hypot(...b.real) / 2; b.dim = [2 * r, 2 * r, 2 * r];
      let best = null;
      for (let n = 0; n < 320 && (!best || best.bad > 0); n++) {
        const kind = rnd(), m = { way: kind < 0.4 ? 0 : kind < 0.65 ? 1 : kind < 0.85 ? 2 : 3, amp: [rr(0.3, 1.5), rr(0.4, 1.9), rr(0.3, 1.5)], f: [rr(0.12, 0.42), rr(0.15, 0.5), rr(0.1, 0.38)], o: [rr(0, 6.3), rr(0, 6.3), rr(0, 6.3)], spin: rr(-0.5, 0.5), tip: rr(0.05, 0.3), glow: rnd() < 0.4 ? rr(0.25, 0.6) : 0 };
        m.home = place({ X: rr(-25, 21), Y: rr(-15, 12), d: rr(-13, 13) });
        const reach = r + Math.hypot(...m.amp) * 0.8, path = Array.from({ length: 26 }, (_, j) => walk(m, j * 1.93)), here = eye(m.home, 1); let bad = 0, no = false;
        for (const o of done) { const gap = Math.hypot(here[0] - o.here[0], here[1] - o.here[1]) - (reach + o.reach) * 0.75; if (gap < 0.8) bad += Math.min(20, 6 * (0.8 - gap)); } // keep them apart on screen too
        for (const o of done) if (Math.hypot(...m.home.map((v, j) => v - o.m.home[j])) < reach + o.reach) { no = true; break; }
        for (const p of path) {
          if (no) break;
          for (const g of big) if (p.every((v, j) => Math.abs(v - g.pos[j]) < g.dim[j] / 2 + r + 0.45)) { no = true; break; }
          for (let j = 0; j <= 13 && !no; j++) { const e = eye(p, j / 10), t = Math.abs(th * j / 10), [A, H, D] = hero.dim; if (e[2] > -D && Math.abs(e[0]) < (A * Math.cos(t) + D * Math.sin(t)) / 2 + r && Math.abs(e[1]) < (H + (A + D) * 0.5 * Math.min(1, j / 10)) / 2 + r) no = true; }
          const e = eye(p, 1); for (const s1 of shape) if (Math.abs(e[0] - s1[0]) < s1[2] + r && Math.abs(e[1] - s1[1]) < s1[3] + r) bad++;
        }
        if (!no && (!best || bad < best.bad)) best = { m, bad, reach, here };
      }
      b.m = best && best.m; if (best) done.push(best);
    }
  }
  // Four ways of moving: wander, circle, rise and sink, or rest and then glide to a new spot
  function walk(m, sec) {
    const [x, y, z] = m.home, [a, h, d] = m.amp, w = (i, k = 1) => Math.sin(sec * m.f[i] * k + m.o[i]);
    if (m.way === 0) return [x + a * (0.7 * w(0) + 0.3 * w(1, 1.7)), y + h * (0.7 * w(1) + 0.3 * w(2, 2.1)), z + d * (0.7 * w(2) + 0.3 * w(0, 1.6))];
    if (m.way === 1) { const t = sec * m.f[0] * 1.5 + m.o[0]; return [x + a * Math.cos(t), y + 0.35 * h * w(1), z + a * Math.sin(t)]; }
    if (m.way === 2) return [x + 0.2 * a * w(0), y + h * w(1, 0.9), z + 0.2 * d * w(2)];
    const hop = (i) => { const v = w(i, 0.8) * 2.6; return Math.max(-1, Math.min(1, v)) * (1.5 - 0.5 * Math.max(-1, Math.min(1, v)) ** 2); };
    return [x + a * hop(0), y + 0.6 * h * hop(1), z + 0.6 * d * hop(2)];
  }
  // Every block floats gently on its own. There are no staircases on this side of the scene.
  function boxes(sec) {
    for (const b of small) {
      const m = b.m; if (!m) continue; b.pos = walk(m, sec); b.y = b.pos[1]; b.turn = m.o[0] + sec * m.spin; b.tip = m.tip * Math.sin(sec * m.f[1] + m.o[2]);
      b.light = m.glow * Math.max(0, Math.sin(sec * m.f[2] * 2 + m.o[1])) ** 6;
    }
    for (const b of list) { if (b.small) continue; b.light = 0; b.y = b.pos[1] + (b === hero ? 0 : 0.3 * Math.sin(sec * 0.9 + b.id * 1.7)); }
    return list.filter((b) => !b.small || b.m);
  }
  // Back-to-front order for upright boxes seen along `view`
  function order(all, th, pi) {
    const c = Math.cos(th), s = Math.sin(th), sp = Math.sin(pi), cp = Math.cos(pi), view = [-s * cp, sp, c * cp];
    // Extent of each box on screen: only boxes that meet there need an order, and ordering the rest can cause contradictions
    const span = all.map((b) => { const [A, H, D] = b.dim, x = b.pos[0] * c + b.pos[2] * s, y = (-b.pos[0] * s + b.pos[2] * c) * sp - b.y * cp, w = (Math.abs(A * c) + Math.abs(D * s)) / 2, h = ((Math.abs(A * s) + Math.abs(D * c)) * Math.abs(sp) + H * cp) / 2; return [x, y, w, h]; });
    const apart = (i, j) => Math.abs(span[i][0] - span[j][0]) > span[i][2] + span[j][2] + 0.4 || Math.abs(span[i][1] - span[j][1]) > span[i][3] + span[j][3] + 0.4;
    const n = all.length, deep = all.map((b) => b.pos[0] * view[0] + b.y * view[1] + b.pos[2] * view[2]), under = all.map(() => []);
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) {
      if (apart(i, j)) continue;
      const A = all[i], B = all[j], gap = [[A.pos[0] - B.pos[0], 0], [A.y - B.y, 1], [A.pos[2] - B.pos[2], 2]];
      let best = 0, vote = 0;
      for (const [d, k] of gap) { const room = Math.abs(d) - (A.dim[k] + B.dim[k]) / 2, w = room > -0.02 ? Math.abs(view[k]) * (room + 0.1) : 0; if (w > best) { best = w; vote = Math.sign(d) * Math.sign(view[k]); } }
      if (!vote) vote = Math.sign(deep[i] - deep[j]) || 1;
      if (vote > 0) under[i].push(j); else under[j].push(i);
    }
    const seen = new Uint8Array(n), res = [], go = (i) => { if (seen[i]) return; seen[i] = 1; for (const j of under[i]) go(j); res.push(all[i]); };
    [...all.keys()].sort((p, q) => deep[p] - deep[q]).forEach(go); return res;
  }
  return { list, boxes, order, fit, hero };
}
// The first four are industrial design and sit above the title, the next four are digital products and sit below it.
// The rest join as the page scrolls on. In that scroll physical products run down the left side, 'digital' ones down the right.
const PROJECTS = [
  ['Nuvo', 'Smart Induction Cooktop', 'nuvo', '', "Designed a smart induction cooktop for everyday cooking in Indian homes. Led product design across user research, form development, foam models and the user interface, resulting in a final design concept presented at Future Factory.", "A cooktop that helps you curate each meal", ["Graduation project", "Product design", "Interface design"]], ['Elara', 'Mini Massager for neck pain', 'elara', '', "Designed a portable mini massager for working professionals with neck pain. Led product design across research, ideation, CAD and 3D printing, resulting in a functional prototype.", "Easy flowing relief for a stiff neck", ["Classroom project", "Product design", "User research"]], ['SeeDe', 'Spice harvesting ladder', 'seede', '', "Designed an aluminium ladder for workers who harvest pepper. Led product design across field research, problem mapping, sketching and material research, resulting in a final design with CAD drawings and renders.", "A safer ladder for harvesting pepper", ["Field research", "Product design", "Safety"]], ['Sketchreel', 'Product sketching', 'sketchreel', '', "Created a collection of sketches for exploring and communicating product ideas. Led visual development across line sketches, product studies and digital sketching, resulting in a finished sketch reel.", "Product sketching, by line and by stylus", ["Line sketches", "Product study", "Digital sketching"]],
  ['Metaphora', 'System Design', 'metaphora', 'digital', "Designed a civic app for the people and planners of Ahmedabad to raise and prioritise city issues. Led service design across citizen stories, problem mapping and a design system, resulting in an interactive app prototype.", "A quantum urban future", ["8 weeks", "Service design", "Design for social impact", "Design thinking"]], ['Song Radar', 'Music app Redesign', 'songradar', 'digital', "Designed a music discovery feature for listeners who know the mood they want, not the song title. Led UX design across user personas, problem analysis and micro interactions, resulting in a prototype walkthrough in 1 week.", "Stop searching, start discovering", ["1 week", "Micro interaction", "User experience", "Emotional design"]], ['Jugnu', 'Travel app with an AI helper', 'jugnu', 'digital', "Designed a travel app for people who find trip ideas on social media. Led UX design across user journeys, wireframes, generative UI and a design system, resulting in an interactive prototype in 1 week.", "Hi, I am Jugnu, let’s travel together", ["1 week", "UX case study", "Generative UI", "Design system"]], ['Medical Dashboard', 'In progress', 'medical', 'digital', "Designing a digital dashboard for medical information. The project is in progress, and its deliverables and results will be added on completion.", "A digital dashboard for medical information", ["In progress", "Dashboard design"]],
  ['Morf', 'Form study and development', 'morf', '', "Designed a watering can for potted plants, with a form inspired by living things. Led form development across elegance, zoomorphism and volume studies, resulting in a final form model and a refined product form.", "Giving life to form, inspired from the living", ["Form study", "Zoomorphism", "Product form"]], ['Render', 'CAD modeling and rendering', 'render', '', "Created 3D product concepts, including a lounge chair inspired by a hibiscus leaf. Led CAD modelling and rendering across Rhino and Keyshot, resulting in a set of realistic product renders.", "Products in pixels", ["CAD modelling", "Rhino", "Keyshot"]]];
