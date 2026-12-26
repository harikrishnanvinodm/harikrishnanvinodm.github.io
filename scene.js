// ---- THE WORDS ON THE FIRST SCREEN'S CUBES ----
// text: one entry per line   cube: which cube   size: letter size   face: 'left' or 'right' side of the cube
// shift: moves the words down (or up, below zero)   stair: this cube's staircase swings from one side to the other, so the words show on the side that is clear
// lead: true makes it the brightest label   on: 'wide' = where the whole scene shows, 'slim' = phones, which show fewer cubes. Leave it out for both
const DOMAINS = [
  { text: ['User', 'Experience'], cube: 7, size: 23, face: 'left' },
  { text: ['System', 'Thinking'], cube: 5, size: 18, face: 'left', shift: 40, stair: 1 },
  { text: ['System', 'Thinking'], cube: 5, size: 16.5, face: 'right', shift: 40, stair: 1 },
  { text: ['Product', 'Design'], cube: 11, size: 21, face: 'left', shift: -9, stair: 4, lead: true, on: 'wide' },
  { text: ['Product', 'Design'], cube: 11, size: 18, face: 'left', shift: -23, lead: true, on: 'slim' },
  { text: ['Product', 'Design'], cube: 11, size: 29, face: 'right', stair: 4, lead: true, on: 'wide' },
  { text: ['User Interface'], cube: 16, size: 20, face: 'left', on: 'wide' },
  { text: ['User', 'Interface'], cube: 13, size: 21, face: 'left', shift: 9, on: 'slim' },
];
// How bright things are, from first to last in importance. The headline is pure white, 255. Raise a number to bring that part forward.
// lead and leadCube: the label marked lead, and its cube   main: the blank cube that opens into About   label and labelCube: the other labels   cube: cubes and staircases without words   far: the drifting cubes behind (1 = as drawn)
const TONE = { lead: 222, leadCube: 158, main: 104, label: 138, labelCube: 98, cube: 70, far: .6 };
const grey = (v) => 'rgb(' + [v, v, v].join() + ')';
// The staircase scene from the Paper file, split around the main cube (block 15)
const HERO = 15;
function buildScene({ playing = true, tempo = 1, glow = 1, lineColor = '#999999', background = '#000000', lineWidth = 1.5, drift = 10, seed = 2, variety = 1, roundness = 18 }) {
  const K = 26, C = Math.cos(Math.PI / 6);
  const P = (x, y, z) => [(x - y) * C * K, ((x + y) / 2 - z) * K];
  const n = (v) => Math.round(v * 10) / 10;
  const path = (pts, close) => 'M' + pts.map((p) => n(p[0]) + ' ' + n(p[1])).join('L') + (close ? 'Z' : '');
  const ranges = [[-7.62,1.4,0.58,1.82,0.56,1.79,0.86,3.61],[-9.17,4.62,0.42,1.33,0.42,1.33,0.81,3.44],[-7.71,-9.8,2.26,5.82,2.11,5.46,2.53,10.7],[-2.62,-11.22,2.2,4.29,2.2,4.3,1.37,5.78],[-0.6,-8.77,1.86,4.8,1.84,4.75,1.53,6.44],[8.99,-11.65,2.2,3.6,2.2,4.08,1.62,6.84],[-11.57,-11.16,2.15,3.71,2.15,3.44,2.35,9.92],[2.84,-4.44,3.04,6.23,2.77,6.56,1.77,7.47],[-6.29,-4.43,3.03,5.58,3.12,5.21,2.02,8.53],[-16.44,-2.94,3.18,5.14,2.84,4.56,0.9,3.82],[-11.91,2.47,1.45,3.23,1.93,3.07,2.65,11.17],[12.31,-3.53,2.35,5.84,4,6.51,1.4,5.91],[-4.79,7.44,2.2,4.77,2.2,5.2,1.62,6.84],[0.52,13.16,2.78,4.43,1.68,4.34,1.17,3.84],[-9.25,12.66,1.44,3.31,1.8,2.88,0.73,3.08],[4.81,5.63,8.26,10.53,6.4,8.29,4.07,9.85],[16.7,6.11,2.75,6.97,3.91,6.32,0.57,2.41]];
  // Staircases: from block, steps, drawn after block, first target, second target, first swings left?, start (s)
  const stairs = [[3,6,8,8,7,1,0],[5,7,11,11,7,0,0.5],[6,7,9,9,8,1,0.9],[8,7,15,15,10,0,2],[11,9,16,16,15,0,2.5],[12,5,14,13,14,0,4]];
  const loose = [0, 1], T = 11;
  let state = seed * 7919 + 17;
  const rand = () => { state = (state + 0x6D2B79F5) | 0; let t = Math.imul(state ^ (state >>> 15), 1 | state); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const between = (lo, hi) => { const mid = (lo + hi) / 2; return mid + (rand() - 0.5) * (hi - lo) * variety; };
  const landing = stairs.map(([hub, count, after]) => {
    const [fx, fy] = ranges[hub], pts = [];
    for (let i = 0; i < count; i++) [-1, 1].forEach((side) => { const r = 1.75 + 0.6 * i; pts.push([fx + side * r * C, fy - 1.1 + r / 2 + 0.5 * (i + 1)]); });
    return { after, pts };
  });
  const hides = (b, fx, fy, w, d, h) => landing.some((l) => l.after < b && l.pts.some(([x, y]) => {
    const X = (x - fx) / C, Y = 2 * (y - fy), low = 2 * (y - fy - h), m = 0.6;
    return (X + Y) / 2 > -w - m && (Y - X) / 2 > -d - m && (X + low) / 2 < m && (low - X) / 2 < m && X < w + m && X > -d - m;
  }));
  const blocks = ranges.map(([fx, fy, w0, w1, d0, d1, h0, h1], b) => {
    let w, d, h, tries = 0;
    do { w = between(w0, w1); d = between(d0, d1); h = between(h0, h1); } while (hides(b, fx, fy, w, d, h) && ++tries < 60);
    if (tries >= 60) (globalThis.bad = globalThis.bad || []).push([seed, b]);
    if (b === 5) w = 3.2;   // a little wider, so its words fit
    return [fx - (w - d) * C / 2, fy + h / 2 - (w + d) / 4, w, d, h];
  });
  // The main cube stands to the right, clear of the headline. Its neighbours moved with it so that every staircase still lands on a cube.
  // cube: [right, down] in grid steps
  const MOVE = { 15: [3.7, 0], 16: [4.1, 0], 11: [3, 0.6], 5: [1.5, 0], 7: [0.8, 0.4], 12: [2, -3], 13: [0.8, -2.4], 14: [2.4, -2.6] };
  for (const b in MOVE) { blocks[b][0] += MOVE[b][0]; blocks[b][1] += MOVE[b][1]; }
  stairs[1][1] = 8; stairs[3] = [8, 9, 12, 12, 10, 0, 2]; stairs[5][1] = 6;
  const box = (w, d, h) => {
    const a = w / 2, e = d / 2, b = h / 2;
    const hex = [P(-a, -e, b), P(a, -e, b), P(a, -e, -b), P(a, e, -b), P(-a, e, -b), P(-a, e, b)], top = P(a, e, b);
    const cut = Math.min(roundness, 0.36 * K * Math.min(w, d, h));
    const near = (p, q) => { const f = cut / Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; };
    const bend = (p, c, q) => { const s = near(c, p), t = near(c, q); return { s, t, c, mid: [(s[0] + 2 * c[0] + t[0]) / 4, (s[1] + 2 * c[1] + t[1]) / 4] }; };
    const xy = (p) => n(p[0]) + ' ' + n(p[1]);
    const curve = (k) => xy(k.s) + 'Q' + xy(k.c) + ' ' + xy(k.t);
    const c = hex.map((p, i) => bend(hex[(i + 5) % 6], p, hex[(i + 1) % 6])), front = bend(hex[1], top, hex[5]);
    return 'M' + c.map(curve).join('L') + 'ZM' + xy(c[1].mid) + 'L' + curve(front) + 'L' + xy(c[5].mid) + 'M' + xy(front.mid) + 'L' + xy(c[3].mid);
  };
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const slab = box(1.3, 1.3, 0.5);
  const run = playing ? 'running' : 'paused';
  let css = '', body = '';
  const anim = (id, frames, dur, delay, how) => {
    css += '@keyframes ' + id + '{' + frames + '}.' + id + '{animation:' + id + ' ' + n(dur / tempo) + 's ' + how + ' ' + n(delay / tempo) + 's infinite ' + run + '}';
  };
  const float = (id, size, dur, delay) => anim(id, 'from{transform:translateY(' + n(-size) + 'px)}to{transform:translateY(' + n(size) + 'px)}', dur, delay, 'alternate ease-in-out');
  // Opacity over the cycle: [percent, value] pairs
  const fade = (id, keys, start) => anim(id, keys.map(([p, v]) => n(p) + '%{opacity:' + Math.min(1, v) + '}').join(''), T, start - T, 'linear');
  // Light on a shape: soft halo, bright edges, faintly lit faces
  const light = (id, d, move, face) => '<g class="' + id + '" opacity="0"' + (move || '') + ' fill="none">'
    + [[22, 0.05], [15, 0.07], [9, 0.12], [5, 0.25]].map(([w, o]) => '<path d="' + d + '" stroke-width="' + w + '" stroke-opacity="' + n(o * glow * 100) / 100 + '"/>').join('')
    + '<path d="' + d + '" fill="' + lineColor + '" fill-opacity="' + n(face * glow * 100) / 100 + '" stroke-width="' + (lineWidth + 1) + '"/></g>';

  const flight = ([hub, count, , , , left, start], s) => {
    body += '<g data-push="' + hub + '" class="st' + s + '" stroke="' + grey(TONE.cube) + '">';
    const [bx, by, w, d, h] = blocks[hub], q = hub === 6 ? 2.15 : 2.2;
    const px = (bx + (w - d) * C / 2) * K, py = (by + (w + d) / 4 - h / 2 - q / 2) * K;
    for (let i = count - 1; i >= 0; i--) {
      const at = (t) => {
        const a = (left ? 1 - t : t) * Math.PI / 2, d0 = q / 2 + 0.65, r = d0 + 0.6 * i + 0.43 * d0 * Math.sin(2 * a);
        const p = P(r * Math.cos(a), r * Math.sin(a), -0.5 * (i + 1) - 0.25);
        return 'transform:translate(' + n(px + p[0]) + 'px,' + n(py + p[1]) + 'px)';
      };
      let k = '0%,32%{' + at(0) + '}50%,82%{' + at(1) + '}100%{' + at(0) + '}';
      for (let f = 1; f < 12; f++) k += (32 + 1.5 * f) + '%{' + at(ease(f / 12)) + '}' + (82 + 1.5 * f) + '%{' + at(ease(1 - f / 12)) + '}';
      const id = 's' + s + '_' + i, hit = 4 + 9 * (i + 1) / (count + 1);
      anim(id, k, T, start - T, 'linear');
      const one = [[hit - 1.5, 0], [hit, 1], [hit + 6, 0.35], [hit + 11, 0]];
      fade('g' + id, [[0, 0], ...one, ...one.map(([p, v]) => [p + 50, v]), [100, 0]], start);
      body += '<g class="' + id + '"><path d="' + slab + '"/>' + light('g' + id, slab, '', 0.35) + '</g>';
    }
    // Pulses of energy running down the treads, one path for each side
    [0, 1].forEach((side) => {
      const y = left ? 1 - side : side;
      const pts = [[-0.4, 0], [q / 2, 0]];
      for (let i = 0; i < count; i++) pts.push([q / 2 + 0.6 * i, -0.5 * (i + 1)], [q / 2 + 0.6 * (i + 1) + (i === count - 1 ? 0.7 : 0), -0.5 * (i + 1)]);
      const last = pts[pts.length - 1];
      pts.push([last[0], last[1] - 0.5], [last[0] + 0.5, last[1] - 0.5]);
      const dd = path(pts.map(([r, z]) => { const p = y ? P(0, r, z) : P(r, 0, z); return [px + p[0], py + p[1]]; }));
      const id = 'f' + s + '_' + side, o = side * 50;
      anim(id, '0%,' + (o + 3) + '%{stroke-dashoffset:52;opacity:0}' + (o + 3.1) + '%{stroke-dashoffset:52;opacity:1}' + (o + 21) + '%{stroke-dashoffset:-101;opacity:1}' + (o + 21.1) + '%,100%{stroke-dashoffset:-101;opacity:0}', T, start - T, 'linear');
      body += '<g class="' + id + '" opacity="0" fill="none" stroke-linecap="round" stroke-dasharray="4 12 8 12 14 300">'
        + [[16, 0.12], [9, 0.3], [3.5, 1]].map(([sw, so]) => '<path pathLength="100" d="' + dd + '" stroke-width="' + sw + '" stroke-opacity="' + Math.min(1, so * glow) + '"/>').join('') + '</g>';
    });
    body += '</g>';
  };
  // Words lie flat on a side of the cube, in the same projection as its edges
  const words = (b, x, y) => DOMAINS.map((t, i) => {
    if (t.cube !== b) return '';
    const [, , w, d] = blocks[b], right = t.face === 'right', e = right ? w : d, step = t.size * 1.04; let id = '';
    if (t.stair != null) { id = 'w' + i; fade(id, right ? [[0, 0], [46, 0], [50, 1], [82, 1], [85, 0], [100, 0]] : [[0, 1], [32, 1], [35, 0], [96, 0], [100, 1]], stairs[t.stair][6]); }
    return '<g class="word ' + (t.on || '') + ' ' + id + '" fill="' + grey(t.lead ? TONE.lead : TONE.label) + '" transform="matrix(.866 ' + (right ? -0.5 : 0.5) + ' 0 1 ' + n(x + (right ? 1 : -1) * e * C / 2 * K) + ' ' + n(y + e / 4 * K + (t.shift || 0)) + ')" font-size="' + t.size + '">'
      + t.text.map((v, j) => '<text y="' + n((j - (t.text.length - 1) / 2) * step + t.size * 0.35) + '">' + v + '</text>').join('') + '</g>';
  }).join('');
  let behind = '';
  blocks.forEach(([x, y, w, d, h], b) => {
    const outline = box(w, d, h), move = ' transform="translate(' + n(x * K) + ' ' + n(y * K) + ')"';
    if (b === HERO) { behind = body; body = ''; stairs.forEach((st, s) => { if (st[2] === b) flight(st, s); }); return; }
    let shape = '<path d="' + outline + '"' + move + '/>';
    stairs.forEach(([hub, , , first, second, , start], s) => {
      const id = 'l' + s + '_' + b;
      const give = [[2.5, 1], [20, 0.5], [32, 0.4], [38, 0]], get = [[13, 0], [16, 1], [32, 0.75], [40, 0]];
      let keys = null;
      if (b === hub) keys = [[0, 0], ...give, [50, 0], ...give.map(([p, v]) => [p + 50, v]), [100, 0]];
      else if (b === first) keys = [[0, 0], ...get, [100, 0]];
      else if (b === second) keys = [[0, 0], ...get.map(([p, v]) => [p + 50, v]), [100, 0]];
      if (keys) { fade(id, keys, start); shape += light(id, outline, move, 0.14); }
    });
    shape = '<path class="hit" data-b="' + b + '" d="' + outline + '"' + move + '/><g data-push="' + b + '" stroke="' + grey(DOMAINS.some((t) => t.cube === b && t.lead) ? TONE.leadCube : DOMAINS.some((t) => t.cube === b && t.on !== 'slim') ? TONE.labelCube : TONE.cube) + '">' + shape + words(b, x * K, y * K) + '</g>';
    if (loose.includes(b)) {
      float('b' + b, drift * 1.3, 3 + b * 1.1, -b * 1.7);
      body += '<g class="b' + b + '">' + shape + '</g>';
    } else body += shape;
    stairs.forEach((st, s) => { if (st[2] === b) flight(st, s); });
  });
  return { css, behind, front: body, hero: blocks[HERO], heroWords: words(HERO, 0, 0), blocks };
}

// Drifting cuboids behind the scene
function buildDrift({ seed = 2, count = 34, stretch = 3, roundness = 18, drift = 26 } = {}) {
  const C = Math.cos(Math.PI / 6), n = (v) => Math.round(v * 100) / 100, xy = (p) => n(p[0]) + ' ' + n(p[1]);
  let state = seed * 104729 + 31;
  const rand = () => { state = (state + 0x6D2B79F5) | 0; let t = Math.imul(state ^ (state >>> 15), 1 | state); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const vary = (f) => Math.pow(f, (rand() + rand() - 1) * 1.3), list = [];
  for (let i = 0; i < count; i++) {
    let spot = null, room = -1;
    for (let k = 0; k < 5; k++) { const x = 15 + 1410 * rand(), y = 45 + 810 * rand(), gap = list.reduce((m, b) => Math.min(m, Math.hypot(b.x - x, (b.y - y) * 0.7)), 1e9); if (gap > room) { room = gap; spot = { x, y }; } }
    const near = Math.pow(rand(), 1.6), size = 11 + 35 * near;
    list.push({ ...spot, near, w: size * vary(2.2), d: size * vary(2.2), h: size * stretch * vary(2.6), dur: 3.4 + rand() * 3.6, delay: rand() * 14 });
  }
  list.sort((a, b) => a.near - b.near);
  const box = (w, d, h) => {
    const P = (a, b, c) => [(a - b) * C / 2, (a + b) / 4 - c / 2];
    const hex = [P(-w, -d, h), P(w, -d, h), P(w, -d, -h), P(w, d, -h), P(-w, d, -h), P(-w, d, h)], cut = Math.min(roundness, 0.36 * Math.min(w, d, h));
    const near = (p, q) => { const f = cut / Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; };
    const bend = (p, c, q) => { const s = near(c, p), t = near(c, q); return { path: xy(s) + 'Q' + xy(c) + ' ' + xy(t), mid: xy([(s[0] + 2 * c[0] + t[0]) / 4, (s[1] + 2 * c[1] + t[1]) / 4]) }; };
    const c = hex.map((p, i) => bend(hex[(i + 5) % 6], p, hex[(i + 1) % 6])), f = bend(hex[1], P(w, d, h), hex[5]);
    return 'M' + c.map((k) => k.path).join('L') + 'ZM' + c[1].mid + 'L' + f.path + 'L' + c[5].mid + 'M' + f.mid + 'L' + c[3].mid;
  };
  let css = '', body = '';
  list.forEach((b, i) => {
    const m = drift * (0.45 + 0.55 * b.near);
    css += '@keyframes c' + i + '{from{transform:translateY(' + n(-m) + 'px)}to{transform:translateY(' + n(m) + 'px)}}.c' + i + '{animation:c' + i + ' ' + n(b.dur) + 's ease-in-out ' + n(-b.delay) + 's infinite alternate}';
    const d = box(b.w, b.d, b.h);
    body += '<g transform="translate(' + xy([b.x, b.y]) + ')"><g class="c' + i + '"><path class="hit" data-b="f' + i + '" d="' + d + '"/><path data-push="f' + i + '" d="' + d + '" stroke-opacity="' + n(0.6 * (0.45 + 0.55 * b.near)) + '" stroke-width="' + n(0.9 + 0.5 * b.near) + '"/></g></g>';
  });
  return { css, body };
}
