// Jugnu: a full-screen visual break before each of the five sections. Runs after jugnu-research.js.
// Photos: Unsplash, free to use under the Unsplash License. Chat screens: drawn for this page, not taken from any real service.
{
const page = PAGES.jugnu, cu = (v) => (v / 14.4).toFixed(3) + 'cqw', P = 'jugnu-in-';
const pic = (name, b, r, alt, h = 'ph', extra = {}) => ({ h, b, r, f: P + name + '.webp', W: b[2], H: b[3], u: [0, 0], alt, ...extra });
// every break is one screen tall (seg.fill in projects.js). H is only the height of the drawing board, and the height used on phones
// The section's number, title and introduction are moved onto the break by jugnu-sections.js: ink is their colour, and jugnu-hold.js centres them on it.
const H = 810, TOP = 295, LEFT = 149.4, WIDE = 1142, under = `top:${cu(TOP)};height:auto;bottom:0`, ALL = 'left:0;top:0;width:100%;height:100%';
const cover = (name, alt, css = ALL, b = [0, 0, 1440, H], fit = '50%') => ({ h: 'win', k: 1, b, css, c: [{ ...pic(name, b, 0, alt), h: undefined, s: 1.07, fit, css: ALL }] });
// the credit sits at the foot, but arrives with the pictures: its b is only used for timing
const credit = (text) => ({ h: 'fd', b: [LEFT, 500, WIDE, 24], x: text, css: `font:500 ${cu(15.5)}/1.5 Inter,system-ui,sans-serif;color:#fff;text-shadow:0 0 .5cqw #000b,0 0 .15cqw #000;top:auto;bottom:${cu(30)};height:auto` });
const shade = (g) => ({ h: 'fd', b: [0, 0, 1440, 300], css: `${ALL};background:${g}` });          // keeps the words readable on a photo
// on a short window the pictures run off the bottom, so the credit gets its own ground
const foot = (c) => ({ h: 'fd', b: [0, 300, 1440, 80], css: `left:0;width:100%;top:auto;bottom:0;height:${cu(84)};background:linear-gradient(#0000,${c} 55%)` });
const row = (n, i) => { const w = (WIDE - (n - 1) * 24) / n; return [LEFT + i * (w + 24), w]; };
const REELS = ['A man films with his phone on the steps of a red stone ghat in Varanasi', 'A woman photographs a hazy Himalayan valley', 'A phone frames a lit tomb and its reflection in Delhi', 'A man photographs a red sandstone gateway in Agra', 'A couple take a selfie above misty hills'];
const BREAKS = [
  { n: 'Travel moments filmed for social media across India', cls: 'fit', tall: 404, bg: 'linear-gradient(115deg,#7c3ed5,#5b28b8 65%,#4b43bd)', ink: '#fff', l: REELS.map((alt, i) => { const [x, w] = row(5, i); return pic('reel-' + (i + 1), [x, i % 2 ? 0 : 32, w, w * 16 / 9], 26, alt, 'ph', { o: [14, 34] }); }),
    top: [foot('#4a22a0'), credit('Photos: Aman Singh, Akash Dey, Perfect Click, Vikas Rohilla and Ajmal Ellickan on Unsplash')] },
  { n: 'Text-heavy travel chatbots', cls: 'fit', tall: 416, bg: '#26242c', ink: '#fff', l: [0, 1, 2, 3].map((i) => { const [x, w] = row(4, i); return pic('bot-' + (i + 1), [x, i % 2 ? 24 : 0, w, 392], 26, 'Illustration of a travel chatbot filled with long text replies', 'ph', { H: w * 744 / 360, m: 'linear-gradient(#000 72%,#0000)' }); }),
    under: [cover('palace', 'The City Palace in Udaipur, seen from Lake Pichola'), shade('linear-gradient(#17131fe0,#17131fcc 55%,#17131fd9)')], top: [foot('#17131f'), credit('Background: Jainam Mehta on Unsplash. Illustrated examples of typical travel chatbots')] },
  { n: 'Travelling alone, as a couple or with friends', cls: 'cover', bg: '#e7e3ed', l: [
cover('solo', 'A traveller with a backpack and camera in an old Indian street', 'left:0;width:26%;' + under, [0, TOP, 374, H - TOP], '35% 20%'), cover('couple', 'An Indian couple walk hand in hand along a hill road', 'left:26%;width:26%;' + under, [374, TOP, 374, H - TOP], '36% 60%'), cover('friends', 'Three friends with their arms around each other look out over a lake', 'left:52%;width:48%;' + under, [748, TOP, 692, H - TOP], '50% 55%')],
    top: [foot('#0009'), credit('Photos: Aejaz Memon, Raju Kumar and Its me Pravin on Unsplash')] },
  { n: 'A road that splits in two in Ladakh', cls: 'cover', bg: '#1b2a38', ink: '#fff', l: [cover('paths', 'A mountain road in Ladakh splits into two routes', ALL, [0, 0, 1440, H], '50% 70%')],
    top: [shade(`linear-gradient(#0b1a2bd9,#0b1a2bb8 ${cu(190)},#0b1a2b00 ${cu(330)})`), foot('#0009'), credit('Photo: Nomad Bikers on Unsplash, Ladakh')] },
  { n: 'Far from any signal in the Himalaya', cls: 'cover', bg: '#0d1526', ink: '#fff', l: [cover('remote', 'A trekker with a backpack looks out from Chandrashila peak in Uttarakhand', ALL, [0, 0, 1440, H], '50% 0%')],
    top: [shade(`linear-gradient(#0a1222d9,#0a1222b8 ${cu(190)},#0a122200 ${cu(400)})`), foot('#0009'), credit('Photo: Gaurav K on Unsplash, Chandrashila, Uttarakhand')] }];

// ---- personas: a photo of the type of traveller, with the title and quote on it. The people are stock photo models, not research participants ----
const WHO = [
  { f: 'wander', alt: 'A smiling young woman with a camera in a busy, colourful market', by: 'Anurag Jamwal', at: '0% 50%', bg: '#1a0f0c', shade: 'linear-gradient(90deg,#120806d9,#120806b3 30%,#12080600 52%)', say: ['“I saved this place', 'from a reel. How do I', 'actually get there?”'] },
  { f: 'retired', alt: 'A South Indian couple stand together in a park, he in sunglasses and a white shirt, she in an embroidered green kurta', by: 'Sundararaman Sankran', at: '0% 20%', bg: '#1f1c10', shade: 'linear-gradient(90deg,#14120ad9,#14120aa6 34%,#14120a00 58%)', say: ['“We finally have the time.', 'We just don’t want surprises.”'] },
  { f: 'busy', alt: 'A smiling young man holds the handrail on a crowded Delhi metro train', by: 'Sanket Mishra', at: '50%', bg: '#221d2b', shade: 'linear-gradient(90deg,#1a1524e0,#1a1524c2 36%,#1a152400 62%)', say: ['“If planning takes longer', 'than the trip, I won’t go.”'] }];
const words = (x, y, px, hd) => ({ h: 'ln', k: 1, b: [LEFT, y, 760, px * 1.25], c: [{ b: [0, 0, 760, px * 1.2], x, hd, css: `font:600 ${cu(px)}/1.2 Inter,system-ui,sans-serif;color:#fff;letter-spacing:-.01em;white-space:nowrap` }] });
page.segs = page.segs.map((g) => { if (g.who === undefined) return g; const w = WHO[g.who];
  return { h: H, fill: 1, p: [{ g: w.bg, b: [0, 0, 1440, H] }], s: [{ n: w.alt, cls: 'cover', b: [0, 0, 1440, H], l: [cover(w.f, w.alt, ALL, [0, 0, 1440, H], w.at)] },
    { n: g.title, cls: 'cover', b: [0, 0, 1440, H], l: [shade(w.shade), credit(`Photo: ${w.by} on Unsplash`), words(g.title, 64, 39.72, 2), ...w.say.map((x, i) => words(x, 64 + 49.7 + SPACE.small + i * 39.72, 33.1)),
      { h: 'bl', b: [LEFT + WIDE - 251.4, 500, 251.4, 40], x: 'Proto-persona, illustrative', css: `top:auto;bottom:${cu(24)};background:#ffffffe6;border-radius:9em;font:600 ${cu(16.5)}/${cu(40)} Inter,system-ui,sans-serif;color:#3d3a44;text-align:center` }] }] }; });

const rest = page.segs.pop(), first = page.segs.length, starts = page.nav.filter((m) => m[1] === first).slice(0, 5).map((m) => m[2]);
const end = (i) => starts[i + 1] ?? rest.h, move = (l, y) => ({ ...l, b: [l.b[0], l.b[1] - y, l.b[2], l.b[3]] });
starts.forEach((y, i) => {
  const k = BREAKS[i], y2 = end(i);
  page.segs.push({ h: H, fill: 1, p: [{ g: k.bg, b: [0, 0, 1440, H] }], ink: k.ink, s: [...(k.under ? [{ n: 'Background', cls: 'cover', b: [0, 0, 1440, H], l: k.under }] : []), { n: k.n, cls: k.cls, b: [0, 0, 1440, k.tall || H], l: k.l }, { n: 'Title', cls: 'cover', b: [0, 0, 1440, H], l: k.top }] });
  page.segs.push({ h: y2 - y,
    p: rest.p.filter((p) => p.b[1] < y2 - 1 && p.b[1] + p.b[3] > y + 1).map((p) => { const a = Math.max(p.b[1], y), z = Math.min(p.b[1] + p.b[3], y2); return { ...p, b: [0, a - y, 1440, z - a + 1] }; }),
    s: rest.s.filter((s) => s.b[1] >= y - 1 && s.b[1] < y2 - 1).map((s) => move(s, y)) });
});
// the side dots open each section at its break; "Thank you" sits inside the last part
page.nav = page.nav.map((m) => { if (m[1] !== first) return m; const i = starts.indexOf(m[2]); return i >= 0 ? [m[0], first + i * 2, 0, m[3]] : [m[0], first + 9, m[2] - starts[4], m[3]]; });
}
