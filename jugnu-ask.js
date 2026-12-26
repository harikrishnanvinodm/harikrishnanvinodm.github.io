// Jugnu as a hovering assistant: press and hold any part of a phone screen, and Jugnu comes up beside it to talk about that part. Works in all three phone films.
// ABOUT: words found on the pressed part, then up to three questions with their answers. The first match is used. Answers only use what the app screens already say.
const HOLD_MS = 480, ABOUT = [
  [/slow and scenic|old streets|food trail|out in nature/i, [['What is in it?', (n) => ({ slow: 'Lakes, sunsets and long lunches, with few stops in a day.', old: 'Forts, havelis and walks through old streets.', food: 'Markets and street food, planned around meals.', out: 'Hills, hikes and quiet places.' })[n.toLowerCase().split(' ')[0]]], ['Can I change it later?', 'Yes. Change the mood at any time and I will look for matches again.']]],
  [/travellers/i, [['Does it change the price?', 'Costs are shown for each person, so the total grows with every traveller.'], ['Can I add someone later?', 'Yes. Add them here and I will check the plan again.']]],
  [/budget/i, [['What does it cover?', 'It is the amount for each person for the whole trip.'], ['What if I go over?', 'I will show it before you book anything.']]],
  [/december|^\d{1,2}$/i, [['Are these dates fixed?', 'No. Tap a new start and end day to move the trip.'], ['How long is the trip?', '12 to 15 December: four days and three nights.']]],
  [/fort kochi|alleppey|₹1[68],000|lake mornings/i, [['Why this one?', 'It fits your dates, your budget and two travellers.'], ['What does it cost?', (n, all) => (all.match(/about (₹[\d,]+)/)?.[1] || 'The price shown') + ' for each person.']]],
  [/haveli\b.*night|guesthouse|garden stay|^stay|place to stay/i, [['Where is it?', 'Near Lake Pichola, for the three nights of this trip.'], ['Can I change it?', 'Yes. Choose another stay and the plan updates.']]],
  [/flight|train|by road|getting there/i, [['What are my options?', 'Flight, night train or road. Each one gets you to Udaipur.'], ['Can I decide later?', 'Yes. Leave it open and plan the days first.']]],
  [/ambrai ghat|sunrise/i, [['When should I go?', '08:30. It is the first stop of the day.'], ['What comes next?', 'City Palace, at 10:00.']]],
  [/tickets/i, [['Why do I need one?', 'City Palace has an entry ticket. The stop is planned from 10:00 to 12:30.'], ['How long is the visit?', 'About 2.5 hours, then a 6 minute walk to lunch.']]],
  [/city palace|anchor of the day|2\.5 hrs|6 min walk/i, [['How long do I need?', 'About 2.5 hours, from 10:00 to 12:30.'], ['What will I see?', 'Courtyards, lake views from the upper balconies and the museum wing.'], ['Can I swap it?', 'Yes. Open the stop and choose Swap stop.']]],
  [/thali/i, [['When is it?', '13:00, right after City Palace.'], ['How do I get there?', 'It is a 6 minute walk from City Palace.']]],
  [/bagore/i, [['When is it?', '15:30, after lunch.'], ['What comes next?', 'The sunset boat, at 17:00.']]],
  [/sunset boat/i, [['When is it?', '17:00. It is the last stop of the day.'], ['What if it rains?', 'Swap the stop and I will move the rest of the day.']]],
  [/directions|swap stop/i, [['What does this do?', (n) => /swap/i.test(n) ? 'It replaces this stop and keeps the rest of the day.' : 'It opens the walk to the next stop.'], ['Does it work offline?', 'The map is saved, so directions still work without signal.']]],
  [/offline|walk downhill|temple steps|third doorway|arrive at|lost\?|keep the lake/i, [['Am I on the right way?', 'Look for the landmark in each step. The next one is the temple steps.'], ['What if I get lost?', 'Open Phrases and hotel details. They work without signal.']]],
  [/instagram/i, [['Why connect it?', 'Your stories become pins on your trips.'], ['Is it needed?', 'No. You can plan a trip without it.']]],
  [/meera|add to my trip|2\.1k|day 2 of 4/i, [['Can I use this place?', 'Yes. Add to my trip saves it to your plan.'], ['Where is it?', 'Udaipur. The post is from day 2 of a 4 day trip.']]],
  [/start my trip/i, [['What happens next?', 'Pick a mood, set dates and budget, then see three trips that fit.'], ['How long does it take?', 'Three short steps.']]],
  [/experiences/i, [['What is included?', 'Ambrai Ghat, City Palace, a thali lunch, Bagore Haveli and a sunset boat.'], ['Can I pick only some?', 'Yes. Only the ones you tick go on the map.']]],
  [/udaipur/i, [['What is planned?', '12 to 15 December, for 2 travellers.'], ['What is left to do?', 'Stay, travel and experiences can still be chosen.']]]];
