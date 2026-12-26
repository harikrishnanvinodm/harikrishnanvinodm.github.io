// Jugnu: Material 3 shape and elevation for every page of the project. Loads after all other jugnu files and leaves fonts and colours alone.
// Corners: 28 for large surfaces and pictures, 12 for cards, 16 for messages, 8 for chips and thumbnails, full for buttons. Add --as-is:1 to a style to keep its own corner.
{
const page = PAGES.jugnu, cu = (v) => (v / 14.4).toFixed(3) + 'cqw'; page.m3 = 1;
const LEVEL = { 1: `0 ${cu(1)} ${cu(2)} #0000004d,0 ${cu(1)} ${cu(3)} ${cu(1)} #00000026`, 3: `0 ${cu(1)} ${cu(3)} #0000004d,0 ${cu(4)} ${cu(8)} ${cu(3)} #00000026` };
const corner = (v) => (v >= 33 ? 28 : v >= 20 ? 12 : v > 16 ? 16 : v);
const walk = (l) => {
  if (l.r) l.r = l.alt && l.r > 25 ? 28 : corner(l.r); if (l.o) { delete l.o; l.css = (l.css || '') + ';box-shadow:' + LEVEL[3]; }
  if (l.css && !l.css.includes('--as-is')) l.css = l.css.replace(/border-radius:([\d.]+)cqw(?=[;`]|$)/g, (m, v) => `border-radius:${cu(corner(v * 14.4))}`).replace(/box-shadow:0 [\d.]+cqw [\d.]+cqw #5b28b84d/, 'box-shadow:' + LEVEL[1]);
  if (l.x === 'Proto-persona, illustrative') l.css = l.css.replace('border-radius:9em', 'border-radius:' + cu(8));
  (l.c || []).forEach(walk);
};
new Set(page.segs.flatMap((g) => (g.s || []).flatMap((s) => s.l))).forEach(walk);
}
