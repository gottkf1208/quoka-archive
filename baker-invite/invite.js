// 제3회 쿼카연구회 총회 회원 초대장
(()=>{
const W={env:'쿼카연구회 회원 선생님께',hd:'회원 선생님께',p:['밤 12시, 클로드가 사라졌습니다.\n하필 AI융합교육연구회에서요.','2027년 계획을 함께 정하고, 분과와 지역 선생님들을 만난 뒤 다 같이 이 사건을 풉니다.','사건은 쿼카홈즈가 맡습니다.\n다만 조수가 필요합니다. 선생님 전부요.'],at:'등록은 1시 30분부터',sg:'쿼카홈즈 드림',wear:'1월 6일까지 골라 주시면 쿼카티와 분과 핀뱃지를 준비해 두겠습니다. 그 위에 체크무늬, 트렌치코트, 조끼, 베레모 가운데 하나만',take:'충전한 휴대폰. 수사는 휴대폰으로 합니다'};
const DAY=[['1:30','등록','이름표와 미리 고른 쿼카티, 핀뱃지를 받습니다'],['2:00','클로드가 사라진 밤','오프닝 영상을 보고 쿼카홈즈가 사건을 맡습니다'],['2:10','축사와 내빈 소개','기념사진도 함께 찍습니다'],['2:30','본회의','2027년 계획과 회칙, 새 회원과 운영진 인준'],['2:50','분과와 지역 이야기','분과장 3분 발표, 열두 지역 소개'],['3:25','간식과 마술 공연','간식을 드시면서 편히 보시면 됩니다'],['3:40','수사','조를 이뤄 다섯 분과를 돌며 휴대폰으로 문제를 풉니다'],['4:25','추리 쇼','모은 단서로 범인을 밝힙니다'],['4:45','시상과 행운 추첨','단체사진을 찍고 5시에 마칩니다']];
const MAP='https://map.naver.com/p/search/'+encodeURIComponent('경기 과천시 과천대로2길 54');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid=0;
const PERF=(()=>{const W=155,H=190,r=6.2,nx=8,ny=10;let d='M0 0';const e=(n,L,f)=>{const g=L/n;for(let i=0;i<n;i++)d+=f(g*i+g/2-r,g*i+g/2+r)};const A=`A${r} ${r} 0 0 0 `;
 e(nx,W,(a,b)=>`L${a} 0${A}${b} 0`);d+=`L${W} 0`;e(ny,H,(a,b)=>`L${W} ${a}${A}${W} ${b}`);d+=`L${W} ${H}`;e(nx,W,(a,b)=>`L${W-a} ${H}${A}${W-b} ${H}`);d+=`L0 ${H}`;e(ny,H,(a,b)=>`L0 ${H-a}${A}0 ${H-b}`);return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path fill="#fbfaf6" d="${d}Z"/></svg>`})();
const T={side:'M0 0L486 356Q500 366 486 376L0 700Z',bot:'M0 700L468 330Q500 306 532 330L1000 700Z',top:'M0 0L462 402Q500 434 538 402L1000 0Z'};
function defs(k){return `<defs><pattern id="iv${k}" width="1000" height="1000" patternUnits="userSpaceOnUse"><image href="img/ivory.webp" width="1000" height="1000"/></pattern>
<pattern id="gr${k}" width="1000" height="1000" patternUnits="userSpaceOnUse"><image href="img/green.webp" width="1000" height="1000"/></pattern>
<pattern id="ky${k}" width="74" height="112" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><image href="img/key-gold.svg" x="12" y="4" width="19" height="46"/><image href="img/key-gold.svg" x="49" y="60" width="19" height="46"/></pattern>
<linearGradient id="g1${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#4a3c24" stop-opacity=".16"/></linearGradient>
<linearGradient id="g2${k}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3c24" stop-opacity=".03"/><stop offset="1" stop-color="#4a3c24" stop-opacity=".2"/></linearGradient>
<filter id="sh${k}" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#2a2010" flood-opacity=".38"/></filter></defs>`}
const V='viewBox="0 0 1000 700" preserveAspectRatio="none"';
const para=a=>a.map(x=>`<p>${esc(x).replace(/\n/g,'<br>')}</p>`).join('');
const sp=(w,f,t)=>w.flat||w[f]?`<${t||'span'} data-f="${f}">${esc(w[f])}</${t||'span'}>`:'';
const front=w=>`<span class="fr">베이커가<br>쿼카연구회</span>
  <span class="stamps"><span class="stamp">${PERF}<b><img src="img/claude.webp" alt=""><span>찾습니다</span></b></span><span class="stamp">${PERF}<b><img src="img/holmes.webp" alt=""><span>베이커가</span></b></span></span>
  <svg class="pm" viewBox="0 0 240 110" fill="none" stroke="#1c1c1c" stroke-width="2"><circle cx="54" cy="55" r="48"/><circle cx="54" cy="55" r="33" stroke-width="1.3"/><path d="M104 32q16-9 32 0t32 0 32 0 32 0M107 47q16-9 32 0t32 0 32 0 30 0M107 62q16-9 32 0t32 0 32 0 30 0M104 77q16-9 32 0t32 0 32 0 32 0"/><g fill="#1c1c1c" stroke="none" text-anchor="middle" font-family="P" font-weight="700"><text x="54" y="52" font-size="14">1.23</text><text x="54" y="68" font-size="12">오후 2시</text></g></svg>
  <span class="to">${sp(w,'env')}<i></i></span>`;
const back=w=>`${sp(w,'hd','h2')}<div class="bd" data-f="p">${para(w.p)}</div>
   <dl><dt>언제</dt><dd>2027년 1월 23일 토요일 오후 2시부터 5시까지<br>${sp(w,'at')}</dd><dt>어디서</dt><dd>경기 과천시 과천대로2길 54, 대강당</dd>${w.wear?`<dt>옷차림</dt><dd>${sp(w,'wear')}</dd>`:''}${w.take?`<dt>준비물</dt><dd>${sp(w,'take')}</dd>`:''}</dl><div class="sg">${sp(w,'sg')}<i></i></div>`;
const plan=`<h2>총회 식순</h2><p class="wn">1월 23일 토요일 오후 2시, 과천대로2길 54 대강당</p><ol>${DAY.map(([t,n,d])=>`<li><time>${t}</time><b>${n}</b><span>${d}</span></li>`).join('')}</ol><p class="nt">모두 오후이고, 시각은 조금 바뀔 수 있습니다</p>`;
// 글이 길어지면 글자를 조금씩 줄여 봉투와 카드 안에 맞춥니다. 그래도 넘치면 false.
function snug(root){let ok=true;const A=root.querySelector('.addr'),C=root.querySelector('.cb');
 for(const [q,lo] of [['.to',.55],['.org',.8],['.fm',.8]]){const x=A.querySelector(q),t=x&&x.querySelector('[data-f]');if(!t)continue;let z=1;x.style.removeProperty('--z');while(t.offsetWidth>A.clientWidth*.84&&z>lo){z-=.04;x.style.setProperty('--z',z)}if(t.offsetWidth>A.clientWidth*.84)ok=false}
 const g=C.querySelector('.sg');if(!g)return ok;const over=()=>g.offsetTop+g.offsetHeight>C.clientHeight-parseFloat(getComputedStyle(C).paddingBottom)+1||[...C.querySelectorAll('[data-f]')].some(x=>x.scrollWidth>x.clientWidth+2&&x.clientWidth);
 let z=1;C.style.removeProperty('--z');while(over()&&z>.8){z-=.03;C.style.setProperty('--z',z)}return ok&&!over()}
function html(who,k){const w=who;return `
<div class="sc"><div class="env" data-e="env">
 <button class="side addr" data-e="addr" aria-label="봉투 뒤집기">${front(w)}</button>
 <div class="side bk" data-e="bk">
  <svg class="shell" ${V}>${defs(k)}<rect width="1000" height="700" rx="6" fill="url(#gr${k})"/><rect width="1000" height="700" rx="6" fill="url(#ky${k})" opacity=".8"/></svg>
  <div class="slot" data-e="slot"><div class="card" data-e="card"><div class="face cf"><p style="top:7.4%">제3회 쿼카연구회 총회</p><i class="foil ttl"></i><i class="foil dr"></i><p class="d">2027년 1월 23일 토요일 오후 2시</p></div>
   <div class="face cb pl">${plan}</div></div></div>
  <svg class="pocket" ${V}><g filter="url(#sh${k})"><path d="${T.side}" fill="url(#iv${k})"/><path d="${T.side}" fill="url(#g2${k})"/></g><g filter="url(#sh${k})" transform="matrix(-1 0 0 1 1000 0)"><path d="${T.side}" fill="url(#iv${k})"/><path d="${T.side}" fill="url(#g2${k})"/></g><g filter="url(#sh${k})"><path d="${T.bot}" fill="url(#iv${k})"/><path d="${T.bot}" fill="url(#g1${k})" opacity=".55"/></g></svg>
  <div class="flap" data-e="flap"><svg class="in" ${V}><path d="${T.top}" fill="url(#iv${k})"/><path d="M34 0L472 380Q500 402 528 380L966 0Z" fill="url(#gr${k})"/><path d="M34 0L472 380Q500 402 528 380L966 0Z" fill="url(#ky${k})" opacity=".8"/></svg>
   <svg class="out" ${V}><g filter="url(#sh${k})"><path d="${T.top}" fill="url(#iv${k})"/><path d="${T.top}" fill="url(#g1${k})"/></g></svg>
   <button class="seal" data-e="seal" aria-label="인장을 눌러 열기"><img src="img/seal.webp" alt="" style="width:100%;display:block"></button></div>
 </div></div></div>
<p class="cue" data-e="cue">눌러서 뒤집기</p>
<div class="act" data-e="act"><button class="m" data-a="plan">초대글 보기</button><a href="https://27quoka.dumokquoka.com" target="_blank" rel="noopener">참석 신청</a><button data-a="way">오시는 길</button><button data-a="cal">달력에 넣기</button></div>
<button class="snd" data-e="snd" aria-pressed="true" aria-label="음악 끄기" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z"/><path class="w" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.7 7.7 0 0 1 0 11"/><path class="n" d="M16 9.5l5 5M21 9.5l-5 5"/></svg></button>
<div class="sheet" data-e="sheet"></div>`}
// 메인 테마 "The Clockwork Detective". 봉투를 처음 누를 때 작게 시작해 되풀이합니다. 한 화면에 하나만 납니다.
const Theme=(()=>{let C,G,B,buf,M,on=true,go=false;
 const load=()=>B||=fetch('theme.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(()=>{B=null});
 const vol=(v,d)=>{const t=C.currentTime;G.gain.cancelScheduledValues(t);G.gain.setValueAtTime(G.gain.value,t);G.gain.linearRampToValueAtTime(v,t+d)};
 const live=()=>{if(M)on&&!document.hidden?M.play().catch(()=>{}):M.pause();else if(C&&go)on&&!document.hidden?C.resume():C.suspend()};
 document.addEventListener('visibilitychange',live);
 return{load,get on(){return on},
  async start(){if(go)return this.set(true);go=true;if(B===null){M=new Audio('theme.mp3');M.loop=true;M.volume=.55;return live()}try{C=new(window.AudioContext||window.webkitAudioContext)();C.resume();G=C.createGain();G.gain.value=0;G.connect(C.destination);
   const a=await load();if(!a)throw 0;buf=await new Promise((y,n)=>C.decodeAudioData(a.slice(0),y,n));const S=C.createBufferSource();S.buffer=buf;S.loop=true;S.connect(G);S.start();if(on)vol(.55,2.5);live()}catch{go=false}},
  set(v){on=v;if(M)return live();if(!G)return;if(v){C.resume();vol(.55,.6)}else{vol(0,.3);setTimeout(live,350)}}}})();
function mount(el,o={}){
 el.classList.add('iv');const k='x'+(++uid);
 const w=W;
 el.innerHTML=html(w,k);const E={};el.querySelectorAll('[data-e]').forEach(x=>E[x.dataset.e]=x);
 const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,D=x=>calm||o.still?1:x;
 const an=(x,kf,d,e='cubic-bezier(.45,.05,.2,1)',dl=0)=>{const a=x.animate(kf,{duration:D(d),easing:e,delay:D(dl)==1?0:dl,fill:'forwards'});return a.finished};
 const size=()=>{const s=E.slot.getBoundingClientRect(),W=E.env.offsetWidth*.91;E.card.style.width=W+'px';E.card.style.height=W*1.42+'px';E.card.style.marginLeft=-W/2+'px'};
 size();snug(el);document.fonts.ready.then(()=>snug(el));let st=0,side=0,busy=0;
 const fit=()=>{const W=E.card.offsetWidth,H=E.card.offsetHeight,pw=el.clientWidth,ph=el.clientHeight;return Math.min(pw*.9/W,(ph-118)/H,520/W)};
 async function flip(){if(st)return;st=1;E.cue.style.opacity=0;await an(E.env,[{transform:'rotateZ(-2deg)'},{transform:'rotateY(90deg) scale(.96)'},{transform:'rotateY(180deg)'}],1000);E.cue.textContent='인장을 눌러 열기';E.cue.style.opacity=1;st=2}
 async function lift(){if(st!=2)return;st=3;E.cue.style.opacity=0;
  await an(E.seal,[{scale:1},{scale:.93},{scale:1}],260,'ease-out');
  E.flap.classList.add('op');const f=an(E.flap,[{transform:'rotateX(0)'},{transform:'rotateX(180deg)'}],950);setTimeout(()=>E.flap.style.zIndex=1,D(475));E.slot.style.zIndex=2;E.slot.style.position='absolute';await f;
  const W=E.card.offsetWidth,H=E.card.offsetHeight,eh=E.env.offsetHeight;
  await an(E.card,[{transform:'translateY(0)'},{transform:`translateY(${-eh*.72}px)`}],850);
  st=3.5}
 async function open(){await lift();if(st!=3.5)return;st=3.6;const H=E.card.offsetHeight,eh=E.env.offsetHeight;
  E.slot.classList.add('up');E.slot.style.zIndex=6;
  const s=fit(),er=E.slot.offsetTop,cy=eh/2-er-H/2-(el.clientHeight*0)-26;
  const sink=[E.flap,...E.bk.querySelectorAll(':scope>svg')];sink.forEach(x=>an(x,[{translate:'0 0',opacity:1},{translate:`0 ${eh*1.1}px`,opacity:0}],800));
  await an(E.card,[{transform:`translateY(${-eh*.72}px) scale(1)`},{transform:`translateY(${cy}px) scale(${s})`}],900);
  E.card.dataset.t=`translateY(${cy}px) scale(${s})`;st=4;E.cue.style.opacity=0;setTimeout(()=>turn(),D(900))}
 // 처음에는 식순이 나오고, 누를 때마다 초대글과 번갈아 보입니다. 글은 카드가 옆으로 섰을 때 바꿉니다.
 async function turn(){if(st!=4||busy)return;busy=1;const t=E.card.dataset.t,R=(a,b,d,e)=>an(E.card,[{transform:t+` rotateY(${a}deg)`},{transform:t+` rotateY(${b}deg)`}],d,e);
  if(!side)await R(0,180,1000);
  else{await R(180,270,350,'ease-in');const f=E.card.querySelector('.cb'),p=f.classList.toggle('pl');f.innerHTML=p?plan:back(w);snug(el);E.act.querySelector('.m').textContent=p?'초대글 보기':'식순 보기';await R(90,180,450,'ease-out')}
  side=180;busy=0;E.act.classList.add('on')}
 if(!o.still){Theme.load();const show=()=>{E.snd.setAttribute('aria-pressed',Theme.on);E.snd.setAttribute('aria-label',Theme.on?'음악 끄기':'음악 켜기')};show();E.snd.onclick=()=>{Theme.set(!Theme.on);show()};E.addr.addEventListener('click',()=>{E.snd.hidden=false;Theme.start();show()},{once:true})}
 E.addr.onclick=flip;E.seal.onclick=open;E.card.onclick=()=>turn();
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--s',(e.clientX-r.left)/r.width*100+'%')});
 if(!o.still)addEventListener('deviceorientation',e=>{if(e.gamma!=null)el.style.setProperty('--s',50+e.gamma*1.6+'%')});
 const close=()=>E.sheet.classList.remove('on');
 const box=h=>{E.sheet.innerHTML=h;E.sheet.classList.add('on');const x=E.sheet.querySelector('.x');if(x)x.onclick=close};
 E.sheet.onclick=e=>{if(e.target==E.sheet)close()};
 const A={plan(){turn()},
  way(){box(`<div class="box"><h3>오시는 길</h3><p>경기 과천시 과천대로2길 54, 대강당</p><p>4호선 인덕원역 1번 출구에서 걸어서 15분쯤입니다. 1번 출구 앞에서 1-1번이나 103번 버스를 타고 과천린파밀리에 정류장에서 내리시면 8분쯤 걸으시면 됩니다.</p><button class="go">지도에서 보기</button><button class="x">닫기</button></div>`);E.sheet.querySelector('.go').onclick=()=>window.open(MAP,'_blank','noopener')},
  cal(){const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//quoka//assembly//KO','BEGIN:VEVENT','UID:baker-2027-0123@quoka','DTSTAMP:20261226T000000Z','DTSTART:20270123T050000Z','DTEND:20270123T080000Z','SUMMARY:베이커가의 쿼카 (쿼카연구회 제3회 총회)','LOCATION:경기 과천시 과천대로2길 54 대강당','DESCRIPTION:등록은 1시 30분부터. 휴대폰을 충전해서 와 주세요.','BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:내일은 총회 날','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='베이커가의-쿼카.ics';a.click()}};
 E.act.onclick=e=>{const a=e.target.closest('[data-a]');if(a)A[a.dataset.a]()};
 return {E,flip,lift,open,turn}}
window.Invite={mount};
})();
