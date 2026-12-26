// Jugnu: five design system pages, after the last numbered section and before "Thank you". Runs after jugnu-sections.js.
// Colours, type sizes, gaps, corners and control sizes are measured from the app screens (390 wide). Contrast is worked out below, not typed in.
{
const page = PAGES.jugnu, H = 1150, MD = SPACE.medium, SM = SPACE.small, PAD = SPACE.wide / 2, cu = (v) => (v / 14.4).toFixed(3) + 'cqw';
const INK = '#191919', SOFT = '#3d3a44', VIOLET = '#7c3ed5', DEEP = '#5a22ad', LILAC = '#dbd0ea', ROSE = '#f1ddde', SKY = '#cbe9f3', LEAF = '#bbdcba', GROUND = '#f6f6f6', WHITE = '#ffffff';
const S1 = 4, S2 = 8, S3 = 12, S4 = 16, S5 = 24, S6 = 40, S7 = 64, LEFT = 149.4, WIDE = 1142, TITLE = 47.7, TEXT = 39.7, TOP = PAD + TITLE + SM + TEXT + MD, FOOT = H - PAD - 24, BASE = FOOT - SM;
const type = (w, px, lh, color, more = '') => `font:${w} ${cu(px)}/${lh} Inter,system-ui,sans-serif;color:${color};${more}`;
const flow = 'position:relative;left:auto;top:auto;width:auto;height:auto;', col = 'display:flex;flex-direction:column;', row = 'display:flex;align-items:center;';
const t = (x, css, more = {}) => ({ b: [0, 0, 0, 0], x, css: flow + css, ...more }), g = (css, c = [], more = {}) => ({ b: [0, 0, 0, 0], css: flow + css, c, ...more });
const pad = (y, x = y) => `padding:${cu(y)} ${cu(x)};`, up = (v) => `margin-top:${cu(v)};`, gap = (v) => `gap:${cu(v)};`, dim = (w, h = w) => `flex:none;width:${cu(w)};height:${cu(h)};`;
const line = (x, y, px, color, w = 600, hd) => ({ h: 'ln', k: 1, b: [LEFT, y, WIDE, px * 1.25], c: [{ b: [0, 0, WIDE, px * 1.2], x, hd, css: type(w, px, 1.2, color, 'letter-spacing:-.01em;white-space:nowrap') }] });
const head = (a, b) => [line(a, PAD, 39.72, '#000', 600, 2), line(b, PAD + TITLE + SM, 33.1, '#000')];
const card = (x, y, w, h, bg, c, css = '', kind = 'ph') => ({ b: [x, y, w, h], css: `background:${bg};border-radius:${cu(36)};${pad(S5)}${col}${css}`, c, h: kind });
const source = (x) => ({ b: [LEFT, FOOT, WIDE, 24], h: 'bl', x, css: type(500, 16, 1.5, SOFT) });
const title = (x, color = INK, px = 22) => t(x, type(700, px, 1.3, color, 'letter-spacing:-.01em'), { hd: 3 }), note = (x, color = SOFT, px = 18, more = '') => t(x, type(500, px, 1.4, color, more));
const orb = (d) => g(`${dim(d)}border-radius:50%;background:radial-gradient(circle at 37% 34%,#b99bff,#7c3ed5 38%,#4a1fa3 72%,#5159cf);box-shadow:0 ${cu(d * .06)} ${cu(d * .2)} #7c3ed555`, [.32, .57].map((k) => ({ b: [d * k, d * .4, d * .11, d * .2], css: 'background:#fff;border-radius:9em' })));
const phone = (f, x, y, wide, alt) => { const s = wide / 267.5; return { h: 'ph', b: [x - 37.5 * s, y - 20 * s, 343 * s, 654.5 * s], f: `jugnu-${f}.webp`, W: 343 * s, H: 654.5 * s, u: [0, 0], alt }; };   // wide: the phone itself, without its shadow
// app parts, drawn at z page pixels for each app pixel
const Z = 1.18, pill = (x, h, bg, color, w = 600, px = 15, side = 18, more = '') => t(x, type(w, px * Z, 1, color, `${row}justify-content:center;height:${cu(h * Z)};padding:0 ${cu(side * Z)};background:${bg};border-radius:9em;white-space:nowrap;${more}`));
const chip = (x, bg, color, more = '') => pill(x, 32, bg, color, 600, 14, 14, `border-radius:${cu(8 * Z)};${more}`);
const round = (x, bg, color, d = 44) => t(x, type(500, 24 * Z, 1, color, `${row}justify-content:center;${dim(d * Z)}background:${bg};border-radius:50%`));
const bubble = (x) => t(x, type(400, 14 * Z, 1.4, INK, `background:${LILAC};border-radius:${cu(16 * Z)};${pad(10 * Z, 14 * Z)}`));
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [.2126, .7152, .0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.floor((x + .05) / (y + .05) * 10) / 10; };
const third = (WIDE - 2 * S5) / 3, quarter = (WIDE - 3 * S4) / 4;

// ---- 1. what the system is made of ----
const RULES = [['One clear next step', 'The full-width violet button leads the way.'], ['Show, don’t ask', 'Moods, dates and trips are there to tap.'], ['Say where you are', 'Steps, stops and offline status stay in view.'], ['Leave a way back', 'Back and close always sit in the same corner.']];
const PH = 510, one = [
  ...head('Design system', 'Material 3 parts, in Jugnu’s own font and colours.'),
  card(LEFT, TOP, third, PH, WHITE, [title('Foundations'), note('Colour, type, space and shape', SOFT, 18, up(SM)),
    g(`${row}${gap(S2)}margin-top:auto`, [VIOLET, INK, LILAC, ROSE, SKY, LEAF].map((c) => g(`flex:1;aspect-ratio:1;border-radius:50%;background:${c}`))),
    g(`${row}align-items:baseline;${gap(S5)}margin-top:auto`, [[72, 600], [48, 600], [39, 400], [33, 600]].map(([p, w]) => t('Aa', type(w, p, 1, INK, 'letter-spacing:-.03em')))),
    g(`display:flex;align-items:flex-end;${gap(S3)}margin-top:auto`, [8, 12, 16, 28].map((r, i) => g(`flex:1;height:${cu(74)};border:${cu(2)} solid ${VIOLET};border-right:0;border-bottom:0;border-radius:${cu(r * 1.5)} 0 0 0`)))]),
  card(LEFT + third + S5, TOP, third, PH, WHITE, [title('Components'), note('Parts used again and again', SOFT, 18, up(SM)),
    g(`${row}${gap(S2)}margin-top:auto`, [pill('Add to my trip', 44, VIOLET, WHITE), pill('Connect', 44, INK, WHITE)]),
    g(`${row}${gap(S2)}margin-top:auto`, [chip('✓  For you', INK, WHITE), chip('Following', GROUND, INK)]),
    g(`${row}${gap(S4)}margin-top:auto`, [round('−', GROUND, INK), t('2', type(600, 21, 1, INK)), round('+', GROUND, INK), pill('Draft', 22, LEAF, INK, 600, 12, 10, `border-radius:${cu(8)};`)]),
    g(`${row}${gap(S2)}margin-top:auto`, [orb(44), bubble('Pick your dates.')])]),
  card(LEFT + 2 * (third + S5), TOP, third, PH, LILAC, [title('Patterns'), note('Parts working together on a screen', SOFT, 18, up(SM)),
    { b: [(third - 395) / 2, 88, 395, 422], alt: 'The dates, travellers and budget screen', css: 'overflow:hidden', c: [{ b: [0, 0, 395, 753.7], f: 'jugnu-f3a.webp', W: 395, H: 753.7, u: [0, 0] }] }], 'overflow:hidden;'),
  ...RULES.map(([a, b], i) => card(LEFT + i * (quarter + S4), TOP + PH + MD, quarter, BASE - (TOP + PH + MD), i ? WHITE : VIOLET, [title(a, i ? INK : WHITE), note(b, i ? SOFT : WHITE, 18, up(SM))], `border-radius:${cu(28)};justify-content:center;`, 'bl')),
  source('Shape, elevation, states and components after Material 3. Structure after NN/g, Design Systems 101. Principles draw on NN/g, 10 Usability Heuristics.')];

// ---- 2. colour ----
const swatch = (x, y, w, h, c, name, use, big) => card(x, y, w, h, c, [t(name, type(700, big ? 34 : 24, 1.2, lum(c) < .3 ? WHITE : INK, 'letter-spacing:-.02em'), { hd: 3 }), note(c.toUpperCase(), lum(c) < .3 ? WHITE : SOFT, 16, up(SM)), note(use, lum(c) < .3 ? WHITE : INK, 18, 'margin-top:auto')]);
const A = 226, B = 180, C = BASE - (TOP + A + B + SM + MD), half = (WIDE - S4) / 2;
const PAIRS = [[INK, WHITE, 'Text on cards'], [WHITE, VIOLET, 'Main buttons'], [VIOLET, WHITE, 'Links and steps'], [VIOLET, LILAC, 'Avoid for small text'], [DEEP, LILAC, 'Use this instead']], fifth = (WIDE - 4 * S4) / 5;
const two = [
  ...head('Colour', 'Violet leads, ink anchors, pastels group.'),
  swatch(LEFT, TOP, half, A, VIOLET, 'Violet', 'Primary: the next step, the route, and where you are', 1),
  swatch(LEFT + half + S4, TOP, quarter, A, INK, 'Ink', 'On surface: text and selected chips', 1), swatch(LEFT + half + quarter + 2 * S4, TOP, quarter, A, WHITE, 'White', 'Surface container: cards, on #F6F6F6', 1),
  ...[[LILAC, 'Lilac', 'Primary container: the helper’s words'], [ROSE, 'Rose', 'Tertiary container: the helper’s sheet'], [SKY, 'Sky', 'Secondary container: Home, water on maps'], [LEAF, 'Leaf', 'Success container: saved offline, parks']].map(([c, n, u], i) => swatch(LEFT + i * (quarter + S4), TOP + A + SM, quarter, B, c, n, u)),
  ...PAIRS.map(([a, b, use], i) => { const r = ratio(a, b), ok = r >= 4.5; return { h: 'bl', b: [LEFT + i * (fifth + S4), TOP + A + B + SM + MD, fifth, C], css: col, c: [
    g(`${row}justify-content:space-between;flex:1;min-height:0;background:${b};border-radius:${cu(28)};${pad(0, S4)}`, [t('Aa', type(700, 40, 1, a)), t(r.toFixed(1) + ':1', type(700, 22, 1, a))]),
    t(use, type(700, 18, 1.35, INK, up(SM))), note(ok ? 'Passes 4.5:1' : 'Below 4.5:1', ok ? SOFT : '#a02c45', 16)] }; }),
  source('Contrast target: WCAG 2.2, 4.5:1 for normal text. Use of colour for emphasis after NN/g, 5 Principles of Visual Design in UX.')];

// ---- 3. type ----
const K = 1.9, SCALE = [[24, 600, 'What kind of trip are you in the mood for?', 'Screen title', 1.2], [16, 600, 'Slow and scenic', 'Card title and button', 1.3], [13, 400, 'Sunrise at Ambrai Ghat', 'Body. Captions use 12', 1.4], [11, 600, 'In 32 days', 'Tags and labels only', 1.4]];
const PW = (BASE - TOP) / 579 * 267.5, TW = WIDE - PW - S6, TH = 500, three = [
  ...head('Type', 'One typeface and a short scale, so a glance is enough.'),
  card(LEFT, TOP, TW, TH, WHITE, SCALE.map(([px, w, x, use, lh], i) => g(`flex:${i ? 1 : 1.55};${row}${gap(S5)}${i ? `border-top:${cu(1.5)} solid #19191920;` : ''}`, [
    g(`flex:none;width:${cu(150)}`, [t(`${px} ${w === 600 ? 'Semi Bold' : 'Regular'}`, type(700, 18, 1.35, DEEP)), t(use, type(500, 16, 1.35, SOFT, 'text-wrap:balance'))]), t(x, type(w, px * K, lh, INK, 'letter-spacing:-.02em;text-wrap:balance'))])), `${pad(S2, S5)}`),
  phone('f3b', LEFT + WIDE - PW, TOP, PW, 'The three trips screen, set in the type scale'),
  ...[['Inter throughout', 'Clear at small sizes, with weight doing the work of a second typeface.'], ['Three levels', 'Title, card and body. Tags are the only extra.'], ['Plain, short words', 'Sentence case, and one idea in each helper message.']].map(([a, b], i) => { const w = (TW - 2 * S4) / 3, y = TOP + TH + MD; return card(LEFT + i * (w + S4), y, w, BASE - y, [LILAC, SKY, LEAF][i], [title(a), note(b, INK, 18, up(SM))], `border-radius:${cu(28)};${pad(S4, S4)}justify-content:center;`, 'bl'); }),
  source('Few sizes, clear order: after NN/g, Visual Hierarchy in UX. Shown at 1.9 times app size.')];