const ANY = [['What is this for?', 'It is one step of your trip. Nothing is booked until you choose it.'], ['Can I undo it?', 'Yes. Go back at any time and your choices stay saved.']];

const askCss = `.as{position:absolute;inset:0;z-index:70;overflow:hidden;border-radius:42px;animation:asin .22s ease-out}@keyframes asin{from{opacity:0}}
.as .lift{position:absolute;box-shadow:0 0 0 3px #7c3ed5,0 0 0 1600px #19191980;animation:lift .32s cubic-bezier(.2,1.5,.4,1)}@keyframes lift{from{transform:scale(.96)}}
.as .who{position:absolute;left:12px;width:52px;height:52px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 4px 8px 3px #00000026,0 1px 3px #0000004d;animation:hover 2.4s ease-in-out infinite,come .4s cubic-bezier(.2,1.5,.4,1)}@keyframes hover{50%{translate:0 -6px}}@keyframes come{from{transform:scale(.3)}}
.as .who i{position:static!important;zoom:1.35}.as .who span{position:relative;width:32px;height:32px;display:block;transform:scale(1.35)}
.as .talk{position:absolute;left:74px;width:304px;background:#fff;border-radius:28px;padding:20px 16px 16px;font:400 15px/1.4 Inter,system-ui,sans-serif;color:#191919;box-shadow:0 4px 8px 3px #00000026,0 1px 3px #0000004d}
.as .talk b{display:block;font-weight:600;font-size:16px;padding-right:36px}.as .talk em{display:block;font-style:normal;background:#dbd0ea;border-radius:16px;padding:10px 14px;margin-top:12px}
.as .talk span{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.as .talk span button{min-height:36px;padding:0 14px;border-radius:8px;background:#f5f5f5;font:600 14px/1.2 Inter,system-ui,sans-serif;color:#191919}.as .talk span [aria-pressed=true]{background:#191919;color:#fff}
.as .shut{position:absolute;right:6px;top:6px;width:44px;min-height:44px;padding:0;background:none;font:400 22px/1 Inter,sans-serif}
.sc{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:pan-y}.sc input{user-select:text;-webkit-user-select:text}
.ring{position:absolute;width:60px;height:60px;margin:-30px;border-radius:50%;z-index:75;pointer-events:none;background:conic-gradient(#7c3ed5 var(--p,0%),#7c3ed533 0);-webkit-mask:radial-gradient(circle,#0000 23px,#000 24px);mask:radial-gradient(circle,#0000 23px,#000 24px)}
@media(prefers-reduced-motion:reduce){.as,.as *{animation:none!important}}`;

