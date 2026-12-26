// MY JOURNEY: the top of the About cube opens into four squares. They fold back in, two plain faces close the cube, and it stretches into a cuboid holding the CV.
// ---------------------------------------------------------------------------------------------
// HOW TO FILL THIS IN
// In the CV, anything marked  todo: true  is hidden on the site. Replace its text with your own and delete  todo: true  and it appears.
// Leave a text empty ('') to hide it, and delete a whole {...} line to remove the entry. The layout adjusts by itself.
// The squares tell the story in order. The CV is ordered for someone who is hiring: who you are, whether you fit, proof, then background.
// ---------------------------------------------------------------------------------------------

// 1. The four squares of the cutout, in the order they light up and fold. Keep each one short: it is a headline, the CV has the detail.
// Each square is read in this order, from the biggest text to the smallest:
//   key: the one thing to remember, in the largest letters   what: the small label above it, saying what kind of thing this is
//   where: the place, in bold   more: the detail, in grey   note: one line of proof   when: the dates, always along the bottom
// Put **two stars** round the words that matter most in any text and they turn bright and bold.
// photo: a picture that floats in beside the square while it is lit (file name in this folder)   alt: what it shows
const JOURNEY = { title: 'MY JOURNEY', panels: [
  { what: 'Bachelor’s degree', key: 'Mechanical Engineering', where: 'TKMCE', more: 'Kerala Technological University', when: '2018 – 2022' },
  { what: 'Master’s degree', key: 'Product Design', where: 'National Institute of Design', more: 'Ahmedabad', when: '2023 – 2026', photo: 'nid.webp', alt: 'Entrance wall of the National Institute of Design, Ahmedabad' },
  { what: 'Internship experience', key: 'Industrial Designer', where: 'Future Factory', note: 'Client projects for **Raulimex, Dilmah** and **Godrej**.', when: 'Oct 2025 – Apr 2026', photo: 'nuvo-presentation.webp', alt: 'Harikrishnan standing beside a screen that shows Nuvo, his smart induction cooktop' },
  { what: 'What motivates me', key: 'An innate curiosity', where: 'to understand and implement technology via better design.' },
] };

// 2. The CV on the front of the cuboid.
const CV = {
  name: 'Harikrishnan V',
  role: 'Multi-disciplinary designer focusing on **user experience** and **product design**',
  // answers "are they a fit, and when can they start?"
  facts: [
    { label: 'Available', text: 'Graduating January 2027' },
    { label: 'Looking for', text: 'Role, place, start date', todo: true },
    { label: 'Based in', text: 'City, open to relocating?', todo: true },
  ],
  // link: 'mailto:you@example.com' or 'https://...'. A file placed in the site folder works too: link: 'cv.pdf'
  contact: [
    { text: 'Email', link: 'mailto:harikrishnan_v@nid.edu' },
    { text: 'LinkedIn', link: 'https://www.linkedin.com/in/harikrishnan-vinod-m/' },
    { text: 'Download CV (PDF)', link: '', todo: true },
  ],
  // newest first. points: what you owned, what you decided, what changed because of it (a number if you have one)
  experience: [
    { what: 'Industrial Designer', where: 'Future Factory (Internship)', when: 'Oct 2025 – Apr 2026', points: [
      { text: 'Worked on multiple client projects for **Raulimex, Dilmah** and **Godrej**.' }, { text: 'Designed an **induction cooktop** as part of my graduation project.' }, { text: 'What changed because of it, with a number if you have one.', todo: true } ] },
    { what: 'Role title', where: 'Company, city', when: 'Dates', todo: true, points: [
      { text: 'What you owned.', todo: true }, { text: 'What changed because of it.', todo: true } ] },
  ],
  // open: the project's short name in pages.js. Clicking it opens that project page
  projects: [
    { what: 'Nuvo', where: 'Smart induction cooktop', open: 'nuvo', note: 'Your role and the result, in one line.', todo: true },
    { what: 'Elara', where: 'Mini massager for neck pain', open: 'elara', note: 'Your role and the result, in one line.', todo: true },
    { what: 'SeeDe', where: 'Spice harvesting ladder', open: 'seede', note: 'Your role and the result, in one line.', todo: true },
  ],
  education: [
    { what: 'Master’s Degree in Product Design', where: 'National Institute of Design, Ahmedabad', when: '2023 – 2026' },
    { what: 'Bachelor of Technology in Mechanical Engineering', where: 'TKMCE, Kerala Technological University', when: '2018 – 2022' },
  ],
  approach: { text: '**An innate curiosity** to understand and implement technology via better design.' },
  skills: { text: 'Six to eight skills, strongest first', todo: true },
  tools: { text: 'The software and workshop tools you rely on', todo: true },
  awards: { text: 'Awards, exhibitions or publications', todo: true },
};