// ---- 4. space, shape and touch ----
const NW = 304, M = NW / 535, PX = LEFT - 75 * M, PY = TOP - 40 * M, NH = 579 * NW / 267.5, band = (x, y, w, h) => ({ h: 'fd', b: [PX + x * M, PY + y * M, w * M, h * M], css: `background:${VIOLET}66` });
const RX = LEFT + NW + S6, RW = WIDE - NW - S6, SH = 172, RH = 232, YH = BASE - (TOP + SH + RH + 2 * MD);
const four = [
  ...head('Space, shape and touch', 'The Material 3 corner scale, on a grid of 4.'),
  phone('f2', LEFT, TOP, NW, 'The mood screen with its margins and gaps marked'),
  band(75, 306, 28, 428), band(583, 306, 28, 428), band(335, 306, 16, 428), band(103, 512, 480, 16),
  { h: 'bl', b: [LEFT, TOP + NH + SM, NW, 46], x: 'Violet bands mark the 20 edge and the 12 gap.', css: type(500, 16, 1.4, SOFT, 'text-align:center;text-wrap:balance') },
  card(RX, TOP, RW, SH, WHITE, [title('Gaps'), g(`display:flex;align-items:flex-end;${gap(S5)}margin-top:auto`, [[8, 'Between chips'], [12, 'Between cards'], [16, 'Between groups'], [20, 'Screen edge']].map(([n, u]) => g('flex:1;', [g(`${row}${gap(S3)}`, [g(`${dim(n * 1.6, 40)}background:${VIOLET};border-radius:${cu(4)}`), t(n + '', type(700, 28, 1, INK))]), note(u, SOFT, 16, up(SM))])))]),
  card(RX, TOP + SH + MD, RW, RH, WHITE, [title('Corners'), g(`display:flex;${gap(S4)}margin-top:auto`, [[8, 'Small: chips, thumbnails', LILAC], [12, 'Medium: cards', LEAF], [16, 'Large: messages', SKY], [28, 'Extra large: sheets', ROSE], [0, 'Full: buttons, search', VIOLET]].map(([n, u, c]) => g('flex:1;', [t(n ? n + '' : 'Full', type(700, 24, 1, n ? INK : WHITE, `${row}justify-content:center;height:${cu(68)};background:${c};border-radius:${n ? cu(n * 1.18) : '9em'};--as-is:1`)), note(u, SOFT, 16, up(SM) + 'text-align:center;text-wrap:balance')])))]),
  card(RX, TOP + SH + RH + 2 * MD, RW, YH, WHITE, [title('Touch'), g(`${row}${gap(S5)}margin-top:auto`, [
    g('flex:1.25;', [g(`${row}height:${cu(68)}`, [pill('Start my trip', 56, VIOLET, WHITE, 600, 16, 0, 'width:100%;')]), t('56 high', type(700, 18, 1.3, INK, up(SM))), note('One main action, full width', SOFT, 16)]),
    g('flex:1;', [g(`${row}height:${cu(68)};${gap(S2)}`, [round('‹', GROUND, INK), round('+', GROUND, INK)]), t('44 round', type(700, 18, 1.3, INK, up(SM))), note('Back, search, plus, minus', SOFT, 16)]),
    g('flex:1.1;', [g(`${row}height:${cu(68)}`, [g(`${row}height:${cu(48 * Z)};padding:0 ${cu(6)};border:${cu(1.5)} dashed ${VIOLET};border-radius:${cu(14)}`, [chip('✓  For you', INK, WHITE)])]), t('32 chip, 48 touch area', type(700, 18, 1.3, INK, up(SM))), note('Tap area larger than it looks', SOFT, 16)])])]),
  source('Grouping: NN/g, Proximity Principle. Corners and touch size follow Material 3, which asks for 48, and NN/g for 1 cm, so the main action is the largest.')];

