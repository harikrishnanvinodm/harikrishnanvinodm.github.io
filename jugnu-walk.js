// Jugnu walkthroughs: three phone demos between section 5 and the information architecture: one for each way into a trip, then an edge case.
// Scrolling moves them; Play, Replay, the step list and the button on the phone do too. Each lives in its own shadow root. Screens and photos are in jugnu-walk/.
{                                                           // place them on the page, each with its own side dot
const page = PAGES.jugnu, at = page.segs.findIndex((g) => g.s[0].n === 'Design system'), dot = page.nav.findIndex((m) => m[1] === at), y = page.nav[dot][3];
page.segs.splice(at, 0, { h: 0, walk: 'start', n: 'Jugnu walkthrough 1: Start my trip', p: [], s: [] }, { h: 0, walk: 'chat', n: 'Jugnu walkthrough 2: plan a trip in chat', p: [], s: [] }, { h: 0, walk: 'edge', n: 'Edge case: the signal drops', p: [], s: [] });
page.nav = [...page.nav.slice(0, dot), ['Start my trip', at, 0, y], ['Plan in chat', at + 1, 0, y + 30], ['Edge case: no signal', at + 2, 0, y + 60], ...page.nav.slice(dot).map((m) => [m[0], m[1] + 3, m[2], m[3] + 90])]; page.pill = [page.pill[0], page.pill[1], page.pill[2] + 90];
}
const WALK = { start: 35, chat: 35, edge: 10, px: 170, top: 56 };
// a placeholder photo behind the phone of each core flow, blurred. Change a file name to change a picture
const BEHIND = { start: 'jugnu-walk/birds.webp', chat: 'jugnu-walk/boat.webp' }; // seconds of each walkthrough; px of scrolling for each second; top: height of the site's bar
function jugnuWalk(host, sec, scroller, kind) {
const root = host.attachShadow({ mode: 'open' }); let dead = false; const undo = [];
const file = window.JUGNU_SCREENS ? Promise.resolve() : new Promise((ok) => { const s = document.createElement('script'); s.src = 'jugnu-walk/screens.js'; s.onload = ok; document.head.append(s); });
file.then(() => { if (!dead) start(); });
return { stop() { dead = true; undo.forEach((f) => f()); } };

function start() {
const SCREENS = JUGNU_SCREENS, PATHS = JUGNU_PATHS, $ = (s, r = root) => r.querySelector(s), $$ = (s, r = root) => [...r.querySelectorAll(s)];
new Set(Object.values(SCREENS).join().match(/jugnu-walk\/[\w-]+\.webp/g)).forEach((f) => { new Image().src = f; });
const CREDIT = '<p class="by">Photos on Unsplash: Abhishek Prasad, Aejaz Memon, Akash Dey, Ananthu Baburaj, Anshu A, Anubhav Arora, Anuj Yadav, Anurag Jamwal, Arun Prakash, Bhavesh Rao, Gaurav K, Jainam Mehta, Maitree Patel, Manuinder Sekhon, Pranav Panchal, Sanket Mishra, Subhashis Das, Udayaditya Barua, Uttam Santoki, Vivek, Zoshua Colah</p>';
root.innerHTML = `<style>
:host{display:block;height:100%;--ink:#191919;--soft:#3d3a44;--violet:#7c3ed5;--deep:#5a22ad;--ground:#f5f5f5;--side:10.375vw;font:400 17px/1.5 Inter,system-ui,sans-serif;color:var(--ink)}
*{box-sizing:border-box;min-width:0}p,h3{margin:0}[hidden]{display:none!important}
button{font:600 16px/1.2 Inter,system-ui,sans-serif;color:inherit;border:0;cursor:pointer;border-radius:99px;min-height:48px;padding:0 24px;position:relative;display:inline-flex;align-items:center;justify-content:center;gap:8px;transition:border-radius .3s cubic-bezier(.2,0,0,1),background .2s}button:active{border-radius:12px}
/* Material 3: state layers of 8% on hover and 10% on focus and press */
button:not(.hot):not(#askit):after{content:"";position:absolute;inset:0;border-radius:inherit;background:currentColor;opacity:0;pointer-events:none;transition:opacity .2s}button:hover:after{opacity:.08!important}button:focus-visible:after,button:active:after{opacity:.1!important}
:focus-visible{outline:3px solid var(--violet);outline-offset:3px}
#stage{position:sticky;top:${WALK.top}px;height:calc(100vh - ${WALK.top}px);height:calc(100svh - ${WALK.top}px);min-height:460px;display:grid;grid-template-columns:1fr auto 1fr;grid-template-rows:1fr auto;gap:0 48px;align-items:center;padding:24px var(--side) 16px;overflow:hidden;background:var(--g,#cbeaf3)}
#stage>*{position:relative}.cap{isolation:isolate}.back~.cap:before,.back~.toc:before{content:"";position:absolute;inset:-56px -64px;z-index:-1;background:radial-gradient(closest-side,var(--g) 50%,#0000);opacity:.9}.toc{isolation:isolate}#stage .back{position:absolute;inset:-60px;background-size:cover;background-position:50% 60%;filter:blur(18px)}#stage .back:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 30% 75% at 50% 50%,#0000,#0000 40%,var(--g) 100%);opacity:.82}#stage .back:before{content:"";position:absolute;inset:0;background:var(--g);opacity:.24}
/* the page's own type sizes: 39.72 for a heading, 22 for text, 18.2 bold for a caption, on a 1440 wide page */
.cap{justify-self:start;width:100%;max-width:28vw}.cap .st{font:700 clamp(15px,1.264vw,24px)/1.3 Inter,sans-serif;color:var(--deep);margin-bottom:16px}.cap h3{font:600 clamp(26px,2.758vw,53px)/1.2 Inter,system-ui,sans-serif;letter-spacing:-.02em;text-wrap:balance}.cap p{margin-top:16px;font-size:clamp(17px,1.528vw,29px);line-height:1.45;color:var(--soft)}.cap .by{margin-top:48px;font-size:clamp(13px,.95vw,18px);line-height:1.5}
.ph{position:relative;width:calc(390px*var(--z));height:calc(844px*var(--z));border-radius:calc(44px*var(--z));background:#0b0b0b;box-shadow:0 0 0 calc(9px*var(--z)) #0b0b0b,0 4px 8px 3px #00000026,0 1px 3px #0000004d;flex:none}
.sc{position:absolute;left:0;top:0;width:390px;height:844px;transform:scale(var(--z));transform-origin:0 0;overflow:hidden;border-radius:42px;background:var(--ground)}
.sc .s{position:absolute;inset:0;overflow:hidden;border-radius:42px}.sc div,.sc p,.sc i{position:absolute;margin:0;padding:0}.sc i svg{display:block;overflow:visible}
.toc{justify-self:end;display:grid;gap:2px}.toc button{justify-content:flex-start;background:none;color:var(--soft);font-weight:500;text-align:left;padding:0 24px 0 16px}.toc [aria-current]{background:#fff;color:var(--ink);font-weight:600}
.bar{grid-column:1/-1;justify-self:center;display:flex;align-items:center;gap:12px;width:min(760px,100%);margin-top:16px;background:#fff;border-radius:99px;padding:8px 16px 8px 8px;box-shadow:0 4px 8px 3px #00000026,0 1px 3px #0000004d}.bar button{flex:none}
/* Material 3 slider: a 16 track, a bar for a handle, and a gap on each side of it */
.bar input{flex:1;height:44px;margin:0;appearance:none;-webkit-appearance:none;background:none;cursor:pointer;--fill:linear-gradient(90deg,var(--violet) var(--v,0%),#dbd0ea 0)}.bar input::-webkit-slider-runnable-track{height:16px;border-radius:8px;background:var(--fill)}.bar input::-moz-range-track{height:16px;border-radius:8px;background:var(--fill)}.bar input::-webkit-slider-thumb{-webkit-appearance:none;width:4px;height:36px;margin-top:-10px;border-radius:2px;background:var(--violet);box-shadow:-5px 0 #fff,5px 0 #fff}.bar input::-moz-range-thumb{width:4px;height:36px;border:0;border-radius:2px;background:var(--violet);box-shadow:-5px 0 #fff,5px 0 #fff}
.bar output{font-variant-numeric:tabular-nums;font-size:15px;color:var(--soft);flex:none}
#play{min-width:120px;background:var(--violet);color:#fff}#play:before{content:"";width:11px;height:14px;background:currentColor;clip-path:polygon(0 0,100% 50%,0 100%)}#play.on{border-radius:16px}#play.on:before{clip-path:polygon(0 0,35% 0,35% 100%,65% 100%,65% 0,100% 0,100% 100%,0 100%)}#again{background:var(--ground)}
.tap{position:absolute;left:0;top:0;width:44px;height:44px;margin:-22px;border-radius:50%;background:#19191938;border:2px solid #fff;box-shadow:0 2px 10px #0004;z-index:80}.sc .tap,.sc .rip{margin:-22px}.rip{position:absolute;width:44px;height:44px;border-radius:50%;border:3px solid var(--violet);z-index:49;opacity:0}
.hot{position:absolute!important;z-index:60;min-height:0;padding:0;background:none;border-radius:26px}.hot.wait{animation:hot 1.6s infinite}@keyframes hot{0%,100%{box-shadow:0 0 0 0 #7c3ed5}50%{box-shadow:0 0 0 7px #7c3ed555}}
.sc .tap,.sc .rip{pointer-events:none}[data-go]{cursor:pointer}.ask{position:absolute;left:16px;top:772px;width:298px;height:48px;z-index:61;border:0;border-radius:24px;padding:0 18px;margin:0;font:400 16px/1.2 Inter,system-ui,sans-serif;color:var(--ink);background:var(--ground);opacity:0;cursor:text}.ask:focus,.ask.no{opacity:1}
.stat{position:absolute;left:0;right:0;top:0;height:44px;z-index:40;font:600 15px/44px Inter,sans-serif;pointer-events:none}.stat p{left:34px!important}.stat div{right:30px;top:0;display:flex;gap:6px;align-items:center;height:44px}.stat u{text-decoration:none;display:flex;gap:2px;align-items:flex-end;height:12px}.stat u s{width:3px;background:var(--ink);border-radius:1px}
#stage.two{grid-template-columns:minmax(180px,1fr) auto;--side:5vw;gap:0 32px}#stage.two .cap{max-width:none}#stage.two .toc,#stage.one .toc{display:none}
#stage.one{grid-template-columns:1fr;grid-template-rows:auto 1fr auto;justify-items:center;--side:20px;padding-top:16px}#stage.one .cap{max-width:none;min-height:122px}#stage.one .cap .st{margin-bottom:4px}#stage.one .cap p{margin-top:6px;font-size:16px}#stage.one .by,#stage.one #again{display:none}#stage.one #play{min-width:88px}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
${askCss}
.tip{font-size:15px!important;font-weight:500;color:var(--deep)!important;margin-top:24px!important}#stage.one .tip{display:none}.bar #askit{width:48px;padding:0;background:none;position:relative;overflow:hidden}.bar #askit:before{content:"";width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 37% 34%,#b99bff,#7c3ed5 38%,#4a1fa3 72%,#5159cf)}.bar #askit:after{content:"";position:absolute;left:18px;top:20px;width:4px;height:8px;border-radius:2px;background:#fff;box-shadow:8px 0 #fff}
</style>
<div id="stage">${BEHIND[kind] ? `<div class="back" style="background-image:url(${BEHIND[kind]})" aria-hidden="true"></div>` : ''}<div class="cap" id="cap" aria-live="polite"></div><div class="ph"><div class="sc" id="live"></div></div><div class="toc" id="toc" role="group" aria-label="Steps"></div>
<div class="bar"><button type="button" id="play">Play</button><button type="button" id="again">Replay</button><input type="range" id="seek" min="0" max="${WALK[kind]}" step="0.1" value="0" aria-label="Position in the walkthrough"><output id="clock"></output><button type="button" id="askit" aria-label="Ask Jugnu about this screen" title="Ask Jugnu about this screen"></button></div></div>`;

const DUR = WALK[kind], isChat = kind === 'chat', clock = (v) => `0:${String(Math.floor(v)).padStart(2, '0')}`;
let chat = null;
// film 1. The screens keep the timing they were drawn with; from the mood selector on they run 5.9 seconds ahead of the clock
const AHEAD = 5.9, START_SCENES = [ // start, title, line, name in the list, ground, what the hot spot presses [x, y, w, h, name], when it is pressed, a moment when the step has settled
  [0, 'One button starts a trip', 'Start my trip goes straight to the mood selector.', 'Start my trip', '#cbeaf3', [20, 696, 350, 52, 'Start my trip'], 3.6, 1.2],
  [4.6, 'Pick a mood', 'Four moods to choose from, then one button to go on.', 'Pick a mood', '#dbd0ea', [20, 758, 350, 52, 'Select when and how many'], 7.4, 5.6],
  [7.7, 'Three details, one screen', 'Dates, people and budget are all it needs to look for a match.', 'Dates and budget', '#bdddbc', [20, 758, 350, 52, 'Show matching trips'], 12.2, 8.8],
  [12.5, 'Only trips that fit', 'Each one shows its days, its cost and the reason to go.', 'Matches', '#cbeaf3', [20, 163, 350, 104, 'Udaipur'], 15.8, 13.6],
  [16.1, 'Everything to book, on one list', 'Choose your experiences here. Stay and travel wait on the same list.', 'What to book', '#f1ddde', [20, 758, 350, 52, 'Continue'], 19.4, 17.2],
  [19.7, 'The day becomes a trail', 'Five stops on the map, each with its own photos and time.', 'Trail map', '#bdddbc', [106, 270, 90, 146, 'City Palace, stop 2'], 24.4, 23.3],
  [24.7, 'Open a stop before you go', 'Photos, tickets and time to spend. Swap it if the day changes.', 'Stop details', '#dbd0ea', null, 28, 25.8],
  [28, 'Ask about anything', 'Press and hold any part of a screen, and Jugnu hovers beside it with answers about that part.', 'Hold to ask Jugnu', '#cbeaf3', null, DUR, 32.8]];
const HELD = [28.900, 29.700, 32]; // the long press at the end of film 1: finger down, Jugnu comes up, a question is tapped
const START_CUTS = [[0, 'home', ''], [4.6, 'mood', 'up'], [7.7, 'dates', 'push'], [12.5, 'match', 'push'], [16.1, 'book', 'push'], [19.7, 'map', 'push'], [24.7, 'stop', 'sheet']];
const START_HAND = [[0, 300, 640], [1.8, 300, 640], [4.3, 195, 722, 1], [5.3, 240, 420], [6.1, 104, 262, 1], [6.6, 104, 262], [7.4, 195, 784, 1], [8.6, 287, 249, 1], [9.3, 103, 279, 1], [10.1, 334, 400, 1], [10.6, 112, 482, .5], [11.4, 184, 482, .5], [12.2, 195, 784, 1], [13.5, 270, 420], [15.1, 240, 240], [15.8, 195, 215, 1], [16.8, 330, 420], [18, 315, 482, 1], [19.4, 195, 784, 1], [20.4, 330, 560], [23.5, 250, 500], [24.4, 150, 372, 1], [25.8, 290, 545], [26.1, 290, 545, .5], [27.2, 170, 545, .5], [28.2, 250, 640], [28.9, 76, 744, .5], [29.7, 76, 744, .5], [30.6, 200, 600], [32, 166, 642, 1], [33, 300, 800], [DUR, 300, 800]];
START_SCENES[0][6] = 4.3;
// the edge case picks up at the open stop: the same screens, 32 seconds further on
const EDGE_AHEAD = 32, EDGE = {
  scenes: [[0, 'Directions, as usual', 'The walk to lunch starts from the stop, while the phone still has signal.', 'Directions', '#dbd0ea', [20, 769, 170, 48, 'Directions'], 2.9, 1.2],
    [3.2, 'No signal, still on track', 'The map is already saved.', 'Signal drops', '#e7e3ed', null, 5.4, 4.5],
    [5.4, 'Landmarks lead the way', 'Each step names something to look for, with hotel details ready.', 'Landmarks', '#e7e3ed', null, DUR, 7.6]],
  cuts: [[0, 'stop', ''], [3.2, 'offline', 'push']], hand: [[0, 170, 640], [1.6, 170, 640], [2.9, 105, 793, 1], [4, 160, 640], [DUR, 160, 900]] };
// film 2. PATH is the order of the sections, and changes with what the viewer taps or types. AT holds the moment each question starts; the rest of a turn follows from it
let PATH = isChat ? chatPath(['plan'], 'mood') : [], AT = []; const typed = {};
const send = (i) => AT[i] + 1.4, says = (i) => AT[i] + 2.1, shows = (i) => AT[i] + 2.4, low = (y) => Math.max(0, y - CHAT.height + 16);
const spot = (i, x, y) => [x, CHAT.top + chat.turns[i].ui[0] + y - low(chat.turns[i].end)];         // a point inside a reply, once the chat has scrolled to it
const PLACE_AT = [3.4, 4, 4.6, 5.2, 5.8], TOUCH = { // what the hand does in each section, in seconds from its question
  plan: () => [], mood: (i, a) => [[a + 2.9, 300, 640], [a + 3.9, ...spot(i, 84, 68), 1], [a + 4.6, ...spot(i, 84, 90)]], dates: (i, a) => [[a + 2.8, ...spot(i, 91, 331), .5], [a + 4, ...spot(i, 163, 331), .5], [a + 4.800, 240, 700]], match: (i, a) => [[a + 3, 300, 600], [a + 4.4, ...spot(i, 150, 52), 1]],
  stay: (i, a) => [[a + 3, 300, 620], [a + 4.2, ...spot(i, 200, 48), 1]], travel: (i, a) => [[a + 3, 300, 620], [a + 4.2, ...spot(i, 200, 120), 1]], places: (i, a) => [[a + 2.8, 330, 640], ...PLACE_AT.map((v, k) => [a + v, ...spot(i, k ? (k % 2 ? 85 : 265) : 175, Math.ceil(k / 2) * 124 + 40), 1])], map: (i, a) => [[a + 2.6, 340, 700]] };
const topicAt = () => TOPICS.findIndex((k) => k[0] === PATH[1]);
const plot = () => {
  chat = jugnuChat(SCREENS, PATH, typed); let a = 4; AT = PATH.map((k) => { const v = a; a += KINDS[k].secs; return v; });
  return {
  scenes: [[0, 'Pick a trip you already have', 'Your trips sit at the top of Home. Tap Udaipur to plan it with Jugnu.', 'Your trips', '#cbeaf3', [20, 143, 148, 84, 'Udaipur, in Your trips'], 2.2, 1], ...PATH.map((k, i) => [i ? AT[i] : 2.6, ...KINDS[k].words, i && i < TURNS - 1 ? [322, 772, 52, 48, 'Ask: ' + chat.turns[i + 1].text] : null, i < TURNS - 1 ? AT[i + 1] : DUR, shows(i) + 1.2])],
  cuts: [[0, 'home', ''], [2.6, 'chat', 'push']],
  hand: [[0, 300, 640], [.8, 300, 640], [2.2, 94, 190, 1], ...PATH.flatMap((k, i) => { const a = AT[i], c = topicAt(); return [...(i === 1 && c >= 0 && !typed[1] ? [[a, 320, 690], [send(1), ...spot(0, c % 2 * 181 + 110, (c >> 1) * 136 + 50), 1]] : [[a, 150, 796, 1], [a + .9, 240, 812], [send(i), 350, 796, 1]]), ...TOUCH[k](i, a)]; }), [DUR, 340, 900]] };
};
const FILM = isChat ? plot()
  : kind === 'edge' ? EDGE : { scenes: START_SCENES, cuts: START_CUTS, hand: START_HAND };
let SCENES = FILM.scenes, HAND = FILM.hand; const CUTS = FILM.cuts, FADE = { start: 33, chat: 34, edge: 4.6 }[kind];
const live = $('#live'), names = isChat ? ['home', 'chat'] : ['home', 'mood', 'dates', 'match', 'book', 'map', 'stop', 'offline'];
live.innerHTML = names.map((n) => `<div class="s" id="s-${n}">${n === 'chat' ? chat.html : SCREENS[n]}</div>`).join('') + '<div class="stat"><p>9:41</p><div><span id="sig"><u><s style="height:4px"></s><s style="height:7px"></s><s style="height:9px"></s><s style="height:12px"></s></u></span><span style="width:24px;height:12px;border:1.5px solid;border-radius:4px;padding:1.5px"><span style="display:block;width:70%;height:100%;background:currentColor;border-radius:1px"></span></span></div></div><div class="rip"></div><span class="ring" id="held" style="left:76px;top:744px;opacity:0"></span><div class="tap"></div><button type="button" class="hot" id="hot"></button>' + (isChat ? '<input class="ask" id="ask" maxlength="34" autocomplete="off" aria-label="Ask Jugnu about your trip" placeholder="Ask about your trip">' : '');
const S = Object.fromEntries(names.map((n) => [n, $('#s-' + n)])), el = (n, id) => $(`[data-i="${id}"]`, S[n]);
const cl = (v) => Math.max(0, Math.min(1, v)), at = (t, a, d) => cl((t - a) / d), out = (v) => 1 - (1 - v) ** 3, io = (v) => v < .5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2, back = (v) => 1 + 2.4 * (v - 1) ** 3 + 1.4 * (v - 1) ** 2, mix = (a, b, v) => a + (b - a) * v;
const set = (e, css) => Object.assign(e.style, css), rise = (e, v, y = 26) => set(e, { opacity: v, transform: `translateY(${(1 - v) * y}px)` }), pop = (e, v) => set(e, { opacity: cl(v * 3), transform: `scale(${mix(.6, 1, back(v))})` }), press = (e, t, when) => set(e, { transform: `scale(${1 - .05 * Math.max(0, 1 - Math.abs(t - when) / .18)})` });
// parts prepared once
const from = (n) => isChat ? 'chat' : n, has = (k) => !isChat || PATH.includes(k);                       // in film 2 the same layers sit inside the chat
const draw = (host, pts, id, color, w, dash) => { const d = 'M' + pts.map((p) => p.join(' ')).join('L'); host.insertAdjacentHTML('beforeend', `<svg style="position:absolute;inset:0;overflow:visible" width="390" height="620"><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="620"><path d="${d}" fill="none" stroke="#fff" stroke-width="20"/></mask><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${dash}" mask="url(#${id})"/></svg>`); const m = host.querySelector('mask path'), L = m.getTotalLength(); m.style.strokeDasharray = `${L} ${L}`; return { show: (v) => { m.style.strokeDashoffset = L * (1 - v); }, at: (v) => m.getPointAtLength(L * v) }; };
let moods = [], ring, pins = [], way, money;
const wire = () => {                                         // finds the moving parts again after the chat has been rebuilt
  if (has('mood')) { moods = ['1:2310', '1:2311', '1:2312', '1:2313'].map((i) => el(from('mood'), i)); ring = $('[data-i$="1:5053"]', moods[0]);
    ring.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M7 12.4l3.4 3.4L17 9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; }
  if (has('map')) { pins = [2602, 2603, 2604, 2605, 2606].map((n) => $(`[data-i="1:${n}"]`, S[from('map')])); const old = el(from('map'), '1:2601'); way = draw(old.parentNode, PATHS.trail, 'm1', '#7c3ed5', 3.5, '.5 9'); old.style.display = 'none'; }
  if (has('dates')) money = el(from('dates'), '1:3104');
  if (isChat) $$('[data-go]', live).forEach((e) => { e.setAttribute('role', 'button'); e.tabIndex = 0; });
};
const days = [['1:3044', '1:3045'], ['1:3047', '1:3048'], ['1:3049', null]];
wire();
let oldRoute, you, RT, walk;
if (!isChat) {
oldRoute = el('offline', '1:3262');
you = el('offline', '1:3269');
RT = [[182, 272], ...PATHS.route.slice(1), [250, 132]];
walk = draw(oldRoute.parentNode, RT, 'm2', '#7c3ed5', 4, '.5 9');
oldRoute.style.display = 'none'; you.parentNode.append(you); you.style.boxShadow = '0 0 0 4px #fff,0 0 0 12px #7c3ed540';
}
const addText = el('home', '1:2053'), add = el('home', '1:2049'), choose = el(from('book'), '1:2191'), chooseText = el(from('book'), '1:2192'), gal = isChat ? [] : ['1:2727', '1:2728', '1:2729'].map((i) => el('stop', i));

function show(t) {                                          // film 1: every part of the app screens, at the time they were drawn for
  press(el('home', '1:2054'), t, 4.3);
  // mood
  moods.forEach((c, i) => { const v = out(at(t, 10.75 + i * .1, .5)); rise(c, v); }); const chosen = at(t, 12, .25); set(ring, { background: chosen ? '#7c3ed5' : '#fff', transform: `scale(${1 + .25 * Math.sin(chosen * Math.PI)})` }); moods[0].style.boxShadow = chosen ? `inset 0 0 0 ${3 * chosen}px #7c3ed5` : 'none'; press(moods[0], t, 12); press(el('mood', '1:2314'), t, 13.3);
  // dates, people, budget
  const one = t >= 14.5, two = t >= 15.2; el('dates', '1:3041').style.background = two ? '' : 'none'; set(el('dates', '1:3042'), { background: one ? '#7c3ed5' : 'none' }); el('dates', '1:3043').style.color = one ? '#fff' : '#191919';
  if (two) el('dates', '1:3041').style.background = 'linear-gradient(90deg,#0000 50%,#dbd0ea 50%)';
  days.forEach(([c], i) => { const on = t >= 15.2 + i * .09; el('dates', c).style.background = on ? (i === 2 ? 'linear-gradient(90deg,#dbd0ea 50%,#0000 50%)' : '#dbd0ea') : 'none'; }); el('dates', '1:3050').style.background = two ? '#7c3ed5' : 'none'; el('dates', '1:3051').style.color = two ? '#fff' : '#191919';
  el('dates', '1:3096').textContent = t >= 16 ? '2' : '1'; press(el('dates', '1:3097'), t, 16);
  const b = io(at(t, 16.5, .8)); money.textContent = '₹' + (Math.round(mix(12, 22, b) * 2) / 2 * 1000).toLocaleString('en-IN'); el('dates', '1:3107').style.width = mix(78, 150, b) + 'px'; el('dates', '1:3108').style.transform = `translateX(${mix(-72, 0, b)}px)`; press(el('dates', '1:3109'), t, 18.1);
  // matches, booking
  ['1:2480', '1:2489', '1:2498'].forEach((i, n) => rise(el('match', i), out(at(t, 18.8 + n * .28, .6)), 40)); if (t > 21) press(el('match', '1:2480'), t, 21.7);
  ['1:2161', '1:2172', '1:2183'].forEach((i, n) => rise(el('book', i), out(at(t, 22.4 + n * .2, .6)), 30)); const done = t >= 23.9; choose.style.background = done ? '#bdddbc' : '#f5f5f5'; chooseText.textContent = done ? 'Chosen' : 'Choose'; press(choose, t, 23.9); press(el('book', '1:2193'), t, 25.3);
  // trail map
  way.show(io(at(t, 26.3, 2.9))); pins.forEach((e, i) => { const v = at(t, 26.3 + i * .62, .5); set(e, { opacity: cl(v * 3), transformOrigin: '50% 72%', transform: `scale(${mix(.4, 1, back(v))})`, zIndex: i === 1 && t > 29.6 ? 9 : 5 - i }); }); if (t > 29.6) press(pins[1], t, 30.3);
  // stop
  el('stop', '1:2723').style.transform = `translateY(${(1 - out(at(t, 30.65, .6))) * 404}px)`; const g = io(at(t, 32, 1.1)); gal.forEach((e) => { e.style.transform = `translateX(${-120 * g}px)`; }); press(el('stop', '1:2748'), t, 34.9);
  // offline
  const lost = t >= 36.1; $('#sig').innerHTML === (lost ? 'No signal' : null) || ($('#sig').dataset.l === String(lost)) || ($('#sig').dataset.l = lost, $('#sig').innerHTML = lost ? '<span style="font-size:13px">No signal</span>' : '<u><s style="height:4px"></s><s style="height:7px"></s><s style="height:9px"></s><s style="height:12px"></s></u>');
  set(el('offline', '1:3279'), { transform: `scale(${1 + .07 * Math.sin(at(t, 36.2, .9) * Math.PI)})` }); walk.show(io(at(t, 36, 1))); const w = io(at(t, 37.3, 3.4)), q = walk.at(w); you.style.transform = `translate(${q.x - RT[0][0]}px,${q.y - RT[0][1]}px)`;
  [['1:3267', .45], ['1:3265', 1]].forEach(([i, v]) => set(el('offline', i), { transform: `scale(${1 + .3 * Math.max(0, 1 - Math.abs(w - v) / .16)})` }));
}
const parts = () => ({ thread: $('.thread', live), typed: $('.typed', live), send: el('chat', '1:2331'), trip: el('home', '1:1995'), part: (n) => $$('.' + n, live) });
const beats = () => [[2.6, 0], ...chat.turns.flatMap((q, i) => [[send(i), low(q.asked + 57)], [says(i), low(q.said)], [shows(i), low(q.end)]])];
let C = isChat ? parts() : null, STOPS = isChat ? beats() : [];
const mark = (e, t, when) => { const v = at(t, when, .25), tick = $('.tick', e), dark = '#7c3ed5'; press(e, t, when); set(e, { outline: `${3 * v}px solid ${dark}`, outlineOffset: '-3px' }); set(tick, { background: v ? dark : '#fff', boxShadow: v ? 'none' : 'inset 0 0 0 1.5px #191919', transform: `scale(${1 + .25 * Math.sin(v * Math.PI)})` }); tick.firstElementChild.style.opacity = v; };
const ACT = { // how each section moves; o is the time since its question
  plan: (o, t, i) => { const c = topicAt(); $$('.topic', live).forEach((e, k) => mark(e, t, k === c ? send(1) : 1e4)); },
  mood: (o) => { const v = at(o, 3.9, .25); set(ring, { background: v ? '#7c3ed5' : '#fff', transform: `scale(${1 + .25 * Math.sin(v * Math.PI)})` }); moods[0].style.boxShadow = v ? `inset 0 0 0 ${3 * v}px #7c3ed5` : 'none'; press(moods[0], o, 3.9); },
  dates: (o) => { const b = io(at(o, 2.8, 1.2)); money.textContent = '₹' + (Math.round(mix(12, 22, b) * 2) / 2 * 1000).toLocaleString('en-IN'); el('chat', '1:3107').style.width = mix(78, 150, b) + 'px'; el('chat', '1:3108').style.transform = `translateX(${mix(-72, 0, b)}px)`; },
  match: (o) => { ['1:2480', '1:2489', '1:2498'].forEach((i, k) => rise(el('chat', i), out(at(o, 2.5 + k * .2, .6)), 30)); const v = at(o, 4.4, .25); el('chat', '1:2480').style.boxShadow = v ? `inset 0 0 0 ${3 * v}px #7c3ed5` : 'none'; press(el('chat', '1:2480'), o, 4.4); },
  stay: (o, t, i) => $$(`.ui${i} .pick`, live).forEach((e, k) => mark(e, o, k ? 1e4 : 4.2)),
  travel: (o, t, i) => $$(`.ui${i} .pick`, live).forEach((e, k) => mark(e, o, k === 1 ? 4.2 : 1e4)),
  places: (o, t, i) => $$(`.ui${i} .pick`, live).forEach((e, k) => mark(e, o, PLACE_AT[k])),
  map: (o) => { way.show(io(at(o, 3, 2.9))); pins.forEach((e, i) => { const v = at(o, 3 + i * .6, .5); set(e, { opacity: cl(v * 3), transformOrigin: '50% 72%', transform: `scale(${mix(.4, 1, back(v))})`, zIndex: 5 - i }); }); } };
function talk(t) {                                          // film 2: questions, answers and the replies that can be tapped
  press(C.trip, t, 2.2); C.part('hello').forEach((e) => rise(e, out(at(t, 3.1, .5)), 16));
  const j = Math.max(0, STOPS.findLastIndex((q) => q[0] <= t)), y0 = j ? STOPS[j - 1][1] : 0; C.thread.style.transform = `translateY(${-(t < 2.6 ? 0 : mix(y0, STOPS[j][1], io(at(t, STOPS[j][0], .6))))}px)`;
  const n = AT.findLastIndex((a) => a <= t), typing = n >= 0 && t < send(n) && !(n === 1 && topicAt() >= 0 && !typed[1]), words = n >= 0 ? chat.turns[n].text : ''; C.typed.textContent = typing ? words.slice(0, Math.ceil(words.length * at(t, AT[n] + .15, 1))) + '|' : 'Ask about your trip'; C.typed.style.color = typing ? '#191919' : '#3a3a3a'; if (n >= 0) press(C.send, t, n === 1 && topicAt() >= 0 && !typed[1] ? 1e4 : send(n));
  AT.forEach((a, i) => { C.part('ask' + i).forEach((e) => rise(e, out(at(t, send(i), .4)), 24)); const wait = t >= send(i) + .3 && t < says(i); C.part('dots' + i).forEach((e) => { e.style.visibility = wait ? '' : 'hidden'; $$('.dot', e).forEach((d, k) => { d.style.transform = `translateY(${wait ? -3 * Math.sin(t * 9 - k) : 0}px)`; }); });
    C.part('say' + i).forEach((e) => rise(e, out(at(t, says(i), .4)), 14)); C.part('ui' + i).forEach((e, k) => { rise(e, out(at(t, shows(i) + k * .25, .6)), 36); e.style.visibility = t < shows(i) ? 'hidden' : 'visible'; }); ACT[PATH[i]](t - a, t, i); });
  $('#ask').hidden = t < 3.2;
}

const helper = jugnuAsk({ root, live, screen: () => S[CUTS.findLast((c) => c[0] <= T)[1]], halt: () => hold(), now: () => T });
let shown = 0;                                              // how far the film's own long press has gone
function render(t) {
  let k = CUTS.findLastIndex((c) => c[0] <= t); const [from, cur, how] = CUTS[k], prev = k ? CUTS[k - 1][1] : null, p = how ? io(at(t, from, .6)) : 1;
  names.forEach((n) => set(S[n], { visibility: n === cur || (n === prev && p < 1) ? 'visible' : 'hidden', transform: 'none', opacity: 1, zIndex: n === cur ? (how === 'pop' ? 1 : 2) : (how === 'pop' ? 2 : 1) }));
  if (p < 1) { if (how === 'push') { S[cur].style.transform = `translateX(${(1 - p) * 390}px)`; S[prev].style.transform = `translateX(${-p * 110}px)`; } if (how === 'pop') { S[cur].style.transform = `translateX(${-(1 - p) * 110}px)`; S[prev].style.transform = `translateX(${p * 390}px)`; } if (how === 'up') S[cur].style.transform = `translateY(${(1 - p) * 844}px)`; if (how === 'sheet') S[cur].style.opacity = cl(p * 3); }
  if (isChat) talk(t); else show(kind === 'edge' ? t + EDGE_AHEAD : t < 4.6 ? t : Math.min(t, 28) + AHEAD);
  // hand
  const j = Math.max(0, HAND.findLastIndex((h) => h[0] <= t)), a = HAND[j], n = HAND[j + 1] || a, v = n[0] > a[0] ? io(at(t, a[0] + (a[3] === 1 ? .15 : 0), n[0] - a[0] - (a[3] === 1 ? .15 : 0))) : 1, x = mix(a[1], n[1], v), y = mix(a[2], n[2], v), hit = HAND.filter((h) => h[3] === 1).reduce((m, h) => Math.max(m, 1 - Math.abs(t - h[0]) / .16), 0), held = a[3] === .5 && n[3] === .5;
  set($('.tap', live), { transform: `translate(${x}px,${y}px) scale(${1 - .28 * Math.max(0, hit, held ? 1 : 0)})`, opacity: t > FADE ? 1 - at(t, FADE, .4) : at(t, .6, .5) });
  const last = HAND.findLast((h) => h[3] === 1 && h[0] <= t), rp = last ? at(t, last[0], .55) : 1; set($('.rip', live), last && rp < 1 ? { left: last[1] + 'px', top: last[2] + 'px', transform: `scale(${1 + rp * 1.3})`, opacity: 1 - rp } : { opacity: 0 });
  // Jugnu on a long press: the film's own at the end of film 1, and the viewer's, which closes once the film moves on
  if (kind === 'start') { const v = at(t, HELD[0], HELD[1] - HELD[0]), ring = $('#held'); set(ring, { opacity: v > 0 && v < 1 ? 1 : 0 }); ring.style.setProperty('--p', v * 100 + '%'); const now = t < HELD[1] ? 0 : t < HELD[2] ? 1 : 2; if (now !== shown) { if (!now) helper.close(); else { helper.open(el('stop', '1:2741')); if (now === 2) helper.say(1); } shown = now; } }
  if (!shown && helper.on && Math.abs(t - helper.since) > .15) helper.close();
  // words, ground, controls
  const s = SCENES.findLastIndex((c) => c[0] <= t); if (s !== render.s) { render.s = s; const c = SCENES[s]; $('#cap').innerHTML = `<p class="st">${{ start: 'Way 1, Start my trip', chat: 'Way 2, from Your trips', edge: 'Edge case, no signal' }[kind]} · step ${s + 1} of ${SCENES.length}</p><h3>${c[1]}</h3><p>${c[2]}</p>${kind === 'start' && s === SCENES.length - 1 ? '' : '<p class="tip">Hold anything on the phone to ask Jugnu.</p>'}${kind === 'edge' && s === SCENES.length - 1 ? CREDIT : ''}`; $$('#toc button').forEach((e, i) => i === s ? e.setAttribute('aria-current', 'step') : e.removeAttribute('aria-current'));
    const h = c[5], hot = $('#hot'); hot.hidden = !h; if (h) { set(hot, { left: h[0] + 'px', top: h[1] + 'px', width: h[2] + 'px', height: h[3] + 'px', borderRadius: (h[3] > 60 ? 12 : 28) + 'px' }); hot.setAttribute('aria-label', 'Tap ' + h[4]); } }
  const c0 = SCENES[Math.max(0, s - 1)][4], c1 = SCENES[s][4], m = s ? at(t, SCENES[s][0], .6) : 1, cp = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), A = cp(c0), B = cp(c1);
  $('#stage').style.setProperty('--g', `rgb(${A.map((v, i) => Math.round(mix(v, B[i], m))).join(' ')})`);
  const cap = $('#cap'), cv = out(at(t, SCENES[s][0] + .05, .5)); if (s) rise(cap, cv, 18); else rise(cap, 1);
  $('#seek').value = t; $('#seek').style.setProperty('--v', t / DUR * 100 + '%'); $('#clock').value = clock(t) + ' / ' + clock(DUR);
}
const list = () => { $('#toc').innerHTML = SCENES.map((c, i) => `<button type="button" data-s="${i}">${c[3]}</button>`).join(''); }; list();

// ---- the section is one screen plus WALK.px for each second; its scroll position is the clock ----
const now = () => cl((WALK.top - sec.getBoundingClientRect().top) / WALK.px / DUR) * DUR, jump = (t) => { scroller.scrollTop += sec.getBoundingClientRect().top - WALK.top + t * WALK.px; };
let T = 0, stopAt = DUR, playing = 0, last = 0;
const label = () => { $('#play').textContent = playing ? 'Pause' : 'Play'; $('#play').classList.toggle('on', !!playing); $('#hot').classList.toggle('wait', !playing); };
const halt = () => { cancelAnimationFrame(playing); playing = 0; label(); }, hold = () => { halt(); scroller.glide?.stop(); };
const tick = (n) => { T = Math.min(stopAt, T + Math.max(0, Math.min(.05, (n - last) / 1000))); last = n; jump(T); render(T); if (T >= stopAt) return halt(); playing = requestAnimationFrame(tick); };
const go = (from, to = DUR) => { hold(); T = from; stopAt = to; last = performance.now(); jump(T); playing = requestAnimationFrame(tick); label(); };
const rest = (s) => SCENES[s][7];
$('#askit').onclick = (e) => { hold(); helper.main(e.currentTarget); };
$('#play').onclick = () => playing ? halt() : go(T >= DUR - .05 ? 0 : now()); $('#again').onclick = () => go(0);
$('#seek').oninput = (e) => { hold(); T = +e.target.value; jump(T); render(T); };
$('#hot').onclick = () => { const s = render.s; go(Math.max(now(), SCENES[s][6] - 1.6), s >= SCENES.length - 2 ? DUR : rest(s + 1)); };
$('#toc').onclick = (e) => { const b = e.target.closest('[data-s]'); if (b) { hold(); T = rest(+b.dataset.s); jump(T); render(T); } };
// the viewer's own choice, tapped in a reply or typed: everything under that reply is built again, then the film goes on to the new section
const choose2 = (turn, kind, words) => {
  const old = PATH.indexOf(kind); if (old >= 0 && old <= turn) { T = rest(old + 1); hold(); jump(T); return render(T); }
  Object.keys(typed).forEach((k) => { if (+k > turn) delete typed[k]; }); if (words) typed[turn + 1] = words;
  PATH = chatPath(PATH.slice(0, turn + 1), kind); const f = plot(); SCENES = f.scenes; HAND = f.hand; S.chat.innerHTML = chat.html; wire(); C = parts(); STOPS = beats(); list(); render.s = -1;
  go(Math.max(shows(turn), send(turn + 1) - .3), rest(turn + 2));
};
if (isChat) {
  const tapped = (e) => { const b = e.target.closest('[data-go]'); if (b) choose2(+b.closest('[data-at]').dataset.at, b.dataset.go); return b; }, ask = $('#ask');
  live.addEventListener('click', tapped); live.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && tapped(e)) e.preventDefault(); });
  ask.onfocus = hold; ask.oninput = () => ask.classList.remove('no');
  ask.onkeydown = (e) => { e.stopPropagation(); if (e.key !== 'Enter' || !ask.value.trim()) return; const words = ask.value.trim(), kind = chatHears(words), turn = Math.min(TURNS - 2, Math.max(0, AT.findLastIndex((a, i) => shows(i) <= T)));
    ask.value = ''; if (!kind) { ask.placeholder = 'Try stay, dates or experiences'; ask.classList.add('no'); return; } ask.placeholder = 'Ask about your trip'; ask.classList.remove('no'); ask.blur(); choose2(turn, kind === 'places' && !turn ? 'mood' : kind, words[0].toUpperCase() + words.slice(1)); };
}
const follow = () => { if (!playing) { const t = now(); if (Math.abs(t - T) > .005) { T = t; render(T); } } };
const own = (e) => { if (playing && !e.composedPath().some((n) => n.id === 'hot' || n.classList?.contains('bar'))) halt(); };   // the viewer's own scrolling takes over from Play
const keys = (e) => { if (playing && /^(Arrow|Page|Home|End)/.test(e.key)) halt(); }, dots = document.getElementById('dots');
const size = () => { const W = host.clientWidth, H = $('#stage').clientHeight, kind = W >= 1100 ? '' : W >= 700 || W > H ? 'two' : 'one'; $('#stage').className = kind; $('#stage').style.setProperty('--z', Math.max(.3, Math.min(1.25, (H - (kind === 'one' ? 250 : 130)) / 862, kind === 'one' ? (W - 60) / 408 : 9))); };
scroller.addEventListener('scroll', follow, { passive: true }); scroller.addEventListener('wheel', own, { passive: true }); scroller.addEventListener('touchstart', own, { passive: true }); addEventListener('keydown', keys); dots?.addEventListener('click', halt, true);
const fitted = new ResizeObserver(size); fitted.observe($('#stage'));
undo.push(halt, () => fitted.disconnect(), () => scroller.removeEventListener('scroll', follow), () => scroller.removeEventListener('wheel', own), () => scroller.removeEventListener('touchstart', own), () => removeEventListener('keydown', keys), () => dots?.removeEventListener('click', halt, true));
size(); label(); T = now(); render(T);
}
}
