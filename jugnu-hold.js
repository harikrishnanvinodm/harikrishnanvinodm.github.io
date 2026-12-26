// Jugnu: every page of the project holds still for a short scroll before the next one arrives (desktop only; see .pause-page in ui.css). Loads last of the jugnu files.
// Long sections are first cut into single pages, half way between two groups, so each group gets its own stop.
{
const page = PAGES.jugnu, segs = [], where = [];                 // where[i]: the new pages an old section became, as [index, top]
const FULL = 'left:0;top:0;width:100%;height:100%', cu = (v) => (v / 14.4).toFixed(3) + 'cqw';
// title screen: Hari's blurred hills from the Figma file (87:934), under a white sky
page.segs[0].s.unshift({ n: 'Blurred hills', cls: 'cover', b: [0, 0, 1440, 917], l: [{ h: 'fd', b: [0, 0, 1440, 700], f: 'jugnu-in-hills.webp', W: 1440, H: 917, u: [0, 0], fit: '50% 0%', m: 'linear-gradient(#0000,#000 26%)', css: 'left:0;width:100%;top:20%;height:80%' }] });
// labels under the Jugnu title
{ const flow = 'position:relative;left:auto;top:auto;width:auto;height:auto;';
page.segs[0].s.at(-1).l.push({ h: 'bl', b: [787.4, 466, 570, 40], css: `display:flex;gap:${cu(8)}`, c: ['Generative UI', 'Design system', '1 week', 'UX Case study'].map((x) => ({ b: [0, 0, 0, 0], x, css: `${flow}flex:none;height:${cu(40)};padding:0 ${cu(16)};border-radius:9em;background:#dbd0ea;color:#191919;font:600 ${cu(16)}/${cu(40)} Inter,system-ui,sans-serif;white-space:nowrap` })) }); }
// every section break has a gradient over the whole picture, deep at the top and clear at the foot; its words sit in the top half of it
const TINT = ['#2b1173', '#17131f', '#2a1650', '#0b1a2b', '#0a1222'];
page.segs.filter((g) => g.fill && !g.s.some((s) => s.l.some((l) => /persona/.test(l.x || '')))).forEach((g, n) => {
  const name = g.s.at(-1), px = (l) => l.c[0].tf?.[1] ?? l.b[3] / 1.25, lines = name.l.filter((l) => l.h === 'ln'), no = lines.length && /^\d\.$/.test(lines[0].c[0].t || '') ? lines.shift() : null;
  if (no) lines[0].c[0].t = no.c[0].t + ' ' + lines[0].c[0].t;
  const tall = lines.reduce((v, l) => v + px(l) * 1.2, SPACE.small); let y = -tall / 2;
  lines.forEach((l, i) => { l.b = [0, 195 + y, 1440, l.b[3]]; l.css = `top:calc(24% + ${cu(y)})`; const c = l.c[0]; c.b = [0, 0, 1440, c.b[3]]; c.ta = 'center'; if (c.css) c.css += ';text-align:center'; y += px(l) * 1.2 + (i ? 0 : SPACE.small); });
  lines.forEach((l) => { l.c[0].tc = '#fff'; });
  const c = TINT[n];
  name.l = [{ h: 'fd', b: [0, 100, 1440, 400], css: `${FULL};background:linear-gradient(${c}f5,${c}e0 26%,${c}b0 40%,${c}40 58%,${c}00 80%)` }, ...name.l.filter((l) => l.h !== 'ln' && !(l.css || '').startsWith('left:0;top:0;width:100%;height:100%;background')), ...lines];
});
// the three travellers: title and quote sit half way down, on the left of the photo
page.segs.filter((g) => g.fill && g.s.some((s) => s.l.some((l) => /persona/.test(l.x || '')))).forEach((g) => {
  const lines = g.s.at(-1).l.filter((l) => l.h === 'ln'), top = lines[0].b[1], last = lines.at(-1).b, mid = (top + last[1] + last[3]) / 2;
  lines.forEach((l) => { const y = l.b[1] - mid; l.b = [l.b[0], 405 + y, l.b[2], l.b[3]]; l.css = `top:calc(50% + ${cu(y)})`; });
});
page.stay = '30vh';                                             // how far you scroll while a page stays fixed
page.segs.forEach((g, i) => {
  const s = [...g.s].sort((a, b) => a.b[1] - b.b[1]), cuts = [0];
  if (!g.fill && !g.walk && !g.maps && !g.fold && g.p.every((p) => p.g)) for (let k = 1; k < s.length; k++) { const end = Math.max(...s.slice(0, k).map((q) => q.b[1] + q.b[3])); if (s[k].b[1] >= end - 1) cuts.push((end + s[k].b[1]) / 2); }
  where[i] = cuts.map((y, k) => [segs.length + k, y]); if (cuts.length === 1) { segs.push(g); return; }
  cuts.forEach((y, k) => { const z = cuts[k + 1] ?? g.h, inside = (b) => b[1] + b[3] / 2 >= y && b[1] + b[3] / 2 < z;
    segs.push({ ...g, h: z - y, p: g.p.filter((p) => p.b[1] < z - 1 && p.b[1] + p.b[3] > y + 1).map((p) => { const a = Math.max(p.b[1], y), e = Math.min(p.b[1] + p.b[3], z); return { ...p, b: [0, a - y, 1440, e - a + 1] }; }), s: s.filter((q) => inside(q.b)).map((q) => ({ ...q, b: [q.b[0], q.b[1] - y, q.b[2], q.b[3]] })) }); });
});
page.nav = page.nav.map(([label, i, y, dot]) => { const [k, top] = where[i].findLast((w) => w[1] <= y + 1); return [label, k, Math.max(0, y - top), dot]; });
page.segs = segs;
}
