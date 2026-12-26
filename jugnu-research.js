// Jugnu: the problem statement and five UX research pages, placed between the opening and "A better start".
// 1 what travellers want from AI, 2 to 4 the personas, 5 from experience goals to the design. Words are all in the lists below.
// The persona layout follows NN/g's example (photo, quote, bio, behaviours, frustrations, goals, tasks), with the experience goal added as its highlight.
{
const INK = '#191919', LAST = 872, SOFT = '#3d3a44', VIOLET = '#7c3ed5', DEEP = '#5a22ad', page = PAGES.jugnu, H = 1166, MD = SPACE.medium, SM = SPACE.small, PAD = SPACE.wide / 2;
const type = (w, px, lh, color, more = '') => `font:${w} ${cu(px)}/${lh} Inter,system-ui,sans-serif;color:${color};${more}`;
const cu = (v) => (v / 14.4).toFixed(3) + 'cqw';
const flow = 'position:relative;left:auto;top:auto;width:auto;height:auto;';                    // text that takes the room it needs
const t = (text, css, more = {}) => ({ b: [0, 0, 0, 0], x: text, css: flow + css, ...more });
const box = (b, css, c = [], more = {}) => ({ b, css, c, h: 'bl', ...more });
const line = (text, x, y, w, px, color = '#000', weight = 600, hd) => ({ h: 'ln', k: 1, b: [x, y, w, px * 1.25], c: [{ b: [0, 0, w, px * 1.2], x: text, hd, css: type(weight, px, 1.2, color, 'letter-spacing:-.01em;white-space:nowrap') }] });
// Vertical gaps come from SPACE (jugnu-space.js). S1 to S7 are the site's own scale, used for card padding and side-by-side gaps. LEFT and WIDE are the page's margins.
const S1 = 4, S2 = 8, S3 = 12, S4 = 16, S5 = 24, S6 = 40, S7 = 64, LEFT = 149.4, WIDE = 1142, TITLE = 47.7, TEXT = 39.7, TOP = PAD + TITLE + SM + TEXT + MD;
const pad = (y, x = y) => `padding:${cu(y)} ${cu(x)};`, up = (v) => `margin-top:${cu(v)};`, col = 'display:flex;flex-direction:column;';
const head = (a, b) => [line(a, LEFT, PAD, WIDE, 39.72, '#000', 600, 2), ...(b ? [line(b, LEFT, PAD + TITLE + SM, WIDE, 33.1)] : [])];
const item = (text, ink, px, gap) => t(text, type(400, px, 1.38, INK, `${up(gap)}padding-left:${cu(S4)};background:radial-gradient(circle,${ink} 68%,#0000 72%) 0 ${cu(px * .5)}/${cu(7)} ${cu(7)} no-repeat`));
const orb = (x, y, d, eyes = 1) => ({ b: [x, y, d, d], css: `border-radius:50%;background:radial-gradient(circle at 37% 34%,#b99bff,#7c3ed5 38%,#4a1fa3 72%,#5159cf);box-shadow:0 ${cu(d * .06)} ${cu(d * .2)} #7c3ed555`, c: eyes ? [.32, .57].map((k) => ({ b: [d * k, d * .4, d * .11, d * .2], css: 'background:#fff;border-radius:9em' })) : [] });

// ---- the problem, and what Jugnu sets out to solve ----
const PAIRS = [
  ['Ideas for trips come from social media, outside the travel app.', 'Bring social media into the app, so a saved place can start a trip.'],
  ['Chatbots answer in long text, but people choose places by looking.', 'Guide with pictures and moods, in place of a blank chat box.'],
  ['Comparing dates, budgets and options is tiring.', 'Ask only for the details that matter, and make trips easy to compare.'],
  ['Plans break, and remote places often have no signal.', 'Let the plan change along the way, and keep it available offline.']];
const PROB = 1070, RH = 2 * SM + 54, R0 = PAD + TITLE + SM + 124 + MD + S5, half = (WIDE - S6) / 2;
const problem = { n: 'The problem, and what Jugnu seeks to solve', b: [0, 0, 1440, PROB], l: [
  ...head('The problem'),
  ...['Finding a place to go is easy.', 'Turning it into a trip is not.'].map((x, i) => line(x, LEFT, PAD + TITLE + SM + i * 62, WIDE, 52, i ? VIOLET : '#000', 700)),
  ...[0, 1].map((i) => box([LEFT + i * (half + S6), R0 - S5, half, 27.5 + SM + 4 * RH + 2 * S5 - SM], i ? 'background:#dbd0ea;border-radius:' + cu(28) : `background:#fff;border:${cu(1)} solid #19191940;border-radius:` + cu(28))),
  ...['Travel today', 'What Jugnu seeks to solve'].map((x, i) => line(x, LEFT + S5 + i * (half + S6), R0, half - 2 * S5, 21, i ? DEEP : SOFT, 700, 3)),
  ...PAIRS.flatMap((p, n) => p.map((x, i) => box([LEFT + S5 + i * (half + S6), R0 + 27.5 + SM + n * RH, half - 2 * S5, RH], `border-top:${cu(1)} solid ${i ? '#7c3ed566' : '#19191926'};padding-top:${cu(SM)}`, [t(x, type(i ? 600 : 500, 20, 1.35, i ? INK : SOFT, 'text-wrap:balance'))]))),
  box([LEFT, R0 + 27.5 + SM + 4 * RH + MD + S2, WIDE, PROB - PAD - (R0 + 27.5 + SM + 4 * RH + MD + S2)], `background:${VIOLET};border-radius:${cu(36)};${pad(0, S6)}display:flex;align-items:center;gap:${cu(S6)}`, [
    { ...orb(0, 0, 100), css: flow + orb(0, 0, 100).css + `;flex:none;width:${cu(100)};height:${cu(100)}` },
    t('Jugnu seeks to take travellers from a saved idea to a flexible plan, with an AI helper that guides them and leaves the decisions to them.', type(600, 25, 1.4, '#fff', 'letter-spacing:-.01em'))], { h: 'ph' })] };

// ---- 1. insights, all from published surveys ----
const FOUND = [
  ['72%', 'find offbeat places mainly through Reels and other short videos', 'India, zingbus survey', 'Start from what they have already saved.', '#f1ddde'],
  ['45%', 'find AI most useful for building a day-by-day itinerary', 'India, zingbus survey', 'Make the itinerary the main result, not a chat reply.', '#cbe9f3'],
  ['55%', 'of people who use AI for travel got at least one bad recommendation', 'US, Greetwell survey', 'Keep every stop easy to check and swap.', '#dbd0ea'],
  ['16%', 'of adults aged 50-plus plan travel with AI, up from 8% a year earlier', 'US, AARP survey', 'Offer choices to tap, so typing is optional.', '#bbdcba']];
const CARDS = H - PAD - 72 - SM - TOP, insights = { n: 'User insights: what travellers want from AI', b: [0, 0, 1440, H], l: [
  ...head('User insights', 'Travellers want AI to suggest. They still want to decide.'),
  box([LEFT, TOP, 430, CARDS], `background:#fff;border-radius:${cu(36)};overflow:hidden;${pad(S5)}${col}justify-content:space-between`, [
    t('How comfortable people are with AI in travel apps', type(700, 22, 1.35, INK), { hd: 3 }),
    // two separate questions, so two pies: each slice is a share of everyone asked
    ...[[53, 'are comfortable letting AI suggest travel options'], [8, 'are comfortable booking through an AI platform']].map(([n, what]) => ({ b: [0, 0, 0, 0], css: flow + `display:flex;align-items:center;gap:${cu(S5)}`, c: [
      { b: [0, 0, 0, 0], alt: `Pie chart: ${n}% ${what}`, css: flow + `flex:none;width:${cu(200)};height:${cu(200)};border-radius:50%;background:conic-gradient(${VIOLET} ${n}%,#dbd0ea 0)` },
      { b: [0, 0, 0, 0], css: flow, c: [t(n + '%', type(700, 52, 1.1, VIOLET, 'letter-spacing:-.03em')), t(what, type(600, 19, 1.3, INK, up(SM)))] }] }))], { h: 'ph' }),
  ...FOUND.map(([n, what, who, so, bg], i) => box([LEFT + 446 + (i % 2) * 356, TOP + (i >> 1) * (CARDS + SM) / 2, 340, (CARDS - SM) / 2], `background:${bg};border-radius:${cu(30)};${pad(S5)}${col}`, [
    t(n, type(700, 56, 1, INK, 'letter-spacing:-.03em')), t(what, type(600, 20, 1.35, INK, up(SM))), t(who, type(500, 16, 1.4, SOFT, up(SM))),
    t(so, type(700, 19, 1.35, DEEP, `margin-top:auto;padding-top:${cu(S3)};border-top:${cu(1)} solid #19191940`))])),
  box([LEFT, TOP + CARDS + SM, WIDE, 72], '', [t('Secondary research. Expedia Group and YouGov, 5,700+ adults in the US, UK and India, March 2026. zingbus, 2,371 travellers aged 18 to 40, August to September 2026. Greetwell, 1,000 US travellers, of whom 485 had used AI, August 2026. AARP 2026 Travel Trends, US adults aged 50 and over.', type(500, 15.5, 1.5, SOFT, `columns:2;column-gap:${cu(S6)}`))])] };

// ---- 2 to 4. personas ----
const PEOPLE = [
  { type: 'The wanderlust traveller', name: 'Tara, 23', facts: ['Content writer, Kochi', 'Solo or with friends', 'Six to eight short trips a year', 'Uses AI often, on her phone'], bg: '#f1ddde', ink: '#a02c45',
    key: 'Spontaneous discovery', goal: 'To feel the thrill of finding a place, and to be on her way before the feeling fades.',
    Bio: 'Tara collects places all week and leaves with little notice. She picks a trip by how it looks, then works out the rest on the way.',
    Behaviours: ['Finds places on Reels and in friends’ stories', 'Asks a chatbot for a quick plan', 'Changes the plan mid-trip'],
    Frustrations: ['Saved posts never turn into a trip', 'Long text answers don’t show how a place feels', 'Suggestions repeat the same crowded spots'],
    Goals: ['Go from a saved post to a plan in minutes', 'Find places few people know', 'Stay within a small budget'],
    Tasks: ['Add a place from an Instagram story', 'Pick a mood and get a first plan', 'Swap a stop while on the road'] },
  { type: 'The retired travelling couple', name: 'Suresh and Latha, 66 and 62', facts: ['Retired banker and teacher, Coimbatore', 'Always travel together', 'Two or three long trips a year', 'New to AI, share one phone'], bg: '#d5ebf3', ink: '#0f5a78',
    key: 'Unhurried confidence', goal: 'To feel looked after at every step, and never rushed, lost or unsure of what comes next.',
    Bio: 'Suresh and Latha began travelling after retirement. They go outside the peak season, plan weeks ahead and carry a printed copy of everything.',
    Behaviours: ['Plan weeks ahead and compare calmly', 'Check suggestions with family or the hotel', 'Prefer tapping a choice to typing'],
    Frustrations: ['Packed days with no time to rest', 'Small text and long chat replies', 'Losing the route when the signal drops'],
    Goals: ['Keep a comfortable pace with breaks', 'Know walking distances in advance', 'Keep hotel and taxi contacts close'],
    Tasks: ['Set dates, travellers and budget', 'Compare two or three trips side by side', 'Download the day plan and the map'] },
  { type: 'The time-poor professional', name: 'Rohan, 36', facts: ['Product manager, Bengaluru', 'With his wife or close friends', 'Four or five long weekends a year', 'Uses AI daily, at work'], bg: '#d3e8d2', ink: '#1f6330',
    key: 'Effortless escape', goal: 'To feel the break begin the moment he decides to go, not after hours of planning.',
    Bio: 'Rohan works long weeks and travels when a free weekend appears. He plans on commutes and between meetings, and often books late.',
    Behaviours: ['Plans in ten-minute gaps', 'Books late, around long weekends', 'Lets AI draft, then checks the details himself'],
    Frustrations: ['Too many tabs to compare', 'Wrong prices or timings waste a day', 'Work moves his dates at the last minute'],
    Goals: ['Decide on a trip in one sitting', 'Trust the details without rechecking', 'Move the plan when work moves'],
    Tasks: ['Answer a few quick questions', 'Choose from a short list', 'Shift or trim a day in the plan'] }];
const P0 = PAD, RX = LEFT + 350 + S6, RW = WIDE - 350 - S6, PH = 1006, HI = P0, HH = 246, G0 = HI + HH + MD, GH = (PH - PAD - G0 - SM) / 2;
// the same photos as the full-screen page before each persona: file, its size, then the part shown on the persona page [x, y, height] and in the small round picture [x, y, side], in its own pixels
const SHOTS = [
  ['wander', 1880, 992, [590, 30, 800], [765, 40, 440], 'A smiling young woman holding a camera in a market'],
  ['retired', 1888, 992, [600, 0, 992], [785, 20, 560], 'A couple standing together in a park'],
  ['busy', 1760, 990, [610, 350, 640], [750, 375, 330], 'A smiling young man on a metro train']];
const persona = (p, i) => ({ n: 'Persona: ' + p.type, b: [0, 0, 1440, PH], l: [
  { h: 'ph', b: [LEFT, P0, 350, 366], r: 36, ...((s, k) => ({ f: `jugnu-in-${s[0]}.webp`, W: s[1] * k, H: s[2] * k, u: [s[3][0] * k, s[3][1] * k], alt: s[5] }))(SHOTS[i], 366 / SHOTS[i][3][2]) },
  box([LEFT, P0 + 366 + SM, 350, PH - PAD - P0 - 366 - SM], '', [t(p.name, type(700, p.name.length > 20 ? 23 : 27, 1.25, INK, 'letter-spacing:-.01em'), { hd: 3 }), ...p.facts.map((f, j) => t(f, type(500, 18.2, 1.5, SOFT, j ? '' : up(SM)))),
    t('Bio', type(700, 21, 1.3, p.ink, up(MD)), { hd: 4 }), t(p.Bio, type(400, 18.2, 1.5, INK, up(SM)))]),
  // the highlight
  box([RX, HI, RW, HH], `background:linear-gradient(105deg,${VIOLET},#5b28b8 70%,#4b43bd);border-radius:${cu(36)};box-shadow:0 ${cu(18)} ${cu(40)} #5b28b84d;overflow:hidden;${pad(0, S6)}${col}justify-content:center`, [
    orb(RW - S5 - 100, HH - S5 - 100, 100), t('Experience goal', type(700, 20, 1.3, '#e6d9ff'), { hd: 3 }),
    t(p.key, type(700, 52, 1.15, '#fff', up(SM) + 'letter-spacing:-.03em;white-space:nowrap')),
    t(p.goal, type(500, 23, 1.4, '#fff', up(SM) + `max-width:${cu(510)}`))], { h: 'ph' }),
  ...['Behaviours', 'Frustrations', 'Goals', 'Tasks'].map((k, j) => box([RX + (j % 2) * (RW + S4) / 2, G0 + (j >> 1) * (GH + SM), (RW - S4) / 2, GH], `background:#ffffffc9;border-radius:${cu(28)};${pad(S5)}`, [
    t(k, type(700, 21, 1.3, p.ink), { hd: 3 }), ...p[k].map((s, n) => item(s, p.ink, 18.2, SM))]))] });

// ---- 5. what each goal asks of Jugnu; every answer is a part of the design shown further down ----
const ASKS = [
  ['Turn a saved story into a trip', ['Instagram stories become pins on a trip', 'Moods replace a blank chat box', 'Any stop can be swapped on the way']],
  ['Stay calm, even without signal', ['One clear step at a time, with landmarks', 'The day plan and map are saved offline', 'Hotel and taxi contacts are kept on the app']],
  ['Decide in a few taps', ['Dates, travellers and budget on one screen', 'Matching trips are easy to compare', 'The plan bends when time is short or long']]];
const CW = (WIDE - 2 * S5) / 3, answer = { n: 'From experience goals to design', b: [0, 0, 1440, LAST], l: [
  ...head('One helper, three experience goals', 'What each traveller should feel, and how Jugnu answers it.'),
  // the purple panel sits 8 from the card edge with 16 inside, so its words share one left edge with everything else in the card
  ...PEOPLE.map((p, i) => { const [title, list] = ASKS[i]; return box([LEFT + i * (CW + S5), TOP, CW, LAST - PAD - TOP], `background:${p.bg};border-radius:${cu(36)};overflow:hidden;${pad(S5)}`, [
    { b: [0, 0, 0, 0], css: flow + `display:flex;align-items:center;gap:${cu(S3)}`, c: [
      { b: [0, 0, 0, 0], css: flow + `flex:none;width:${cu(64)};height:${cu(64)};border-radius:50%;background:${((s, k) => `url(pages/jugnu-in-${s[0]}.webp) ${cu(-s[4][0] * k)} ${cu(-s[4][1] * k)}/${cu(s[1] * k)} ${cu(s[2] * k)}`)(SHOTS[i], 64 / SHOTS[i][4][2])} no-repeat` }, t(p.type, type(600, 18.2, 1.3, INK))] },
    { b: [0, 0, 0, 0], css: flow + `margin:${cu(SM)} ${cu(-S4)} 0;background:${VIOLET};border-radius:${cu(24)};${pad(S4)}`, c: [t('Experience goal', type(600, 16, 1.3, '#e6d9ff')), t(p.key, type(700, 26, 1.35, '#fff', up(SM) + 'letter-spacing:-.03em;white-space:nowrap'))] },
    t(title, type(700, 22, 1.3, INK, up(MD) + 'letter-spacing:-.02em;white-space:nowrap'), { hd: 3 }), ...list.map((s) => item(s, p.ink, 20, SM))], { h: 'ph' }); })] };

// ---- put them in place: opening, research, then the rest of the page moved down as it was ----
const all = page.segs[0], cut = 917, down = (l) => ({ ...l, b: [l.b[0], l.b[1] - cut, l.b[2], l.b[3]] }), tint = (g, h) => [{ g, b: [0, 0, 1440, h + 1] }];
page.segs = [
  { h: cut, p: [], s: [all.s[0]] },
  { h: PROB, p: [], s: [problem] },
  { h: H, p: tint('#eeeeee', H), s: [insights] },
  // each persona opens with a full-screen photo that carries the title and the quote; jugnu-breaks.js draws it from who
  ...PEOPLE.flatMap((p, i) => [{ who: i, title: p.type }, { h: PH, p: tint(p.bg, PH), s: [persona(p, i)] }]),
  { h: LAST, p: tint('#eeeeee', LAST), s: [answer] },
  { ...all, h: all.h - cut, p: all.p.map(down), s: all.s.slice(1).map(down) }];
const [first, ...rest] = page.nav;
page.nav = [first, ['The problem', 1, 0], ['User insights', 2, 0], ['Personas', 3, 0], ['Experience goals', 9, 0], ...rest.map(([n, , at]) => [n, 10, at - cut])].map((m, i) => [m[0], m[1], m[2], 30 + i * 30]);
page.pill = [page.pill[0], page.pill[1], 360];
}