// live: the phone's screen; screen(): the screen in view; halt(): stops the film. Returns what the film itself needs to show the assistant
function jugnuAsk({ root, live, screen, halt, now }) {
  const face = document.createElement('template'); face.innerHTML = JUGNU_SCREENS.mood; const orb = face.content.querySelector('[data-i="1:2321"]').cloneNode(true); orb.style.left = orb.style.top = '0';
  const at = (e) => { const a = live.getBoundingClientRect(), r = e.getBoundingClientRect(), z = a.width / 390; return { x: (r.left - a.left) / z, y: (r.top - a.top) / z, w: r.width / z, h: r.height / z }; };
  const solid = (e) => { const c = getComputedStyle(e); return c.backgroundImage !== 'none' || !/, 0\)$|transparent/.test(c.backgroundColor); };
  // from the touched spot up to the first part that reads as one thing: a card, a button, a chip, a bubble
  const part = (e) => { const top = screen(); let text = null; for (let n = e; n && n !== top && top.contains(n); n = n.parentElement) { if (n.tagName === 'P' && !text) text = n; const r = at(n); if (r.h > 420) break; if (r.w >= 44 && r.h >= 26 && n.textContent.trim().length > 2 && (n.matches('.pick,.chip') || solid(n) || (Math.round(r.w) === 160 && Math.round(r.h) === 136))) return n; }
    if (text) return text; for (let n = e; n && n !== top && top.contains(n); n = n.parentElement) { const r = at(n); if (r.h <= 64 && r.w >= 32 && r.h >= 20 && n.textContent.trim()) return n; } return null; };
  let box = null, from = null;
  const close = (back) => { box?.remove(); box = null; if (back) from?.focus?.(); from = null; };
  const open = (e, focus) => {
    close(); const all = e.textContent.replace(/\s+/g, ' ').trim(), first = [...e.querySelectorAll('p')].map((p) => p.textContent.trim()).find((x) => x.length > 2) || all, name = first.length > 34 ? first.slice(0, 32).trim() + '…' : first;
    const asks = (ABOUT.find((k) => k[0].test(first)) || ABOUT.find((k) => k[0].test(all)) || [0, ANY])[1], r = at(e), x = Math.max(4, r.x), y = Math.max(4, r.y), w = Math.min(386, r.x + r.w) - x, h = Math.min(840, r.y + r.h) - y, radius = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 12;
    box = document.createElement('section'); box.className = 'as'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Ask Jugnu about ' + name);
    box.innerHTML = `<span class="lift" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;border-radius:${radius}px"></span><span class="who" aria-hidden="true"><span></span></span><section class="talk"><b></b><button type="button" class="shut" aria-label="Close">×</button><em aria-live="polite">What would you like to know?</em><span>${asks.map((q, i) => `<button type="button" data-q="${i}" aria-pressed="false">${q[0]}</button>`).join('')}</span></section>`;
    box.querySelector('b').textContent = name; box.querySelector('.who span').append(orb.cloneNode(true)); live.append(box); box.t = now();
    const talk = box.querySelector('.talk'), who = box.querySelector('.who'), tall = talk.offsetHeight + 24, under = y + h + 14, top = under + tall < 836 ? under : y - 14 - tall > 40 ? y - 14 - tall : 836 - tall;
    talk.style.top = top + 'px'; who.style.top = top - 4 + 'px';
    box.say = (i) => { const q = asks[i]; box.querySelector('em').textContent = typeof q[1] === 'function' ? q[1](name, all) || ANY[0][1] : q[1]; box.querySelectorAll('[data-q]').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); };
    box.onclick = (ev) => { const b = ev.target.closest('button'); ev.stopPropagation(); if (b?.dataset.q) box.say(+b.dataset.q); else if (b || !ev.target.closest('.talk')) close(true); };
    box.onkeydown = (ev) => { if (ev.key === 'Escape') { ev.stopPropagation(); close(true); } };
    if (focus) box.querySelector('[data-q]').focus({ preventScroll: true }); return box;
  };
  // the viewer's own long press
  let timer = 0, ring = null, spot = null, swallow = false;
  const drop = () => { cancelAnimationFrame(timer); timer = 0; ring?.remove(); ring = null; };
  live.addEventListener('pointerdown', (e) => {
    swallow = false; if (e.button || e.target.closest('.as,input')) return; const under = root.elementsFromPoint(e.clientX, e.clientY).find((n) => screen().contains(n)), it = under && part(under); if (!it) return;
    const a = live.getBoundingClientRect(), z = a.width / 390, t0 = performance.now(); spot = [e.clientX, e.clientY];
    const go = (now) => { const v = (now - t0) / HOLD_MS; if (v > .25 && !ring) { halt(); ring = document.createElement('span'); ring.className = 'ring'; ring.style.left = (spot[0] - a.left) / z + 'px'; ring.style.top = (spot[1] - a.top) / z + 'px'; live.append(ring); } ring?.style.setProperty('--p', Math.min(100, (v - .25) / .75 * 100) + '%');
      if (v >= 1) { drop(); swallow = true; navigator.vibrate?.(12); open(it); return; } timer = requestAnimationFrame(go); }; drop(); timer = requestAnimationFrame(go); });
  live.addEventListener('pointermove', (e) => { if (timer && Math.hypot(e.clientX - spot[0], e.clientY - spot[1]) > 10) drop(); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => live.addEventListener(n, drop));
  live.addEventListener('click', (e) => { if (swallow) { swallow = false; e.stopPropagation(); e.preventDefault(); } }, true);
  live.addEventListener('contextmenu', (e) => { if (!e.target.closest('input')) e.preventDefault(); });
  return { open, close, get on() { return !!box; }, get since() { return box ? box.t : 0; }, say: (i) => box?.say(i), stop: drop,
    // for the button in the bar: the biggest thing in view that has an answer of its own
    main: (button) => { const seen = [...screen().querySelectorAll('p')].filter((p) => { const r = at(p); return r.y > 110 && r.y + r.h < 740 && ABOUT.some((k) => k[0].test(p.textContent)) && getComputedStyle(p).visibility !== 'hidden'; }), e = part(seen[0] || screen().querySelector('p')); if (e) { open(e, true); from = button; } } };
}
