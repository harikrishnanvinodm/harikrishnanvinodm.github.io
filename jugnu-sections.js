// Jugnu: vertical spacing of the five numbered sections. Runs after jugnu-breaks.js.
// The words, sizes, order and left-to-right arrangement are the Figma frame's own (pages.js). Only the gaps are set here, from SPACE in jugnu-space.js.
{
const page = PAGES.jugnu, LEFT = 149.4, LEAD = 39.72, S6 = 40, GAP = SPACE.wide, MD = SPACE.medium, SM = SPACE.small, PAD = GAP / 2;
const size = (l) => (l.c && l.c[0] && l.c[0].tf && l.h === 'ln' ? l.c[0].tf[1] : 0), foot = (l) => l.b[1] + l.b[3], low = (a) => Math.max(...a.map(foot)), top = (a) => Math.min(...a.map((l) => l.b[1]));
const stack = (a, y) => { a.forEach((l, i) => { l.b[1] = y + i * LEAD; }); return y + a.length * LEAD; };        // lines of one paragraph
const shift = (a, d) => a.forEach((l) => { l.b[1] += d; });
const paras = (a) => a.reduce((o, l, i) => { if (!i || l.b[1] - a[i - 1].b[1] > LEAD + 4 || l.b[1] < a[i - 1].b[1]) o.push([]); o.at(-1).push(l); return o; }, []);
const PHONE = { l: 37.5, r: 305, t: 20, b: 599 };                 // where the phone sits inside a 343 x 654.5 picture, whose edges hold a soft shadow

page.segs.forEach((g, at) => {
  if (g.fill || g.s.length < 3 || !g.s[0].l.some((l) => l.h === 'win')) return;                                   // only the numbered sections
  g.s = g.s.map((s) => ({ ...s, b: [...s.b], l: s.l.map((l) => ({ ...l, b: [...l.b], c: l.c && l.c.map((c) => ({ ...c })) })) })); g.p = g.p.map((p) => ({ ...p, b: [...p.b] }));
  const [open, options, final, thanks] = g.s;

  // 1. number, title and introduction go onto the picture break before this section; the page then opens with the sketch and its own text
  const sketch = open.l.find((l) => l.h === 'win'), row = sketch.b[1], [no, title] = open.l.filter((l) => size(l) > 39), words = open.l.filter((l) => size(l) > 33 && size(l) < 34);
  const intro = words.filter((l) => l.b[1] < row - 20), side = words.filter((l) => !intro.includes(l)), cards = open.l.filter((l) => l !== no && l !== title && l !== sketch && !words.includes(l));
  no.c[0].ta = 'left'; no.b[0] = LEFT; title.b[0] = LEFT + 48; no.b[1] = title.b[1] = 64;                // the number starts on the page's left edge
  stack(intro, 64 + title.b[3] + SM); const before = page.segs[at - 1], lead = [no, title, ...intro], name = before.s.at(-1);
  if (before.ink) lead.forEach((l) => { l.c[0].tc = before.ink; });
  name.n = title.c[0].t; name.l = [...name.l, ...lead]; open.l = open.l.filter((l) => !lead.includes(l));
  { const k = (LEFT + 1142 - sketch.b[0]) / sketch.b[2], fit = (l) => { l.b = l.b.map((v) => v * k); if (l.W) { l.W *= k; l.H *= k; l.u = l.u.map((v) => v * k); } (l.c || []).forEach(fit); };          // the sketch ends on the page's right edge
    sketch.b[2] *= k; sketch.b[3] *= k; sketch.r = 12; sketch.c = JSON.parse(JSON.stringify(sketch.c || [])); sketch.c.forEach(fit); if (sketch.W) { sketch.W *= k; sketch.H *= k; } }
  sketch.b[1] = PAD; let y = paras(side).reduce((v, p) => stack(p, v) + SM, PAD) - SM;
  open.l = open.l.filter((l) => !cards.includes(l));                                               // only the statement and the sketch stay: no app parts beside the paper wireframes
  open.b[1] = 0; open.b[3] = Math.max(low([sketch]), y);

  // 2. four options: captions, small gap, wireframes
  const caps = options.l.filter((l) => size(l)), pics = options.l.filter((l) => !size(l)), mark = top(pics.filter((l) => l.e));
  shift(caps, -top(caps)); shift(pics, low(caps) + SM - mark);
  options.b[1] = open.b[3] + GAP; options.b[3] = low(pics.filter((l) => l.e));

  // 3. final screens, with their notes beside them
  const shots = final.l.filter((l) => l.h === 'ph'), notes = final.l.filter((l) => size(l)); shift(final.l, -(shots[0].b[1] + PHONE.t));
  const edgeL = shots[0].b[0] + PHONE.l, edgeR = shots.at(-1).b[0] + PHONE.r, tall = PHONE.b - PHONE.t, left = notes.filter((l) => l.b[0] < edgeL), right = notes.filter((l) => l.b[0] > edgeR);
  if (left.length) { stack(left, 0); stack(right, tall - right.length * LEAD); }                 // text on both sides: one from the top, one to the bottom
  else if (right.length) { const p = paras(right), h = right.length * LEAD + (p.length - 1) * SM; p.reduce((y, q) => stack(q, y) + SM, (tall - h) / 2); }
  right.forEach((l) => { l.b[0] = edgeR + S6; });
  final.b[1] = options.b[1] + options.b[3] + GAP; final.b[3] = tall;
  const end = final.b[1] + tall + PAD; g.p[0].b[3] = end; g.h = end;
  // Material 3: each group sits on its own surface container
  [open, options, final].forEach((s) => { const y = s === open ? PAD : 0, h = s === open ? s.b[3] - PAD : s === options ? s.b[3] : tall; s.l.unshift({ h: 'bl', b: [LEFT - S6, y - S6, 1142 + 2 * S6, h + 2 * S6], css: `background:#fff;border-radius:${(28 / 14.4).toFixed(3)}cqw;--as-is:1` }); });
  if (thanks) { const t = g.p.at(-1); thanks.b[1] += end - t.b[1]; t.b[1] = end; g.h = end + t.b[3] - 1; }
});
}