// ---- 5. components and the helper ----
const BW = 640, HX = LEFT + BW + S5, HW = WIDE - BW - S5, BH = BASE - TOP;
const cell = (name, parts, more = '') => g(`${row}${gap(S5)}flex:1;border-top:${cu(1.5)} solid #19191920;${more}`, [t(name, type(600, 18, 1.3, SOFT, `flex:none;width:${cu(120)}`)), g(`${row}${gap(S3)}flex:1;min-width:0`, parts)]);
const track = (w, c) => g(`width:${w};height:${cu(8)};background:${c};border-radius:9em`), dot = (on) => g(`${dim(on ? 36 : 10, 10)}border-radius:9em;background:${on ? VIOLET : '#cfcbd6'}`);
const five = [
  ...head('Components and the helper', 'Tap first, type if you want to.'),
  card(LEFT, TOP, BW, BH, WHITE, [
    cell('Buttons', [pill('Filled', 40, VIOLET, WHITE, 600, 15, 24), pill('Tonal', 40, LILAC, INK, 600, 15, 24), pill('Outlined', 40, '#fff0', INK, 600, 15, 24, `border:${cu(1)} solid #19191959;`)], 'border-top:0;'),
    cell('Chips', [chip('✓  Day 2', INK, WHITE), chip('Day 3', GROUND, INK), chip('Offline map · saved', LEAF, INK)]),
    cell('Stepper', [round('−', GROUND, INK), t('2', type(600, 22, 1, INK, pad(0, S2))), round('+', GROUND, INK), note('travellers', SOFT, 18)]),
    cell('Slider', [g(`${row}flex:1;`, [g(`width:46%;height:${cu(16)};background:${VIOLET};border-radius:9em ${cu(2)} ${cu(2)} 9em`), g(`${dim(4, 40)}border-radius:9em;background:${VIOLET};margin:0 ${cu(6)}`), g(`flex:1;height:${cu(16)};background:#d4d4d4;border-radius:${cu(2)} 9em 9em ${cu(2)}`)]), t('₹22,000', type(600, 19, 1, INK, pad(0, S2)))]),
    cell('Progress', [dot(0), dot(1), dot(0), note('Step 2 of 3', SOFT, 18, `margin-left:${cu(S2)}`)]),
    cell('States', [['Hover 8%', '14'], ['Focus 10%', '1a'], ['Press 10%', '1a']].map(([x, a], i) => pill(x, 40, `linear-gradient(#ffffff${a} 0 0),${VIOLET}`, WHITE, 600, 14, 16, i === 1 ? `box-shadow:0 0 0 ${cu(2)} #fff,0 0 0 ${cu(5)} ${DEEP};` : i ? `border-radius:${cu(12)};` : ''))),
    cell('Trip card', [g(`flex:1;${row}${gap(S4)}background:${GROUND};border-radius:${cu(12)};${pad(S3)}`, [g(`${dim(68)}background:${LILAC};border-radius:${cu(8)}`), g('flex:1;', [t('Udaipur', type(600, 20, 1.3, INK)), t('4 days · about ₹18,000 each', type(500, 17, 1.4, VIOLET))]), t('›', type(400, 34, 1, INK, pad(0, S3)))])], 'flex:1.45;')], pad(S2, S5)),
  card(HX, TOP, HW, 306, ROSE, [
    pill('Slow and scenic', 34, INK, WHITE, 500, 14, 14, `align-self:flex-end;border-radius:${cu(18)};`),
    g(`display:flex;align-items:flex-start;${gap(S3)}margin-top:auto`, [orb(48), bubble('These match slow, scenic and four days for two. Pick one to see what to book.')]),
    g(`${row}${gap(S3)}margin-top:auto`, [t('Type a reply or pick above', type(400, 17, 1, SOFT, `${row}flex:1;height:${cu(56)};padding:0 ${cu(S5)};background:${GROUND};border-radius:9em`)), round('↑', INK, WHITE, 48)])]),
  { ...card(HX, TOP + 306 + MD, HW, BH - 306 - MD, VIOLET, [title('How the helper behaves', WHITE), ...[['Offers choices', 'so nobody faces a blank box.'], ['Asks one thing at a time,', 'and keeps it short.'], ['Uses real controls', 'for dates, people and budget.'], ['Says why a trip fits,', 'and leaves the choice open.']].map(([a, b]) => g(up(SM), [t(a, type(700, 18, 1.35, WHITE)), t(b, type(500, 18, 1.35, '#efe6ff'))]))], 'justify-content:center;') },
  source('Parts after Material 3. Helper rules draw on NN/g research: the articulation barrier in generative AI, and how AI literacy shapes use.')];

// ---- place them: the last section ends, the system, then "Thank you" as its own part ----
const last = page.segs.at(-1), n = page.segs.length, thanks = last.s.pop(), tint = last.p.pop(), cut = tint.b[1];
last.h = cut; last.p[0].b[3] = cut;
const names = ['Design system', 'Colour', 'Type', 'Space, shape and touch', 'Components and the helper'];
page.segs.push({ h: H * 5, p: ['#e7e3ed', '#eeeeee', '#e7e3ed', '#eeeeee', '#e7e3ed'].map((c, i) => ({ g: c, b: [0, H * i, 1440, H + (i < 4)] })), s: [one, two, three, four, five].map((l, i) => ({ n: names[i], b: [0, H * i, 1440, H], l })) },
  { h: tint.b[3] - 1, p: [{ ...tint, b: [0, 0, 1440, tint.b[3]] }], s: [{ ...thanks, b: [thanks.b[0], thanks.b[1] - cut, thanks.b[2], thanks.b[3]] }] });
const end = page.nav.pop(); page.nav.push(['Design system', n, 0, end[3]], [end[0], n + 1, 0, end[3] + 30]); page.pill = [page.pill[0], page.pill[1], page.pill[2] + 30];
}
