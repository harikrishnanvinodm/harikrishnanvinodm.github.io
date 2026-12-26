// Jugnu: the information architecture and the user journey map, right after the walkthrough. Copied from the "Jugnu trip explainer" artifact.
// Each lives in its own shadow root. The small phones are filled from jugnu-walk/screens.js shortly before they scroll into view.
{
const page = PAGES.jugnu, at = page.segs.findLastIndex((g) => g.walk) + 1, dot = page.nav.findIndex((m) => m[1] === at - 1) + 1, y = page.nav[dot][3];
page.segs.splice(at, 0, { h: 0, maps: 'architecture', n: 'Information architecture', p: [], s: [] }, { h: 0, maps: 'journey', n: 'User journey', p: [], s: [] });
page.nav = [...page.nav.slice(0, dot), ['Information architecture', at, 0, y], ['User journey', at + 1, 0, y + 30], ...page.nav.slice(dot).map((m) => [m[0], m[1] + 2, m[2], m[3] + 60])]; page.pill = [page.pill[0], page.pill[1], page.pill[2] + 60];
}
const MAPS = {
css: `:host{display:block;--ink:#191919;--soft:#3d3a44;--violet:#7c3ed5;--deep:#5a22ad;--lilac:#dbd0ea;--ground:#f5f5f5;--mid:48px;--near:16px;font:400 17px/1.5 Inter,system-ui,sans-serif;color:var(--ink)}*{box-sizing:border-box;min-width:0}
h1,h2,h3,p,ol,ul,dl,dd,figure{margin:0;padding:0}ol,ul{list-style:none}img{display:block;max-width:100%}
h2{font:600 clamp(26px,2.758vw,53px)/1.2 Inter,system-ui,sans-serif;letter-spacing:-.01em;text-wrap:balance}h3{font:600 20px/1.3 Inter,system-ui,sans-serif;letter-spacing:-.01em}
.band{padding:max(48px,6.667vw) max(10.375vw,20px)}.st{margin-top:var(--near);font:600 clamp(22px,2.299vw,44px)/1.2 Inter,system-ui,sans-serif;letter-spacing:-.01em;text-wrap:balance}.lead{max-width:62ch;margin-top:var(--near);font-size:19px;color:var(--soft)}
button,.go{font:600 16px/1.2 Inter,system-ui,sans-serif;color:inherit;border:0;cursor:pointer;border-radius:99px;min-height:48px;padding:0 22px;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;background:#fff;position:relative;transition:border-radius .3s cubic-bezier(.2,0,0,1)}button:active{border-radius:12px}
button:not(.hot):not(#askit):after{content:"";position:absolute;inset:0;border-radius:inherit;background:currentColor;opacity:0;pointer-events:none;transition:opacity .2s}button:hover:after{opacity:.08!important}button:focus-visible:after,button:active:after{opacity:.1!important}
:focus-visible{outline:3px solid var(--violet);outline-offset:3px}.main{background:var(--violet);color:#fff}
/* a phone screen drawn from the Figma layers: 390 x 844, scaled by --z */
.ph{position:relative;width:calc(390px*var(--z));height:calc(844px*var(--z));border-radius:calc(44px*var(--z));background:#0b0b0b;box-shadow:0 0 0 calc(9px*var(--z)) #0b0b0b,0 4px 8px 3px #00000026,0 1px 3px #0000004d;flex:none}
.sc{position:absolute;left:0;top:0;width:390px;height:844px;transform:scale(var(--z));transform-origin:0 0;overflow:hidden;border-radius:42px;background:var(--ground);text-align:left;font-weight:400}[hidden]{display:none!important}
.sc .s{position:absolute;inset:0;overflow:hidden;border-radius:42px}.sc div,.sc p,.sc i{position:absolute;margin:0;padding:0}.sc i svg{display:block;overflow:visible}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`,
architecture: `<style>#architecture{background:#fff}.pick{display:flex;flex-wrap:wrap;gap:2px;margin-top:var(--mid)}.pick button{background:var(--ground);border-radius:8px}.pick button:first-child{border-radius:99px 8px 8px 99px}.pick button:last-child{border-radius:8px 99px 99px 8px}.pick button[aria-pressed=true]{background:var(--ink);color:#fff;border-radius:99px}.pick [aria-pressed=true]:before{content:"";width:14px;height:7px;margin-top:-5px;border:solid currentColor;border-width:0 0 2px 2px;rotate:-45deg}
.map{position:relative;overflow-x:auto;margin-top:var(--mid);padding:12px 6px 16px}.grid{position:relative;display:grid;grid-template-columns:repeat(8,minmax(118px,1fr));grid-template-rows:auto auto;column-gap:22px;row-gap:var(--mid);min-width:1090px}
.grid>svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.grid>svg path{fill:none;stroke:#b9aed0;stroke-width:3;stroke-linecap:round;stroke-dasharray:.1 9;transition:stroke .25s,opacity .25s}
.shot{--z:.3;display:flex;flex-direction:column;align-items:center;gap:var(--near);padding:0;min-height:0;border-radius:16px;background:none;text-align:center;font-weight:600;transition:opacity .25s}.shot b{font:600 16px/1.3 Inter,system-ui,sans-serif;max-width:8.5em;text-wrap:balance}
.grid.one .shot:not(.on){opacity:.28}.grid.one>svg path:not(.on){opacity:.3}.grid>svg path.on{stroke:var(--violet)}.shot:hover .ph{box-shadow:0 0 0 calc(9px*var(--z)) var(--violet)}
.map2{overflow-x:auto;margin-top:var(--mid);padding:2px 0 4px}.tree{--l:2px solid #8c7fae;min-width:1080px}.tree .root{display:block;width:max-content;margin:0 auto;padding:12px 32px;border-radius:12px;background:var(--violet);color:#fff;font:600 20px/1.3 Inter,system-ui,sans-serif}.tree .root+i{display:block;width:0;height:24px;margin:auto;border-left:var(--l)}
.lv{display:grid;grid-template-columns:repeat(5,1fr);gap:20px}.lv section{position:relative;padding-top:32px}.lv section:before{content:"";position:absolute;top:0;left:-10px;right:-10px;border-top:var(--l)}.lv section:first-child:before{left:calc(50% - 1px)}.lv section:last-child:before{right:calc(50% - 1px)}
.lv section:after{content:"";position:absolute;top:0;left:calc(50% - 1px);height:24px;border-left:var(--l)}.lv h3{position:relative;padding:12px;border-radius:12px;background:var(--ink);color:#fff;font-size:18px;text-align:center}.lv h3:before{content:"";position:absolute;left:calc(50% - 7px);top:-10px;border:7px solid #0000;border-top:9px solid #8c7fae;border-bottom:0}
.lv ul{padding-left:12px}.lv li{position:relative;padding:12px 0 0 20px}.lv ul ul{padding-left:10px}.lv ul ul li{padding-top:8px}.lv li:before{content:"";position:absolute;left:0;top:0;width:20px;height:32px;border-left:var(--l);border-bottom:var(--l);border-radius:0 0 0 8px}.lv ul ul li:before{height:25px}.lv li:not(:last-child):after{content:"";position:absolute;left:0;top:0;bottom:0;border-left:var(--l)}
.lv li>span{display:block;padding:8px 12px;border:1px solid #19191959;border-radius:8px;background:#fff;font:600 16px/1.4 Inter,system-ui,sans-serif}.lv ul ul span{padding:6px 10px;border-color:#19191933;background:var(--ground);font-weight:500;font-size:15px}.lv li>span.d{border-style:dashed;border-color:#8c8597;background:#fff;color:var(--soft)}
.note{margin-top:var(--near);color:var(--soft);font-size:16px}
</style><section class="band" id="architecture"><div class="in">
  <h2>Information architecture</h2><p class="st">Two ways in, one trip</p>
  <p class="lead">Start my trip opens the selector screens, one after the other. A trip picked from Your trips opens a chat, where Jugnu asks what to plan first and builds the next section from the answer. Both end on the same day map. Select a screen to see it in use.</p>
  <div class="pick" role="group" aria-label="Show a route"><button type="button" aria-pressed="true" data-r="">All screens</button><button type="button" aria-pressed="false" data-r="a">Start my trip</button><button type="button" aria-pressed="false" data-r="b">From Your trips</button></div>
  <div class="map" tabindex="0" role="region" aria-label="Screen map, scrolls sideways on small screens"><div class="grid" id="grid"></div></div>
  <div class="map2" tabindex="0" role="region" aria-label="Information architecture flowchart, scrolls sideways on small screens"><div class="tree" id="tree"></div></div>
  <p class="note">Dashed items appear as buttons or tabs in the design, but have no final screen in the Figma file yet.</p>
</div></section>`,
journey: `<style>#journey{background:var(--lilac)}.who{display:grid;grid-template-columns:auto 1fr 1fr;gap:16px 40px;align-items:start;margin-top:var(--mid);background:#fff;border-radius:28px;padding:24px}.who img{width:132px;height:146px;object-fit:cover;object-position:50% 20%;border-radius:12px}.who dt{font-weight:600;margin-top:12px}.who dt:first-child{margin-top:0}.who dd{color:var(--soft)}@media(max-width:700px){.who{grid-template-columns:1fr}.who dl+dl{margin-top:0}}
.jm{overflow-x:auto;margin-top:var(--mid);border-radius:28px;background:#fff}.jt{display:grid;grid-template-columns:116px repeat(6,minmax(166px,1fr));min-width:1112px;position:relative}
.jt>*{padding:16px;border-top:1px solid #19191926}.jt .top{border-top:0;padding-top:24px}.jt .rw{font-weight:600;font-size:16px;color:var(--soft);padding-left:24px}.jt p{font-size:16px;line-height:1.45}.jt .say{font-weight:600}
.jt .feel{grid-column:2/-1;padding:0;height:268px;position:relative}.feel svg{position:absolute;inset:0;width:100%;height:100%}.pin{position:absolute;transform:translate(-50%,-100%);display:grid;justify-items:center;width:150px}
.stk{position:relative;width:84px;height:66px}.stk i{position:absolute;width:42px;height:56px;border-radius:8px;background-size:cover;background-position:50%;box-shadow:0 1px 2px #0000004d,0 1px 3px 1px #00000026}.stk i:nth-child(1){left:0;top:8px;rotate:-7deg}.stk i:nth-child(2){right:0;top:8px;rotate:7deg}.stk i:nth-child(3){left:21px;top:0}
.pin b{width:26px;height:26px;border-radius:50%;background:var(--violet);color:#fff;font:600 14px/26px Inter,sans-serif;text-align:center;margin-top:4px}.pin span{position:absolute;top:100%;margin-top:6px;font:600 15px/1.25 Inter,sans-serif;text-align:center;background:#fff;padding:2px 6px;border-radius:8px}
.jt .see{min-height:40px;padding:0 16px;background:var(--ground);font-size:15px}.low{background:#f1ddde66}.jt .low .see{background:#fff}
</style><section class="band" id="journey"><div class="in">
  <h2>User journey</h2><p class="st">The lows come at booking and when the signal drops</p>
  <p class="lead">One traveller, one trip, from the first idea to the last walk. Jugnu does most of its work at the two low points.</p>
  <div class="who"><img src="jugnu-walk/persona.webp" alt="A smiling young man on a metro train"><dl><dt>Rohan, 36, the time-poor professional</dt><dd>Product manager in Bengaluru. Travels with his wife on four or five long weekends a year.</dd><dt>Scenario</dt><dd>A friend’s Udaipur story appears on a weekday evening. He wants a four-day break in December, without hours of planning.</dd></dl><dl><dt>What he expects</dt><dd>To decide in one sitting, and to have no surprises once he is there.</dd><dt>How to read this map</dt><dd>Rohan is a proto-persona. His thoughts and feelings are assumptions drawn from the design, to be tested with travellers.</dd></dl></div>
  <div class="jm" tabindex="0" role="region" aria-label="User journey map, scrolls sideways on small screens"><div class="jt" id="jt"></div></div>
</div></section>`,
};
function jugnuMap(kind, host, scroller) {
const root = host.attachShadow({ mode: 'open' }), undo = [], $ = (s, r = root) => r.querySelector(s), $$ = (s, r = root) => [...r.querySelectorAll(s)];
root.innerHTML = `<style>${MAPS.css}</style>${MAPS[kind]}`;
const phone = (name) => `<span class="ph" aria-hidden="true"><span class="sc" style="display:block" data-screen="${name}"></span></span>`;
if (kind === 'architecture') {
const NODES = [ // screen, label, column, row, film and step to open, routes
  ['home', 'Home', 1, '1/3', 'start:0', 'ab'], ['chat', 'Chat with Jugnu', '2/5', 1, 'chat:1', 'b'], ['mood', 'Pick a mood', 2, 2, 'start:1', 'a'], ['dates', 'Dates, people, budget', 3, 2, 'start:2', 'a'], ['match', 'Three trips that fit', 4, 2, 'start:3', 'a'],
  ['book', 'What to book', 5, 2, 'start:4', 'a'], ['map', 'Day trail map', 6, '1/3', 'start:5', 'ab'], ['stop', 'Stop details', 7, '1/3', 'start:6', 'ab'], ['offline', 'Edge case: offline guide', 8, '1/3', 'edge:1', 'ab']];
const LINKS = [['home', 'chat', 'b'], ['chat', 'map', 'b'], ['home', 'mood', 'a'], ['mood', 'dates', 'a'], ['dates', 'match', 'a'], ['match', 'book', 'a'], ['book', 'map', 'a'], ['map', 'stop', 'ab'], ['stop', 'offline', 'ab']];
const grid = $('#grid');
grid.innerHTML = '<svg aria-hidden="true"></svg>' + NODES.map(([id, label, c, r, s, routes]) => `<button type="button" class="shot" data-n="${id}" data-r="${routes}" data-s="${s}" style="grid-column:${c};grid-row:${r};align-self:center;justify-self:center">${phone(id)}<b>${label}</b></button>`).join('');
const wires = () => { const g = grid.getBoundingClientRect(), at = (n) => { const r = $(`[data-n=${n}] .ph`, grid).getBoundingClientRect(); return { l: r.left - g.left - 5, r: r.right - g.left + 5, y: r.top - g.top + r.height / 2 }; }, on = $('.pick [aria-pressed=true]').dataset.r;
  $('svg', grid).innerHTML = LINKS.map(([a, b, r]) => { const p = at(a), q = at(b), m = Math.min(60, (q.l - p.r) / 2); return `<path class="${on && r.includes(on) ? 'on' : ''}" d="M${p.r + 4} ${p.y}C${p.r + m} ${p.y} ${q.l - m} ${q.y} ${q.l - 4} ${q.y}"/>`; }).join(''); };
const route = (r) => { grid.classList.toggle('one', !!r); $$('.shot', grid).forEach((n) => n.classList.toggle('on', !!r && n.dataset.r.includes(r))); wires(); };
$$('.pick button').forEach((b) => b.onclick = () => { $$('.pick button').forEach((x) => x.setAttribute('aria-pressed', x === b)); route(b.dataset.r); });
const watchGrid = new ResizeObserver(wires); watchGrid.observe(grid); undo.push(() => watchGrid.disconnect());

const li = (x) => { const [n, ...kids] = [].concat(x), d = n[0] === '~'; return `<li><span${d ? ' class="d"' : ''}>${d ? n.slice(1) : n}</span>${kids.length ? `<ul>${kids.map(li).join('')}</ul>` : ''}</li>`; };
$('#tree').innerHTML = '<b class="root">Jugnu</b><i></i><div class="lv">' + [
  ['Home', [['Your trips', 'Status: dated, draft or idea'], ['Friends’ posts', 'Add to my trip', 'Likes and comments'], 'Connect Instagram']],
  ['Plan a trip', [['Start my trip', 'Mood', 'Dates, travellers, budget', 'Three matching trips'], ['From Your trips', 'Chat with Jugnu', 'What to plan first', ['Sections built from the answer', 'Experiences', 'Dates and budget', 'Stay', 'Getting there']]]],
  ['Book', ['Trip summary', ['Stay', '~Choose'], ['Getting there', '~Choose'], ['Experiences', '~Choose']]],
  ['Travel', [['Trail map', 'Days 1 to 4', 'Five stops a day'], ['Stop details', 'Photos and tickets', 'Directions', '~Swap stop'], ['Offline guide', 'Saved map', 'Landmark steps', 'Phrases and hotel details']]],
  ['Always in reach', ['Home tab', 'Hold anything to ask Jugnu', '~Trips tab', '~New post', '~Profile', '~Search', '~Notifications', '~Menu']],
].map(([t, l]) => `<section><h3>${t}</h3><ul>${l.map(li).join('')}</ul></section>`).join('') + '</div>';


const near = new IntersectionObserver((e) => { if (!e.at(-1).isIntersecting) return; near.disconnect();
  const fill = () => $$('[data-screen]').forEach((s) => { if (s.dataset.screen !== 'chat') { s.innerHTML = JUGNU_SCREENS[s.dataset.screen]; return; } s.innerHTML = jugnuChat(JUGNU_SCREENS).html; $$('[class*=dots]', s).forEach((d) => d.remove()); });
  if (window.JUGNU_SCREENS) return fill(); const s = document.createElement('script'); s.src = 'jugnu-walk/screens.js'; s.onload = fill; document.head.append(s); }, { root: scroller, rootMargin: '150% 0px' });
near.observe(host); undo.push(() => near.disconnect());
} else {
const PHASES = [ // phase, does, thinks, feeling 0 to 100, word, photos, what Jugnu does, opportunity, scene
  ['Get inspired', 'Sees a friend’s sunrise photo from Udaipur and saves it.', '“We should go there.”', 82, 'Excited', ['birds', 'boat', 'sunset'], 'Puts the story in the feed, with Add to my trip on it.', 'Show how many posts are saved for each place.', 'start:0'],
  ['Find a start', 'Taps Start my trip and picks a mood.', '“I don’t know what to type.”', 50, 'Unsure', ['alley', 'thali', 'sunset'], 'Shows four moods to tap, in place of an empty chat.', 'Remember the moods chosen on past trips.', 'start:1'],
  ['Settle the details', 'Sets dates, two travellers and a budget. Compares three trips.', '“This one is within budget.”', 66, 'Relieved', ['kochi', 'houseboat', 'boatpal'], 'Asks for all three on one screen, then lists only trips that fit.', 'Offer nearby dates when a work week moves.', 'start:2'],
  ['Book', 'Checks the stay, travel and experiences.', '“What will this really cost?”', 24, 'Wary', ['yellow', 'window', 'gate'], 'Keeps the whole trip on one list, built from posts he saved.', 'Show a running total beside the ₹22,000 budget.', 'start:4'],
  ['Explore the day', 'Follows five stops on the trail map.', '“I know what comes next.”', 90, 'Free', ['gate', 'dome', 'facade'], 'Shows photos, times and tickets for each stop, and lets him swap one.', 'Suggest a swap when a stop runs late.', 'start:5'],
  ['Walk without signal', 'Walks to lunch through the old city.', '“Are we still going the right way?”', 34, 'Uneasy, then steady', ['alley', 'door', 'thali'], 'Guides by landmarks from a saved map, with hotel details ready.', 'Save the next day’s map on hotel Wi-Fi.', 'edge:1']];
const jt = $('#jt'), rowOf = (name, cell) => `<div class="rw">${name}</div>` + PHASES.map((p, i) => `<div class="${i === 3 || i === 5 ? 'low' : ''}">${cell(p, i)}</div>`).join('');
jt.innerHTML = `<div class="rw top"></div>${PHASES.map((p, i) => `<div class="top ${i === 3 || i === 5 ? 'low' : ''}"><h3>${p[0]}</h3></div>`).join('')}` + rowOf('Doing', (p) => `<p>${p[1]}</p>`) + rowOf('Thinking', (p) => `<p class="say">${p[2]}</p>`) + `<div class="rw">Feeling</div><div class="feel" id="feel"></div>` + rowOf('What Jugnu does', (p) => `<p>${p[6]}</p>`) + rowOf('Opportunity', (p) => `<p>${p[7]}</p>`) + rowOf('In the app', (p) => `<button type="button" class="see" data-s="${p[8]}">See this step</button>`);
const feel = $('#feel'), trail = () => { const w = feel.clientWidth, c = w / 6, y = (v) => 222 - v * 1.36, p = PHASES.map((q, i) => [c * (i + .5), y(q[3])]);
  const d = p.reduce((s, [x, v], i) => i ? s + `C${p[i - 1][0] + c / 2} ${p[i - 1][1]} ${x - c / 2} ${v} ${x} ${v}` : `M0 ${v + 18}Q${x / 2} ${v} ${x} ${v}`, '');
  feel.innerHTML = `<svg aria-hidden="true"><rect x="${c * 3}" width="${c}" height="100%" fill="#f1ddde66"/><rect x="${c * 5}" width="${c}" height="100%" fill="#f1ddde66"/><path d="${d}" fill="none" stroke="#7c3ed5" stroke-width="5" stroke-linecap="round" stroke-dasharray=".1 11"/></svg>` + PHASES.map((q, i) => `<div class="pin" style="left:${p[i][0]}px;top:${p[i][1] + 13}px"><div class="stk">${q[5].map((f) => `<i style="background-image:url(jugnu-walk/${f}.webp)"></i>`).join('')}</div><b>${i + 1}</b><span>${q[4]}</span></div>`).join(''); };
const watchFeel = new ResizeObserver(trail); watchFeel.observe(jt); undo.push(() => watchFeel.disconnect());


}
$$('[data-s]').forEach((b) => b.onclick = () => { const [film, step] = b.dataset.s.split(':'); openStep(scroller, film, +step); });
return { stop() { undo.forEach((f) => f()); } };
}
// where each step of the two walkthroughs has settled, in seconds
const STEPS = { start: [1.2, 5.6, 8.8, 13.6, 17.2, 23.3, 25.8], chat: [1, 7.6], edge: [1.2, 4.5] };
function openStep(scroller, film, step) { const w = scroller.querySelector(`[data-film=${film}]`); scroller.glide.to(scroller.scrollTop + w.getBoundingClientRect().top - WALK.top + STEPS[film][step] * WALK.px); }