// ---- the scene -------------------------------------------------------------------------------
// tj is the scroll position inside this part, in screen heights. Everything below is a function of it, so it runs both ways.
// tip: the About cube tips forward until its top faces us   open: that top face opens out into the flat cutout, all six faces of it   look: all of it, flat
// step: one square comes to one half of the screen and grows as it lights up, then folds in   hold: extra time to read it   stay: the same for a square that has a photo   lids: the cube tilts so we can see into it, and two plain faces swing in to close it
// settle: the closed cube comes to the middle   rest: the finished cube is held for a moment   grow: it stretches into the cuboid   face: the cuboid faces the screen   read: the CV rests   leave: it becomes the main cube again
const JT = { tip: 1.15, open: 1.3, look: .4, step: .8, hold: .25, stay: .6, lids: 1.3, settle: .4, rest: .25, grow: .75, face: .55, read: 1.3, leave: 1 };
// column and row of the four squares, then of the two plain faces joined to the last one: below it and beside it. Together they are a complete unfolded cube
const STAIR = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 1]], LAST = 3;
// which way the cube opens: 1 = the first square is at the top left and the others open out to the right. -1 = the mirror image of that
const DIR = 1;
// where each of the four squares stands while it is lit, on computers: 0 is the middle of the screen, -.3 is 30% of its width further left, .25 is 25% further right.
// A photo takes the other half of the screen. The last square ends in the middle, where the cube closes. Phones always use the middle
const STAND = [-.3, -.24, .25, 0], SIDE = STAND[0];
// how strongly a folding square tilts away: smaller is stronger (distance of the eye, in squares)
const DEPTH = 3;
// small 4x4 matrices, in the order CSS matrix3d wants them
const M4 = {
  mul(a, b) { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
  move: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1],
  rx(d) { const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; },
  ry(d) { const a = d * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; },
};
function buildJourney(stage, tools) {
  const { cuboid, HALO, split, headline, clamp, mix, seg, io, calm, len, open } = tools, B = 280, make = (t, c, h) => { const e = document.createElement(t); e.className = c; if (h) e.innerHTML = h; return e; };
  const root = make('div', 'journey'); root.id = 'journey'; stage.append(root); root.setAttribute('aria-label', 'My journey');
  const safe = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rich = (s) => safe(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');   // **words** that matter most
  const line = (c, s) => s ? `<div class="${c}"><span>${rich(s)}</span></div>` : '';
  const MID = STAIR.map(([x, y]) => [DIR * (x - 1) * B, (y - .5) * B]), H = B / 2;
  // Where every square is. a: three fold amounts (0 flat, 1 folded), each folded square hangs on the next, so the closed part rolls along the stairs.
  // lid: the same for the two plain faces, which hang on the last square
  const side = (m, d0, a, d = d0 * DIR) => M4.mul(m, M4.mul(M4.mul(M4.move(d * H, 0, 0), M4.ry(d * 90 * a)), M4.move(d * H, 0, 0))), down = (m, d, a) => M4.mul(m, M4.mul(M4.mul(M4.move(0, d * H, 0), M4.rx(-d * 90 * a)), M4.move(0, d * H, 0)));
  function fold(a, lid) {
    const o = []; o[3] = M4.move(MID[3][0], MID[3][1], 0); o[2] = side(o[3], -1, a[2]); o[1] = down(o[2], -1, a[1]); o[0] = side(o[1], -1, a[0]);
    o[4] = down(o[3], 1, lid[0]); o[5] = side(o[3], 1, lid[1]); return o;
  }
  // The opening: the first square is the top of the About cube, and the other five unfold from behind it one after the other
  function unfold(b) { const o = []; o[0] = M4.move(MID[0][0], MID[0][1], 0); o[1] = side(o[0], 1, b[0]); o[2] = down(o[1], 1, b[1]); o[3] = side(o[2], 1, b[2]); o[4] = down(o[3], 1, b[3]); o[5] = side(o[3], 1, b[4]); return o; }
  // ---- the parts
  const el = make('div', 'jc'), under = make('div', 'ju', `<svg><path class="fill"/><g fill="none" stroke="#fff" stroke-linejoin="round">${HALO.map(() => '<path/>').join('')}</g><path class="rim"/><path class="rim"/></svg>`), hold = make('div', 'hold'), net = make('div', 'net');
  const f = JOURNEY.panels.map((p) => { const e = make('div', 'jf', `<div class="out${p.todo ? ' todo' : ''}"><i class="cut"></i><i class="lit"></i><i class="rimmed"></i><div class="tx">${line('w', p.what)}${line('h' + (String(p.key).length > 26 ? ' long' : ''), p.key)}${line('o', p.where)}${line('m', p.more)}${line('n', p.note)}${line('d', p.when)}</div></div><div class="in"></div>`); net.append(e); return { e, tx: e.querySelector('.tx'), on: false, hi: -1, dim: -1 }; });
  // while the cube closes, every side except the front is drawn here, underneath it: back, left, bottom, top, then the right hand side
  const shell = make('div', 'ju shell', `<svg>${[0, 2, 4, 1, 5].map((i) => `<g data-i="${i}" stroke-linejoin="round"><path/>${i > 3 ? HALO.map(([w, o]) => `<path class="gl" stroke-width="${w}" stroke-opacity="${o * 1.6}"/>`).join('') : ''}</g>`).join('')}</svg>`), walls = [...shell.querySelectorAll('g')].map((g) => ({ g, i: +g.dataset.i, p: [...g.children] }));
  const t_ = (p) => p.todo ? ' todo' : '', block = (n, h, body, c = '') => body ? `<section class="${c}"><h3 class="cl" style="--n:${n}">${h}</h3>${body}</section>` : '';
  const item = (p, n, extra = '') => `<div class="ci${t_(p)}" style="--n:${n}"><div class="ch"><b>${safe(p.what)}</b>${p.when ? `<em>${safe(p.when)}</em>` : ''}</div>${p.where ? `<p class="co">${safe(p.where)}</p>` : ''}${extra}</div>`;
  const small = (p, n) => p && p.text && !p.todo ? `<p class="cp${t_(p)}" style="--n:${n}">${rich(p.text)}</p>` : '';
  // only what is filled in is shown
  const done = (list) => list.filter((p) => !p.todo), whole = (p) => p && !p.todo ? p : null;
  const cv = make('article', 'cv', `<div class="hd"><div class="cw" style="--n:0"><h2>${safe(CV.name)}</h2><p>${rich(CV.role)}</p></div>
    <div class="cc" style="--n:2">${done(CV.contact).map((p) => p.link ? `<a class="${t_(p)}${/^mailto:/.test(p.link) ? ' first' : ''}" href="${safe(p.link)}"${/^https?:/.test(p.link) ? ' target="_blank" rel="noopener"' : ''}>${safe(p.text)}</a>` : `<span class="${t_(p)}">${safe(p.text)}</span>`).join('')}</div><dl class="cf${done(CV.facts).length === 1 ? ' one' : ''}" style="--n:1">${done(CV.facts).map((p) => `<div class="${t_(p)}"><dt>${safe(p.label)}</dt><dd>${safe(p.text)}</dd></div>`).join('')}</dl></div>
    <div class="cg"><div class="k1">${block(3, 'Experience', done(CV.experience).map((p, i) => item(p, 4 + i, p.points && done(p.points).length ? `<ul>${done(p.points).map((q) => `<li class="${t_(q)}">${rich(q.text)}</li>`).join('')}</ul>` : '')).join(''), 'main')}</div>
    <div class="k2">${block(4, 'Selected projects', CV.projects.map((p, i) => `<button class="ci cb" style="--n:${5 + i}" data-open="${safe(p.open)}"><span class="ch"><b>${safe(p.what)}</b><em>View project</em></span>${p.where ? `<span class="co">${safe(p.where)}</span>` : ''}${p.note && !p.todo ? `<span class="cn">${rich(p.note)}</span>` : ''}</button>`).join(''), 'main')}</div>
    <div class="k3">${block(5, 'Education', done(CV.education).map((p, i) => item(p, 6 + i)).join(''), 'main')}${block(8, 'Skills', small(CV.skills, 8))}${block(9, 'Tools', small(CV.tools, 9))}${block(10, 'Recognition', small(CV.awards, 10))}</div></div>${whole(CV.approach) ? `<div class="cq" style="--n:11"><h3 class="cl">What motivates me</h3><p>${rich(CV.approach.text)}</p></div>` : ''}`);
  // photos: banners that come out beside their square and leave to the right, in the direction the journey moves. On phones they float in above it
  const banners = JOURNEY.panels.map((p, i) => { if (!p.photo) return null; const b = make('figure', 'ban', `<img src="${safe(p.photo)}" alt="${safe(p.alt)}">`), img = b.firstChild; img.onload = () => size(...last); return { i, b, img }; }).filter(Boolean);
  hold.append(net); el.append(under, shell, hold, ...banners.map((n) => n.b), cv); root.append(el);
  cv.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) { e.stopPropagation(); open(b.dataset.open); } });
  const title = make('h2', 'jt', safe(JOURNEY.title)); title.setAttribute('aria-label', 'My journey'); root.append(title); const letters = split(title); let said = 0;
  const halo = [...under.querySelectorAll('g path')], fill = under.querySelector('.fill'), [rim, inner] = under.querySelectorAll('.rim');
  // ---- the times, in screen heights
  const r0 = JT.open + JT.look, STAY = JOURNEY.panels.map((p, i) => i === LAST ? 0 : p.photo ? JT.stay : JT.hold), FROM = STAY.map((_, i) => r0 + i * JT.step + STAY.slice(0, i).reduce((a, b) => a + b, 0)), lidAt = FROM[LAST] + JT.step * .9, shutAt = lidAt + JT.lids, midAt = shutAt + JT.settle, growAt = midAt + JT.rest, faceAt = growAt + JT.grow * .6, readAt = faceAt + JT.face;
  let titleStays = true, titleShift = 0, vw = 1, vh = 1, u = 250, tour = false, near = 300, cy = 0, U = 1, on = false, veil = [], box = { w: 1, h: 1, y: 0, pan: 0 }, leaveAt = 9, end = 10, reading = false, shutWas = false, shutSec = 0;
  // which square is on: 0 to 1 is the first one (lit until .5, folding after that), and so on
  const step = (l) => { let i = 0; while (i < LAST && l >= FROM[i + 1]) i++; const v = l - FROM[i], lit = JT.step * .5 + STAY[i]; return i === LAST || v < 0 ? i + v / JT.step : i + (v < lit ? .5 * v / lit : .5 + (v - lit) / JT.step); };
  let last = [1, 1, 0, 1];
  function size(w, h, edge, unit) {
    last = [w, h, edge, unit];
    vw = w; vh = h; U = unit; u = Math.min((vh - 100) / 3.04, (vw - 28) / 4.04, 330); tour = vw < vh * 1.15; near = tour ? Math.min(vw * .74, (vh - 56) * .56, 340) : Math.min((vh - 56) * .58, vw * .36, 460); cy = 56 + (vh - 56) / 2;
    // the title sits in the empty top right corner of the staircase, or above it on phones
    const at = vw / 2 + .16 * u * DIR, high = vh > vw * 1.2, s = title.style; s.fontSize = '100px'; const room = high ? vw - 2 * edge : Math.min(DIR > 0 ? vw - edge - at : at - edge, 1.85 * u), fs = Math.min(64 * U, room / (title.offsetWidth || 1) * 100); s.fontSize = fs + 'px'; s.left = (high ? edge : DIR > 0 ? at : at - title.offsetWidth) + 'px'; s.top = Math.max(66, high ? cy - 1.5 * u - fs * 1.6 : cy - 1.5 * u + 2) + 'px';
    titleShift = tour ? 0 : Math.max(20, Math.min(vw * (.5 + SIDE) - near / 2, vw - edge - title.offsetWidth)) - title.offsetLeft;   // over a lit square the title lines up with its left edge
    titleStays = !tour && title.offsetTop + title.offsetHeight + 12 < cy - near / 2;   // the title stays while there is room for it above a square
    for (const l of letters) { l.x = l.s.offsetLeft + l.s.offsetWidth / 2; l.y = l.s.offsetTop + l.s.offsetHeight / 2; l.w = l.s.offsetWidth; }
    // the CV is as tall as its text. If that is taller than the screen, scrolling moves it up before the cuboid leaves
    const slim = vw < 700, W = Math.min(vw - (slim ? 24 : 136), 1304 * Math.max(1, vw / 1440)), free = vh - 56 - (slim ? 24 : 48); cv.style.width = W + 'px'; cv.style.height = 'auto';
    // the letters are as large as the window allows without scrolling
    for (let c = slim ? 1 : clamp(vw / 1440 * 1.3, 1, 1.7); ; c -= .05) { cv.style.setProperty('--c', Math.max(1, c)); if (c <= 1 || cv.offsetHeight <= free) break; }
    const tall = cv.offsetHeight, Hc = slim ? tall : Math.max(tall, free), pan = Math.max(0, Hc - free); cv.style.height = Hc + 'px'; box = { w: W, h: Hc, y: pan ? 56 + (vh - 56 - free) / 2 + Hc / 2 : cy, pan };
    leaveAt = readAt + JT.read + pan / (vh * len); end = leaveAt + JT.leave + .2; return JT.tip + end;
  }
  const zoom = (l) => io(l, r0 - JT.look * .5, r0 + .2) * (1 - io(l, shutAt, midAt));   // the view moves in close, square by square
  function draw(tj, sec, dt, home) {                                     // home: where the main cube is, so this cube can become it
    const l = tj - JT.tip, show = l > 0 && l < end - .001; if (show !== on) { on = show; root.style.visibility = show ? 'visible' : 'hidden'; }
    if (!show) { const k = tj > 0 && l <= 0 ? io(tj, 0, JT.tip * .7) : 0; veil = k ? [[mix(home.x, vw / 2, k), mix(home.y, cy, k), u * .8 * k, u * .8 * k, 1]] : []; said = 0; return; }
    const t = step(l), shut = l >= shutAt, set = io(l, shutAt + .08, midAt), turn = io(l, lidAt + JT.lids * .06, lidAt + JT.lids * .46), grow = io(l, growAt, growAt + JT.grow), face = io(l, faceAt, readAt), leave = io(l, leaveAt + .12, end - .42);
    // the cutout and the cube face the screen straight on. Only the square that is folding tilts, seen from right in front of the square it folds onto.
    const op = l / JT.open, opening = op < 1, B_ = [io(op, 0, .36), io(op, .17, .53), io(op, .35, .71), io(op, .54, .9), io(op, .64, 1)].map((v) => 1 - v), A = [0, 1, 2].map((i) => io(t, i + .5, i + 1)), lp = (l - lidAt) / JT.lids, lid = [io(lp, .2, .58), io(lp, .48, .94)], M = opening ? unfold(B_) : fold(A, lid);
    const turned = opening ? clamp(Math.floor((3 - B_[0] - B_[1] - B_[2])), 0, 2) : clamp(Math.floor(t), 0, 2), eye = opening ? 1 - B_[turned] : A[turned], ox = mix(MID[turned][0], MID[turned + 1][0], eye), oy = mix(MID[turned][1], MID[turned + 1][1], eye), deep = (1 - set) * (1 - seg(turn, 0, .6)) / (DEPTH * B), zm = zoom(l), pan = io(l, 0, JT.open * .95), near2 = io(lp, 0, .28);
    const w0 = clamp(t, 0, LAST), va = Math.floor(w0), vb = Math.min(LAST, va + 1), vm = io(w0 - va, .5, 1), ease = Math.sin(Math.PI * clamp((w0 - va - .5) * 2));   // ease: it backs off a little while a square folds, then moves in on the next
    let hush = 0; const stand = tour ? 0 : mix(STAND[va], STAND[vb], vm);
    let x = vw / 2 + stand * vw * zm * (1 - near2), y = cy + (l < FROM[1] && titleStays ? vh * .095 * Math.sin(Math.PI * zm ** .6) : 0), s = u, F = [mix(MID[0][0], H * DIR, pan), mix(MID[0][1], H, pan), 0];                   // it starts as one square in the middle of the screen
    { F = [mix(F[0], mix(MID[va][0], MID[vb][0], vm), zm), mix(F[1], mix(MID[va][1], MID[vb][1], vm), zm), 0]; s = mix(s, near * (1 - (tour ? .1 : .2) * ease), zm); }
    if (near2) { F = [mix(F[0], MID[3][0] + H * .8 * DIR, near2), mix(F[1], MID[3][1] + H * .7, near2), -H * turn]; y = mix(y, cy, near2); s = mix(s, Math.min(330, (vw - 28) / 2.06, (vh - 110) / 2.4), near2); }   // room for the two plain faces
    const cube = tour ? Math.min(vw * .6, vh * .34, 300) : Math.min(360, (vh - 56) * .46), s3 = s;
    if (set) { F = [mix(MID[3][0] + H * .8 * DIR, MID[3][0], set), mix(MID[3][1] + H * .7, MID[3][1], set), -H]; s = mix(s3, cube, set); }
    // cube to cuboid: it turns to show its depth, stretches, then faces the screen. On the way out it turns the other way and becomes the main cube
    let th = -34 * DIR * turn * (1 - face), pi = 22 * turn * (1 - face), w = mix(s, box.w, grow), h = mix(s, box.h, grow), d = mix(s, Math.min(220, box.h * .32), grow);
    const y0 = y; y = mix(y, box.y, grow) - Math.max(0, Math.min(box.pan, (l - readAt - JT.read * .35) * vh * len)); if (box.pan && l < readAt) y = mix(y0, box.y, grow);
    if (leave) { x = mix(x, home.x, leave); y = mix(y, home.y, leave); w = mix(w, home.w, leave); h = mix(h, home.h, leave); d = mix(d, home.d, leave); th = (((home.th + 180) % 360 + 360) % 360 - 180) * io(l, leaveAt, end - .42); pi = home.pi * io(l, leaveAt, end - .46); }   // it lands exactly on the main cube
    // while it is tilted, keep all of it between the top bar and the bottom edge
    { const a = Math.abs(th) * Math.PI / 180, b = pi * Math.PI / 180, need = h * Math.cos(b) + (w * Math.sin(a) + d * Math.cos(a)) * Math.sin(b), room = Math.max(vh - 56 - 48, box.pan ? h : 0), wide = w * Math.cos(a) + d * Math.sin(a), k = grow ? mix(1, Math.min(1, room / need, (vw - 16) / wide), clamp(b / .06)) : 1; w *= k; h *= k; d *= k; }
    el.style.opacity = 1 - seg(l, end - .3, end - .08);
    const ax = th * Math.PI / 180, ay = pi * Math.PI / 180, cs = Math.cos(ax), sn = Math.sin(ax), at = (X, Y, Z) => { X -= F[0]; Y -= F[1]; Z -= F[2]; return [x + (X * cs + Z * sn) * s / B, y + (Y * Math.cos(ay) + (Z * cs - X * sn) * Math.sin(ay)) * s / B]; };
    const q = clamp((l - shutAt) / (JT.step * .5)), soft = seg(q, .5, 1), panels = (1 - seg(grow, 0, .1)) * seg(l, 0, .06); hold.style.visibility = panels > .004 ? 'inherit' : 'hidden'; hold.style.opacity = panels;
    if (panels > .004) {
      net.style.transform = `translate(${x}px,${y}px) scale(${s / B}) rotateX(${-pi}deg) rotateY(${th}deg) translate3d(${-F[0]}px,${-F[1]}px,${-F[2]}px)${deep > 1e-7 ? ` translate(${ox}px,${oy}px) matrix3d(1,0,0,0,0,1,0,0,0,0,1,${-deep.toFixed(7)},0,0,0,1) translate(${-ox}px,${-oy}px)` : ''}`; net.classList.toggle('closed', shut); net.style.setProperty('--r', 14 * soft + 'px'); net.style.setProperty('--shut', q);
      net.style.setProperty('--sheet', 1); net.style.setProperty('--line', 1);
      hush = tour || DIR * STAND[2] > 0 || !JOURNEY.panels[2].photo ? 0 : seg(t, 1.58, 1.8) * (1 - seg(t, 2.68, 2.92)); if (f[3].hush !== hush) { f[3].hush = hush; f[3].e.style.opacity = 1 - hush; }   // the squares beside the third one lie where its photo stands: they step back until it has gone
      const plain = seg(l, lidAt + JT.lids * .2, lidAt + JT.lids * .5), arrive = opening ? 1 - seg(op, .05, .45) : 0;
      f.forEach((p, i) => {
        const back = opening ? i > 0 && B_[i - 1] > .87 : i < LAST && lp > 0 || i < LAST && A[i] > .5 && A[i] * Math.PI / 2 >= Math.atan2(DEPTH, A[i] - .5) - .02; if (p.back !== back) { p.back = back; p.e.style.visibility = back ? 'hidden' : ''; }   // folded away behind the next square
        p.e.style.transform = `matrix3d(${M[i].map((v) => +v.toFixed(5)).join()})`; const want = op > [.2, .4, .58, .78][i]; if (p.on !== want) { p.on = want; p.e.classList.toggle('on', want); }
        const hi = +Math.max(i ? 0 : arrive, seg(t, i - .3, i + .08) * (1 - (i < LAST ? seg(t, i + .72, i + 1.02) : plain))).toFixed(3), quiet = seg(t, -.3, .05) * (1 - plain), dim = +(1 - quiet * (1 - hi) * (tour ? .72 : .6)).toFixed(3);
        if (p.hi !== hi) { p.hi = hi; p.e.style.setProperty('--hi', hi); } if (p.dim !== dim) { p.dim = dim; p.e.style.setProperty('--dim', dim); p.tx.style.opacity = dim; }
      });
    }
    // the sides of the cube while it closes. The two plain ones appear beside the last square, then swing in
    const quietAll = seg(t, -.3, .05), shellOn = grow < .1 ? (1 - seg(q, .35, .6)) * seg(l, 0, .06) : 0; shell.style.visibility = shellOn > .004 ? 'inherit' : 'hidden';
    if (shellOn > .004) {
      shell.style.opacity = shellOn;
      const spot = (m, X, Y) => { const a = m[0] * X + m[4] * Y + m[12], b = m[1] * X + m[5] * Y + m[13], c = m[2] * X + m[6] * Y + m[14], k = 1 - deep * c, v = at((a - ox) / k + ox, (b - oy) / k + oy, c / k); return v[0].toFixed(1) + ' ' + v[1].toFixed(1); };
      for (const n of walls) {
        const plainOne = n.i > 3, a = !plainOne ? 1 : opening ? B_[n.i - 1] : lid[n.i - 4], seen = plainOne ? +(!opening || a < .9) : +(lp > 0), hot = plainOne ? seg(lp, 0, .16) * (1 - seg(lid[n.i - 4], .75, 1)) : 0; if (n.seen !== seen) { n.seen = seen; n.g.style.visibility = seen ? 'inherit' : 'hidden'; } if (!seen) continue;
        const d = 'M' + [[-H, -H], [H, -H], [H, H], [-H, H]].map(([X, Y]) => spot(M[n.i], X, Y)).join('L') + 'Z', f = Math.round(mix(n.i === 0 || n.i === 2 ? 6 : 11, 30, hot)), c = Math.round(mix(lp > 0 ? 190 : mix(215, tour ? 105 : 130, quietAll), 255, hot));
        if (plainOne && n.hush !== hush) { n.hush = hush; n.g.style.opacity = 1 - hush; }
        for (const p of n.p) p.setAttribute('d', d); n.p[0].setAttribute('fill', `rgb(${f},${f},${f})`); n.p[0].setAttribute('stroke', `rgb(${c},${c},${c})`); n.p[0].setAttribute('stroke-width', Math.max(.7, 1.6 * Math.min(1, s / B)) + hot); for (const p of n.p.slice(1)) p.style.opacity = hot;
      }
    }
    // closed: rounded outline and glow, like every other cube on the site
    if (shut && !shutWas) shutSec = sec; shutWas = shut; const flash = shut && !calm ? Math.exp(-(sec - shutSec) * 2.2) : 0, glow = q * (.55 + .9 * flash + .45 * Math.sin(Math.PI * grow) - .3 * face * (1 - leave)), P = grow || leave ? [x, y] : at(MID[LAST][0], MID[LAST][1], -H), no0 = (v) => Math.abs(v) < .0001 ? .0001 : v;
    under.style.visibility = q ? 'inherit' : 'hidden';
    if (q) {
      const o = cuboid(w, h, d, no0(ax), no0(ay), P[0], P[1], mix(mix(.5 + 14 * s / B * soft, 20, grow), home.r, leave)), k = clamp(Math.min(w, h) / 230, .4, 1.3); fill.setAttribute('d', o.edge); rim.setAttribute('d', o.edge); inner.setAttribute('d', o.inner); fill.style.opacity = rim.style.opacity = q; inner.style.opacity = o.side * Math.max(1 - panels, q); rim.style.strokeWidth = inner.style.strokeWidth = 1.5 + flash * 1.4;
      halo.forEach((p, j) => { p.setAttribute('d', o.edge); p.setAttribute('stroke-width', HALO[j][0] * k); p.setAttribute('stroke-opacity', HALO[j][1] * glow); });
    }
    // the CV is printed on the front of the cuboid
    const ink = seg(face, .35, .9) * (1 - seg(l, leaveAt, leaveAt + .22)), want = l > faceAt + JT.face * .45 && l < leaveAt + .22; cv.style.visibility = ink > .004 ? 'inherit' : 'hidden'; cv.style.opacity = ink; cv.inert = ink < .5; if (reading !== want) { reading = want; cv.classList.toggle('on', want); }
    if (ink > .004) cv.style.transform = `translate(${x}px,${y}px) rotateX(${-pi}deg) rotateY(${th}deg) translateZ(${d / 2}px) scale(${w / box.w},${h / box.h}) translate(-50%,-50%)`;
    veil = shut ? [[P[0], P[1], w * .56, h * .56, 1]] : M.map((m) => { const v = at(m[12], m[13], m[14]); return [v[0], v[1], s * .54, s * .56, 1]; });
    for (const n of banners) {
      const lag = tour ? .25 : .13, v = 1 - (1 - clamp((t - n.i + lag) / .42)) ** 3, off = seg(t, n.i + .5, n.i + (n.i === 2 && !tour && DIR * STAND[2] < 0 ? .74 : .92)), o = seg(t, n.i - lag, n.i - lag + (!tour && STAND[n.i] > 0 ? .11 : .24)) * (1 - off), k = n.img.naturalWidth / n.img.naturalHeight || 1.91; n.b.style.visibility = o > .004 ? 'inherit' : 'hidden'; if (o <= .004) continue;
      // beside the square where there is room, above it on phones
      const c = at(MID[n.i][0], MID[n.i][1], 0), gap = tour ? 30 : 36, po = STAND[n.i] < 0 ? -1 : 1, fx = tour ? c[0] : vw * (.5 + STAND[n.i]), fs = tour ? s : near, side = (po > 0 ? fx : vw - fx) - fs / 2 - gap - Math.max(20, vw * .02), up = tour && side < 280, pop = !up && po > 0, g = clamp((t - n.i + lag) / .42) - 1, grown = pop ? Math.max(.05, mix(.35, 1, 1 + 2.2 * g ** 3 + 1.2 * g ** 2)) : 1, W = up ? Math.min(vw - 40, (c[1] - s / 2 - 56 - 40) * k) : Math.min(side, fs * 1.75), idle = calm ? 0 : 1;
      const X = (up ? c[0] : c[0] - po * (s / 2 + gap + W / 2)) + po * (up ? -(1 - v) * (vw * .4 + W * .5) : pop ? W * (1 - grown) / 2 : (1 - v) * 110) - po * off * W * .35, Y = (up ? c[1] - s / 2 - 22 - W / k / 2 : c[1]) - (up ? 40 * (1 - v) : 0) - off * (up ? 40 : 0) + idle * Math.sin(sec * 1.1) * (up ? 4 : 6);
      n.b.style.opacity = o; n.b.style.width = W + 'px'; n.b.style.height = W / k + 'px'; n.b.style.transform = `translate(${X - W / 2}px,${Y - W / k / 2}px) perspective(1100px) rotateY(${po * ((1 - v) * (up ? 48 : -26) + off * 34) + idle * Math.sin(sec * .7) * 2.2}deg) rotateZ(${up ? po * (1 - v) * -5 : 0}deg) scale(${grown})`;
      if (o > .02) veil.push([X, Y, W * .52, W / k * .56, 1]);
    }
    // the title
    const far = titleShift && Math.abs(titleShift) > vw * .2, slide = titleShift * (far ? +(zm > .5) : 1 - (1 - zm) ** 3) + (tour ? 0 : (stand - SIDE) * vw);
    const t0 = seg(op, .74, 1.05), t1 = !titleStays ? seg(l, r0 - JT.look * .6, r0) : seg(lp, -.12, .1), tl = t0 * (1 - t1) * (far ? clamp(Math.abs(zm - .5) * 5 - 1.4) : 1); title.style.opacity = tl; title.style.visibility = tl > .004 ? 'inherit' : 'hidden'; title.style.transform = `translateX(${slide}px) translateY(${(1 - t0) * 34 - t1 * 34}px)`;
    if (tl > .15) veil.push([title.offsetLeft + slide + title.offsetWidth / 2, title.offsetTop + title.offsetHeight / 2, title.offsetWidth * .52, title.offsetHeight * .6, 1]);
    if (tl > .01) { if (!said) said = sec; headline(title, letters, [(sec - said) % 5 - .4], dt, U); } else said = 0;
  }
  // 0 where the journey is, 1 well away from it: the small drifting cubes use it to stay clear
  const clear = (x, y, r) => { if (!on && !veil.length) return 1; let m = 1; for (const [a, b, w, h] of veil) m = Math.min(m, clamp((Math.max(Math.abs(x - a) - w, Math.abs(y - b) - h) - r) / 26)); return m; };
  return { cubes: [], clear, size, draw, cvAt: () => JT.tip + readAt + .2, stepAt: (i) => JT.tip + FROM[i] + (STAY[i] ? .45 : JT.step * .28), marks: () => ({ open: JT.tip, lids: JT.tip + lidAt, shut: JT.tip + shutAt }), fade: (tj) => 1 - (seg(tj, 0, JT.tip * .8) - seg(tj, JT.tip + end - .42, JT.tip + end)),
    // the main cube on its way in: how far it has tipped and grown, where it is going, and how visible it is
    tip: (tj) => ({ k: tj < JT.tip + .2 ? tj / JT.tip : 0, x: vw / 2, y: cy, s: u, seen: tj < JT.tip + .2 ? 1 - seg(tj, JT.tip + .02, JT.tip + .1) : seg(tj, JT.tip + end - .42, JT.tip + end) }) };
}
