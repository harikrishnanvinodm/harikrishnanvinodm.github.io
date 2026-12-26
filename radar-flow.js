// Song Radar flow: the 30 second animated walkthrough that closes the Song Radar page.
// It lives in its own shadow root, so its styles and the site's never touch. Pictures and fonts are in radar-flow/.
// Caption text and timing are in CAPS, near the top of the script part.
function radarFlow(host, scroller) {
const root=host.attachShadow({mode:'open'});
root.innerHTML=`<style>
/* Colors come from the album covers in the app: 1989 sky, Fast Cars amber, Breakdown yellow. */
:host{display:block;position:absolute;inset:0;overflow:hidden;background:#8cc1ea;font:600 16px/1.3 "Radar Flow",Catamaran,sans-serif;color:var(--dark);-webkit-user-select:none;user-select:none;--dark:#260d0a;--cream:#fff3e4;--bar:68px}
*{box-sizing:border-box;margin:0}
#base,#wipe{position:absolute;inset:0}
#area{position:absolute;inset:0 0 var(--bar);cursor:pointer}
#stage{position:absolute;left:50%;top:50%;width:540px;height:960px;margin:-480px 0 0 -270px}
.cap{position:absolute;left:0;right:0;text-align:center;visibility:hidden}
.cap .big{position:absolute;left:0;right:0;top:78px;transform:translateY(-50%);font-weight:900;font-size:66px;line-height:.98;letter-spacing:-.025em}
.cap .ln{display:block;white-space:nowrap}
.cap .w{display:inline-block;will-change:transform}
.cap .sub{position:absolute;left:50px;right:50px;top:826px;font-size:25px;line-height:1.25;text-wrap:balance}
.cap.end .sub{font-size:36px}
#caps{position:absolute;left:50%;top:50%;width:540px;height:960px;margin:-480px 0 0 -270px;pointer-events:none}
/* Text to the left of the phone; #caps gets its width from size() */
#caps.side{left:var(--pad);top:0;height:100%;margin:0;transform:none!important}
#caps.side .cap{display:flex;flex-direction:column;justify-content:center;text-align:left}
#caps.side .big,#caps.side .sub{position:static;transform:none}
#caps.side .sub{margin-top:.8em;font-size:var(--sub);max-width:19em;text-wrap:pretty}
#caps.stack .ln{display:inline;white-space:normal}
#deck{left:0;top:474px;width:393px;height:340px;-webkit-mask-image:linear-gradient(90deg,#0000,#000c 15%,#000 29%,#000 71%,#000c 85%,#0000);mask-image:linear-gradient(90deg,#0000,#000c 15%,#000 29%,#000 71%,#000c 85%,#0000)}
#deck .pl{position:absolute;left:0;top:0;width:173px;height:173px;transform-origin:0 0;border-radius:15px;box-shadow:0 4px 16px 4px #0009;background-size:cover}
#deck .pl img{position:absolute;left:0;top:181px;width:173px}
#disc{position:absolute;left:0;top:0;width:120px;height:120px;border-radius:50%;background:url(radar-flow/fastdisc.webp) center/cover;border:1.5px solid #fff}
/* Phone: always centered on the stage. Inside #screen, units are the Figma frame's own 393 x 852. */
#phone{position:absolute;left:50%;top:50%;width:417px;height:876px;margin:-438px 0 0 -208.5px;border-radius:54px;background:#0d0706;box-shadow:inset 0 0 0 2px #6b5650,0 34px 60px -12px #1a060499}
#screen{position:absolute;left:12px;top:12px;width:393px;height:852px;border-radius:42px;overflow:hidden;background:#3a1815}
#screen>*,#orb>*,#p1>*{position:absolute}
#screen img{display:block;pointer-events:none}
.bub{left:0;top:0;width:170px;height:204px;transform-origin:85px 85px}
#touch{position:absolute;left:12px;top:12px;width:0;height:0}
#dot{position:absolute;width:58px;height:58px;margin:-29px;border-radius:50%;background:#ffffff80;border:3px solid #fff;box-shadow:0 4px 16px #0007}
.rip{position:absolute;width:150px;height:150px;margin:-75px;border-radius:50%;border:5px solid #fff}
#bar{position:absolute;left:0;right:0;bottom:0;height:var(--bar);background:var(--dark);color:var(--cream);display:flex;align-items:center;justify-content:center;gap:8px;padding:0 14px}
#bar button{height:46px;min-width:46px;border:0;border-radius:23px;background:none;color:inherit;font:inherit;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
#bar #play{background:var(--cream);color:var(--dark);width:46px;flex:none}
#bar #again{padding:0 14px}
#bar #again:hover{background:#fff2}
#bar svg{width:20px;height:20px;fill:currentColor}
:focus-visible{outline:3px solid #8cc1ea;outline-offset:2px}
#track{position:relative;flex:1;max-width:560px;height:44px;min-width:60px}
#seek{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;margin:0}
#track:has(:focus-visible){outline:3px solid #8cc1ea;border-radius:8px}
#segs{position:absolute;left:0;right:0;top:19px;height:6px;display:flex;gap:3px;pointer-events:none}
#segs i{height:6px;border-radius:3px;background:#fff3;overflow:hidden}
#segs b{display:block;height:100%;width:0;background:var(--cream)}
#time{font-variant-numeric:tabular-nums;white-space:nowrap;min-width:78px;text-align:right}
@media(max-width:420px){#again span{display:none}#bar #again{padding:0}#time{min-width:0}}
</style>
<div id="base"></div><div id="wipe"></div>
<div id="area">
  <div id="stage">
    <div id="phone">
      <div id="screen">
        <div id="bg2" style="inset:0;background:#512e05"></div>
        <img id="glow" src="radar-flow/glow.webp" alt="" style="inset:0;width:393px;height:852px">
        <div id="p1" style="inset:0">
          <img src="radar-flow/nav.webp" alt="" style="left:0;top:60px;width:393px">
          <img src="radar-flow/ctl.webp" alt="" style="left:0;top:479px;width:392px">
        </div>
        <div id="bubs" style="inset:0"></div>
        <div id="orb" style="inset:0">
          <img id="styleorb" src="radar-flow/styleorb.webp" alt="" style="left:-164px;top:-164px;width:328.5px;transform-origin:164px 164px">
          <img id="stylelabel" src="radar-flow/stylelabel.webp" alt="" style="left:-91px;top:155px;width:181.5px;transform-origin:91px -155px">
          <div id="art" style="background:url(radar-flow/art.webp) center/104% no-repeat"></div>
          <img id="fastlabel" src="radar-flow/fastlabel.webp" alt="" style="left:-52px;top:90px;width:105px">
        </div>
        <div id="shade" style="left:0;top:443px;width:393px;height:409px;background:linear-gradient(#512e0500,#512e05b6 71%,#321c02)"></div>
        <img id="lqueue" src="radar-flow/lqueue.webp" alt="" style="left:67px;top:747px;width:242px">
        <img id="lplay" src="radar-flow/lplay.webp" alt="" style="left:83px;top:763px;width:227px">
        <div id="dock" style="left:0;top:796px;width:393px;height:58px"><i style="position:absolute;left:171px;top:18px;width:53px;height:8px;border-radius:4px;background:#d9d9d9"></i></div>
        <div id="sheet" style="left:0;top:0;width:393px;height:330px;background:#743e00;border-radius:16px 16px 0 0">
          <img src="radar-flow/sheet1.webp" alt="" style="position:absolute;left:0;top:0;width:393px"><img id="sheet2" src="radar-flow/sheet2.webp" alt="" style="position:absolute;left:0;top:0;width:393px">
        </div>
        <div id="deck"></div>
        <img id="fastorb" src="radar-flow/fastorb.webp" alt="" style="position:absolute;left:-95px;top:-95px;width:190px;transform-origin:95px 95px">
        <div id="disc"></div>
        <div id="drag" style="background:url(radar-flow/breakart.webp) center/cover"></div>
        <img id="status" src="radar-flow/status.webp" alt="" style="left:0;top:0;width:390px">
        <img id="p2" src="radar-flow/player2.webp" alt="" style="left:0;top:0;width:393px;height:852px">
      </div>
      <div id="touch"><div id="rips"></div><div id="dot"></div></div>
    </div>
  </div>
  <div id="caps"></div>
</div>
<div id="bar">
  <button id="play" aria-label="Play"><svg viewBox="0 0 20 20"><path id="ico" d="M5 2l13 8-13 8z"/></svg></button>
  <button id="again" aria-label="Replay from the start"><svg viewBox="0 0 24 24"><path d="M12 5V1L6 6l6 5V7.500a5.500 5.500 0 1 1-5.500 5.500H4a8 8 0 1 0 8-8z"/></svg><span>Replay</span></button>
  <div id="track"><div id="segs"></div><input id="seek" type="range" min="0" max="30" step="0.01" value="0" aria-label="Seek"></div>
  <div id="time">0:00 / 0:30</div>
</div>`;
const DUR=30, $=id=>root.getElementById(id);

/* ---------- Edit here: caption text and timing (seconds) ---------- */
const CAPS=[
 {a:.25,b:3.05,ln:['Stop searching.','Start discovering.'],at:[0,.95],sub:'Song Radar finds tracks that match your current vibe.'},
 {a:3.2,b:6.35,ln:['Tap the','album cover.'],sub:'Radar opens from the song already playing.'},
 {a:6.5,b:10.2,ln:['See your vibe','on a map.'],sub:'Tracks sit by closeness to your vibe, not by chart position.'},
 {a:10.35,b:15.05,ln:['One tap.','New track.'],sub:'It moves to the center and a new set gathers around it.'},
 {a:15.2,b:20.35,ln:['Hold and drag','to queue.'],sub:'The song lands in Up Next. Another takes its place.'},
 {a:20.5,b:25.75,ln:['Swipe through','playlists.'],sub:'Hold the center track, then swipe sideways to browse the covers.'},
 {a:25.9,b:27.8,ln:['Drop it in','a playlist.'],sub:'Fast Cars joins the third cover, Somber tunes.'},
 {a:27.95,b:30,ln:['Straight back','to the music.'],sub:'No menus. No search. No interruption.'},
 {a:30.15,b:99,ln:['Song Radar'],sub:'Find your vibe.',light:1}];
/* Full-screen color changes. x,y is where the circle opens, in phone-screen units. */
const INKS=[[0,'#8cc1ea'],[11.35,'#eda550',77,209],[15.95,'#f7d640',113,207],[21.1,'#eda550',197,414],[30.05,'#6b1510',197,400]];

/* ---------- Motion helpers ---------- */
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v, mix=(a,b,p)=>a+(b-a)*p;
const out=p=>1-(1-p)**4, io=p=>p<.5?4*p**3:1-(2-2*p)**3/2, back=p=>1+2.2*(p-1)**3+1.2*(p-1)**2;
const seg=(t,a,b,e=io)=>e(cl((t-a)/(b-a)));
/* keyframes: [time,value] pairs, value may be an array; eases between them */
const key=(t,k,e=io)=>{let i=0;while(i<k.length-1&&t>=k[i+1][0])i++;const A=k[i],B=k[i+1];if(!B||t<=A[0])return A[1];
  const p=(B[2]||e)((t-A[0])/(B[0]-A[0]));return Array.isArray(A[1])?A[1].map((v,j)=>mix(v,B[1][j],p)):mix(A[1],B[1],p)};
const show=(el,o)=>{el.style.opacity=o;el.style.visibility=o<=.003?'hidden':'visible'};

/* ---------- Tracks around the center: [time,[x,y,scale]] from the Figma frames ---------- */
const set1={fast:[77,209,1],cruel:[219,137,.8],levitating:[326,266,1],blinding:[325,527,.8],vondutch:[268,675,1],video:[95,646,1]};
const away={cruel:[219,-108,.8],levitating:[500,157,1],blinding:[490,625,.8],vondutch:[337,990,1],video:[-95,900,1]};
const far={cruel:[-57,14,.48],levitating:[458,380,.6],blinding:[449,776,.48],vondutch:[227,-75,.6],video:[-75,436,.6]};
const small={cruel:[62,173,.48],levitating:[372,388,.6],blinding:[348,652,.48],vondutch:[220,140,.6],video:[18,423,.6],everlong:[144,308,.6],skinny:[118,520,.6],digital:[209,599,.6],planes:[268,281,.48],drain:[271,499,.48]};
const set2={breakdown:[113,207,1],planes:[321,163,.8],drain:[325,527,.8],digital:[222,670,1],skinny:[70,560,1],everlong:[113,207,1]};
const from2={breakdown:[-90,-60,1],planes:[505,-67,.8],drain:[480,557,.8],digital:[267,960,1],skinny:[-100,571,1],everlong:[-110,207,1]};
const TR={};
Object.keys(set1).forEach((n,i)=>{const pop=6.05+i*.11,c=set1[n];
  const k=[[pop,[mix(197,c[0],.35),mix(414,c[1],.35),.05]],[pop+.75,c,back]];
  if(n==='fast')k.push([11.4,c],[12.35,[197,414,1.29]]);
  else k.push([11.4+i*.03,c],[12.3+i*.03,away[n]],[21.2,away[n]],[21.21,far[n]],[22.1,small[n],out]);
  TR[n]=k});
Object.keys(set2).forEach((n,i)=>{const s=n==='everlong'?19.55:12+i*.1,k=[[s,from2[n]],[s+1,set2[n],out]];
  if(n!=='breakdown')k.push([21.2,set2[n]],[22.1,small[n],out]);TR[n]=k});
const el={};
for(const n in TR){const i=new Image;i.src=`radar-flow/${n}.webp`;i.alt='';i.className='bub';i.style.position='absolute';$('bubs').append(i);el[n]=i}

/* ---------- Touch: [time,[x,y]] plus taps and holds ---------- */
const HAND=[[2.9,[330,900]],[3.95,[205,330]],[4.7,[205,330]],[5.5,[330,560]],[6.2,[330,560]],
 [10.35,[300,700]],[11.2,[80,215]],[11.8,[80,215]],[12.6,[240,360]],[14.7,[240,360]],[15.6,[115,212]],[16.75,[115,212]],[17.95,[44,786]],[18.5,[60,800]],[19.4,[230,700]],
 [20.4,[230,700]],[21.05,[199,420]],[22.75,[199,420]],[23.4,[305,672]],
 [23.5,[305,672]],[23.95,[105,672]],[24.3,[305,672]],[24.75,[105,672]],[25.1,[305,672]],[25.55,[105,672]],
 [26.05,[197,414]],[26.2,[197,414]],[27,[197,650]],[27.3,[197,650]],[27.7,[300,860]]];
const VIS=[[2.95,5.2],[10.4,12.3],[14.95,18.75],[20.4,27.65]];
const DOWN=[[4.15,4.33],[11.25,11.43],[15.75,18.1],[21.15,22.7],[23.48,23.97],[24.28,24.77],[25.08,25.57],[26.1,27.05]];
const TAPS=[4.2,11.3,15.8,18.1,21.2,26.1,27.05];
/* Playlist covers, first to last. SWIPE is which cover is in front; it follows the finger. */
const SWIPE=[[23.5,-1],[23.95,0],[24.3,0],[24.75,1],[25.1,1],[25.55,2]];
const RIGHT=[.7217,.4167,-.3122,.7726,303,106],MID=[1,0,0,1,110,90],LEFT=[.7217,-.4167,.3122,.7726,-40,178];
const deck=[1,2,3,4,5,6].map(n=>{const d=document.createElement('div');d.className='pl';d.style.backgroundImage=`url(radar-flow/pl${n}.webp)`;d.innerHTML=`<img src="radar-flow/pt${n}.webp" alt="">`;$('deck').append(d);return d});
TAPS.forEach(()=>{const r=document.createElement('div');r.className='rip';$('rips').append(r)});

/* ---------- Captions ---------- */
CAPS.forEach(c=>{const d=document.createElement('div');d.className='cap';d.style.inset='0';if(c.light){d.style.color='#fff3e4';d.classList.add('end')}
  d.innerHTML='<div class="big">'+c.ln.map(l=>'<span class="ln">'+l.split(' ').map(w=>`<span class="w">${w}</span>`).join(' ')+'</span>').join(' ')+`</div><p class="sub">${c.sub}</p>`;
  $('caps').append(d);c.d=d;c.big=d.firstChild;c.sub=d.lastChild;c.words=[];
  let n=0;[...d.querySelectorAll('.ln')].forEach((l,i)=>[...l.children].forEach(w=>c.words.push({w,at:c.at?c.at[i]+(n++%2)*.12:.1*n++})))});
function fit(col){ // col: width of the left text column, or 0 when the text sits above and below the phone
  const C=$('caps'),W=col||500,widest=(c,q)=>{c.big.style.fontSize='100px';return Math.max(...[...c.big.querySelectorAll(q)].map(l=>{const o=l.style.display;l.style.display='inline-block';const v=l.offsetWidth;l.style.display=o;return v}))};
  C.classList.remove('stack');let f=CAPS.map(c=>100*W/widest(c,'.ln'));
  if(col&&Math.min(...f)<46){f=CAPS.map(c=>100*W/widest(c,'.w'));C.classList.add('stack')}
  const top=col?Math.min(96,Math.min(...f)*1.3):74;
  CAPS.forEach((c,i)=>c.big.style.fontSize=Math.min(!col&&c.light?98:top,f[i])+'px')}

/* ---------- One function draws any moment, so seeking is exact ---------- */
const FAST=[[8,10.2],[13.4,14.8],[18.45,19.05]]; // idle stretches (story seconds) played at double speed
const story=T=>{let t=T;for(const [a,b] of FAST){if(t<=a)break;t+=Math.min(t-a,(b-a)/2)}return t};
const clock=t=>t-FAST.reduce((m,[a,b])=>m+cl(t-a,0,b-a)/2,0);
function render(T){const t=story(T);
  // color
  let i=INKS.length-1;while(i&&t<INKS[i][0])i--;
  $('base').style.background=INKS[Math.max(0,i-1)][1];$('wipe').style.background=INKS[i][1];
  if(!i)$('wipe').style.clipPath='none';
  else{const o=host.getBoundingClientRect(),r=$('screen').getBoundingClientRect(),s=r.width/393,p=seg(t,INKS[i][0],INKS[i][0]+.9);
    $('wipe').style.clipPath=`circle(${p*Math.hypot(o.width,o.height)}px at ${r.left-o.left+INKS[i][2]*s}px ${r.top-o.top+INKS[i][3]*s}px)`}
  // phone: slides in, dips on each press, grows a little for the sign-off
  const press=TAPS.reduce((m,a)=>m+Math.sin(cl((t-a)/.35)*Math.PI)*.014,0);
  $('phone').style.transform=`translateY(${mix(1100,0,seg(t,0,1.05,out))}px) rotate(${mix(-7,0,seg(t,0,1.15,out))}deg) scale(${.7306-press+.012*seg(t,29.95,30.85,out)})`;

  // player 1 to orb
  const m=seg(t,4.3,5.05),sh=seg(t,5.85,6.75),swap=seg(t,11.4,12.1);
  show($('p1'),1-seg(t,4.25,4.7));$('p1').style.transform=`translateY(${seg(t,4.25,4.9)*50}px)`;
  const pulse=1+.045*Math.sin((t-4.9)*5)*seg(t,4.9,5.1)*(1-sh), os=mix(1,.578,sh)*pulse*(1-.6*swap);
  const cx=197,cy=mix(312,414,sh),d=mix(331,207,m),rx=mix(196.5,196.5,m),ry=mix(301.500,312,m);
  const a=$('art');a.style.width=a.style.height=d+'px';a.style.borderRadius=mix(8,104,m)+'px';a.style.transform=`translate(${rx-d/2}px,${ry-d/2}px)`;show(a,1-seg(t,5,5.15));
  const so=$('styleorb');so.style.transform=`translate(${cx}px,${cy}px) scale(${os*mix(.9,1,seg(t,4.8,5.2,back))})`;show(so,seg(t,4.8,5.1)*(1-swap));
  const sl=$('stylelabel');sl.style.transform=`translate(${cx}px,${cy}px) scale(${mix(1,.578,sh)}) translateY(${mix(26,0,seg(t,5,5.5,out))}px)`;show(sl,seg(t,5,5.3)*(1-seg(t,11.4,11.7)));

  // backdrop
  show($('bg2'),seg(t,11.4,12.3));
  const dimQ=seg(t,16,16.5)*(1-seg(t,19.45,19.95)),dimP=seg(t,21.3,22),deep=seg(t,22.65,23.1);
  show($('glow'),seg(t,6,6.8)*(1-.4*dimQ)*(1-.4*dimP)*(1-.65*deep));

  // tracks
  for(const n in TR){const p=key(t,TR[n]),e=el[n],s2=n in set2;let o=1,b=0,start=TR[n][0][0];
    if(t<start||(n==='fast'&&t>12.4)||(n==='breakdown'&&t>17.05))o=0;
    if(!s2){o*=seg(t,start,start+.2);if(n==='fast')o*=1-seg(t,12.15,12.35)}
    if(n==='breakdown')o*=1-seg(t,16.75,17);
    else if(s2){b=4*dimQ;o*=1-.5*dimQ}
    b=Math.max(b,4*dimP);o*=(1-.4*dimP)*(1-.8*deep);
    const f=Math.sin(t*1.5+start*9)*2.500*(1-dimP), hold=n==='breakdown'?1+.07*seg(t,15.8,16.1,back):1;
    e.style.transform=`translate(${p[0]-85}px,${p[1]-85+f}px) scale(${p[2]*hold})`;e.style.filter=b>.05?`blur(${b}px)`:'';show(e,o)}
  // new center track: lifted on hold, then dragged onto the front cover, where it joins the cluster
  const go=key(t,[[26.2,[197,414]],[27,[197,650.5]]]),near=seg(t,26.6,27),beat=1+.02*Math.sin(t*4)*(1-deep);
  const fo=$('fastorb'),fs=beat*(1+.06*seg(t,21.2,21.5,back)*(1-deep))*mix(1,.8,deep)*(1+.06*seg(t,26.1,26.25)*(1-near))*mix(1,.72,near);
  fo.style.transform=`translate(${go[0]}px,${go[1]}px) scale(${fs})`;
  fo.style.filter=dimQ>.02?`blur(${4*dimQ}px)`:'';show(fo,seg(t,12.1,12.4)*(1-.5*dimQ)*(1-near));
  const land=1+.16*Math.sin(cl((t-27.05)/.4)*Math.PI);
  $('disc').style.transform=`translate(${go[0]-60}px,${go[1]-60}px) scale(${fs*land})`;show($('disc'),seg(t,26.6,26.75));
  const fl=$('fastlabel');fl.style.transform=`translate(197px,${414+mix(-8,0,seg(t,12.2,12.6,out))}px)`;fl.style.filter=fo.style.filter;show(fl,seg(t,12.32,12.55)*(1-.5*dimQ)*(1-seg(t,22.6,22.85)));

  // drag to queue
  show($('shade'),Math.max(dimQ,dimP*.8*(1-deep)));show($('lqueue'),seg(t,16.05,16.4)*(1-seg(t,17,17.3)));$('lqueue').style.transform=`translateY(${mix(22,0,seg(t,16.05,16.5,out))}px)`;
  const up=seg(t,17,17.7,out)-seg(t,19.35,19.95);$('sheet').style.transform=`translateY(${mix(860,539,up)}px)`;show($('sheet'),up>.001?1:0);show($('sheet2'),seg(t,18.1,18.35));
  const g=key(t,[[16.75,[113,207,99]],[17.95,[38,780,56]],[18.12,[38,780,56]],[18.3,[37,780,41]]]),q=seg(t,18.05,18.3),dr=$('drag');
  dr.style.width=dr.style.height=g[2]+'px';dr.style.borderRadius=mix(50,0,q)+'%';dr.style.boxShadow=`0 0 24px 9px rgba(245,212,63,${.75*(1-q)})`;dr.style.transform=`translate(${g[0]-g[2]/2}px,${g[1]-g[2]/2}px)`;show(dr,t<18.4?seg(t,16.75,16.9):0);
  // bottom bar of the radar screen
  $('dock').style.background=t<11.8?'#310f0c':'#512e05';$('dock').style.transform=`translateY(${70*Math.max(dimQ,dimP)+70*(1-seg(t,5.9,6.4,out))}px)`;show($('dock'),t>5.8?1:0);
  // playlists
  show($('lplay'),seg(t,21.5,21.9)*(1-seg(t,22.65,22.9)));$('lplay').style.transform=`translateY(${mix(22,0,seg(t,21.5,22,out))}px)`;
  const front=key(t,SWIPE),inn=mix(190,0,seg(t,22.65,23.3,back));show($('deck'),t>22.6?1:0);
  deck.forEach((d,n)=>{const p=n-front,q=Math.abs(p),side=p>0?RIGHT:LEFT,m=MID.map((v,j)=>mix(v,side[j],Math.min(1,q))),x=Math.max(0,q-1);
    const bump=n===2?1+.05*Math.sin(cl((t-27.05)/.45)*Math.PI):1;
    d.style.transform=`translate(${inn+Math.sign(p)*x*13.3}px,${-6.800*x}px) matrix(${m}) translate(86px,86px) scale(${bump}) translate(-86px,-86px)`;
    d.style.zIndex=20-Math.round(q*2);d.firstChild.style.opacity=cl(1-q*2.5)});
  // player 2 slides up over everything
  $('p2').style.transform=`translateY(${mix(860,0,seg(t,27.7,28.55,out))}px)`;show($('p2'),t>27.65?1:0);

  // touch cursor
  const h=key(t,HAND);let v=0,dn=0;VIS.forEach(([a,b])=>v=Math.max(v,seg(t,a,a+.25)*(1-seg(t,b-.3,b))));DOWN.forEach(([a,b])=>dn=Math.max(dn,seg(t,a-.1,a)*(1-seg(t,b,b+.15))));
  $('dot').style.transform=`translate(${h[0]}px,${h[1]}px) scale(${mix(1,.74,dn)})`;$('dot').style.background=`rgba(255,255,255,${mix(.45,.85,dn)})`;show($('dot'),v);
  TAPS.forEach((a,j)=>{const p=cl((t-a)/.65),c=key(a,HAND),r=$('rips').children[j];r.style.transform=`translate(${c[0]}px,${c[1]}px) scale(${mix(.3,1.25,out(p))})`;show(r,p>0&&p<1?(1-p)*.95:0)});

  // captions
  CAPS.forEach(c=>{const on=t>=c.a&&t<c.b+.3;c.d.style.visibility=on?'visible':'hidden';if(!on)return;const x=seg(t,c.b-.05,c.b+.2,p=>p*p);
    c.words.forEach((w,j)=>{const p=cl((t-c.a-w.at)/.5),e=back(p);w.w.style.transform=`translateY(${mix(70,0,e)-x*60}px) rotate(${mix(j%2?9:-9,0,e)}deg) scale(${mix(.5,1,e)})`;w.w.style.opacity=cl(p*4)*(1-x)});
    const s=seg(t,c.a+.45,c.a+.95,out);c.sub.style.transform=`translateY(${mix(26,0,s)+x*20}px)`;c.sub.style.opacity=s*(1-x)});
}

/* ---------- Player controls ---------- */
const chap=[0,...CAPS.slice(1).map(c=>clock(c.a)),DUR];
$('segs').innerHTML=chap.slice(0,-1).map((c,i)=>`<i style="flex:${chap[i+1]-c}"><b></b></i>`).join('');
let T=0,playing=false,last=0;
const fmt=s=>'0:'+String(Math.floor(s)).padStart(2,'0');
function draw(){render(T);$('seek').value=T;$('seek').setAttribute('aria-valuetext',fmt(T)+' of 0:30');$('time').textContent=fmt(T)+' / 0:30';
  [...$('segs').children].forEach((s,i)=>s.firstChild.style.width=100*cl((T-chap[i])/(chap[i+1]-chap[i]))+'%')}
function setPlay(p){playing=p;$('ico').setAttribute('d',p?'M4 2h4v16H4zM12 2h4v16h-4z':'M5 2l13 8-13 8z');$('play').setAttribute('aria-label',p?'Pause':'Play');if(p){last=performance.now();requestAnimationFrame(tick)}}
function tick(n){if(!playing)return;T=Math.min(DUR,T+Math.min(.1,Math.max(0,n-last)/1000));last=n;draw();if(T>=DUR)setPlay(false);else requestAnimationFrame(tick)}
const toggle=()=>{if(!playing&&T>=DUR)T=0;setPlay(!playing)};
const byHand=f=>()=>{held=false;f()};
$('play').onclick=byHand(toggle);$('area').onclick=byHand(toggle);
$('again').onclick=byHand(()=>{T=0;draw();if(!playing)setPlay(true)});
$('seek').oninput=e=>{T=+e.target.value;draw()};
root.addEventListener('keydown',e=>{if(e.target.tagName==='BUTTON'&&(e.key===' '||e.key==='Enter'))return;     // keys work once the player has focus
  if(e.key===' '){e.preventDefault();held=false;toggle()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();T=cl(T+(e.key==='ArrowRight'?1:-1),0,DUR);draw()}});
function size(){const W=$('area').clientWidth,H=$('area').clientHeight,side=W>=560&&W>H*.7,C=$('caps');let k,col=0;
  if(side){k=Math.min(H*.93/640,W*.38/305);const pad=Math.max(20,W*.035);col=Math.min(560,(W-305*k)/2-pad-Math.max(18,W*.025));
    C.style.setProperty('--pad',(W-305*k)/2-Math.max(18,W*.025)-col+'px');C.style.setProperty('--sub',cl(col/15,17,26)+'px');C.style.width=col+'px'}
  else{k=Math.min(W/540,H/960);C.style.width=''}
  C.className=side?'side':'';$('stage').style.transform=C.style.transform=`scale(${k})`;fit(col);draw()}

/* ---------- Living on the page: starts when it comes into view, rests when it leaves ---------- */
// held: stopped by the page (not by the viewer), so it may start again by itself
let held=true,seenIt=false,ready=false;const R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const settle=()=>{const quiet=calm||R.classList.contains('still');
  if(playing&&(!seenIt||quietNow!==quiet&&quiet)){held=true;setPlay(false)}
  else if(!playing&&held&&seenIt&&ready&&!quiet&&T<DUR){setPlay(true)}
  quietNow=quiet};
let quietNow=calm||R.classList.contains('still');
const view=new IntersectionObserver(e=>{seenIt=e.at(-1).intersectionRatio>=.5;R.classList.toggle('in-flow',seenIt);settle()},{root:scroller,threshold:[0,.5]});
const motion=new MutationObserver(settle),fitted=new ResizeObserver(()=>{size()});
view.observe(host);motion.observe(R,{attributes:true,attributeFilter:['class']});fitted.observe(host);
const faces=[600,900].map(w=>{const f=new FontFace('Radar Flow',`url(radar-flow/catamaran-latin-${w}-normal.woff2)`,{weight:w});document.fonts.add(f);return f.load().catch(()=>0)});
Promise.race([Promise.all([...faces,...[...root.querySelectorAll('img')].map(i=>i.decode().catch(()=>0))]),new Promise(r=>setTimeout(r,4000))]).then(()=>{if(calm)T=clock(9);size();ready=true;settle()});
return{seek(t){held=false;setPlay(false);T=clock(t);draw()},time:()=>T,stop(){setPlay(false);view.disconnect();motion.disconnect();fitted.disconnect();R.classList.remove('in-flow')}};
}
