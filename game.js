{
// 그림: 3D(world.js)가 되면 그것을, 안 되면 평면 그림(art.js)을 쓴다
const portrait=(k,h,bust)=>W?`<img src="${W.who(k,h,bust)}" alt="">`:`<svg viewBox="${bust?'-84 -290 168 210':'-90 -285 180 295'}" class="still" aria-hidden="true">${person(castOf(k),h,0)}</svg>`;
const hud=()=>{const v=level(P.xp);for(const e of document.querySelectorAll('.lvn'))e.textContent='Lv.'+v.n;for(const e of document.querySelectorAll('.xpb i'))e.style.width=v.pct+'%';for(const e of document.querySelectorAll('.xpt'))e.innerHTML=`<span class="xpw">경험치 </span>${v.now} / ${v.need.toLocaleString()}`;for(const e of document.querySelectorAll('.job'))e.textContent=v.job;return v};
// 경험치를 더한다. 레벨이 올랐으면 새 레벨 정보를, 아니면 null을 돌려준다
// 레벨 기록으로 누적 보상을 계산해 과거 달성분도 한 번씩만 반영한다.
const levelStars=lv=>Math.floor(lv/10)*5;
const levelNotice=v=>v?.bonus?`레벨 업! ★ +${v.bonus} · `:v?'레벨 업! ':'';
const gain=n=>{const a=level(P.xp).n;P.xp+=n;save();if(S)S.got=(S.got||0)+n;const v=hud();if(v.n===a)return null;v.bonus=levelStars(v.n)-levelStars(a);if(S)S.up=v;return v};
const hatPic=[],hatIcon=i=>hatPic[i]=hatPic[i]||(W?`<img src="${W.hat(i)}" alt="">`:`<svg viewBox="${i===4?'-60 -200 120 80':'-82 -285 164 130'}" aria-hidden="true">${HATS[i].s}</svg>`);
const $=i=>document.getElementById(i),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const TAKE=[['구경하기','상황극을 보고 퀴즈 하나'],['따라 하기','듣고 한 줄씩 따라 말해요'],['연기하기','역할을 골라 대화해요'],['안 보고 하기','한국어만 보고 말해요']];
/* ---- 레벨 ---- 레벨마다 경험치 1000. 대사 점수가 그대로 경험치가 된다. JOB: [레벨부터, 이름] */
const JOB=[[1,'엑스트라'],[3,'조연 배우'],[5,'주연 배우'],[7,'인기 스타'],[10,'월드스타']],from=n=>(n-1)*1000;
const level=xp=>{let n=1;while(xp>=from(n+1))n++;const a=from(n),b=from(n+1);return{n,job:JOB.filter(x=>x[0]<=n).pop()[1],now:xp-a,need:b-a,pct:100*(xp-a)/(b-a)}};
/* ---- 저장: st[에피소드][테이크]=별 0~STARS[테이크] (예전 기록은 어느 테이크든 3까지 있고, 모은 별이 줄지 않게 그대로 둔다), hat=쓴 모자(-1 없음) ---- */
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const P=Object.assign({xp:0,hat:-1,st:{}},get('readytalk',{})),save=()=>put('readytalk',P);
// 예전 저장(v 없음)은 레벨 n이 (n-1)*(40+10n)에서 시작했다. 레벨과 막대가 찬 정도를 그대로 옮긴다
if(!P.v){const old=n=>(n-1)*(40+10*n);let n=1;while(P.xp>=old(n+1))n++;P.xp=Math.round(1000*(n-1+(P.xp-old(n))/(old(n+1)-old(n))));P.v=2;save()}
const sts=e=>P.st[e]=P.st[e]||[0,0,0,0],hat=()=>P.hat<0?null:P.hat;
// 평균 점수. P.pts[에피소드][테이크 1~3] = 그 테이크를 끝까지 한 평균 중 가장 높은 것. 에피소드 평균 = 해 본 테이크의 평균, 스테이지 평균 = 해 본 에피소드의 평균
const mean=a=>{a=a.filter(x=>x!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null},epAvg=e=>mean(P.pts?.[e]||[]),stAvg=k=>mean([0,1,2,3,4,5].map(i=>epAvg(k*6+i)));
const avgTag=v=>v==null?'<span class="avg no">평균 –</span>':`<span class="avg" style="background:${rank(Math.round(v))[3]}">평균 ${Math.round(v)}점</span>`;
// 테이크마다 받을 수 있는 별: 구경하기 1, 따라 하기 2, 연기하기 2, 안 보고 하기 3. grade 1~3 을 그 테이크의 별로 바꾼다
const STARS=[1,2,2,3],starFor=(t,g)=>Math.max(1,Math.round(STARS[t]*g/3));
const star=(n,m=3)=>{n=Math.min(n,m);return`<span class="st" role="img" aria-label="별 ${m}개 중 ${n}개">${'★'.repeat(n)}<i>${'★'.repeat(m-n)}</i></span>`};
// 에피소드 카드의 별 세 개: 네 테이크에서 모은 별의 비율
const epStar=e=>star(Math.floor(3*sts(e).reduce((a,s,t)=>a+Math.min(s,STARS[t]),0)/STARS.reduce((a,b)=>a+b)));
/* ---- 노래방처럼 읽는 단어에 색 입히기 ---- data-l="에피소드-줄" 이 붙은 문장은 그 줄을 읽을 때 단어마다 색이 바뀐다 */
const words=(el,e,i)=>{el.dataset.l=e+'-'+i;el.innerHTML=EP[e].lines[i][1].split(' ').map(w=>`<span>${w}</span>`).join(' ')};
let kt=[];const unlit=()=>{kt.forEach(clearTimeout);kt=[];document.querySelectorAll('.now,.was').forEach(x=>x.classList.remove('now','was'))};
function light(e,i,t){unlit();t.forEach((s,k)=>kt.push(setTimeout(()=>document.querySelectorAll(`[data-l="${e}-${i}"]`).forEach(el=>[...el.children].forEach((x,j)=>{x.classList.toggle('now',j===k);x.classList.toggle('was',j<k)})),s*1000)))}
/* ---- 소리 ---- */
let ac,src,sn=0;
// 음성 파일은 스테이지마다 하나: 0 = voice(판정 외침 포함), k = v(k+1). 그 스테이지를 열 때 받는다
const files={},bank=k=>files[k]=files[k]||(()=>{const n=typeof k==='string'?k:k?'v'+(k+1):'voice',g=x=>fetch('voice/'+n+x+'?v=2').then(r=>{if(!r.ok)throw 0;return x==='.json'?r.json():r.arrayBuffer()}),o={ix:g('.json'),raw:g('.mp3')};o.ix.catch(()=>{});o.raw.catch(()=>{delete files[k]});return o})();
const sound=async k=>{const o=bank(k);o.buf=o.buf||o.raw.then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n)));o.buf.catch(()=>{});return Promise.all([o.ix,o.buf])};bank(0);
// 터치/키 입력과 마이크 종료 후 오디오를 다시 활성화한다.
const audioContext=()=>{try{if(!ac||ac.state==='closed')ac=new(window.AudioContext||window.webkitAudioContext)();return ac}catch{return null}};
let resuming=null;
function resumeAudio(fresh=false){const c=audioContext();if(!c)return Promise.resolve(false);if(c.state==='running')return Promise.resolve(true);
  if(!fresh&&resuming?.c===c)return resuming.p;
  try{const p=Promise.race([Promise.resolve(c.resume()).then(()=>c.state==='running',()=>false),sleep(400).then(()=>c.state==='running')]).finally(()=>{if(resuming?.p===p)resuming=null});resuming={c,p};return p}catch{return Promise.resolve(false)}}
const wake=()=>{const c=audioContext();if(c){resumeAudio(true);sound(0).catch(()=>{})}};
for(const e of['pointerdown','pointerup','click','keydown'])addEventListener(e,wake,true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ac)resumeAudio()});
const hush=()=>{sn++;unlit();try{src&&src.stop()}catch{}src=null;try{speechSynthesis.cancel()}catch{}$('p0')?.classList.remove('talk');$('p1')?.classList.remove('talk')};
// 대사 한 줄을 읽는다. 끝나면 돌아온다. 파일을 못 쓰면 기기 목소리, 그것도 없으면 읽을 시간만큼 기다린다
async function voice(e,i,slow){hush();const n=sn,L=EP[e].lines[i],p=$('p'+L[0]);let d=1+L[1].length*.06,at=L[1].split(' ').map((w,k,a)=>d*.85*a.slice(0,k).join(' ').length/L[1].length);
  try{if(ME&&voiceOff.has(e+'-'+i))throw 0;wake();const[ix,b]=await Promise.race([sound(e/6|0),sleep(6000).then(()=>{throw 0})]);if(n!==sn)return;const v=ix[`${e}-${i}${slow?'s':''}`];src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start(0,v[0],v[1]);d=v[1];at=v[2]||at}
  catch{if(n!==sn)return;try{const u=new SpeechSynthesisUtterance(L[1]);u.lang='en-US';u.rate=slow?.6:.85;speechSynthesis.speak(u)}catch{}}
  light(e,i,at);p?.classList.add('talk');await sleep(d*1000+80);if(n===sn){p?.classList.remove('talk');await sleep(250);if(n===sn)unlit()}}
function tone(f,t,d,v=.12,ty='triangle'){const c=audioContext();if(!c)return;resumeAudio();try{const o=c.createOscillator(),g=c.createGain(),s=c.currentTime+t;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g);g.connect(c.destination);o.onended=()=>{o.disconnect();g.disconnect()};o.start(s);o.stop(s+d)}catch{}}
const ding=()=>[660,880,1320].forEach((f,i)=>tone(f,i*.09,.25)),clack=()=>{tone(1500,0,.05,.25,'square');tone(300,.01,.09,.25,'square')},soso=()=>{tone(440,0,.18);tone(392,.14,.25)},fan=()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.13,.3));
// 판정 전용 효과음: 짧고 부드러운 게임 UI 사운드. 각 등급 3종, 연속 같은 소리 방지.
// [시작Hz, 끝Hz, 시작(초), 길이(초), 음량, 파형]. 기존 영어 외침(shout)과 분리한다.
const RANKFX={
 'GREAT':[
  [[500,690,0,.13,.075,'sine'],[790,980,.12,.18,.07,'triangle']],
  [[620,520,0,.10,.065,'triangle'],[730,930,.10,.19,.075,'sine']],
  [[440,690,0,.15,.08,'sine'],[1020,1130,.14,.14,.05,'sine']]],
 'EXCELLENT':[
  [[650,730,0,.11,.07,'triangle'],[880,1020,.10,.13,.07,'triangle'],[1330,1510,.20,.21,.055,'sine']],
  [[760,880,0,.12,.075,'sine'],[1120,1280,.11,.16,.07,'triangle'],[1600,1840,.24,.19,.04,'sine']],
  [[590,770,0,.13,.08,'triangle'],[1050,1170,.11,.18,.065,'sine'],[1410,1640,.22,.21,.05,'triangle'],[2050,2180,.28,.12,.022,'sine']]],
 'PERFECT':[
  [[330,480,0,.13,.065,'sine'],[780,1120,.045,.14,.085,'triangle'],[1280,1600,.12,.15,.07,'triangle'],[1760,2100,.21,.22,.055,'sine'],[2640,2320,.28,.17,.024,'sine']],
  [[480,600,0,.12,.07,'triangle'],[965,1120,.06,.16,.075,'triangle'],[1450,1750,.14,.17,.062,'sine'],[1960,2450,.24,.20,.048,'triangle'],[2940,2610,.29,.17,.023,'sine']],
  [[320,530,0,.16,.08,'sine'],[900,1040,.04,.15,.07,'triangle'],[1350,1630,.13,.17,.065,'triangle'],[1790,2210,.20,.25,.05,'sine'],[2570,2860,.27,.15,.028,'sine'],[3200,2900,.31,.13,.015,'sine']]],
 'TRY AGAIN':[
  [[500,460,0,.16,.055,'sine'],[420,400,.15,.17,.04,'sine']],
  [[480,420,0,.14,.05,'sine'],[390,430,.14,.19,.042,'sine']],
  [[560,480,0,.15,.052,'sine'],[430,410,.14,.18,.04,'sine']]]
};
const rankFxLast={},rankFxCache={};
const FXRATE=24000,FXPEAK={'GREAT':.43,'EXCELLENT':.49,'PERFECT':.55,'TRY AGAIN':.30};
// 음성에 묻히지 않도록 짧은 효과음을 PCM으로 렌더링하고, 등급별 목표 음량으로 정규화한다.
function rankClip(k,i){const id=k+i;if(rankFxCache[id])return rankFxCache[id];const notes=RANKFX[k][i],len=Math.ceil((Math.max(...notes.map(n=>n[2]+n[3]))+.012)*FXRATE),pcm=new Float32Array(len);
  for(const[f0,f1,t,d,v,type]of notes){let phase=0;const from=Math.round(t*FXRATE),n=Math.round(d*FXRATE),attack=Math.max(1,Math.round(Math.min(.018,d*.18)*FXRATE));for(let j=0;j<n&&from+j<len;j++){const q=j/n,f=f0*Math.pow(f1/f0,q);phase+=Math.PI*2*f/FXRATE;const wave=Math.sin(phase),env=j<attack?j/attack:Math.pow(Math.max(0,1-(j-attack)/Math.max(1,n-attack)),2);pcm[from+j]+=v*env*(type==='triangle'?2*Math.asin(wave)/Math.PI:wave)}}
  let peak=0;for(const x of pcm)peak=Math.max(peak,Math.abs(x));for(let j=0;j<len;j++)pcm[j]*=FXPEAK[k]/Math.max(.0001,peak);
  return rankFxCache[id]={pcm,d:len/FXRATE}}
function waveUrl(clip){if(clip.url)return clip.url;const n=clip.pcm.length,b=new ArrayBuffer(44+n*2),v=new DataView(b);const word=(p,s)=>{for(let j=0;j<s.length;j++)v.setUint8(p+j,s.charCodeAt(j))};
  word(0,'RIFF');v.setUint32(4,b.byteLength-8,true);word(8,'WAVE');word(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,FXRATE,true);v.setUint32(28,FXRATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);word(36,'data');v.setUint32(40,n*2,true);
  for(let j=0;j<n;j++)v.setInt16(44+j*2,Math.round(clip.pcm[j]*32767),true);
  let s='';const bytes=new Uint8Array(b);for(let p=0;p<bytes.length;p+=8192)s+=String.fromCharCode(...bytes.subarray(p,p+8192));return clip.url='data:audio/wav;base64,'+btoa(s)}
// Web Audio가 마이크 사용 뒤 멈췄으면 먼저 다시 시작한다. 재개가 안 되면 일반 오디오로 재생한다.
async function rankSfx(k,valid=()=>true){const variants=RANKFX[k];if(!variants)return false;const old=rankFxLast[k],i=old==null?Math.random()*variants.length|0:(old+1+(Math.random()*(variants.length-1)|0))%variants.length;rankFxLast[k]=i;const clip=rankClip(k,i);
  const c=audioContext();let played=false;
  if(c){const ready=await Promise.race([resumeAudio(),sleep(350).then(()=>false)]);if(!valid())return false;if(ready&&c.state==='running')try{const buf=c.createBuffer(1,clip.pcm.length,FXRATE);buf.copyToChannel(clip.pcm,0);const a=c.createBufferSource();a.buffer=buf;a.connect(c.destination);a.onended=()=>a.disconnect();a.start();played=true}catch{}}
  if(!played&&valid())try{const a=new Audio(waveUrl(clip));let ok=false;try{ok=await Promise.race([a.play().then(()=>true,()=>false),sleep(450).then(()=>false)])}catch{}if(!ok||!valid())a.pause();else played=true}catch{}
  if(played)await sleep(clip.d*1000+35);return played}
/* ---- 채점 ---- 음성 인식이 받아쓴 말과 대사를 단어마다 견준다. 소리가 비슷한 받아쓰기(r/l, f/p, th/s)는 넉넉하게 봐준다 */
const CON={"let's":'lets',"don't":'do not',"doesn't":'does not',"can't":'can not',cannot:'can not',"who's":'who is',"there's":'there is',"aren't":'are not',"i'm":'i am',"it's":'it is',"that's":'that is',"what's":'what is',"where's":'where is',"you're":'you are',"they're":'they are',"isn't":'is not',"i'd":'i would',ok:'okay',mr:'mister',dr:'doctor',"mum's":'moms',"he's":'he is',"she's":'she is',"we're":'we are',"i'll":'i will',"how's":'how is',"shouldn't":'should not',"mustn't":'must not',yoyo:'yo yo'};
const ws=s=>s.toLowerCase().replace(/[’‘`]/g,"'").replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean).flatMap(w=>(CON[w]||w.replace(/'/g,'')).split(' '));
const snd=w=>w.replace(/ph/g,'p').replace(/th|z|c(?=[eiy])/g,'s').replace(/ck|c|q/g,'k').replace(/wh/g,'w').replace(/igh|eye|^i$/g,'y').replace(/l/g,'r').replace(/f/g,'p').replace(/v/g,'b').replace(/(..)e$/,'$1').replace(/[aeiou]+/g,'a').replace(/(.)\1/g,'$1');
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=c}return p[b.length]};
const FAR=['in on under','is are am','has have','this that these those','what how who where','a an','do does','monkey panda','milk juice','yes no','sofa box table','my your her his our','it they i we you he she','big small long short','hot cold','red blue pink white brown'].map(s=>s.split(' '));
// 그래머 2: 단수와 복수, 비교급, -s 와 -ing 는 비슷하게 들려도 다른 말이다. 그래머 1 의 점수는 그대로 두려고 에피소드 120 부터의 대사에만 쓴다
const FAR2=[...FAR,...['their my your her his our','can should must may','many much','some any','under behind between above','mouse mice','child children','tooth teeth','foot feet',
  ...'bee flower cherry/cherries peach/peaches potato/potatoes tomato/tomatoes box/boxes shell arm leg marble pancake dish/dishes seed carrot bucket block baby/babies coin book tree sandwich/sandwiches apple ant egg slipper bag boot friend towel paint wave ring line taco onion card eat play swim walk read ride wash/washes help give drink run teach/teaches kick clap jump sleep like work live bite'.split(' ').map(w=>w.includes('/')?w.replace('/',' '):w+' '+w+'s'),
  ...'cook drink wash burn/burning dig/digging come/coming get/getting move/moving walk sing dance/dancing jump clap/clapping run/running play clean sweep hide/hiding work fly shine/shining follow take/taking close/closing smile/smiling eat win/winning help stand dream bite/biting talk go make/making blink push hold sit/sitting rest ski laugh stop/stopping wait look spin/spinning blow speak call draw carry feed wear sleep fall do'.split(' ').map(w=>w.includes('/')?w.replace('/',' '):w+' '+w+'ing'),
  ...'big/bigger fast slow tall loud red/redder sweet heavy/heavier short strong bright hot/hotter cold long small funny/funnier'.split(' ').map(w=>w.includes('/')?w.replace('/',' '):w+' '+w+'er')].map(s=>s.split(' '))],NEW=new Set([0,1].flatMap(k=>{setHero(k);return EP.slice(120).flatMap(e=>e.lines.map(l=>l[1]))}));setHero(P.me);
const sim=(a,b,far=FAR)=>{if(a===b)return 1;if(far.some(g=>g.includes(a)&&g.includes(b)))return 0;const x=snd(a),y=snd(b),s=1-lev(x,y)/Math.max(x.length,y.length);return s>=.99?.95:s>=.5?s*.9:0};
const SMALL=new Set('a an the so very oh wow hmm yum yuck ahoy'.split(' '));
// 문법의 핵심 단어는 무겁게: not 이나 my/your/her/his 를 틀리면 통과하지 못한다
// 받아쓰기가 자주 놓치는 이름은 채점하지 않는다
const NAME=new Set('tony somi emma popo lala toto'.split(' '));
const HEAVY={can:2,how:3,this:2,that:2,these:2,those:2,what:3,not:3,my:3,your:3,her:3,his:3,do:2,does:2,have:2,has:2},HEAVY2={...HEAVY,their:2,should:2,must:2,may:2,than:2};
for(const w of'bigger faster slower taller louder redder sweeter heavier shorter stronger brighter hotter colder longer smaller funnier cooking drinking washing burning digging coming getting moving walking singing dancing jumping clapping running playing cleaning sweeping hiding working flying shining following taking closing smiling eating winning helping standing dreaming biting talking going making blinking pushing holding sitting resting skiing laughing stopping waiting looking spinning blowing speaking calling drawing carrying feeding wearing sleeping falling doing'.split(' '))HEAVY2[w]=2;
function grade(text,line){const g2=NEW.has(line),far=g2?FAR2:FAR,hv=g2?HEAVY2:HEAVY,T=ws(line),H=ws(text),n=T.length,m=H.length,D=Array.from({length:n+1},()=>Array(m+1).fill(0));
  const g=T.map(w=>NAME.has(w)?0:SMALL.has(w)?.4:hv[w]||1);
  for(let i=n;i--;)for(let j=m;j--;)D[i][j]=Math.max(D[i+1][j],D[i][j+1],g[i]*sim(T[i],H[j],far)+D[i+1][j+1]);
  const r=T.map(()=>0);for(let i=0,j=0;i<n&&j<m;){if(!g[i])i++;else if(D[i][j]===D[i+1][j])i++;else if(D[i][j]===D[i][j+1])j++;else{r[i]=sim(T[i],H[j],far);i++;j++}}
  const max=g.reduce((a,b)=>a+b),sum=r.reduce((a,x,i)=>a+x*g[i],0),nots=a=>a.filter(w=>w==='not').length;
  // not 을 빼거나 덧붙이면 뜻이 반대가 되므로 통과하지 못한다
  const pt=Math.round(100*sum/max);return{pt:nots(H)!==nots(T)?Math.min(pt,50):pt,w:r.map((x,i)=>g[i]?x:1)}}
// 화면의 단어마다 색을 입힌다. 줄임말은 풀어 쓴 단어들의 평균
function paint(line,w){let k=0;return line.split(' ').map(t=>{const n=ws(t).length,s=w.slice(k,k+=n),v=n?s.reduce((a,b)=>a+b)/n:1;return`<span class="${v>=.8?'g':v>=.45?'m':'x'}">${t}</span>`}).join(' ')}
/* ---- 앱 안의 브라우저 ---- 카카오톡 같은 앱에서 링크를 누르면 그 앱 안에서 열리고, 거기서는 음성 인식이 안 된다. 진짜 브라우저로 여는 단추를 보여 준다 */
const UA=navigator.userAgent,APP=/KAKAOTALK|; wv\)|NAVER\(|Instagram|FBA[NV]|\bLine\//i.test(UA);
if(APP){const u=location.href.split('#')[0],a=document.createElement('a');a.id='inapp';a.textContent='여기서는 마이크가 안 돼요. ';const b=document.createElement('b');
  if(/KAKAOTALK/i.test(UA)){a.href='kakaotalk://web/openExternal?url='+encodeURIComponent(u);b.textContent='눌러서 브라우저로 열기'}else if(/Android/.test(UA)){a.href='intent://'+u.replace(/^https?:\/\//,'')+'#Intent;scheme=https;package=com.android.chrome;end';b.textContent='눌러서 크롬으로 열기'}else b.textContent='메뉴에서 "사파리로 열기"를 눌러 주세요';a.append(b);$('front').prepend(a)}
/* ---- 마이크: 브라우저 음성 인식(en-US) 먼저, 안 되면 앱의 받아쓰기, 둘 다 안 되면 카드 ---- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srOK=!!SR,dic=null,rec=null,live=null,cardOnly=false;
(async()=>{try{dic=await window.claude?.use?.('dictation')||null}catch{}if(!dic)return;
  let last='';dic.onPartial(({text})=>{last=text;live?.part(text)});dic.onFinal(({text})=>{last='';live?.done([text]);try{dic.stop()?.catch?.(()=>{})}catch{}});dic.onState(({state})=>{if(state==='idle'){const t=last;last='';live?.done(t?[t]:[])}});if(S&&cardOnly&&!srOK){cardOnly=false;show()}})();
function listen(part,wordMode=false){return new Promise(res=>{let part_='',fin=false,finalWords=null,endWait;const done=a=>{if(fin)return;fin=true;live=null;clearTimeout(to);clearTimeout(endWait);res(a)};
  const to=setTimeout(()=>{stopMic();setTimeout(()=>done(!wordMode&&part_?[part_]:[]),900)},12000);live={part:t=>{part_=t;part(t)},done};
  if(srOK){try{const sr=rec=new SR();sr.lang='en-US';sr.interimResults=true;sr.maxAlternatives=5;const mine=live;
      sr.onresult=e=>{if(fin)return;const r=e.results[e.results.length-1];if(r.isFinal){const all=[...e.results],pre=all.slice(0,-1).map(x=>x[0].transcript).join(' ');finalWords=[...r].map(x=>pre+' '+x.transcript);clearTimeout(endWait);endWait=setTimeout(()=>done(finalWords),500);try{sr.stop()}catch{}}else mine.part([...e.results].map(x=>x[0].transcript).join(' '))};
      sr.onerror=e=>{if(fin)return;if(finalWords)return done(finalWords);if(wordMode)return done(/no-speech|aborted/.test(e.error)?[]:e.error==="network"?"network":null);if(/not-allowed|service|audio-capture|language/.test(e.error)){srOK=false;done(null)}};sr.onend=()=>done(finalWords||(!wordMode&&part_?[part_]:[]));sr.start();return}catch{srOK=false}}
  if(dic){try{dic.start().catch(e=>{if((e?.code||e?.name||e?.message||'')+''!=='dismissed')dic=null;done(null)});return}catch{dic=null}}
  done(null)})}
function stopMic(){try{rec?.stop()}catch{}try{dic?.stop()?.catch?.(()=>{})}catch{}}
/* ---- 콤보와 피버 ---- C: n 이어서 통과한 말, g 피버 칸(다섯 칸이 차면 피버), f 남은 피버 말. 점수(판정)는 건드리지 않고 피버 동안 경험치만 두 배 */
const FEV=5;let C={n:0,g:0,f:0};
// 말 한 번의 결과를 넣는다. 피버가 막 켜졌으면 true
function chain(ok){if(!ok){C={n:0,g:0,f:0};return false}C.n++;bump('combo',C.n);if(C.f){C.f--;return false}if(++C.g<FEV)return false;C.g=0;C.f=FEV;bump('fever');return true}
function combo(hot=C.f>0){const k=hot?C.f:C.g;$('play').classList.toggle('fev',hot&&S?.t>0);$('cbn').textContent=C.n;$('cbg').innerHTML=Array.from({length:FEV},(_,i)=>`<i${i<k?' class="on"':''}></i>`).join('');$('cbt').textContent=hot?'피버! 경험치 2배':C.g?`${FEV-C.g}번 더 하면 피버`:'이어서 통과하면 피버'}
async function feverUp(){combo();fan();shout('FEVER','special');big('FEVER!','#ffe93d',`다음 ${FEV}번은 경험치 2배!`,26);await sleep(1900)}
/* ---- 오늘의 미션 ---- P.ms = {d 날짜, n 센 것, ep 오늘 한 편, ok 끝낸 미션, days 세 개를 다 끝낸 날 수, box 안 연 선물}. P.sp = 특별 스티커 번호(순서*2, 황금은 +1) */
const day=()=>{const d=new Date();return[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')},sp=()=>P.sp??=[];
const ms=()=>{const m=P.ms??={days:0,box:0},d=day();if(m.d!==d)Object.assign(m,{d,n:{},ep:[],ok:[]});return m};
const plan=()=>{const d=new Date(),n=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);return MISSION.map(p=>p[n%p.length])};
function bump(k,top){const m=ms();m.n[k]=top?Math.max(m.n[k]||0,top):(m.n[k]||0)+1;for(const x of plan())if(!m.ok.includes(x[0])&&(m.n[x[0]]||0)>=x[1]){m.ok.push(x[0]);toast('미션 성공! '+x[2]);if(m.ok.length===MISSION.length){m.days++;m.box++;toast('오늘의 미션 끝! 특별 선물이 왔어요')}}save()}
const didEp=(e,t)=>{const m=ms();if(!m.ep.includes(e)){m.ep.push(e);bump('ep')}if(t===2)bump('act');if(t===3)bump('blind')};
let tq=[],tn=0;function toast(s){tq.push(s);if(tn)return;(function nx(){const s=tq.shift(),t=$('toast');t.hidden=!s;tn=s?setTimeout(nx,2600):0;if(s){t.textContent=s;t.style.animation='none';void t.offsetWidth;t.style.animation=''}})()}
// 판정이 끝난 카드에 넣는 한 줄: 선물이 있으면 여는 단추, 없으면 오늘 몇 개 했는지
const msLine=()=>{const m=ms();return m.box?'<button class="tk sg" data-a="m"><span><b>특별 선물이 왔어요!</b><small>눌러서 열어 보세요</small></span><span class="gi" aria-hidden="true"></span></button>':`<p class="nst">오늘의 미션 ${m.ok.length} / ${MISSION.length}${m.ok.length===MISSION.length?' · 모두 성공!':''}</p>`};
const spPic=k=>W?`<img src="${W.special(k>>1,k&1)}" alt="">`:`<span class="emo" aria-hidden="true">${k&1?'🌟':'⭐'}</span>`,spName=k=>[(k&1?'golden ':'')+SPECIAL[k>>1][1].replace(k&1?/^an? /:/^$/,''),(k&1?'황금 ':'')+SPECIAL[k>>1][2]],saySp=k=>{wake();hush();shout('s'+k,'special')};
const shut=()=>{if(S)return home();if($('front').hidden)return $('ov').hidden=true;const y=scrollY;front();scrollTo(0,y)};
function openBox(){const m=ms();if(!m.box)return shut();m.box--;const no=SPECIAL.flatMap((_,i)=>[i*2,i*2+1]).filter(k=>!sp().includes(k)),c=no.filter(k=>!(k&1)),au=no.filter(k=>k&1),foot='<div class="row"><button class="alt" data-a="b">특별 스티커 보기</button><button class="alt" data-a="x">닫기</button></div>',act=a=>{if(a==='s')return saySp(k);if(S)home();else shut();if(a==='b')spBook()};
  let k;if(!no.length){const up=gain(300);if(!showPrize(up))fan();return card(`<h2>보너스!</h2><p>특별 스티커를 다 모았어요. ${levelNotice(up)}경험치 +300</p>${foot}`,act)}
  const from=au.length&&(!c.length||Math.random()<.2)?au:c;k=from[Math.random()*from.length|0];sp().push(k);save();bank('special');ding();fan();const s=spName(k);
  card(`<h2>${k&1?'황금 특별 스티커!':'특별 스티커!'}</h2><button class="stk new sp${k&1?' gold':''}" data-a="s" aria-label="${s[0]} 듣기">${spPic(k)}</button><p class="snm"><b lang="en">${s[0]}</b>${s[1]}</p>${foot}`,act);const token=run;setTimeout(()=>{if(token===run&&!$('ov').hidden)saySp(k)},600)}
function missions(){const m=ms(),all=m.ok.length===MISSION.length;card(`<h2>오늘의 미션</h2>${m.box?'<p>선물이 기다리고 있어요! 상자를 눌러 보세요</p><button class="gift" data-a="o" aria-label="특별 선물 열기"><i></i></button>':`<p>${all?'오늘은 다 했어요! 내일 새 미션이 와요':'세 개를 모두 하면 특별 스티커를 줘요'}</p>`}
  <ul class="mis">${plan().map(x=>{const ok=m.ok.includes(x[0]),n=ok?x[1]:Math.min(x[1],m.n[x[0]]||0);return`<li class="${ok?'ok':''}"><span class="ck" role="img" aria-label="${ok?'끝냄':'아직'}">${ok?'✓':''}</span><div><b>${x[2]}</b><small>${x[3]}</small><span class="pgs"><i style="width:${100*n/x[1]}%"></i></span></div><em>${n} / ${x[1]}</em></li>`}).join('')}</ul>
  <p class="nst">미션을 다 한 날 ${m.days}일 · 특별 스티커 ${sp().length} / ${SPECIAL.length*2}</p>${all||m.box?'':'<button class="go" style="justify-content:center" data-a="p">하러 가기</button>'}<div class="row"><button class="alt" data-a="b">특별 스티커 보기</button><button class="alt" data-a="x">닫기</button></div>`,a=>a==='o'?openBox():a==='p'?map():a==='b'?spBook():shut())}
function spBook(){const own=sp();card(`<h2>스티커북</h2><p class="snm" id="snm" aria-live="polite"><b>${own.length} / ${SPECIAL.length*2}</b>${own.length?'누르면 영어 이름이 들려요':'오늘의 미션을 다 하면 한 장씩 모여요'}</p>${gtabs(-1)}<h3>특별 스티커</h3><div class="pg">${SPECIAL.flatMap((_,i)=>[i*2,i*2+1]).map(k=>own.includes(k)?`<button class="stk sp${k&1?' gold':''}" data-a="${k}" aria-label="${spName(k).join(', ')}">${spPic(k)}</button>`:`<span class="stk no" role="img" aria-label="아직 없는 스티커">${k&1?'★':'?'}</span>`).join('')}</div><button class="alt" data-a="x">닫기</button>`,
  a=>{if(a==='x')return shut();if(a==='sp')return;if(a[0]==='g')return book(lastOf(+a.slice(1)));const s=spName(+a);$('snm').innerHTML=`<b lang="en">${s[0]}</b>${s[1]}`;saySp(+a)},'wide')}
const gtabs=g=>`<div class="gtab">${GRAMMARS.map((x,i)=>`<button data-a="g${i}" aria-pressed="${i===g}" lang="en">${x.name}</button>`).join('')}<button data-a="sp" aria-pressed="${g<0}">특별</button></div>`;
/* ---- 진행 ---- S: e 에피소드, t 테이크, me 내 배역, i 줄, sc 줄별 점수 */
let stage=0,S=null,run=0,tries=0,busy=false,hinted=false;
const mine=()=>EP[S.e].lines[S.i][0]===S.me;
function bubble(i,en=true,ko=true){const b=$('bub');if(!b)return;if(i==null){b.hidden=true;return}const L=EP[S.e].lines[i];b.hidden=false;b.className=L[0]?'b':'a';b.replaceChildren();if(en){const t=document.createElement('span');words(t,S.e,i);b.append(t)}if(ko){const s=document.createElement('small');s.textContent=L[2];b.append(s)}}
const ui=o=>{for(const k of['tar','kor','cards','lis','slo','hin','mic','nxt','swi'])$(k).hidden=!o.includes(k)};
const dots=()=>$('dots').innerHTML=S.t===4?'':EP[S.e].lines.map((l,i)=>`<i class="${S.sc[i]!=null?(S.sc[i]>=60?'ok':'so'):i===S.i?'on':''}"></i>`).join('');
async function slate(a,b){const token=run;$('slt').innerHTML=`${a}<small>${b}</small>`;$('slate').hidden=false;setTimeout(()=>{if(token===run)clack()},430);await sleep(1150);if(token===run)$('slate').hidden=true}
async function begin(e,t,me=0,back){if(!stageOpen(Math.floor(e/6)))return;stage=e/6|0;bank(stage);if(t===4&&!back?.f)back=null;const r=++run;hush();$('ov').hidden=true;S={e,t,me,i:0,sc:{},...back};
  page('play');$('ttl').textContent=EP[e].t;$('stage').innerHTML=(W?'<i id="p0" hidden></i><i id="p1" hidden></i>':stageSVG(e,hat()))+`<div id="fvl" aria-hidden="true"><u></u><u></u>${Array.from({length:14},(_,i)=>`<i style="left:${(i*37+6)%97}%;top:${(i*53+8)%78}%;animation-delay:${-i*.31}s">★</i>`).join('')}</div><div id="bub" hidden></div><div id="fx" aria-hidden="true"></div>`;W?.mount($('stage'),e,hat());$('cbo').hidden=!t;combo();bank('special');$('bt').hidden=t!==4;if(t===4)arena();ui([]);$('msg').textContent='';$('heard').textContent='';dots();
  if(!back){if(t===4){await slate('보스전',BOSSES[e].n);if(r!==run)return;await roar()}else await slate(TAKE[t][0],EP[e].place)}if(r===run)step()}
async function step(){combo();if(S.t===4){tries=0;hinted=false;tk='';hud();bars();$('heard').textContent='';$('fx').innerHTML='';return show()}const r=run,L=EP[S.e].lines;if(S.i>=L.length)return finish();hud();W?.gift(S.e===5&&S.i>4);dots();tries=0;hinted=false;$('heard').textContent='';
  if(S.t===0){ui(['nxt']);$('nxt').textContent='넘기기';$('msg').textContent='무슨 이야기인지 잘 보고 들어요';bubble(S.i);await voice(S.e,S.i);await sleep(900);if(r===run&&S){S.i++;step()}return}
  if(!mine()){if(S.t===1){S.i++;return step()}ui([]);$('msg').textContent='상대의 말을 들어 보세요';bubble(S.i,true,S.t===2);await voice(S.e,S.i);await sleep(350);if(r===run&&S){S.i++;step()}return}
  show();if(S.t===1){bubble(S.i,true,false);busy=true;show();await voice(S.e,S.i);if(r===run){busy=false;show()}}}
// 내 차례 화면
function show(){if(!S||S.t===0||S.i>=EP[S.e].lines.length||!mine())return;const L=EP[S.e].lines[S.i],blind=S.t===3;
  if(!srOK&&!dic)cardOnly=true;const cd=cardOnly||P.card;
  if(S.t!==1)bubble(null);
  $('kor').textContent=L[2];if(blind){delete $('tar').dataset.l;$('tar').textContent=hinted?L[1].split(' ').map((w,i)=>i%2?'_'.repeat(Math.min(5,w.length)):w).join(' '):''}else words($('tar'),S.e,S.i);
  ui([...(blind&&!hinted?[]:cd&&!blind?[]:['tar']),'kor',...(cd?['cards']:['mic']),...(blind?(hinted?[]:['hin']):['lis','slo']),...(cardOnly?[]:['swi']),...(tries>1?['nxt']:[])]);
  $('nxt').textContent='넘어가기';$('mic').classList.toggle('on',!!live);$('mict').textContent=live?'듣고 있어요':'말하기';$('mic').disabled=busy;$('swi').textContent=P.card?'마이크로 하기':'카드로 하기';
  $('msg').textContent=busy?'먼저 들어 보세요':S.t===4&&!live?cd?'카드를 순서대로 눌러 공격해요':'이 말로 공격해요! 또박또박 말할수록 세져요':cd?'단어 카드를 순서대로 누르면서 소리 내어 읽어요':live?'지금 영어로 말해요!':blind?'이 말을 영어로 해 보세요':S.t===1?'빨간 단추를 누르고 따라 말해요':'내 차례! 단추를 누르고 연기해요';
  if(cd)tiles(L[1])}
let tk='';
function tiles(line){const key=run+'/'+S.i;if(tk===key&&$('til').children.length)return;tk=key;const W=line.split(' ');let k=0,bad=0;$('lin').textContent='';
  const o=W.map((w,i)=>[w,Math.random()]).sort((a,b)=>a[1]-b[1]);if(o.every((x,i)=>x[0]===W[i]))o.reverse();
  $('til').replaceChildren(...o.map(([w])=>{const b=document.createElement('button');b.lang='en';b.textContent=w;b.onclick=()=>{if(busy)return;if(w!==W[k]){bad++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');soso();return}
    b.classList.add('used');k++;$('lin').textContent=W.slice(0,k).join(' ');tone(500+k*60,0,.08);if(k===W.length)scored(Math.max(40,100-bad*12-(hinted?10:0)),null)};return b}))}
/* ---- 판정 ---- [몇 점부터, 판정 글자, 한국어, 글자 색, 별 개수] */
const RANK=[[90,'PERFECT','완벽해요!','#ffc928',22],[75,'EXCELLENT','정말 훌륭해요!','#ff7a9c',16],[60,'GREAT','아주 좋아요!','#4fd1c5',12],[0,'TRY AGAIN','거의 다 됐어요. 한 번 더!','#fff',0]];
const rank=n=>RANK.find(x=>n>=x[0]);
// 첫 화면의 판정 모음. P.cnt = [PERFECT, EXCELLENT, GREAT]를 받은 횟수, fresh = 첫 화면을 떠난 뒤 새로 받은 횟수
let fresh=[0,0,0];const cnt=()=>P.cnt??=[0,0,0];
const count=pt=>{const k=RANK.indexOf(rank(pt));if(k<3){cnt()[k]++;fresh[k]++;bump('say');if(!k)bump('perf')}};
const tally=()=>{$('tally').innerHTML=RANK.slice(0,3).map((x,k)=>`<div style="background:${x[3]}"><b>${x[1]}</b><strong>${cnt()[k]}<small>개</small></strong>${fresh[k]?`<em>+${fresh[k]}</em>`:''}</div>`).join('');fresh=[0,0,0]};
async function shout(k,g=0){try{const c=audioContext();if(!c)return;resumeAudio();const[ix,b]=await sound(g),v=ix[k],a=c.createBufferSource();a.buffer=b;a.connect(c.destination);a.start(0,v[0],v[1])}catch{}}
const burst=n=>Array.from({length:n},(_,i)=>{const a=i/n*6.283+Math.random()*.4,d=120+Math.random()*190;return`<i style="--x:${Math.cos(a)*d|0}px;--y:${Math.sin(a)*d*.62|0}px;--s:${(.6+Math.random()).toFixed(2)};color:${['#ffc928','#e8402c','#fff','#4fd1c5'][i%4]}">★</i>`}).join('');
// 무대 위에 판정과 점수를 크게 띄운다. 점수는 0에서부터 올라간다
function pop(pt){const[,k,,col,n]=rank(pt),f=$('fx'),t0=performance.now(),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;bubble(null);
  f.innerHTML=`${burst(n)}<b style="color:${col}">${[...k].map((c,i)=>`<span style="animation-delay:${i*28}ms">${c===' '?'&nbsp;':c}</span>`).join('')}${n?'!':''}</b><strong></strong>${C.n>1&&n?`<em>콤보 ${C.n}!</em>`:''}`;
  const o=f.querySelector('strong');(function up(){const q=calm?1:Math.min(1,(performance.now()-t0)/500);o.textContent=Math.round(pt*q)+'점';if(q<1&&o.isConnected)requestAnimationFrame(up)})();const token=sn,valid=()=>sn===token;rankSfx(k,valid).then(()=>{if(valid())shout(k)})}
// 10레벨 보상 연출 전용. 실제 별은 levelStars에서만 계산한다.
let prizeTimer;
function hidePrize(){
  clearTimeout(prizeTimer);
  const box=$('tenPrize');if(!box||box.hidden)return;
  box.hidden=true;box.innerHTML='';$('ov').inert=false;
}
function showPrize(v){
  const box=$('tenPrize');if(!v?.bonus||!box)return false;
  hidePrize();
  const sparks=Array.from({length:24},(_,i)=>`<i style="--angle:${i*15}deg;--dist:${10+i%4*2}em;--delay:${.75+i%5*.09}s;background:${['#ffcf31','#54ebcb','#ff7194','#fff'][i%4]}"></i>`).join('');
  const stars=Array.from({length:5},(_,i)=>`<span style="--wait:${.38+i*.16}s;--tilt:${(i-2)*9}deg;--lift:${Math.abs(i-2)*.13}em">★</span>`).join('');
  box.innerHTML=`<div class="prizeArt"><div class="prizeDust" aria-hidden="true">${sparks}</div><b>LEVEL UP!</b><strong>Lv. ${v.n}</strong><div class="prizeRow" aria-hidden="true">${stars}</div><em>별 ${v.bonus}개 획득!</em></div>`;
  box.hidden=false;$('ov').inert=true;
  [784,988,1175,1568,1976].forEach((f,i)=>tone(f,.38+i*.16,.38,.18,'sine'));
  tone(988,1.2,.65,.14);tone(1480,1.2,.65,.11);tone(1976,1.2,.65,.1);
  prizeTimer=setTimeout(hidePrize,2750);return true
}
function levelUp(v){if(showPrize(v)){$('fx').innerHTML='';return}fan();$('fx').innerHTML=burst(24)+`<b style="color:#fff">${[...'LEVEL UP'].map((c,i)=>`<span style="animation-delay:${i*28}ms">${c===' '?'&nbsp;':c}</span>`).join('')}!</b><strong style="color:#ffc928">Lv.${v.n}</strong><em>${v.bonus?`레벨 보상 ★ +${v.bonus}`:v.job}</em>`}
/* ---- 보스전 ---- S.f: hp 몬스터 체력, h 하트, q 남은 대사 차례. 대사 점수가 데미지, PERFECT면 1.5배 */
const HP=500;
function arena(){W?.fight(S.e);if(!W){$('p1').style.display='none';$('stage').insertAdjacentHTML('beforeend','<div class="flat">👾</div>')}if(!S.f){S.f={hp:HP,h:3,q:[]};turn()}$('bn').textContent=BOSSES[S.e].n;bars()}
function turn(){const f=S.f;if(!f.q.length){f.q=EP[S.e].lines.map((l,i)=>i).filter(i=>!EP[S.e].lines[i][0]).sort(()=>Math.random()-.5);if(f.q[0]===S.i)f.q.push(f.q.shift())}S.i=f.q.shift()}
function bars(){const f=S.f;$('hrt').innerHTML='♥\uFE0E'.repeat(f.h)+`<i>${'♥\uFE0E'.repeat(3-f.h)}</i>`;$('hrt').setAttribute('aria-label','내 하트 '+f.h+'개');$('hpb').style.width=100*f.hp/HP+'%';$('hpn').textContent=f.hp}
const boom=k=>{tone(k?90:130,0,.4,.35,'square');tone(k?60:80,.05,.5,.3,'sawtooth')},whee=()=>[500,700,950].forEach((f,i)=>tone(f,.28+i*.065,.09,.045,'sine'));
const big=(t,c,sub='',n=0)=>$('fx').innerHTML=burst(n)+`<b style="color:${c}">${[...t].map((x,i)=>`<span style="animation-delay:${i*28}ms">${x===' '?'&nbsp;':x}</span>`).join('')}</b>${sub?`<em>${sub}</em>`:''}`;
async function roar(){const r=run;big('BOSS!','#ff7a9c',BOSSES[S.e].n);boom(1);shout('BOSS');await sleep(1500);if(r===run)$('fx').innerHTML=''}
async function strike(pt,w,hot,up5){const r=run,f=S.f,p=$('p0'),over=()=>r!==run;
  if(pt>=60){const crit=pt>=90,d=Math.round(pt*(crit?1.5:1));count(pt);const up=gain(pt*(hot?2:1));W?.act('hit',crit);whee();p.classList.add('yay');await sleep(560);if(over())return;
    f.hp=Math.max(0,f.hp-d);bars();boom(crit);if(crit)shout('CRITICAL');$('fx').querySelector('em')?.remove();$('fx').insertAdjacentHTML('beforeend',`<em class="dmg">${crit?'크리티컬! ':''}데미지 ${d}</em>`);await sleep(crit?1300:1000);if(over())return;p.classList.remove('yay');
    if(!f.hp){W?.act('down');document.querySelector('.flat')?.remove();fan();big('YOU WIN!','#ffc928','',24);shout('YOU WIN');await sleep(2100);if(over())return}
    if(up){levelUp(up);await sleep(up.bonus?2800:2300);if(over())return}
    if(up5&&f.hp){await feverUp();if(over())return}
    $('fx').innerHTML='';busy=false;if(!f.hp)return win();turn();step()}
  else{await sleep(1100);if(over())return;$('fx').innerHTML='';W?.act('smash');await sleep(500);if(over())return;f.h--;bars();boom();big('앗!','#fff','하트 -1');await sleep(1100);if(over())return;$('fx').innerHTML='';busy=false;
    if(!f.h)return card(`<h2>아깝다!</h2><p>${BOSSES[S.e].n}의 체력이 ${f.hp} 남았어요. 하트를 채우고 이어서 싸울 수 있어요.</p><button class="go" style="justify-content:center" data-a="c">이어서 싸우기</button><button class="alt" data-a="h">나가기</button>`,a=>{if(a==='h')return home();$('ov').hidden=true;f.h=3;turn();step()});
    show();$('msg').textContent='빨간 단어를 또박또박, 다시 공격!';if(w)$('tar').innerHTML=paint(EP[S.e].lines[S.i][1],w)}}
/* ---- 스티커 ---- P.stk = 모은 종류, P.stkDup = 종류별 여분 수량, P.stkStars = 교환으로 받은 별. 예전 기록은 각 1장으로 유지한다. */
const stk=()=>P.stk??=[],has=e=>[0,1,2,3].filter(n=>BOSSES[e].stk[n]),ALL=EP.reduce((a,x,e)=>a+has(e).length,0),sayName=(e,n)=>{wake();hush();shout(`n${e}${n}`,e/6|0)};
const spare=k=>Math.max(0,P.stkDup?.[k]||0),stkCount=k=>stk().includes(k)?1+spare(k):0,stkTotal=()=>stk().reduce((s,k)=>s+stkCount(k),0),stkRate=k=>(k&3)===3?2:1;
function swapSticker(k){if(stkCount(k)<2)return 0;const dup=P.stkDup,rate=stkRate(k);if(dup[k]>1)dup[k]--;else delete dup[k];P.stkStars=(P.stkStars||0)+rate;save();return rate}
const sticker=(e,n)=>W?`<img src="${W.sticker(e,n)}" alt="">`:`<span class="emo" aria-hidden="true">${n===3?'🌟':n===2?'👾':n?['⚽','🐱','🍔','🐵','💊','🤖'][e]||'🎁':'🙂'}</span>`;
function draw(e){const all=has(e),no=all.filter(n=>!stk().includes(e*4+n)),pool=no.length?no:all;if(!pool.length)return null;
  // 보스 승리 보상은 빈 상자 없이 항상 스티커를 지급한다.
  // 아직 없는 종류를 우선 지급하고, 모두 모은 보스는 중복 스티커를 계속 지급한다.
  const c=pool.filter(n=>n<3),n=!c.length||(pool.includes(3)&&Math.random()<.2)?3:c[Math.random()*c.length|0],k=e*4+n;if(stk().includes(k))(P.stkDup??={})[k]=spare(k)+1;else stk().push(k);save();return n}
function win(){bump('boss');const{e}=S,n=draw(e),up=gain(100);hush();showPrize(up);ui([]);$('msg').textContent='';$('tar').textContent='';
  const foot=msLine()+'<div class="row"><button class="alt" data-a="b">스티커북</button><button class="alt" data-a="r">다시 싸우기</button><button class="alt" data-a="h">나가기</button></div>',act=a=>a==='r'?begin(e,4):a==='o'?open():a==='s'?sayName(e,n):a==='m'?openBox():(home(),a==='b'&&book(e/6|0));
  const open=()=>{const s=BOSSES[e].stk[n],k=e*4+n,q=stkCount(k);ding();if(n===3)fan();card(`<h2>${n===3?'황금 스티커!':q>1?'스티커를 또 받았어요!':'새 스티커!'}</h2><button class="stk new${n===3?' gold':''}" data-a="s" aria-label="${s[0]} 듣기">${sticker(e,n)}<span class="stkqty">×${q}</span></button><p class="snm"><b lang="en">${s[0]}</b>${s[1]}</p><p class="nst">${q>1?`보유 ${q}장 · 여분 1장당 별 ${stkRate(k)}개로 교환할 수 있어요!`:'스티커 1장 획득!'}</p>${foot}`,act);const token=run;setTimeout(()=>{if(token===run&&!$('ov').hidden)sayName(e,n)},500)};
  if(n===null)card(`<h2>또 이겼다!</h2><p>${levelNotice(up)}경험치 +100. 이 몬스터의 스티커는 다 모았어요. 다른 몬스터에게도 도전해 봐요!</p>${foot}`,act);
  else card(`<h2>몬스터를 물리쳤어요!</h2><p>${levelNotice(up)}경험치 +100. 상자를 눌러 보세요</p><button class="gift" data-a="o" aria-label="선물 상자 열기"><i></i></button>`,act)}
function book(g=stage,keep=false,notice='',focus=''){const own=stk(),in_=k=>own.filter(x=>(x>>2)/6>>0===k).length,y=keep?$('ov').scrollTop:0;card(`<h2>스티커북</h2><p class="snm" id="snm" aria-live="polite"><b>${own.length} / ${ALL}</b>${notice||(own.length===ALL?'전부 모았어요!':own.length?'누르면 영어 이름이 들려요':'보스를 이기면 한 장씩 모여요')}</p>
  <div class="stksum"><span>총 ${stkTotal()}장 · <b>★ ${purse()}개</b></span><small>여분 1장 → 일반 ★1 · 황금 ★2 (각 1장은 남겨요)</small></div>
  ${gtabs(gof(g))}<div class="tabs">${GRAMMARS[gof(g)].ids.map((k,n)=>`<button data-a="t${k}" aria-pressed="${k===g}" aria-label="스테이지 ${n+1}">${n+1}<small>${in_(k)}</small></button>`).join('')}</div>${EP.slice(g*6,g*6+6).map((x,j)=>{const e=g*6+j;return`<h3>${j+1}. ${BOSSES[e].n}</h3><div class="pg${g?' p3':''}">${has(e).map(n=>{const s=BOSSES[e].stk[n],k=e*4+n,q=stkCount(k);return`<div class="stkcell">${q?`<button class="stk${n===3?' gold':''}" data-a="${k}" aria-label="${s[0]}, ${s[1]}, ${q}장 보유">${sticker(e,n)}<span class="stkqty">×${q}</span></button>${q>1?`<button class="stkswap${n===3?' goldswap':''}" data-a="ex${k}" aria-label="${s[1]} 여분 한 장을 별 ${stkRate(k)}개로 교환">★ +${stkRate(k)}<small>교환</small></button>`:''}`:`<span class="stk no" role="img" aria-label="아직 없는 스티커">${n===3?'★':'?'}</span>`}</div>`}).join('')}</div>`}).join('')}<button class="alt" data-a="x">닫기</button>`,
  a=>{if(a==='x')return $('ov').hidden=true;if(a==='sp')return spBook();if(a[0]==='t')return book(+a.slice(1));if(a[0]==='g')return book(lastOf(+a.slice(1)));if(a.startsWith('ex')){const k=+a.slice(2),v=swapSticker(k);if(!v)return;ding();$('rgn').textContent='★ '+purse();purseUp();return book(g,true,`별 +${v}!`,stkCount(k)>1?a:String(k))}const e=a>>2,n=a&3,s=BOSSES[e].stk[n];$('snm').innerHTML=`<b lang="en">${s[0]}</b>${s[1]} · ${stkCount(+a)}장`;sayName(e,n)},'wide');if(keep){$('ov').scrollTop=y;$('cin').querySelector(`[data-a="${focus}"]`)?.focus({preventScroll:true})}}
async function scored(pt,w){const r=run,L=EP[S.e].lines[S.i],i=S.i;hush();S.sc[i]=Math.max(S.sc[i]||0,pt);tries++;busy=true;
  const hot=pt>=60&&C.f>0,up5=chain(pt>=60);combo(hot);ui(['tar','kor']);pop(pt);$('kor').textContent=L[2];words($('tar'),S.e,i);if(w)$('tar').innerHTML=paint(L[1],w);$('msg').textContent=rank(pt)[2];if(S.t===4)return strike(pt,w,hot,up5);
  if(pt>=60){count(pt);const xp=pt*(hot?2:1),up=gain(xp);$('fx').insertAdjacentHTML('beforeend',`<em class="xpg">${hot?'피버! ':''}경험치 +${xp}</em>`);const p=$('p'+S.me);p.classList.add('yay');await sleep(1500);if(r!==run)return;p.classList.remove('yay');if(up){levelUp(up);await sleep(up.bonus?2800:2300);if(r!==run)return}if(up5){await feverUp();if(r!==run)return}$('fx').innerHTML='';bubble(i,true,false);
    if(S.t>1)await voice(S.e,i);if(r!==run)return;await sleep(S.t>1?250:700);if(r!==run)return;busy=false;S.i++;step()}
  else{await sleep(1900);if(r!==run)return;$('fx').innerHTML='';busy=false;show();$('msg').textContent=S.t===3?'힌트를 봐도 괜찮아요. 한 번 더!':'빨간 단어를 또박또박, 한 번 더!';if(w&&S.t!==3)$('tar').innerHTML=paint(L[1],w)}}
$('mic').onclick=async()=>{if(busy)return;if(live){stopMic();return}hush();const r=run,L=EP[S.e].lines[S.i];put('readytalk-cur',{...S,C,at:Date.now()}); // 마이크를 허용하면 페이지가 새로 열릴 수 있어 자리를 적어 둔다
  $('heard').textContent='';const p=listen(t=>{if(r===run)$('heard').textContent=t});show();const a=await p;if(r!==run)return;
  // 녹음이 끝나고 미디어 재생 경로가 돌아올 시간을 준다.
  if(a?.some(x=>x.trim())){busy=true;await sleep(140);if(r!==run)return;busy=false;resumeAudio()}
  if(a===null){if(srOK||dic){show();$('msg').textContent='말하기 단추를 한 번 더 눌러 주세요'}else{cardOnly=true;show();$('msg').textContent=APP?'이 앱에서는 마이크를 쓸 수 없어서 카드로 해요. 크롬이나 사파리로 열면 말로 할 수 있어요!':'마이크를 쓸 수 없어서 카드로 해요. 마이크를 허용했는지 확인하고 새로고침해 보세요'}return}
  show();if(!a.some(x=>x.trim())){$('msg').textContent='잘 안 들렸어요. 조금 더 크게 말해 주세요';return}
  const g=a.map(x=>[grade(x,L[1]),x]).sort((x,y)=>y[0].pt-x[0].pt)[0];$('heard').textContent='들린 말: '+g[1].trim();scored(hinted?Math.min(89,g[0].pt):g[0].pt,g[0].w)};
$('lis').onclick=()=>{if(!busy&&!live)voice(S.e,S.i)};$('slo').onclick=()=>{if(!busy&&!live)voice(S.e,S.i,true)};
$('hin').onclick=()=>{hinted=true;show()};$('swi').onclick=()=>{if(live||busy)return;P.card=!P.card;save();tk='';show()};
$('nxt').onclick=()=>{if(live||busy)return;hush();if(S.t===0){run++;S.i=EP[S.e].lines.length;return finish()}if(S.t===4)turn();else{S.sc[S.i]??=0;S.i++}run++;step()};
$('out').onclick=()=>home();
/* ---- 카드 창 ---- */
function card(h,b,k=''){picker=null;syncNav();$('card').className=k;$('cin').innerHTML=h;$('ov').hidden=false;$('ov').scrollTop=0;for(const x of $('cin').querySelectorAll('[data-a]'))x.onclick=()=>{b(x.dataset.a,x);syncNav()};$('cin').querySelector('button')?.focus({preventScroll:true})}
function menu(e){if(!stageOpen(Math.floor(e/6)))return;const s=sts(e),nx=s.findIndex(x=>!x);card(`<h2>${EP[e].t}</h2><p>오늘의 표현: ${EP[e].key}</p>${TAKE.map((t,i)=>`<button class="tk${i===nx?' nx':''}" data-a="${i}"><span><b>${i+1}. ${t[0]}</b><small>${t[1]}</small></span>${star(s[i],STARS[i])}</button>`).join('')}<button class="tk bs" data-a="4" ${s[1]?'':'disabled'}><span><b>보스전: ${BOSSES[e].n}</b><small>${s[1]?'스티커 '+has(e).filter(n=>stk().includes(e*4+n)).length+' / '+has(e).length:"'따라 하기'를 끝내면 나타나요"}</small></span>${W?`<img src="${W.sticker(e,2)}" alt="">`:'👾'}</button><button class="alt" data-a="x">닫기</button>`,a=>a==='x'?dismissPanel():+a===2?role(e):begin(e,+a));picker={e}}
function role(e){card(`<h2>어떤 역할을 할까요?</h2><div class="row">${[0,1].map(k=>`<button class="alt" data-a="${k}" style="flex:1 1 130px;font-family:Paperlogy,sans-serif;font-size:20px">${portrait(k?WHO[e]:0,k?null:hat())}${k?EP[e].who:heroName()}</button>`).join('')}</div>`,a=>begin(e,2,+a));if(!S)picker={e,role:true}}
// 그래머 묶음(grammars.js): gof = 스테이지가 속한 그래머, no = 그 안에서 화면에 보이는 번호
const gof=k=>Math.max(0,GRAMMARS.findIndex(g=>g.ids.includes(k))),no=k=>GRAMMARS[gof(k)].ids.indexOf(k)+1,many=GRAMMARS.length>1,full=k=>(many?GRAMMARS[gof(k)].name+' ':'')+'스테이지 '+no(k),rank_=k=>gof(k)*1e3+no(k);
// 저장 번호와 화면 순서가 다르므로 그래머별 표시 순서로 첫 미완료 스테이지를 찾는다.
const epDone=e=>TAKE.reduce((n,_,t)=>n+(P.st[e]?.[t]>0?1:0),0);
const stageTotal=6*TAKE.length,stageDone=k=>{let n=0;for(let i=0;i<6;i++)n+=epDone(k*6+i);return n};
function frontier(g){const ids=GRAMMARS[g].ids,i=ids.findIndex(k=>stageDone(k)<stageTotal);return i<0?ids.length-1:i}
function stageOpen(k){const g=gof(k),i=GRAMMARS[g].ids.indexOf(k);return i>=0&&i<=frontier(g)}
const lastOf=g=>P.gl?.[g]??(gof(P.last)===g?P.last:GRAMMARS[g].ids[0]);let G=0;
// 모자: 맨 처음 만든 스테이지(에피소드 0~5)는 에피소드마다 하나, 나머지는 스테이지마다 하나
const hatOf=e=>e<6?e:5+(e/6|0),won=h=>h<6?sts(h)[3]>0:[0,1,2,3,4,5].every(i=>sts((h-5)*6+i)[3]>0);
function reward(n){const{e,t}=S,s=sts(e),had=won(hatOf(e));const firstClear=!s[t]&&n>0;S.ns=Math.max(0,n-s[t]);s[t]=Math.max(s[t],n);const k=Math.floor(e/6),ids=GRAMMARS[gof(k)].ids;
  if(firstClear&&stageDone(k)===stageTotal){const next=ids[frontier(gof(k))];if(stageDone(next)===stageTotal)S.allClear=true;else S.opened=next}
  const h=!had&&HATS[hatOf(e)]&&won(hatOf(e))?hatOf(e):null;if(h!=null)P.hat=h;save();return h}
function finish(){const{e,t}=S;hush();bubble(null);ui([]);$('heard').textContent='';$('msg').textContent='컷!';
  if(t===0){const q=EP[e].quiz;const o=Math.random()<.5?[1,2]:[2,1];return card(`<h2>${q[0]}</h2>${o.map(k=>`<button class="alt" data-a="${k}" style="font:700 22px Paperlogy,sans-serif">${q[k]}</button>`).join('')}<p id="qm"></p>`,(a,x)=>{if(a==='2'){soso();x.disabled=true;$('qm').textContent='다시 생각해 봐요!'}else{const up=gain(50);if(!showPrize(up))ding();reward(1);end(1,[])}})}
  const v=EP[e].lines.map((l,i)=>[l,i]).filter(([l])=>l[0]===S.me).map(([l,i])=>[S.sc[i]||0,i]),avg=Math.round(v.reduce((a,x)=>a+x[0],0)/v.length),n=starFor(t,avg>=85?3:avg>=65?2:1);const q=(P.pts??={})[e]??=[];q[t]=Math.max(q[t]??0,avg);didEp(e,t);end(n,v,avg,reward(n))}
function end(n,v,avg,gift){const{e,t,me}=S;if(t!==0||!S.up?.bonus)fan();const more=t<3;setTimeout(hud);
  card(`<h2>${v.length?`${rank(avg)[1]} · 평균 ${avg}점`:'정답이에요!'}</h2><div class="big">${star(n,STARS[t])}</div>${S.opened!=null?`<button class="alt" data-a="nextStage">🎉 스테이지 ${no(S.opened)} 열림! 바로 가기</button><p>🎮 미니게임의 스테이지 ${no(S.opened)}도 열렸어요!</p>`:S.allClear?`<p>🎉 ${GRAMMARS[gof(stage)].name} 모두 완료!</p>`:''}${S.ns&&W?`<p class="nst">새 별 +${S.ns} · ${heroName()} 방에서 쓸 수 있는 별 ${purse()}개</p>`:''}${t?msLine():''}<div class="lvbox"><b class="lvn"></b><div><p><span>${levelNotice(S.up).replace(' · ','')}</span><span style="white-space:nowrap">경험치 +${S.got||0}</span></p><div class="xpb"><i></i></div></div></div>${gift!=null&&gift!==undefined?`<p style="font:500 20px Paperlogy,sans-serif">새 분장 소품: ${HATS[gift].n}</p>${portrait(0,gift,1)}`:''}
  ${v.length?`<ul>${v.map(([p,i])=>`<li><span lang="en" data-l="${e}-${i}">${EP[e].lines[i][1].split(' ').map(w=>`<span>${w}</span>`).join(' ')}</span><button data-a="v${i}" aria-label="다시 듣기">${p?rank(p)[1]+' ':''}${p}점 · 듣기</button></li>`).join('')}</ul>`:''}
  <button class="go" style="justify-content:center" data-a="${more?'n':'h'}">${more?'다음: '+TAKE[t+1][0]:'촬영 끝! 돌아가기'}</button>${t?`<button class="tk bs" data-a="4"><span><b>${BOSSES[e].n} 등장!</b><small>배운 말로 물리치고 스티커 받기</small></span>${W?`<img src="${W.sticker(e,2)}" alt="">`:'👾'}</button>`:''}<div class="row"><button class="alt" data-a="r">다시 하기</button>${more?'<button class="alt" data-a="h">나가기</button>':''}</div>`,
  a=>a==='nextStage'?home(S.opened):a[0]==='v'?voice(e,+a.slice(1)):a==='m'?openBox():a==='4'?begin(e,4):a==='n'?(t+1===2?role(e):begin(e,t+1)):a==='r'?begin(e,t,me):home())}
/* ---- 첫 화면과 스테이지 ---- front: 위에 레벨과 별, 양옆에 메뉴, 아래에 PLAY와 그래머 고르기. home: 스테이지 1의 에피소드 목록 */
// 같은 주소의 방문 기록만 사용한다. 목록 페이지 이동과 스티커 탭 변경은 한 화면이다.
let screenId='front',picker=null,navQueued=false,travelling=false,restoring=false;
const hasNav=typeof history!=='undefined'&&typeof history.pushState==='function';
function navPath(){
  const path=[{view:'front'}];
  if(['mini','mindPick','mind','petPick','petRun','fishPick','fishRun','towerPick','towerRun'].includes(screenId))path.push({view:'mini'});
  if(screenId==='mindPick'||screenId==='mind')path.push({view:'mindPick'});
  if(screenId==='mind')path.push({view:'mind',source:mind.source});
  if(screenId==='petPick'||screenId==='petRun')path.push({view:'petPick'});
  if(screenId==='petRun')path.push({view:'petRun',topic:race.i});
  if(screenId==='fishPick'||screenId==='fishRun')path.push({view:'fishPick'});
  if(screenId==='towerPick'||screenId==='towerRun')path.push({view:'towerPick'});
  if(screenId==='towerRun')path.push({view:'towerRun',topic:tower.id});
  if(screenId==='fishRun')path.push({view:'fishRun',topic:angle.id});
  if(['wordLevels','words','wordFight'].includes(screenId))path.push({view:'wordLevels'});
  if(screenId==='words'||screenId==='wordFight')path.push({view:'words',lv:wordLevel});
  if(screenId==='wordFight')path.push({view:'wordFight',topic:battle.i,lv:battle.lv});
  if(screenId==='room')path.push({view:'room'});
  if(screenId==='phonics'){path.push({view:'phonics',g:phAt.g});if(phAt.l)path.push({view:'phonics',g:phAt.g,l:phAt.l});if(phAt.w!=null)path.push({view:'phonics',g:phAt.g,l:phAt.l,w:phAt.w})}
  if(['map','home','play'].includes(screenId)){
    const group=screenId==='map'?G:gof(stage);
    path.push({view:'map',group,p:screenId==='map'?pg:Math.floor(GRAMMARS[group].ids.indexOf(stage)/PER)});
    if(screenId!=='map')path.push({view:'home',k:stage});
  }
  if(screenId==='play'&&S){
    path.push({view:'menu',e:S.e},{view:'play',e:S.e});
  }else if(!$('ov').hidden){
    if(picker){path.push({view:'menu',e:picker.e});if(picker.role)path.push({view:'role',e:picker.e})}
    else path.push({view:'panel',base:screenId,k:stage,kind:panelKind});
  }
  return path
}
let panelKind='';
// Android의 시스템 뒤로 가기와 브라우저 기록 이동을 함께 지원한다.
let watcher=null,exitTimer=0,exitReady=false,navTimeout=0;
const mobileBack=/Android/i.test(navigator.userAgent);
function exitHint(){
  exitReady=true;clearTimeout(exitTimer);
  const note=$('backNotice');if(note)note.hidden=false;
  exitTimer=setTimeout(()=>{exitReady=false;if(note)note.hidden=true;armBack()},2300)
}
function clearHint(){
  clearTimeout(exitTimer);exitReady=false;
  const note=$('backNotice');if(note)note.hidden=true
}
function armBack(){
  if(watcher||exitReady||!mobileBack||!window.CloseWatcher)return;
  try{
    const current=new window.CloseWatcher();watcher=current;
    current.addEventListener('close',()=>{
      if(watcher!==current)return;
      watcher=null;
      if(!travelling){
        const path=navPath();
        if(path.length===1){exitHint();return}
        restoreNav(path[path.length-2]);syncNav()
      }
      // 새 감시자는 현재 닫기 이벤트 처리가 끝난 뒤 등록한다.
      setTimeout(armBack,0)
    })
  }catch{watcher=null}
}
function navWrite(push,entry){
  const state={rtNav:entry};
  const url=entry.depth>0?'#rt-'+entry.view+'-'+entry.depth:typeof location==='undefined'?'':location.pathname+location.search;
  history[push?'pushState':'replaceState'](state,'',url)
}
function protectStart(){
  if(!mobileBack||!hasNav)return;
  if(exitReady)clearHint();
  armBack();
  if(watcher||travelling||screenId!=='front'||!$('ov').hidden)return;
  try{
    const r=history.state?.rtNav;
    if(r?.depth>0||r?.guarded)return;
    history.replaceState({rtNav:{view:'edge',depth:0}},'');
    navWrite(true,{view:'front',depth:0,guarded:true})
  }catch{}
}
function syncNav(){
  if(!hasNav||restoring||navQueued)return;
  navQueued=true;queueMicrotask(()=>{
    navQueued=false;if(travelling)return;
    const path=navPath(),depth=path.length-1,old=history.state?.rtNav?.depth??0;
    try{
      if(depth>0){clearHint();armBack()}
      if(old>depth){
        travelling=true;
        clearTimeout(navTimeout);
        navTimeout=setTimeout(()=>{if(!travelling)return;travelling=false;
          try{navWrite(false,{...navPath().at(-1),depth:navPath().length-1})}catch{}
        },800);
        history.go(depth-old);return
      }
      for(let i=old;i<=depth;i++){
        const guarded=i===0&&history.state?.rtNav?.guarded===true;
        navWrite(i!==old,{...path[i],depth:i,guarded})
      }
    }catch{travelling=false}
  })
}
function dismissPanel(){
  if(panelKind==='talk')hush();
  $('ov').hidden=true;picker=null;panelKind='';syncNav()
}
function restoreNav(r){
  restoring=true;
  try{
    const e=r.e,k=Math.floor(e/6);
    if(r.view==='map'&&GRAMMARS[r.group]){
      G=r.group;map(r.p);return
    }
    if(r.view==='mini')return miniList();
    if(r.view==='phonics')return phonics({g:r.g,l:r.l,w:r.w});
    if(r.view==='mindPick')return mindPick();
    if(r.view==='mind')return mindStart(r.source);
    if(r.view==='petPick')return petPick();
    if(r.view==='petRun')return petStart(r.topic);
    if(r.view==='towerPick')return towerPick();
    if(r.view==='towerRun')return towerStart(r.topic);
    if(r.view==='fishPick')return fishPick();
    if(r.view==='fishRun')return fishStart(r.topic);
    if(r.view==='wordLevels')return wordLevels();
    if(r.view==='words')return wordMenu(r.lv);
    if(r.view==='wordFight')return wordStart(r.topic,r.lv);
    if(r.view==='room'&&W){
      if(screenId==='room'){hush();dismissPanel()}else room();return
    }
    if(r.view==='home'&&stageOpen(r.k)){
      if(screenId==='home'&&stage===r.k){hush();dismissPanel()}else home(r.k);return
    }
    if(['menu','role','play'].includes(r.view)&&EP[e]&&stageOpen(k)){
      if(screenId!=='home'||stage!==k)home(k);
      if(r.view==='role')role(e);else menu(e);
      return
    }
    if(r.view==='panel'){
      if(r.base==='home'&&stageOpen(r.k))home(r.k);else if(r.base==='room'&&W)room();else front();
      if(r.kind==='book')book();else if(r.kind==='missions')missions();else if(r.kind==='hats')dress();else if(r.kind==='talk')talk();
      if(r.kind)panelKind=r.kind;
      return
    }
    front()
  }finally{restoring=false}
}
if(hasNav){
  if(mobileBack){
    armBack();
    for(const evt of ['pointerup','keydown'])addEventListener(evt,e=>{if(e.key!=='Escape')protectStart()},true);
    addEventListener('pageshow',armBack)
  }
  try{history.scrollRestoration='manual'}catch{}
  addEventListener('popstate',ev=>{
    const r=ev.state?.rtNav;clearTimeout(navTimeout);
    const moving=travelling;travelling=false;
    if(r?.view==='edge'){if(screenId!=='front'||!$('ov').hidden)restoreNav({view:'front'});exitHint();return}
    if(moving&&r?.depth===navPath().length-1){syncNav();return}
    if(!r){if(navPath().length>1){restoreNav({view:'front'});syncNav()}return}
    clearHint();restoreNav(r);syncNav()
  })
}
const page=k=>{screenId=k;picker=null;panelKind='';syncNav();for(const x of['front','map','home','play','room','mini','mindPick','mind','petPick','petRun','fishPick','fishRun','towerPick','towerRun','phonics','wordLevels','words','wordFight'])if($(x))$(x).hidden=x!==k;$('ov').hidden=true;if(k!=='front')$('fsc').innerHTML='';scrollTo(0,0)};
const reset=()=>{$('slate').hidden=true;hidePrize();run++;hush();if(live){stopMic();live?.done([])}S=null;busy=false;put('readytalk-cur',null)};
function front(){reset();page('front');hud();tally();
  $('gos').innerHTML=GRAMMARS.map((x,i)=>`<button id="go${i+1}" aria-pressed="${i===G}"><b lang="en">${x.name}</b></button>`).join('')+(SOON?`<button disabled><b lang="en">${SOON}</b><small>곧 나와요</small></button>`:'');
  const pick=i=>{G=i;$('plg').textContent=GRAMMARS[i].name;GRAMMARS.forEach((_,k)=>$('go'+(k+1)).setAttribute('aria-pressed',k===i))};
  pick(G);GRAMMARS.forEach((x,i)=>$('go'+(i+1)).onclick=()=>pick(i));
  stand();
  {const m=ms();$('mgo').className='tile'+(m.box?' new':'');$('mgt').textContent=m.box?'선물 왔어요':`미션 ${m.ok.length}/${MISSION.length}`;$('mgo').setAttribute('aria-label',m.box?'오늘의 미션, 특별 선물이 왔어요':`오늘의 미션, 세 개 중 ${m.ok.length}개 끝냄`)}
  $('rgo').hidden=!W;$('stgo').disabled=!W;$('rgn').textContent=purse().toLocaleString();$('stgo').setAttribute('aria-label',`모은 별 ${purse()}개, ${heroName()} 방 가기`);
  $('book').setAttribute('aria-label',`스티커북, ${ALL}장 중 ${stk().length}장`);$('bki').innerHTML=sticker(54,3);
  $('miniGo').onclick=miniList;$('phGo').onclick=()=>phonics();$('phGo').querySelector('.pic').innerHTML=W?`<img src="${W.word('abc')}" alt="">`:'<span class="emo" aria-hidden="true">🔤</span>';
  $('hgo').querySelector('.pic').innerHTML=portrait(0,hat(),1);$('wordGo').querySelector('.pic').innerHTML=sticker(0,2);
  if(W)$('rgo').querySelector('.pic').innerHTML=roomImage(ROOM.find(i=>i.id==='bed'))}
/* ---- 주인공 고르기 ---- 첫 화면에 선 토니나 미아를 누르면 그 아이가 주인공이 된다. 두 아이의 자리는 그대로이고 모자와 이름표의 별만 옮겨 간다 */
function stand(){$('fsc').innerHTML='<i id="p0" hidden></i><i id="p1" hidden></i>';
  if(W)W.mount($('fsc'),0,hat(),L=>L.forEach(([x,y,w,h],k)=>Object.assign($('hero'+(ME?1-k:k)).style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})));
  else{document.body.classList.add('no3d');$('fsc').innerHTML=stageSVG(0,hat(),0,1);const f=$('fsc'),w=f.clientWidth,h=f.clientHeight-parseFloat(getComputedStyle(f).paddingBottom),z=Math.max(w/800,h/450);[270,532].forEach((x,k)=>$('hero'+k).style.cssText=`left:${w/2+(x-490)*z}px;top:${h-306*z}px;width:${180*z}px;height:${285*z}px`)}
  for(const k of[0,1]){$('hero'+k).setAttribute('aria-pressed',k===ME);$('hero'+k).setAttribute('aria-label',`${k?'미아':'토니'}${k===ME?', 지금 주인공':', 눌러서 주인공으로 고르기'}`)}}
const heroText=()=>{$('rgo').querySelector('b').textContent=heroName()+' 방';$('gmr').querySelector('small').textContent=heroName()+'가 묻고 선생님이 알려 줘요';document.body.classList.toggle('mia',!!ME)};
let cheerEnd;
function chooseHero(k){if(k!==ME){P.me=k;save();setHero(k);W?.hero(k);heroText();for(const e in TH)delete TH[e];front()}
  ding();const p=$('p0');if(W&&p){p.classList.add('yay');clearTimeout(cheerEnd);cheerEnd=setTimeout(()=>p.classList.remove('yay'),1300)}}
for(const k of[0,1])$('hero'+k).onclick=()=>chooseHero(k);W?.hero(ME);heroText();
/* ---- 분장실 ---- 모자를 누르면 바로 쓰고, 다시 누르면 벗는다 */
function dress(){card(`<h2>분장실</h2><div style="height:150px">${portrait(0,hat(),1).replace('<img','<img style="height:150px"')}</div><div id="hats">${HATS.map((h,i)=>i).sort((a,b)=>won(b)-won(a)||rank_(Math.max(0,a-5))-rank_(Math.max(0,b-5))||a-b).map(i=>{const h=HATS[i],g=won(i);return`<button data-h="${i}" ${g?'':'disabled'} aria-pressed="${P.hat===i}" aria-label="${h.n}${g?'':i<6?` (${full(0)}의 ${i+1}편을 끝내면 열려요)`:` (${full(i-5)}의 여섯 편을 모두 끝내면 열려요)`}">${hatIcon(i)}</button>`}).join('')}</div><button class="alt" data-a="x">닫기</button>`,shut);
  [...$('hats').children].forEach((b,j)=>b.onclick=()=>{const i=+b.dataset.h,y=$('ov').scrollTop;P.hat=P.hat===i?-1:i;save();front();panelKind='hats';dress();$('ov').scrollTop=y;$('hats').children[j].focus({preventScroll:true})})}
/* ---- 토니 방 ---- P.room = {own:{id:낸 별(진화에 쓴 별도 더한다)}, evo:{펫 id:단계 2~5}, at:{id:[자리]}, wall, floor}. 모은 별(P.st)은 그대로 두고 쓴 별만 따로 센다 */
const rm=()=>{const r=P.room??={own:{},at:{bed:[-4.6,-4.9,0],rug:[0,.6,0],window:[.6,5.2,0]}};r.wall??='blue';r.floor??='wood';return r},owned=i=>!i.c||i.id in rm().own;
const allStars=()=>Object.values(P.st).reduce((a,s)=>a+s.reduce((x,y)=>x+y,0),0)+(P.stkStars||0)+(P.words?.stars||0)+(P.miniStars||0)+levelStars(level(P.xp).n),purse=()=>Math.max(0,allStars()-Object.values(rm().own).reduce((a,b)=>a+b,0));
// 펫의 단계와 그 단계의 이름, 영어 문장
const petStage=id=>PETEVO[id]?Math.min(5,Math.max(1,rm().evo?.[id]|0)):1,petForm=(i,n=petStage(i.id))=>n>1?PETEVO[i.id][n-2]:[i.n,i.s];
let RV=null,rtab='f',rsel=null;const ITEM=id=>ROOM.find(x=>x.id===id),saySt=id=>{wake();const i=ITEM(id);if(i?.k==='k'||i?.k==='y'||petStage(id)>1){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(petForm(i)[1]);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}catch{}return}shout(id,'room')},used=i=>i.k==='a'?spaceAt().wall===i.id:i.k==='b'?spaceAt().floor===i.id:i.id in spaceAt().at;
const purseUp=()=>$('rst').textContent=purse();
const spaceNames=['','주방','마당'],spaceKeys=['bedroom','kitchen','yard'];
let spaceNo=0,slideBusy=false;
function spaceAt(n=spaceNo){
  const root=rm();if(!n)return root;
  const key=spaceKeys[n];return (root.areas??={})[key]??={at:{},wall:key,floor:key}
}
function otherSpace(i){
  if(i.k==='a'||i.k==='b')return -1;
  return spaceNames.findIndex((_,n)=>n!==spaceNo&&i.id in spaceAt(n).at)
}
function room(){spaceNames[0]=heroName()+' 방';reset();page('room');spaceNo=0;purseUp();bank('room');mountSpace()}
function mountSpace(){
  const area=spaceAt();rsel=null;$('rtl').className='';
  $('spaceTitle').textContent=spaceNames[spaceNo];
  $('spacePrev').disabled=spaceNo===0;$('spaceNext').disabled=spaceNo===spaceNames.length-1;
  $('spacePrev').setAttribute('aria-label',spaceNames[spaceNo-1]||'첫 공간');
  $('spaceNext').setAttribute('aria-label',spaceNames[spaceNo+1]||'마지막 공간');
  RV=W.room($('rsc'),hat(),area,{stage:petStage,slide:shiftSpace,pick(id){rsel=id;tool()},tap(id){if(id==='me')ding();else saySt(id)},move(id,p){area.at[id]=p;save()},rest(id,p){const r=area;if(id)r.rest=id;else delete r.rest;r.at.me=p;save()}});tool();shop(['f','k','y'][spaceNo]);$('rit').scrollTop=0}

function shiftSpace(dir){
  if(slideBusy||RV?.dragging?.()||$('room').hidden||!$('ov').hidden||!spaceNames[spaceNo+dir])return;
  const view=$('rsc'),motion=!!view.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  let prev;try{if(motion)prev=RV.snapshot?.()}catch{}
  spaceNo+=dir;mountSpace();
  if(!prev)return;
  slideBusy=true;prev.className='roomGhost';$('roomTrack').append(prev);
  const timing={duration:370,easing:'cubic-bezier(.25,.76,.27,1)'};
  const pos=n=>({transform:'translateX('+n+'%)'});
  view.animate([pos(dir*100),pos(0)],timing);
  const a=prev.animate([pos(0),pos(-dir*100)],timing);
  const done=()=>{prev.remove();slideBusy=false};a.onfinish=done;a.oncancel=done
}
$('spacePrev').onclick=()=>shiftSpace(-1);$('spaceNext').onclick=()=>shiftSpace(1);
function tool(){const i=rsel&&rsel!=='me'?ITEM(rsel):null,a=RV?.action?.(rsel)||'',b=$('ract');$('rtx').innerHTML=i?`<b lang="en">${petForm(i)[1]}</b><small>${i.k==='p'?petStage(i.id)+'단계 · ':''}${petForm(i)[0]}</small>`:rsel==='me'?`<b>${heroName()}</b><small>${a==='일어나기'?'쉬고 있어요. 끌어내거나 일어나기를 눌러 보세요':heroName()+'를 의자나 침대로 끌어 보세요'}</small>`:'<small>빈 곳을 좌우로 밀면 다른 공간으로 이동해요</small>';$('rsy').hidden=$('rof').hidden=!i;$('rtn').hidden=!rsel||i?.k==='w';if(b){b.hidden=!a;b.textContent=a}const v=$('revo');v.hidden=i?.k!=='p';if(!v.hidden)v.innerHTML=petStage(i.id)<5?`진화 <span>★ ${evoCost(i)}</span>`:'진화 완성'}
$('revo').onclick=()=>evolve(ITEM(rsel));
if($('ract'))$('ract').onclick=()=>{if(RV?.activate?.(rsel))ding()};
$('rsy').onclick=()=>{RV.hop(rsel);saySt(rsel)};
$('rtn').onclick=()=>{const p=RV.turn(rsel);if(p){spaceAt().at[rsel]=p;save()}};
$('rof').onclick=()=>{const id=rsel;delete spaceAt().at[id];save();RV.take(id);shop(rtab)};
addEventListener('keydown',e=>{const d={ArrowLeft:[-.5,0],ArrowRight:[.5,0],ArrowUp:[0,-.5],ArrowDown:[0,.5]}[e.key];if(!d||!rsel||$('room').hidden||!$('ov').hidden)return;e.preventDefault();const p=RV.nudge(rsel,...d);if(p){spaceAt().at[rsel]=p;save()}});
const lab=i=>!owned(i)?`<span class="pr${purse()<i.c?' no':''}">★ ${i.c}</span>`:used(i)?'<span class="in_">배치 중</span>':otherSpace(i)>=0?'<span class="ok_">옮기기</span>':'<span class="ok_">놓기</span>';
$('defaultSpace').onclick=()=>{const r=spaceAt();r.wall=r.floor=spaceKeys[spaceNo];RV.paper(r.wall,r.floor);save();shop(rtab)};
function shop(k){$('defaultSpace').hidden=!spaceNo||k!=='a';const same=rtab===k,y=$('rit').scrollTop;rtab=k;$('rtb').innerHTML=ROOMTAB.map(t=>`<button data-k="${t[0]}" aria-pressed="${t[0]===k}">${t[1]}</button>`).join('');for(const b of $('rtb').children)b.onclick=()=>{shop(b.dataset.k);$('rtb').querySelector('[aria-pressed=true]').focus({preventScroll:true})};
  const L=ROOM.filter(i=>ROOMTAB.find(t=>t[0]===k)[2].includes(i.k));
  $('rit').innerHTML=L.map(i=>`<button data-i="${i.id}"${used(i)?' class="on"':''}>${roomImage(i)}<b>${petForm(i)[0]}</b>${i.k==='p'&&owned(i)?petDots(petStage(i.id)):''}${lab(i)}</button>`).join('');
  $('rit').scrollTop=same?y:0;
  for(const b of $('rit').children)b.onclick=()=>tapItem(ITEM(b.dataset.i))
}
// 미리 렌더링한 그림을 목록과 구입 창에서 공유한다. 새 소품은 기존 3D 렌더러로 보완한다.
const RP=window.ROOM_PREVIEWS||{};
function roomImage(i,n=petStage(i.id)){
  const key=n>1?i.id+'@'+n:i.id;let src=RP[key];
  if(!src)try{src=RP[key]=W.item(i.id,n)}catch{}
  return `<img data-room-pic="${i.id}" data-stage="${n}" alt="${petForm(i,n)[0]}"${src?' src="'+src+'"':''}>`
}
$('room').ownerDocument?.addEventListener('error',e=>{
  const img=e.target,id=img?.dataset?.roomPic;
  if(!id||img.dataset.retried)return;
  img.dataset.retried='1';
  try{const src=W.item(id,+img.dataset.stage||1);if(src&&src!==img.src)img.src=src}catch{}
},true);
/* 펫 진화: 산 값의 반(evoCost)으로 한 단계씩, 5단계까지. 아직 못 본 모습은 그림자로 보여 준다 */
const petDots=n=>`<i class="evd" role="img" aria-label="5단계 중 ${n}단계">${[1,2,3,4,5].map(k=>`<u${k<=n?' class="on"':''}></u>`).join('')}</i>`;
function evolve(i){if(i?.k!=='p'||!owned(i))return;const n=petStage(i.id),have=purse(),max=n>=5,cost=evoCost(i),ok=have>=cost;
  const row=`<div class="evr">${[1,2,3,4,5].map(k=>`<div class="${k>n?'no':k===n?'now':''}">${roomImage(i,k)}<small>${k}단계</small></div>`).join('')}</div>`;
  card(`<h2>${max?'진화 완성!':'펫 진화'}</h2><div class="evb">${roomImage(i,n)}</div><p class="snm"><b lang="en">${petForm(i)[1]}</b></p><p><b>${n}단계 · ${petForm(i)[0]}</b></p>${row}
   ${max?'<p>가장 멋진 모습이 됐어요!</p>':ok?`<p>별 ${have}개 중에서 ${cost}개를 써요</p><button class="go" style="justify-content:center" data-a="y">${n+1}단계로 진화 ★ ${cost}</button>`:`<p>별 ${cost}개가 필요해요. ${cost-have}개만 더 모으면 돼요!</p><button class="go" style="justify-content:center" data-a="m">별 모으러 가기</button>`}<button class="alt" data-a="x">${max?'방에서 보기':'더 볼래요'}</button>`,a=>{
    if(a==='m')return map();$('ov').hidden=true;if(a!=='y'||petStage(i.id)!==n||purse()<cost)return;
    const r=rm();r.own[i.id]=(r.own[i.id]||0)+cost;(r.evo??={})[i.id]=n+1;save();purseUp();fan();RV.pick(i.id);RV.evolve(i.id);RV.cheer();shop(rtab);setTimeout(()=>{if(!$('room').hidden)saySt(i.id)},1100)})}
function place_(i){const r=spaceAt();if(i.k==='a')r.wall=i.id;else if(i.k==='b')r.floor=i.id;if(i.k==='a'||i.k==='b')RV.paper(r.wall,r.floor);else{r.at[i.id]=RV.put(i.id);RV.pick(i.id);RV.hop(i.id)}save();shop(rtab);saySt(i.id)}
function tapItem(i){if(owned(i)){const from=otherSpace(i);
  if(!used(i)&&from>=0){
    const source=spaceAt(from);
    return card(`<h2>${i.n}</h2><p>${spaceNames[from]}에서 ${spaceNames[spaceNo]}으로 옮길까요?</p><button class="go" data-a="yes" style="justify-content:center">옮기기</button><button class="alt" data-a="no">취소</button>`,a=>{
      dismissPanel();if(a!=='yes'||used(i)||!(i.id in source.at))return;
      delete source.at[i.id];if(source.rest===i.id)delete source.rest;place_(i)
    })
  }
  if(!used(i))return place_(i);if(i.k!=='a'&&i.k!=='b'){RV.pick(i.id);RV.hop(i.id)}return saySt(i.id)}
  const have=purse(),pet=i.k==='p',pic_=`${roomImage(i)}<p class="snm"><b lang="en">${i.s}</b></p>`;
  if(have<i.c)return card(`<h2>${i.n}</h2>${pic_}<p>별 ${i.c}개가 필요해요. ${i.c-have}개만 더 모으면 돼요!</p><button class="go" style="justify-content:center" data-a="m">별 모으러 가기</button><button class="alt" data-a="x">닫기</button>`,a=>a==='m'?map():$('ov').hidden=true);
  card(`<h2>${i.n}</h2>${pic_}<p>별 ${have}개 중에서 ${i.c}개를 써요${pet?`<br>데려온 뒤 별 ${evoCost(i)}개마다 진화해요 (5단계까지)`:''}</p><button class="go" style="justify-content:center" data-a="y">${pet?'데려오기':'사기'} ★ ${i.c}</button><button class="alt" data-a="x">더 볼래요</button>`,a=>{$('ov').hidden=true;if(a!=='y'||owned(i)||purse()<i.c)return;rm().own[i.id]=i.c;save();purseUp();fan();place_(i);RV.cheer()})}
$('mgo').onclick=()=>{panelKind='missions';missions()};document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!$('front').hidden&&$('ov').hidden&&P.ms?.d!==day())front()});$('rgo').onclick=$('stgo').onclick=()=>room();$('play1').onclick=()=>map();$('wordGo').onclick=()=>wordLevels();$('hgo').onclick=()=>{panelKind='hats';dress()};$('rbk').onclick=()=>front();
$('book').onclick=()=>{panelKind='book';book()};$('bk').onclick=()=>map(Math.floor(GRAMMARS[G].ids.indexOf(stage)/PER));$('bk2').onclick=()=>front();
// 스테이지 고르기
const TH={},lazy=(box,es)=>{if(!W)return;W.stop();const im=box.querySelectorAll('img');es.forEach((e,i)=>setTimeout(()=>{if(im[i].isConnected&&!S&&!box.closest('main').hidden)im[i].src=TH[e]=TH[e]||W.thumb(e)},TH[e]?0:30*i))};
// 한 화면에 여섯 개. 양옆 화살표, 키보드 좌우, 손가락 밀기로 넘긴다
const PER=6;let pg=0,PGS=1;
function turn_(d){const n=pg+d;if(n<0||n>=PGS)return;map(n);const b=$(d>0?'nx':'pv');(b.disabled?$(d>0?'pv':'nx'):b).focus({preventScroll:true})}
$('pv').onclick=()=>turn_(-1);$('nx').onclick=()=>turn_(1);
addEventListener('keydown',e=>{if($('map').hidden||!$('ov').hidden)return;if(e.key==='ArrowLeft')turn_(-1);if(e.key==='ArrowRight')turn_(1)});
{let x0=null,y0=0;$('stgs').addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0,v=e.clientY-y0;x0=null;if(Math.abs(d)>50&&Math.abs(d)>1.5*Math.abs(v)&&!$('map').hidden){swiped=Date.now();turn_(d<0?1:-1)}});addEventListener('pointercancel',()=>x0=null)}
let swiped=0;
function map(p){const ids=GRAMMARS[G].ids,limit=frontier(G),cur=ids[limit];PGS=Math.ceil(ids.length/PER);p??=ids.indexOf(cur)/PER|0;pg=p;reset();page('map');hud();if(many)$('mph').textContent=GRAMMARS[G].name;const ks=ids.slice(p*PER,p*PER+PER);
  $('pv').disabled=p===0;$('nx').disabled=p===PGS-1;$('pgn').innerHTML=`<span>${p+1} / ${PGS}</span>`+Array.from({length:PGS},(_,i)=>`<i${i===p?' class="on"':''}></i>`).join('');
  $('stgs').innerHTML=ks.map(k=>{const x=STG[k],d=stageDone(k),locked=ids.indexOf(k)>limit;return`<button${locked?' disabled':k===cur?' class="cur"':''}>${W?'<img alt="">':stageSVG(k*6,null,1)}${locked?`<span class="avg lock">🔒 스테이지 ${no(k)-1} 완료 후</span>`:avgTag(stAvg(k))}<div><h2>스테이지 ${no(k)}${locked?'':` · ${d}/${stageTotal}`}</h2><b>${x[0]}</b><p lang="en">${x[1]}</p><span class="pgs" role="img" aria-label="${stageTotal}개 중 ${d}개 끝냄"><i style="width:${100*d/stageTotal}%"></i></span></div></button>`}).join('');
  [...$('stgs').children].forEach((b,k)=>b.onclick=()=>{if(!b.disabled&&Date.now()-swiped>350)home(ks[k])});lazy($('stgs'),ks.map(k=>k*6))}
function clearSticker(e){
  const done=TAKE.map((_,t)=>P.st[e]?.[t]>0);
  if(!done.some(Boolean))return '';
  if(done.every(Boolean))return '<span class="epseal" aria-label="미션 4개 모두 클리어">클리어!</span>';
  const names=TAKE.filter((_,t)=>done[t]).map(x=>x[0]).join(', ')+' 완료';
  return `<span class="epmarks" role="img" aria-label="${names}" title="${names}">${done.map((ok,t)=>`<span class="${ok?'passed':''}">${t+1}</span>`).join('')}</span>`;
}
function home(k=stage){if(!stageOpen(k))return;reset();stage=k;G=gof(k);if(P.last!==k||P.gl?.[G]!==k){P.last=k;(P.gl??={})[G]=k;save()}page('home');hud();bank(k);$('gmr').hidden=!TALK[k];$('gmr').querySelector('.pic').innerHTML=portrait(0,hat(),1);$('sth').textContent='스테이지 '+no(k);$('stp').innerHTML=`${STG[k][0]} · <span lang="en">${STG[k][1]}</span>`;const es=EP.slice(k*6,k*6+6).map((x,i)=>k*6+i);
  $('eps').innerHTML=es.map((e,i)=>`<button>${W?'<img alt="">':stageSVG(e,null,1)}${clearSticker(e)}${avgTag(epAvg(e))}<div><h2>${i+1}. ${EP[e].t}</h2><p>${k?`<span lang="en">${EP[e].lines[1][1]}</span>`:EP[e].key}</p>${epStar(e)} <small class="epdone">${epDone(e)===TAKE.length?'✓ 완료':`미션 ${epDone(e)}/${TAKE.length}`}</small></div></button>`).join('');
  [...$('eps').children].forEach((b,i)=>b.onclick=()=>menu(es[i]));lazy($('eps'),es)}
/* ---- 문법 설명 ---- 토니가 묻고 선생님이 답하는 대화(grammar-talk.js). '다음'을 누를 때마다 물음과 답이 하나씩 나온다. 예문을 누르면 그 대사의 목소리가 나온다 */
function talk(k=stage){const T=TALK[k];if(!T)return;let n=0;const face=[portrait(0,hat(),1),portrait(7,null,1)],mark=t=>t.replace(/\*(.+?)\*/g,(_,w)=>`<b lang="en">${w.length<15?w.replace(/ /g,'\u00a0'):w}</b>`);
  const say=(who,t,x='')=>`<div class="gtm${who?'':' me'}"><div class="gtf" aria-hidden="true">${face[who]}</div><div><p class="gtn">${who?'선생님':heroName()}</p><p class="gtb">${mark(t)}</p>${x}</div></div>`;
  const find=s=>{for(let e=k*6;e<k*6+6;e++){const i=EP[e].lines.findIndex(l=>l[1]===s);if(i>=0)return[e,i]}};
  const more=()=>{const L=$('gtl'),[q,a,...xs]=T[n++],end=n===T.length,at=xs.map(find).filter(Boolean);
    L.insertAdjacentHTML('beforeend',say(0,q)+say(1,a,at.map(([e,i])=>`<button class="gtx" data-x="${e}-${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9zm12-1.5v9a5 5 0 0 0 0-9zm0-4.3v2.2a7 7 0 0 1 0 13.2v2.2a9 9 0 0 0 0-17.6z"/></svg><span><span lang="en"></span><small>${EP[e].lines[i][2]}</small></span></button>`).join('')));
    const [m,r]=[...L.children].slice(-2);r.querySelectorAll('.gtx').forEach((b,j)=>{words(b.querySelector('[lang=en]'),...at[j]);b.onclick=()=>voice(...at[j])});
    L.scrollTo({top:n>1?m.offsetTop-10:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('gtg').textContent=end?'이제 알겠어요!':`다음 질문 (${n}/${T.length})`};
  card(`<h2>문법 설명</h2><p class="gts">스테이지 ${no(k)} · ${STG[k][0]}</p><div id="gtl" aria-live="polite"></div><div class="gtf_"><button class="go" id="gtg" data-a="n"></button><button class="alt" data-a="x">닫기</button></div>`,a=>a==='n'&&n<T.length?more():dismissPanel(),'gt');more()}
$('gmr').onclick=()=>{panelKind='talk';talk()};
$('ov').onclick=e=>{if(e.target===$('ov')&&!S)dismissPanel()};

// 그림 단어 배틀. 단어별로 틀린 기록과 아직 만나지 않은 그림을 우선한다.
const WORD_GOAL=7,WORD_HEARTS=10;
const topics=`학교|0|📘book ✏️pencil 🖊️pen 🎒backpack/bag/schoolbag 📏ruler ✂️scissors 🌍globe 🕒clock 🔔bell 🏫school 📓notebook 📎paperclip 📌pin/pushpin 🖍️crayon 📐triangle/set_square 🔍magnifying_glass 🖌️paintbrush/brush 📝note 📅calendar 📄paper
과일과 채소|1|🍎apple 🍌banana 🍇grapes/grape 🍓strawberry 🍊orange 🍉watermelon 🍋lemon 🍑peach 🍍pineapple 🥝kiwi/kiwifruit 🍒cherries/cherry 🥭mango 🍐pear 🍅tomato 🥕carrot 🌽corn 🥦broccoli 🥒cucumber 🍆eggplant 🥔potato
동물 친구들|2|🐶dog/puppy 🐱cat/kitten 🐰rabbit/bunny 🐻bear 🐼panda 🦁lion 🐯tiger 🐵monkey 🐘elephant 🦒giraffe 🐮cow 🐷pig 🐴horse 🐑sheep 🐭mouse 🦊fox 🐸frog 🐔chicken 🦆duck 🐧penguin
탈것|3|🚗car 🚕taxi/cab 🚌bus 🚂train 🚲bike/bicycle ✈️airplane/plane 🛳️ship/cruise_ship 🚁helicopter 🚀rocket 🚑ambulance 🚒fire_truck/fire_engine 🚓police_car 🛵scooter 🚜tractor 🚚truck 🏍️motorcycle/motorbike ⛵sailboat/boat 🚇subway/metro 🛶canoe 🚐van/minibus
우리 집|5|🏠house/home 🛏️bed 🪑chair 🚪door 🪟window 🛋️sofa/couch 🛁bathtub/tub/bath 🚽toilet 🚿shower 🪞mirror 💡light_bulb/bulb 🔑key 🛎️hotel_bell/service_bell/bell 🧹broom 🧺basket 🧼soap 🧻toilet_paper 🧽sponge 🪣bucket 🧸teddy_bear/bear
맛있는 음식|1|🍕pizza 🍔hamburger/burger 🌭hot_dog 🍟fries/french_fries 🍞bread 🥚egg 🥛milk 🍚rice 🍜noodles/ramen 🍰cake 🍪cookie 🍩donut/doughnut 🍦ice_cream 🍫chocolate 🍬candy 🧀cheese 🥪sandwich 🥗salad 🥞pancakes/pancake 🍿popcorn
몸과 표정|2|👀eyes/eye 👂ear 👃nose 👄mouth/lips 👅tongue 🦷tooth 👋hand 👣feet/footprints 🦵leg 🦶foot 💪arm/muscle 🧠brain ❤️heart 😀happy 😢sad 😡angry 😴sleepy/asleep 😲surprised 😨scared/afraid 🤒sick/ill
옷과 소품|3|👕T-shirt/shirt 👖jeans/pants 👗dress 🧥coat/jacket 🧦socks/sock 👟shoe/sneaker 🥾boot 🧢cap/hat 👒hat 🧣scarf 🧤gloves/glove 👓glasses/eyeglasses 🕶️sunglasses ⌚watch 👑crown 💍ring 👔tie/necktie 👛purse 👙bikini 🩳shorts
바다와 곤충|4|🐟fish 🦈shark 🐬dolphin 🐳whale 🐙octopus 🦀crab 🐢turtle 🦐shrimp 🦑squid 🐚shell/seashell 🐊crocodile/alligator 🦋butterfly 🐝bee 🐜ant 🐞ladybug/ladybird 🕷️spider 🐌snail 🐛caterpillar/bug 🦗cricket/grasshopper 🦟mosquito
자연과 날씨|4|☀️sun/sunny 🌙moon ⭐star ☁️cloud/cloudy 🌧️rain/rainy ❄️snow/snowflake 🌈rainbow ⚡lightning 🔥fire 🌊wave 🌳tree 🌻sunflower/flower 🍃leaf/leaves 🌹rose 🌵cactus 🍄mushroom ⛰️mountain 🌋volcano 🏝️island ⛄snowman
스포츠와 놀이|3|⚽soccer/soccer_ball/football 🏀basketball ⚾baseball 🎾tennis 🏐volleyball 🏈football/American_football 🏓table_tennis/ping_pong 🏸badminton 🥊boxing 🎳bowling ⛳golf 🎣fishing 🏊swimming/swim 🚴cycling/biking 🏃running/run 🛹skateboard 🛼roller_skate/roller_skates 🛷sled 🏆trophy 🥇medal/gold_medal
음악과 장난감|5|🎹piano/keyboard 🎸guitar 🥁drum/drums 🎻violin 🎺trumpet 🎷saxophone 🎤microphone/mic 🎧headphones 🎵music/note 🎈balloon 🪁kite 🪀yo-yo 🧩puzzle 🎲dice/die 🤖robot 🎁gift/present 🎨paint/palette 🎮video_game/controller 🎪circus 🎡Ferris_wheel
도시와 장소|0|🏥hospital 🏦bank 🏨hotel 🏰castle ⛪church 🏭factory 🏪store/shop/convenience_store 🏟️stadium ⛲fountain 🌉bridge 🚦traffic_light/traffic_lights 🛑stop/stop_sign ⛺tent 🗼tower 🎢roller_coaster ⛩️shrine ⛱️umbrella 🛣️road/highway 🚉station/train_station ⛽gas/gas_station
도구와 생활|5|📱phone/smartphone/cell_phone 💻computer/laptop 📷camera 📺TV/television 📻radio 🔋battery 🔦flashlight/torch 🔒lock 🔨hammer 🪛screwdriver 🧲magnet 🪜ladder 🪥toothbrush 💊pill/medicine 🩹bandage 🥄spoon 🍴fork/fork_and_knife 🔪knife 🥢chopsticks 🍳pan/frying_pan
직업과 사람|0|👩‍🏫teacher 👨‍⚕️doctor 👩‍🚒firefighter/fireman 👮police_officer/police/policeman 👨‍🍳chef/cook 👩‍🌾farmer 👨‍✈️pilot 👩‍🚀astronaut 👨‍🎨artist/painter 👩‍🔬scientist 👨‍🔧mechanic 👩‍🎤singer 👷construction_worker/worker 🕵️detective 👶baby 👦boy 👧girl 👵grandmother/grandma 👴grandfather/grandpa 🦸superhero/hero`.split('\n').map((line,id)=>{
  const [name,scene,items]=line.split('|');
  const words=items.split(' ').map((item,j)=>{
    const at=item.search(/[a-z]/i);
    const answers=item.slice(at).replaceAll('_',' ').split('/');
    return {pic:item.slice(0,at),answers,label:answers[0],key:id+'-'+j}
  });
  return {name,scene:+scene,words}
});

// 미니게임의 스테이지 단어. 스테이지의 대사에서 그림으로 표현할 수 있는 단어를 찾는다.
const mindPics=new Map();
for(const t of topics)for(const w of t.words)mindPics.set(w.label.toLowerCase(),w.pic);
for(const pair of `ball⚽ bird🐦 birds🐦 zebra🦓 zebras🦓 tickets🎟️ stones🪨 shoes👟 melon🍈 parrot🦜 nuts🥜 juice🧃 blue🟦 green🟩 red🟥 yellow🟨 white⬜ brown🟫 water💧 pumpkin🎃 suitcase🧳 bags👜 slippers🩴 boots🥾 butter🧈 soup🍲 salt🧂 onions🧅 lettuce🥬 camel🐫 camels🐫 ghost👻 teeth🦷 hands🙌 sand🏖️ jumping🤸 dancing💃 sleeping😴 king🤴 skiing⛷️ rock🪨 flowers🌷 dragon🐉 trash🗑️ bottle🍼 helmet🪖 cold🥶 pepper🌶️ sweater🧥`.split(' ')){
  const [,key,pic]=pair.match(/^([a-z]+)(.+)$/);mindPics.set(key,pic)
}
function mindPool(k){
  const result=[],pics=new Set();
  for(const ep of EP.slice(k*6,k*6+6))for(const [,line] of ep.lines){
    for(const word of line.toLowerCase().match(/[a-z']+/g)||[]){
      const pic=mindPics.get(word)||mindPics.get(word.replace(/ies$/,'y').replace(/s$/,''));
      if(pic&&!pics.has(pic)){pics.add(pic);result.push({label:word,pic})}
    }
  }
  return result
}
// 펫 점프 달리기에서 말할 단어. 그림에는 하나만 그려져 있으니 zebras 는 zebra 로 묻고, 같은 그림의 다른 이름과 여러 개(-s)로 말해도 맞다
function runPool(k){
  const words=mindPool(k).map(({label,pic})=>{
    const known=topics.flatMap(t=>t.words).filter(w=>w.pic===pic),names=[...mindPics].filter(x=>x[1]===pic).map(x=>x[0]);
    const one=[label.replace(/ies$/,'y'),label.replace(/s$/,''),label].find(x=>names.includes(x))||label;
    const all=[one,label,...names,...known.flatMap(w=>w.answers)];
    return {pic,label:known.find(w=>w.label.toLowerCase()===one)?.label||one,answers:[...new Set([...all,...all.filter(x=>!x.endsWith('s')).map(x=>x+'s')])]}
  });
  return words.map(w=>({...w,mates:words}))
}
// 짧은 종이 마찰음과 카드 모서리가 차례로 튀는 소리
let shuffleClip;
function makeShuffleClip(){
  const pcm=new Float32Array(Math.round(FXRATE*.46));
  let low=0,mid=0;
  for(let j=0;j<pcm.length;j++){
    const t=j/FXRATE,x=Math.random()*2-1;
    low+=.17*(x-low);mid+=.73*(x-mid);
    pcm[j]=(mid-low)*.14*Math.sin(Math.PI*t/.46)**2
  }
  const times=[0,.04,.074,.105,.132,.155,.177,.197,.219,.244,.274,.31,.37];
  times.forEach((start,k)=>{
    let last=0;
    const f=k===12?330:670+115*Math.sin(k*.64);
    for(let j=0;j<FXRATE*.075;j++){
      const t=j/FXRATE,x=Math.random()*2-1;
      const flick=.31*(x-last)*Math.exp(-175*t);
      const tap=.24*Math.sin(2*Math.PI*f*t)*Math.exp(-106*t);
      pcm[Math.round(start*FXRATE)+j]+=(flick+tap)*Math.min(1,t*1800);
      last=x
    }
  });
  return {pcm}
}
async function shuffleSound(){
  const token=sn,c=audioContext(),clip=shuffleClip??=makeShuffleClip();
  if(c&&await resumeAudio()&&token===sn)try{
    const buf=c.createBuffer(1,clip.pcm.length,FXRATE);
    buf.copyToChannel(clip.pcm,0);
    const player=c.createBufferSource();player.buffer=buf;player.connect(c.destination);
    player.onended=()=>{player.disconnect();if(src===player)src=null};
    player.start();src=player;return
  }catch{}
  if(token!==sn)return;
  try{
    const player=new Audio(waveUrl(clip));
    src={stop:()=>player.pause()};
    await player.play()
  }catch{}
}
function mindShuffle(items){
  const a=items.slice();
  for(let j=a.length-1;j>0;j--){const i=Math.floor(Math.random()*(j+1));[a[i],a[j]]=[a[j],a[i]]}
  return a
}
let mind=null;
// 미니게임 공통 보상. 각 판의 클리어 시점에 한 번만 지급한다.
const MINI_REWARD=1;
function rewardMini(round){
  if(round.token!==run||round.rewarded)return;
  round.rewarded=true;
  P.miniStars=(P.miniStars||0)+MINI_REWARD;
  save();
  $('miniWallet').textContent='★ '+purse();
  return MINI_REWARD
}
function miniList(){
  reset();W?.stop();mind=null;page('mini');
  $('miniWallet').textContent='★ '+purse();
  $('miniRule').textContent='한 판 클리어할 때마다 별 '+MINI_REWARD+'개!';
  $('miniHome').onclick=front;
  $('miniFirst').onclick=()=>{mindLast='';mindPick()};
  $('miniSecond').onclick=()=>{petLast='';petPick()};
  if($('miniFourth'))$('miniFourth').onclick=()=>{towerLast='';towerPick()};
  $('miniThird').onclick=()=>{fishLast='';fishPick()}
}
// 미니게임의 묶음: 그래머마다 스테이지, 그리고 단어 배틀 주제. 스테이지가 열리면(stageOpen) 그 스테이지의 미니게임도 열린다
const MINI_WORDS=8;
function miniGroups(){
  return [
    ...GRAMMARS.map(g=>({name:g.name,items:g.ids.filter(k=>mindPool(k).length>=MINI_WORDS).map(k=>({id:'g'+k,k,name:full(k),label:'스테이지 '+no(k),sub:STG[k][0],open:stageOpen(k)}))})),
    {name:'그림 단어',items:topics.map((t,i)=>({id:'w'+i,t,name:t.name,label:t.name,pic:t.words[0].pic,open:true}))}
  ].filter(g=>g.items.length)
}
// 열려 있는 것 가운데 id 가 맞는 것
const miniItem=id=>miniGroups().flatMap(g=>g.items).find(x=>x.id===id&&x.open);
// 미니게임이 함께 쓰는 고르기 화면. 위에서 묶음을 누르고 동그란 그림을 고른다. 잠긴 스테이지를 누르면 여는 방법을 알려 준다
function miniPick(tabs,list,groups,last,start){
  const show=i=>{
    const g=groups[i];
    [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
    list.innerHTML=g.items.map(x=>`<button data-s="${x.id}"${x.open?'':' class="lock" aria-disabled="true"'}><span class="mpPic" aria-hidden="true">${x.pic??(W?'<img alt="">':stageSVG(x.k*6,null,1))}</span><b>${x.label}</b>${x.sub?`<small>${x.sub}</small>`:''}</button>`).join('');
    [...list.children].forEach((b,j)=>{
      const x=g.items[j];
      b.onclick=()=>{if(x.open)return start(x.id);tone(290,0,.15);if(!tn)toast(`🔒 ${g.name} 스테이지 ${no(x.k)-1}까지 모두 끝내면 열려요!`)}
    });
    const ks=g.items.filter(x=>x.k!==undefined).map(x=>x.k*6);
    if(ks.length)lazy(list,ks)
  };
  tabs.innerHTML=groups.map(g=>`<button>${g.name}</button>`).join('');
  [...tabs.children].forEach((b,i)=>b.onclick=()=>show(i));
  const at=groups.findIndex(g=>g.items.some(x=>x.id===last));
  show(at<0?Math.max(0,groups.findIndex(g=>g.name===GRAMMARS[G].name)):at);
  // 돌아오면 방금 한 것이 보이는 자리로 간다
  list.querySelector(`[data-s="${last}"]`)?.scrollIntoView({block:'nearest'})
}
let mindLast='';
function mindPick(){
  reset();W?.stop();mind=null;page('mindPick');
  $('mpWallet').textContent='★ '+purse();
  $('mpBack').onclick=miniList;
  miniPick($('mpJump'),$('mpList'),miniGroups(),mindLast,mindStart)
}
function mindStart(source){
  reset();W?.stop();
  const current=miniItem(source)||miniItem('w0');
  mindLast=current.id;
  const m=mind={source:current.id,first:null,pairs:0,turns:0,locked:false,token:run};
  page('mind');
  $('mindName').textContent=(current.pic?current.pic+' ':'')+current.name;
  $('mindBack').onclick=mindPick;$('mindAgain').onclick=mindAgain;
  $('mindMsg').textContent='카드를 눌러 발음을 듣고 짝을 찾아요!';
  $('mindAgain').textContent='다시 섞기';$('mindCount').textContent='0 / 8';
  m.cards=mindShuffle(mindShuffle(current.t?current.t.words:mindPool(current.k)).slice(0,8).flatMap(w=>[w.pic,w.label].map((face,i)=>({face,word:w.label,picture:!i}))));
  $('mindBoard').innerHTML=m.cards.map((_,i)=>`<button aria-label="${i+1}번 카드" class="mindCard">?</button>`).join('');
  [...$('mindBoard').children].forEach((button,i)=>{m.cards[i].button=button;button.onclick=()=>mindFlip(m,m.cards[i],i)})
}
function mindAgain(){mindStart(mindLast);shuffleSound();mindDeal(mind)}
// 섞는 모습: 카드가 가운데로 모여 흔들린 뒤 한 장씩 제자리로 날아간다. 끝날 때까지 카드는 눌리지 않는다
async function mindDeal(m){
  const board=$('mindBoard'),els=m.cards.map(c=>c.button);
  if(!els[0].animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const box=board.getBoundingClientRect(),cx=box.left+box.width/2,cy=box.top+box.height/2;
  m.locked=true;
  try{
    await Promise.all(els.map((el,i)=>{
      const b=el.getBoundingClientRect(),x=cx-b.left-b.width/2,y=cy-b.top-b.height/2;
      const at=(dx,turn)=>`translate(${x+dx}px,${y-i*1.2}px) rotate(${turn}deg)`,side=i%2?1:-1,tilt=side*(3+i%5*2);
      el.style.zIndex=i+1;
      const wait=i*38,total=1000+wait,t=ms=>ms/total;
      return el.animate([
        {transform:'none',easing:'ease-in-out'},
        {transform:at(0,tilt),offset:t(300),easing:'ease-in-out'},
        {transform:at(side*b.width*.62,side*9),offset:t(430),easing:'ease-in-out'},
        {transform:at(0,-tilt),offset:t(560),easing:'ease-in-out'},
        {transform:at(0,tilt/2),offset:t(620+wait),easing:'cubic-bezier(.2,.9,.3,1.15)'},
        {transform:'none'}
      ],{duration:total}).finished
    }))
  }catch{}
  for(const el of els)el.style.zIndex='';
  if(m===mind)m.locked=false
}
// 클리어 창: 별은 rewardMini에서 이미 저장했고, 여기서는 얻은 별과 모은 별을 크게 보여 준다
function mindClear(m,stars){
  card(`<div class="mcStar" aria-hidden="true">★</div><h2>별 ${stars}개 획득!</h2><p>${m.turns}번 만에 8쌍을 모두 찾았어요</p><p class="mcSum">모은 별 <b>★ ${purse().toLocaleString()}</b></p><button class="go" data-a="again">한 판 더</button><button class="alt" data-a="pick">다른 그림 고르기</button>`,
    a=>a==='again'?mindAgain():mindPick(),'mc')
}
function mindClose(c){
  const el=c.button;el.className='mindCard';el.textContent='?';el.setAttribute('aria-label',c.back)
}
function mindSay(m,word){
  hush();
  const seq=m.voice=(m.voice||0)+1;
  const unavailable=()=>{
    if(m===mind&&m.token===run&&m.voice===seq)toast('기기의 영어 음성 설정을 확인해 주세요')
  };
  try{
    const u=new SpeechSynthesisUtterance(word);
    u.lang='en-US';u.rate=.85;
    u.onerror=e=>{if(!['canceled','interrupted'].includes(e.error))unavailable()};
    speechSynthesis.speak(u)
  }catch{unavailable()}
}
async function mindFlip(m,c,i){
  if(m!==mind||run!==m.token)return;
  if(c.matched||m.first===c){mindSay(m,c.word);return}
  if(m.locked)return;
  mindSay(m,c.word);
  const el=c.button;
  c.back=(i+1)+'번 카드';el.textContent=c.face;el.setAttribute('aria-label',c.face);
  el.className='mindCard open '+(c.picture?'symbol':'english');
  if(!c.picture){
    let size=Math.min(22,Math.max(14,Math.floor(el.clientWidth*.25)));
    el.style.setProperty('--wordSize',size+'px');
    while(size>11&&el.scrollWidth>el.clientWidth)el.style.setProperty('--wordSize',--size+'px')
  }
  if(!m.first){m.first=c;$('mindMsg').textContent='짝이 되는 카드를 찾아요!';return}
  const a=m.first;m.first=null;m.turns++;
  if(a.word===c.word){
    for(const x of [a,c]){x.matched=true;x.button.setAttribute('aria-label',x.word+' 발음 다시 듣기');x.button.classList.add('found')}
    m.pairs++;$('mindCount').textContent=m.pairs+' / 8';
    if(m.pairs===8){
      const stars=rewardMini(m);
      $('mindMsg').textContent='🎉 '+m.turns+'번 만에 8쌍 완성!  ★ +'+stars;
      fan();$('mindAgain').textContent='한 판 더';
      await sleep(800);if(m===mind&&run===m.token)mindClear(m,stars)
    }else{ding();$('mindMsg').textContent='정답! '+c.word}
  }else{
    m.locked=true;$('mindMsg').textContent='위치를 기억해 봐요!';tone(290,0,.15);
    await sleep(1050);if(m!==mind||run!==m.token)return;
    mindClose(a);mindClose(c);m.locked=false;$('mindMsg').textContent='다시 두 장을 골라요!'
  }
}

// 레벨 2는 레벨 1의 단어 번호와 승리 기록을 바꾸지 않는다.
const levelTwo=`숲과 초원|2|🦓:얼룩말:zebra 🦌:사슴:deer 🐺:늑대:wolf 🦍:고릴라:gorilla 🦏:코뿔소:rhino/rhinoceros 🦛:하마:hippo/hippopotamus 🐪:낙타:camel 🦘:캥거루:kangaroo 🐨:코알라:koala 🐿️:다람쥐:squirrel/chipmunk 🦔:고슴도치:hedgehog 🦨:스컹크:skunk 🦝:라쿤:raccoon 🦥:나무늘보:sloth 🐐:염소:goat 🐍:뱀:snake 🦎:도마뱀:lizard 🦇:박쥐:bat 🐹:햄스터:hamster 🐆:표범:leopard
새와 작은 생물|4|🐦:새:bird 🦉:부엉이:owl 🦅:독수리:eagle 🦜:앵무새:parrot 🦚:공작:peacock 🦢:백조:swan 🦩:홍학:flamingo 🐥:병아리:chick 🐓:수탉:rooster 🦃:칠면조:turkey 🕊️:비둘기:dove/pigeon 🦆:아기_오리:duckling 🦦:수달:otter 🦭:물개:seal 🦞:바닷가재:lobster 🐡:복어:pufferfish/blowfish 🪱:지렁이:worm/earthworm 🪰:파리:fly 🕸️:거미줄:web/spiderweb 🐾:동물_발자국:paw_print/paw_prints
시장에 가요|1|🍈:멜론:melon 🥥:코코넛:coconut 🥑:아보카도:avocado 🫐:블루베리:blueberry/blueberries 🎃:호박:pumpkin 🥬:상추:lettuce 🧅:양파:onion 🧄:마늘:garlic 🌶️:고추:pepper/chili/chili_pepper 🍠:고구마:sweet_potato 🥜:땅콩:peanut/peanuts 🌰:밤:chestnut 🍯:꿀:honey 🧂:소금:salt 🧈:버터:butter 🍖:고기:meat 🥓:베이컨:bacon 🥩:스테이크:steak 🍗:닭다리:drumstick 🍇🍎:과일:fruit/fruits
간식과 음료|1|🧃:주스:juice 🥤:탄산음료:soda/pop 💧:물:water ☕:커피:coffee 🍵:차:tea 🧊:얼음:ice 🧁:컵케이크:cupcake 🍭:막대사탕:lollipop 🥧:파이:pie 🧇:와플:waffle 🥐:크루아상:croissant 🥯:베이글:bagel 🍮:푸딩:pudding 🥨:프레첼:pretzel 🍲:수프:soup 🍣:초밥:sushi 🌮:타코:taco 🥟:만두:dumpling 🥣:그릇:bowl 🍽️:접시:plate
색과 모양|0|🔴:빨간색:red 🟡:노란색:yellow 🟢:초록색:green 🔵:파란색:blue 🟣:보라색:purple 🟤:갈색:brown ⚫:검은색:black ⚪:흰색:white 🩷:분홍색:pink 🩶:회색:gray/grey ⭕:동그라미:circle 🟦:정사각형:square ▬:직사각형:rectangle 🔷:마름모:diamond 🥚:타원:oval ➕:더하기:plus ➖:빼기:minus 🟰:같다:equals/equal 🟪🟩:색깔:color/colors/colour/colours ⚫⚫:점들:dots/dot
숫자 1~20|0|1:하나:one 2:둘:two 3:셋:three 4:넷:four 5:다섯:five 6:여섯:six 7:일곱:seven 8:여덟:eight 9:아홉:nine 10:열:ten 11:열하나:eleven 12:열둘:twelve 13:열셋:thirteen 14:열넷:fourteen 15:열다섯:fifteen 16:열여섯:sixteen 17:열일곱:seventeen 18:열여덟:eighteen 19:열아홉:nineteen 20:스물:twenty
가족과 친구|5|👩:엄마:mom/mommy/mother/mum 👨:아빠:dad/daddy/father 👧:여자_형제:sister 👦:남자_형제:brother 👨‍👩‍👧:가족:family 👫:친구들:friends 🧒:어린이:child/kid 👩‍🎓:학생:student/pupil 👩‍🦱:여자:woman 👨‍🦱:남자:man 👸:공주:princess 🤴:왕:king 👑:여왕:queen 🤵:신랑:groom 👰:신부:bride 🧑‍🎄:산타:Santa/Santa_Claus 🧙:마법사:wizard/magician 🧚:요정:fairy 🧜‍♀️:인어:mermaid 🤡:광대:clown
기분과 인사|2|😂:웃다:laugh/laughing 😭:울다:cry/crying 😊:미소_짓다:smile/smiling 😎:멋진:cool 🥵:더운:hot 🥶:추운:cold 😋:맛있는:yummy/delicious 😫:피곤한:tired 🤤:배고픈:hungry 🥤:목마른:thirsty 😳:부끄러운:shy 😟:걱정하는:worried 😑:지루한:bored 🤩:신이_난:excited 🤗:안아_주다:hug/hugging 👋:안녕:hello/hi 🙇:고마워:thank_you/thanks 🙏:부탁해:please 👍:좋은:good 👎:나쁜:bad
몸을 움직여요|3|🚶:걷다:walk/walking 🦘:뛰어오르다:jump/jumping 💃:춤추다:dance/dancing 🎤:노래하다:sing/singing 👏:박수_치다:clap/clapping 👂:듣다:listen/listening 👀:보다:look/see 👃:냄새_맡다:smell 👄:말하다:speak/talk 📖:읽다:read/reading ✍️:쓰다:write/writing 🖍️:그리다:draw/drawing 🍪:굽다:bake/baking 😴:자다:sleep/sleeping 🧼:씻다:wash/washing 🍴:먹다:eat/eating 🥛:마시다:drink/drinking 🪑:앉다:sit/sit_down/sitting 🧍:서다:stand/stand_up/standing 🧗:오르다:climb/climbing
방향과 반대말|0|⬆️:위로:up ⬇️:아래로:down ⬅️:왼쪽:left ➡️:오른쪽:right 🐘:큰:big/large 🐜:작은:small/little 🦒:키가_큰:tall 🐇:빠른:fast/quick 🐌:느린:slow 🏋️:무거운:heavy 🪶:가벼운:light 💪:힘이_센:strong 🚪:열다:open 📕:닫다:close/shut 🟢:가다:go 🏁:끝:finish/end 🌞:밝은:bright 🌑:어두운:dark ✅:네:yes ❌:아니요:no
계절과 풍경|4|🌱:봄:spring 🏖️:여름:summer 🍂:가을:fall/autumn ⛄:겨울:winter 🌅:아침:morning 🌃:밤:night ☀️:낮:day 🌇:저녁:evening 🌬️:바람:wind/windy 🌪️:폭풍:storm/tornado 🌫️:안개:fog/foggy 🌌:하늘:sky 🌊:바다:sea/ocean 🏖️:해변:beach 🏜️:사막:desert 🌲:숲:forest/woods 🪨:돌:rock/stone 🌿:풀:grass 🌷:튤립:tulip 🪵:나무토막:log/wood
집 안 물건|5|🛍️:쇼핑:shopping 🛌:이불:blanket 🛋️:거실:living_room 🛁:욕실:bathroom 🛏️:침실:bedroom 🍳:주방:kitchen 🪴:화분:plant/potted_plant 🗑️:쓰레기통:trash_can/bin 🧦:빨래:laundry 🧴:로션:lotion ⏰:알람시계:alarm_clock 💵:돈:money 🪙:동전:coin 📦:상자:box 📧:이메일:email ✉️:편지:letter 💌:카드:card 🕯️:양초:candle 🧵:실:thread 🧷:옷핀:safety_pin
신나는 여행|3|🧳:여행가방:suitcase/luggage 🗺️:지도:map 🧭:나침반:compass 🎫:표:ticket 🛞:바퀴:wheel/tire ⚓:닻:anchor 🧱:벽:wall 🪂:낙하산:parachute 🚋:전차:tram/streetcar 🚏:버스_정류장:bus_stop 🚠:케이블카:cable_car ⛴️:여객선:ferry 🚦:거리:street 🛫:공항:airport 🏙️:도시:city 🏡:마을:village/town 🌳:공원:park 🚜:농장:farm 🏕️:캠핑:camping/camp 🚧:조심해:be_careful/careful
즐거운 파티|1|🎉:파티:party 🎂:생일:birthday 🎀:리본:ribbon 🎆:불꽃놀이:fireworks 🎄:크리스마스:Christmas 🎃:핼러윈:Halloween 🎅:산타_모자:Santa_hat 🎭:가면:mask 👻:유령:ghost 👽:외계인:alien 🐉:용:dragon 🦖:공룡:dinosaur 🦄:유니콘:unicorn 🏴‍☠️:해적:pirate 🤠:카우보이:cowboy 💎:보석:gem/jewel 🪄:마법:magic 🎟️:공연:show 📸:사진:photo/picture 📢:큰_소리:loud
학교와 놀이|0|🏫:교실:classroom 📚:도서관:library 📁:폴더:folder 📝:시험:test/exam 📖:공부하다:study/studying 🎒:숙제:homework 🎨:미술:art 🧮:수학:math/maths 🔬:과학:science 🪐:행성:planet 🔭:망원경:telescope 🌎:지구:Earth 🧑‍🤝‍🧑:팀:team 🏅:이기다:win/winning 🎯:과녁:target 🪃:부메랑:boomerang ⚽:공:ball 🛝:미끄럼틀:slide 🏓:놀다:play/playing 🏃:경주:race`.split('\n').map((row,i)=>{
  const [name,scene,items]=row.split('|');
  const words=items.split(' ').map((entry,j)=>{
    const [pic,meaning,labels]=entry.split(':');
    const answers=labels.replaceAll('_',' ').split('/');
    if(/^\d+$/.test(pic))answers.push(pic);
    return {pic,meaning:meaning.replaceAll('_',' '),answers,label:answers[0],key:'L2-'+i+'-'+j}
  });
  return {name,scene:+scene,words}
});
let wordLevel=1;
const levelTopics=lv=>lv===2?levelTwo:topics;
const winKey=(lv,i)=>lv===2?'L2-'+i:i;
const wbStats=()=>P.words??={wins:{},miss:{},seen:{},stars:0};
let battle=null;
function wordLevels(){
  reset();battle=null;W?.stop();page('wordLevels');
  $('wbWallet').textContent='★ '+purse();
  $('wbHome').onclick=front;
  $('wbFirst').onclick=()=>wordMenu(1);
  $('wbSecond').onclick=()=>wordMenu(2)
}
function wordMenu(lv=1){
  wordLevel=lv===2?2:1;
  reset();battle=null;W?.stop();page('words');
  const s=wbStats();
  $('words').innerHTML=`<div class="wbTop"><button id="wbBack">뒤로</button><h1>레벨 ${wordLevel}</h1><b>★ ${purse()}</b></div>
  <section class="wbWrap"><div class="wbBanner"><b>그림을 보고 영어로 말해요!</b><p>${WORD_GOAL}개를 맞히면 ★ 3개와 경험치 100을 받아요</p></div>
  <div id="wbTopics">${levelTopics(wordLevel).map((t,i)=>`<button><span class="wbPic">${t.words[0].pic}</span><b>${t.name}</b><small>${s.wins[winKey(wordLevel,i)]?'🏆 '+s.wins[winKey(wordLevel,i)]+'승 · ':''}${t.words.filter(w=>s.seen[w.key]).length}/20</small></button>`).join('')}</div></section>`;
  $('wbBack').onclick=wordLevels;
  [...$('wbTopics').children].forEach((b,i)=>b.onclick=()=>wordStart(i))
}
function wordStart(i,lv=wordLevel){
  wordLevel=lv===2?2:1;
  const t=levelTopics(wordLevel)[i];
  if(!t)return wordMenu(wordLevel);
  reset();const s=wbStats();
  const priority=w=>s.miss[w.key]?0:s.seen[w.key]?2:1;
  const deck=t.words.map(w=>[w,priority(w)+Math.random()]).sort((a,b)=>a[1]-b[1]).map(r=>r[0]);
  const b=battle={i,lv:wordLevel,deck,hp:WORD_HEARTS,n:0,combo:0,errors:0,help:0,phase:'ready',token:run};
  page('wordFight');
  $('wordFight').innerHTML=`<div class="wbTop"><button id="wbExit">나가기</button><h1>${t.name}</h1><b>★ ${purse()}</b></div>
  <div class="wbArena"><div class="wbHud"><b id="wbLife"></b><span id="wbCombo"></span><b id="wbHP"></b></div>
  <div id="wbScene"></div><div id="wbFx"></div></div>
  <section id="wbPanel"><div class="wbPic" id="wbImage"></div><div id="wbAnswer" lang="en"></div>
  <p id="wbNote" role="status"></p><div id="wbButtons"><button id="wbHear">듣기</button><button class="go" id="wbTalk">🎙 말하기</button><button id="wbHint">힌트</button></div><button id="wbSkip">다음 단어로 <span aria-hidden="true">➜</span></button></section>`;
  $('wbExit').onclick=()=>wordMenu(b.lv);
  if(W){W.mount($('wbScene'),t.scene,hat());W.fight(b.lv===2?i+6:i)}
  else $('wbScene').innerHTML='<div class="wbFlat">'+portrait(0,hat())+'<span>👾</span></div>';
  $('wbTalk').onclick=()=>wordSpeak(b);
  $('wbHint').onclick=()=>wordHint(b,false);
  $('wbHear').onclick=()=>wordHint(b,true);
  $('wbSkip').onclick=()=>{
    if(!wordActive(b)||b.done||b.phase!=='ready')return;
    hush();
    // 건너뛴 단어만 맨 뒤로 돌려 여러 번 넘겨도 문제가 끊기지 않는다.
    b.deck.push(b.w);
    wordPrompt(b)
  };
  wordPrompt(b)
}
const wordActive=b=>battle===b&&run===b.token&&screenId==='wordFight';
function wordBars(b){
  $('wbLife').textContent='♥'.repeat(b.hp)+'♡'.repeat(WORD_HEARTS-b.hp);
  $('wbHP').textContent='👾 HP '+(WORD_GOAL-b.n)+'/'+WORD_GOAL;
  $('wbCombo').textContent=b.combo?b.combo+' 콤보':b.n+'개 성공'
}
function wordState(b,phase,msg){
  b.phase=phase;$('wbTalk').classList.toggle('recording',phase==='record');$('wbNote').textContent=msg;
  $('wbTalk').disabled=phase==='wait';
  $('wbTalk').textContent=phase==='record'?'■ 그만':phase==='wait'?'판정 중':'🎙 말하기';
  $('wbSkip').disabled=$('wbHear').disabled=$('wbHint').disabled=phase!=='ready'
}
function wordPrompt(b){
  b.errors=b.help=0;b.w=b.deck.shift();wordBars(b);
  const image=$('wbImage');
  image.textContent=b.w.pic;
  image.classList.toggle('doublePic',!!b.w.meaning&&[...b.w.pic].filter(c=>c.codePointAt(0)>65535).length>1&&!b.w.pic.includes('‍'));
  image.classList.toggle('numberPic',/^\d+$/.test(b.w.pic));
  if(b.w.meaning){
    const caption=document.createElement('span');caption.textContent=b.w.meaning;image.append(caption)
  }
  $('wbFx').textContent=$('wbAnswer').textContent='';
  wordState(b,'ready','그림을 보고 영어로 말해 봐요!')
}
function wordHint(b,audio){
  if(!wordActive(b)||b.phase!=='ready')return;
  b.help=audio?2:Math.min(2,b.help+1);
  const label=b.w.label;
  $('wbAnswer').textContent=b.help===1?label.replace(/\B[a-z]/gi,'_ '):label;
  if(b.help===1)return;
  hush();
  try{
    const u=new SpeechSynthesisUtterance(label);u.lang='en-US';u.rate=.8;
    u.onerror=e=>{if(e.error!=='interrupted'&&e.error!=='canceled'&&wordActive(b)&&b.phase==='ready'&&b.w.label===label)$('wbNote').textContent='소리가 안 나면 화면의 단어를 읽어 봐요'};
    speechSynthesis.speak(u)
  }catch{$('wbNote').textContent='화면의 영어 단어를 읽어 봐요'}
}
const wordNorm=x=>x.toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').trim().replace(/^(?:(?:it is|its|this is|they are|i see) )?(?:a |an |the )?/,'').replace(/ /g,'');
function wordMatch(w,list){return list.some(x=>w.answers.some(a=>wordNorm(a)===wordNorm(x)))}
async function wordSpeak(b){
  if(!wordActive(b)||b.phase==='wait')return;
  if(b.phase==='record'){stopMic();return}
  hush();if(SR)srOK=true;
  wordState(b,'record','듣고 있어요…');
  const list=await listen(x=>{if(wordActive(b)&&b.phase==='record')$('wbNote').textContent=x},true);
  if(!wordActive(b))return;
  if(list==='network')return wordState(b,'ready','인터넷 연결을 확인하고 다시 말해 주세요.');
  if(!list)return wordState(b,'ready','마이크 권한을 허용하고 Chrome에서 다시 시도해 주세요.');
  if(!list.some(x=>x.trim()))return wordState(b,'ready','잘 안 들렸어요. 다시 말해 봐요!');
  wordState(b,'wait','');await sleep(150);if(!wordActive(b))return;
  resumeAudio();const s=wbStats(),w=b.w,ok=wordMatch(w,list);
  if(ok){
    b.n++;b.combo++;s.seen[w.key]=1;if(!b.help)delete s.miss[w.key];
    const special=b.combo%5===0,rank=b.help===2?'GREAT':b.help?'EXCELLENT':'PERFECT';
    $('wbAnswer').textContent=w.label;$('wbFx').textContent=special?'⚡ 필살기!':rank+'!';
    $('wbNote').textContent=special?'5연속 정답! 번개 공격!':'정답이에요!';
    W?.act('hit',special);whee();rankSfx(rank,()=>wordActive(b));
  }else{
    b.errors++;b.hp--;b.combo=0;s.miss[w.key]=1;
    $('wbNote').textContent='들린 말 · '+list[0].trim().slice(0,32);
    $('wbFx').textContent='TRY AGAIN!';W?.act('smash');soso()
  }
  wordBars(b);save();await sleep(550);if(!wordActive(b))return;
  boom(ok&&b.combo%5===0);
  if(b.n>=WORD_GOAL||!b.hp)return wordFinish(b);
  await sleep(750);if(!wordActive(b))return;
  if(ok)return wordPrompt(b);
  $('wbFx').textContent='';
  wordState(b,'ready',b.errors===1?'첫 글자를 보고 다시 말해 봐요!':'듣고 따라 말해 봐요!');
  wordHint(b,b.errors>=2);
  if(b.errors>=3){wordState(b,'wait','다음 배틀에서 다시 만나요!');$('wbTalk').textContent='다음 문제';await sleep(1800);if(wordActive(b))wordPrompt(b)}
}
function wordFinish(b){
  if(!wordActive(b)||b.done)return;b.done=true;
  const win=b.n>=WORD_GOAL,s=wbStats();let v;
  if(win){
    const key=winKey(b.lv,b.i);s.wins[key]=(s.wins[key]||0)+1;s.stars+=3;v=gain(100);W?.act('down');fan();showPrize(v)
  }
  $('wbFx').textContent=win?'YOU WIN!':'다시 도전!';
  $('wbPanel').innerHTML=`<h2>${win?'★ +3 · 경험치 +100':b.n+'개 성공!'}</h2>
  <p>${win?levelNotice(v)+'지금 가진 별 '+purse()+'개':'정답은 '+b.w.label+' · 틀린 단어는 다음에 또 나와요.'}</p>
  <button class="go" id="wbAgain">한 판 더</button> <button id="wbReturn">주제 고르기</button>`;
  $('wbAgain').onclick=()=>wordStart(b.i,b.lv);$('wbReturn').onclick=()=>wordMenu(b.lv)
}

/* ---- 미니게임 2. 펫 점프 달리기 ---- 내 펫이 달리고, 장애물의 그림을 영어로 말하면 뛰어넘는다. 그림은 world.js 의 petRun
   펫은 장애물 앞에서 기다리므로 말소리를 늦게 알아들어도 부딪히지 않는다. 마이크가 안 되면 낱말 카드로 한다. 넘은 것만 세어 RUN_GOAL 개면 골인 */
const RUN_GOAL=8,RUN_TRY=3;
const RUN_MIX='mix';
let race=null,petLast='';
// 데려온 펫 모두. 한 마리도 없으면 강아지를 빌려 준다
const myPets=()=>ROOM.filter(i=>i.k==='p'&&owned(i));
const runPets=()=>{const a=myPets();return a.length?a:[ITEM('puppy')]};
const runPet=()=>{const a=runPets();return a.find(i=>i.id===P.runPet)||a.reduce((x,y)=>petStage(y.id)>petStage(x.id)?y:x)};
function petPick(){
  reset();W?.stop();race=null;page('petPick');
  const mine=myPets().length>0,draw=()=>{
    const now=runPet();
    $('prPets').innerHTML=runPets().map(i=>`<button data-p="${i.id}" aria-pressed="${i===now}"><span class="mpPic">${roomImage(i)}</span><b>${petForm(i)[0]}</b></button>`).join('');
    for(const b of $('prPets').children)b.onclick=()=>{P.runPet=b.dataset.p;save();ding();draw()}
  };
  draw();
  $('ppWallet').textContent='★ '+purse();$('ppBack').onclick=miniList;
  $('prWho').textContent=mine?'누가 달릴까요?':'강아지를 빌려줄게요!';
  $('prOwn').hidden=mine;$('prOwn').textContent=heroName()+' 방에서 펫을 데려오면 내 펫이 달려요';
  const groups=miniGroups();
  groups.at(-1).items.unshift({id:RUN_MIX,label:'섞어서',pic:'🎲',open:true});
  miniPick($('prJump'),$('prList'),groups,petLast,petStart)
}
const racing=r=>race===r&&run===r.token&&screenId==='petRun';
function petStart(id){
  const t=miniItem(id),pet=runPet();reset();W?.stop();
  const words=t?.k!==undefined?runPool(t.k):(t?[t.t]:topics).flatMap(x=>x.words.map(w=>({...w,mates:x.words})));
  petLast=t?t.id:RUN_MIX;
  const r=race={i:petLast,pet,deck:mindShuffle(words),n:0,clean:0,combo:0,errors:0,help:0,phase:'wait',cards:!!P.card,token:run};
  page('petRun');
  $('prName').textContent=t?t.name:'섞어서';$('prWallet').textContent='★ '+purse();
  $('prMe').innerHTML=roomImage(pet);$('prFx').textContent='';$('prExit').onclick=petPick;
  const turn=Math.random()*8|0,land=r.land=((petStart.land??(Math.random()*3|0))+1)%3;petStart.land=land;
  r.scene=W?W.petRun($('prScene'),{pet:pet.id,stage:petStage(pet.id),hat:hat(),land,turn}):petFlat(pet);
  $('prTalk').onclick=()=>petSpeak(r);
  $('prHear').onclick=()=>petHint(r,true);
  $('prHint').onclick=()=>petHint(r,false);
  $('prSwap').onclick=()=>{if(!racing(r)||r.phase!=='ready')return;hush();r.cards=!petCards(r);r.noMic=false;P.card=r.cards;save();petDraw(r,r.cards?'맞는 단어를 눌러요!':'그림을 보고 영어로 말해요!')};
  petPrompt(r)
}
// 3D가 안 되는 기기: 같은 일을 그림 글자로 보여 준다
function petFlat(pet){
  const box=$('prScene');
  const face={hamster:'🐹',turtle:'🐢',rabbit:'🐰',puppy:'🐶',kitten:'🐱',parrot:'🦜',penguin:'🐧',dino:'🦖'}[pet.id];
  box.innerHTML='<div class="prFlat"><span></span><span></span></div>';
  const[a,b]=box.firstChild.children;a.textContent=face;
  const go=async(k,ms)=>{a.className=k;await sleep(ms);a.className=''};
  return{next(p){b.textContent='🪵'+p},jump:()=>go('hop',700),bump(){go('no',500)},skip:async()=>{b.textContent='💨';await sleep(450)},goal:async()=>{b.textContent='🏁';await go('hop',700)}}
}
// 말하기를 쓸 수 있는지. 마이크를 거절했거나 음성 인식이 없으면 카드로 한다
const petCards=r=>r.cards||r.noMic||!(SR||dic);
function petPrompt(r){
  r.errors=r.help=0;r.w=r.deck.shift();r.opts=null;
  r.scene.next(r.w.pic);$('prFx').textContent='';
  r.phase='ready';petDraw(r,petCards(r)?'맞는 단어를 눌러요!':'그림을 보고 영어로 말해요!')
}
function petDraw(r,msg){
  const cards=petCards(r),talk=$('prTalk'),ready=r.phase==='ready',label=r.w.label;
  $('prImage').textContent=r.w.pic;
  $('prAnswer').textContent=r.help===1?label.replace(/\B[a-z]/gi,'_ '):r.help?label:'';
  if(msg!=null)$('prNote').textContent=msg;
  $('prCount').textContent=r.n+' / '+RUN_GOAL;$('prFill').style.width=100*r.n/RUN_GOAL+'%';$('prMe').style.left=100*r.n/RUN_GOAL+'%';
  $('prCombo').textContent=r.combo>1?r.combo+' 콤보!':'';
  talk.hidden=$('prHint').hidden=cards;$('prCards').hidden=!cards;$('prButtons').classList.toggle('solo',cards);
  talk.classList.toggle('recording',r.phase==='record');talk.disabled=r.phase==='wait';
  talk.textContent=r.phase==='record'?'■ 그만':'🎙 말하기';
  $('prHear').disabled=$('prHint').disabled=!ready;
  $('prSwap').hidden=!(SR||dic);$('prSwap').disabled=!ready;$('prSwap').textContent=cards?'🎙 말하기로 하기':'카드로 하기';
  if(!cards)return;
  if(!r.opts){
    // 답이 겹치는 단어(bell, hotel bell)는 보기에 함께 넣지 않는다
    const same=(a,b)=>a.answers.some(x=>b.answers.some(y=>wordNorm(x)===wordNorm(y)));
    r.opts=mindShuffle([r.w,...mindShuffle(r.w.mates.filter(x=>!same(x,r.w))).slice(0,2)]).map(w=>({label:w.label,ok:w.label===label}))
  }
  $('prCards').innerHTML=r.opts.map(o=>`<button lang="en" style="--n:${Math.max(6,...o.label.split(' ').map(x=>x.length))}"${!ready||o.off?' disabled':''}${!ready&&o.ok?' class="ok"':''}>${o.label}</button>`).join('');
  [...$('prCards').children].forEach((b,k)=>b.onclick=()=>{
    if(!racing(r)||r.phase!=='ready')return;
    const o=r.opts[k];hush();
    if(o.ok)petJump(r);else{o.off=true;petMiss(r,'다시 골라 봐요!')}
  })
}
function petSay(r,word){
  hush();
  try{const u=new SpeechSynthesisUtterance(word);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}catch{}
}
function petHint(r,audio){
  if(!racing(r)||r.phase!=='ready')return;
  const cards=petCards(r);r.help=Math.max(r.help,audio?2:Math.min(2,r.help+1));
  // 카드로 할 때의 듣기는 소리만 들려준다. 글자까지 보이면 고를 것이 없다
  if(cards)r.help=0;
  petDraw(r);if(cards||r.help===2)petSay(r,r.w.label)
}
async function petSpeak(r){
  if(!racing(r)||r.phase==='wait')return;
  if(r.phase==='record'){stopMic();return}
  hush();if(SR)srOK=true;
  r.phase='record';petDraw(r,'듣고 있어요…');
  const list=await listen(x=>{if(racing(r)&&r.phase==='record')$('prNote').textContent=x},true);
  if(!racing(r))return;
  r.phase='ready';
  if(list==='network')return petDraw(r,'인터넷 연결을 확인하고 다시 말해 주세요.');
  if(!list){r.noMic=true;return petDraw(r,'마이크를 쓸 수 없어서 카드로 할게요. 맞는 단어를 눌러요!')}
  if(!list.some(x=>x.trim()))return petDraw(r,'잘 안 들렸어요. 다시 말해 봐요!');
  resumeAudio();
  if(wordMatch(r.w,list))petJump(r);else petMiss(r,'들린 말 · '+list[0].trim().slice(0,32))
}
async function petJump(r){
  const first=!r.errors;r.phase='wait';r.combo=first?r.combo+1:0;r.clean+=first?1:0;
  const flip=first&&r.combo%3===0,rank=first&&!r.help?'PERFECT':r.help===2?'GREAT':'EXCELLENT';r.help=2;
  petDraw(r,'정답이에요!');$('prFx').textContent=flip?r.combo+' 콤보! 공중제비!':rank+'!';
  rankSfx(rank,()=>racing(r)).then(()=>{if(racing(r)&&r.phase==='wait')petSay(r,r.w.label)});
  await r.scene.jump(flip);if(!racing(r))return;
  r.n++;petDraw(r);await sleep(550);if(!racing(r))return;
  r.n>=RUN_GOAL?petGoal(r):petPrompt(r)
}
async function petMiss(r,msg){
  r.errors++;r.combo=0;soso();r.scene.bump();
  if(r.errors<RUN_TRY){
    r.help=petCards(r)?0:Math.max(r.help,r.errors);petDraw(r,msg);
    if(r.help===2){await sleep(700);if(racing(r)&&r.phase==='ready')petSay(r,r.w.label)}
    return
  }
  // 세 번 틀리면 장애물이 사라지고, 그 단어는 이번 판 뒤쪽에 한 번 더 나온다
  r.phase='wait';r.help=2;petDraw(r,'괜찮아요! 이따가 또 나와요');petSay(r,r.w.label);
  await sleep(1500);if(!racing(r))return;
  await r.scene.skip();if(!racing(r))return;
  r.deck.splice(Math.min(2,r.deck.length),0,r.w);petPrompt(r)
}
async function petGoal(r){
  r.phase='goal';$('prFx').textContent='';$('prNote').textContent='결승선이 보여요!';
  await r.scene.goal();if(!racing(r))return;
  const stars=rewardMini(r);$('prWallet').textContent='★ '+purse();$('prNote').textContent='골인!';fan();
  await sleep(1900);if(!racing(r))return;
  card(`<div class="prWin">${roomImage(r.pet)}</div><h2>골인! 별 ${stars}개 획득!</h2><p>${r.clean===RUN_GOAL?'모두 한 번에 뛰어넘었어요. 최고예요!':`장애물 ${RUN_GOAL}개 중 ${r.clean}개를 한 번에 넘었어요`}</p><p class="mcSum">모은 별 <b>★ ${purse().toLocaleString()}</b></p><button class="go" data-a="again">한 판 더</button><button class="alt" data-a="pick">펫과 단어 고르기</button>`,
    a=>a==='again'?petStart(r.i):petPick(),'mc')
}

/* ---- 미니게임 3. 빈칸 낚시 ---- 빈칸이 있는 대사를 보고, 알맞은 말이 적힌 물고기를 눌러 낚는다. 문제는 fishing.js, 그림은 world.js 의 fishing
   틀린 물고기는 도망가고 규칙을 한 줄 알려 준다. 틀린 문제는 이번 판 뒤쪽에 한 번 더 나온다. FISH_GOAL 마리를 낚으면 끝 */
/* ---- 파닉스 소리책 ---- 내용과 화면은 phonics.js. 여기서는 그림, 소리, 화면 옮기기만 이어 준다 */
// 소리 하나를 내고 길이(초)를 돌려준다. 낱소리는 기기 목소리가 글자 이름으로 읽어 버리므로, 파일을 못 쓰면 낱말만 기기 목소리로 읽는다
async function phPlay(k){hush();const n=sn;wake();
  try{const[ix,b]=await Promise.race([sound('phonics'),sleep(6000).then(()=>{throw 0})]);if(n!==sn)return 0;const v=ix[k];src=ac.createBufferSource();src.buffer=b;src.connect(ac.destination);src.start(0,v[0],v[1]);return v[1]}
  catch{if(n===sn&&/^[wz]-/.test(k))try{const u=new SpeechSynthesisUtterance(k.slice(2));u.lang='en-US';u.rate=k[0]==='z'?.4:.8;speechSynthesis.speak(u)}catch{}return .8}}
let phAt={},phNow=null;
function phonics(at={}){
  phNow?.stop();reset();W?.stop();const L=PHONICS[at.l],g=phGroup(at)[0];
  phAt=L?{g,l:at.l,w:L.words[at.w]?at.w:null}:{g};page('phonics');bank('phonics');
  $('phBack').onclick=()=>phAt.w!=null?phonics({g:phAt.g,l:phAt.l}):phAt.l?phonics({g:phAt.g}):front();
  phNow=phonicsView($('phBody'),phAt,{play:phPlay,stop:hush,go:phonics,pic:id=>W?`<img src="${W.word(id)}" alt="">`:`<span class="emo" aria-hidden="true">🔤</span>`});
  if(!restoring)phNow.hello()
}
const FISH_GOAL=8;
let angle=null,fishLast='';
function fishPick(){
  reset();W?.stop();angle=null;page('fishPick');
  $('fpWallet').textContent='★ '+purse();$('fpBack').onclick=miniList;
  miniPick($('fpJump'),$('fpList'),miniGroups().map(g=>({...g,items:g.items.filter(x=>FISHING[x.k])})).filter(g=>g.items.length),fishLast,fishStart)
}
const angling=r=>angle===r&&run===r.token&&screenId==='fishRun';
function fishStart(id){
  const x=miniItem(id);if(!FISHING[x?.k])return fishPick();
  reset();W?.stop();fishLast=id;bank(x.k);
  const r=angle={id,k:x.k,deck:mindShuffle(fishQuiz(x.k)),n:0,clean:0,combo:0,phase:'wait',token:run};
  page('fishRun');
  $('fkName').textContent=x.name;$('fkWallet').textContent='★ '+purse();$('fkFx').textContent='';$('fkExit').onclick=fishPick;
  $('fkHear').onclick=()=>fishHear(r);
  const land=((fishStart.land??(Math.random()*3|0))+1)%3;fishStart.land=land;$('fkFish').innerHTML='';
  r.scene=W?W.fishing($('fkScene'),{hat:hat(),land,turn:Math.random()*5|0,at:fishAt}):fishFlat();
  fishPrompt(r)
}
// 물고기가 움직이면 그 위의 버튼도 같은 자리로 옮긴다
function fishAt(i,x,y,w,h,state){
  const b=$('fkFish').children[i];if(!b)return;
  b.style.transform=`translate(${x-w/2}px,${y-h/2}px)`;b.style.width=w+'px';b.style.height=h+'px';
  b.firstChild.style.fontSize=Math.min(h*.5,w*.62/Math.max(2,b.textContent.length*.56))+'px';b.hidden=state==='gone'||state==='held'
}
// 3D가 안 되는 기기: 물고기 그림 글자가 가만히 떠 있다
function fishFlat(){
  $('fkScene').innerHTML='<div class="fkFlat"><span>🎣</span></div>';
  const put=ns=>{const w=$('fkScene').clientWidth,h=$('fkScene').clientHeight;ns.forEach((_,i)=>fishAt(i,w/2+(i%2?-1:1)*w*.12,h*(.34+i*.25),Math.min(230,w*.62),h*.2,'swim'))};
  const gone=i=>{const b=$('fkFish').children[i];if(b)b.hidden=true};
  return{fish:put,async grab(i){await sleep(500);gone(i)},flee(i){setTimeout(gone,600,i)},goal:()=>sleep(700)}
}
function fishPrompt(r){
  const q=r.q=r.deck.shift();r.errors=0;r.heard=false;r.opts=mindShuffle([q.ok,...q.no]);
  $('fkFish').innerHTML=r.opts.map(o=>`<button lang="en"><span>${o}</span></button>`).join('');
  [...$('fkFish').children].forEach((b,i)=>b.onclick=()=>fishTap(r,i));
  r.scene.fish(r.opts.map(o=>o.length));$('fkFx').textContent='';
  r.phase='ready';fishDraw(r,'빈칸에 들어갈 물고기를 눌러요!')
}
function fishDraw(r,msg,tip){
  const q=r.q,s=$('fkLine');delete s.dataset.l;
  // 맞히면 대사를 단어로 나누어, 읽어 줄 때 색이 바뀌게 한다
  if(r.phase==='wait'){let p=0;s.dataset.l=q.e+'-'+q.i;s.innerHTML=EP[q.e].lines[q.i][1].split(' ').map(w=>{const hit=p<q.at+q.ok.length&&p+w.length>q.at;p+=w.length+1;return`<span${hit?' class="fill"':''}>${w}</span>`}).join(' ')}
  else s.innerHTML=`${q.pre}<i class="gap" style="--n:${Math.max(...r.opts.map(o=>o.length))}" role="img" aria-label="빈칸"></i>${q.post}`;
  $('fkKo').textContent=q.ko;$('fkNote').textContent=msg;$('fkNote').classList.toggle('tip',!!tip);
  $('fkCount').textContent=r.n+' / '+FISH_GOAL;$('fkFill').style.width=100*r.n/FISH_GOAL+'%';
  $('fkCombo').textContent=r.combo>1?r.combo+' 콤보!':'';$('fkHear').disabled=r.phase!=='ready'
}
function fishHear(r){
  if(!angling(r)||r.phase!=='ready')return;
  r.heard=true;voice(r.q.e,r.q.i)
}
async function fishTap(r,i){
  const b=$('fkFish').children[i];
  if(!angling(r)||r.phase!=='ready'||b.disabled)return;
  hush();const q=r.q;
  if(r.opts[i]!==q.ok){
    r.errors++;r.combo=0;b.disabled=true;b.classList.add('no');soso();r.scene.flee(i);
    if(r.errors===1&&!q.again)r.deck.splice(2,0,{...q,again:true});
    return fishDraw(r,FISHING[r.k][0],true)
  }
  const first=!r.errors,rank=!first?'GREAT':r.heard?'EXCELLENT':'PERFECT';
  r.phase='wait';r.combo=first?r.combo+1:0;r.clean+=first?1:0;
  for(const x of $('fkFish').children)x.disabled=true;
  b.classList.add('ok');fishDraw(r,'정답이에요!');
  await r.scene.grab(i);if(!angling(r))return;
  r.n++;fishDraw(r,'잡았다!');$('fkFx').textContent=rank+'!';
  await rankSfx(rank,()=>angling(r));if(!angling(r))return;
  await sleep(450);if(!angling(r))return;
  await voice(q.e,q.i);if(!angling(r))return;
  r.n>=FISH_GOAL?fishGoal(r):fishPrompt(r)
}
async function fishGoal(r){
  r.phase='goal';$('fkFx').textContent='';$('fkNote').textContent='물고기 통이 가득 찼어요!';
  const stars=rewardMini(r);$('fkWallet').textContent='★ '+purse();fan();
  await r.scene.goal();if(!angling(r))return;
  card(`<div class="prWin"><img src="fishing.webp" alt=""></div><h2>별 ${stars}개 획득!</h2><p>${r.clean>=FISH_GOAL?'모두 한 번에 낚았어요. 최고예요!':`물고기 ${FISH_GOAL}마리 중 ${r.clean}마리를 한 번에 낚았어요`}</p><p class="mcSum">모은 별 <b>★ ${purse().toLocaleString()}</b></p><button class="go" data-a="again">한 판 더</button><button class="alt" data-a="pick">스테이지 고르기</button>`,
    a=>a==='again'?fishStart(r.id):fishPick(),'mc')
}


// 미니게임 4. 차곡차곡 — 한글 대사를 듣고 같은 뜻의 영어 블록을 올린다. 그림은 world.js 의 tower
let tower=null,towerLast='';
const towerLive=r=>tower===r&&run===r.token&&screenId==='towerRun';
function towerPick(){
  reset();W?.stop();tower=null;page('towerPick');
  $('tpWallet').textContent='★ '+purse();$('tpBack').onclick=miniList;
  miniPick($('tpJump'),$('tpList'),GRAMMARS.map(g=>({name:g.name,items:g.ids.map(k=>({
    id:'g'+k,k,label:'스테이지 '+no(k),sub:STG[k][0],open:stageOpen(k)
  }))})),towerLast,towerStart)
}
function towerDeck(k){
  const norm=s=>s.toLowerCase().replace(/[^a-z0-9가-힣]/g,'');
  const pool=[],enSet=new Set(),koSet=new Set();
  for(const [,en,ko] of mindShuffle(EP.slice(k*6,k*6+6).flatMap(e=>e.lines))){
    const a=norm(en),b=norm(ko);
    if(!a||!b||enSet.has(a)||koSet.has(b))continue;
    enSet.add(a);koSet.add(b);pool.push({en,ko})
  }
  return pool.slice(0,7).map(q=>{
    const rest=mindShuffle(pool.filter(p=>p!==q));
    const similar=rest.filter(p=>p.en.endsWith('?')===q.en.endsWith('?'));
    return {...q,choices:mindShuffle([q,...(similar.length>=2?similar:rest).slice(0,2)]).map(p=>p.en)}
  })
}
function towerStart(id){
  const k=Number(id.slice(1));
  if(!GRAMMARS.some(g=>g.ids.includes(k))||!stageOpen(k))return towerPick();
  reset();W?.stop();towerLast=id;
  const r=tower={id,deck:towerDeck(k),misses:0,n:0,token:run,busy:false};
  page('towerRun');$('twName').textContent=full(k);$('twExit').onclick=towerPick;
  $('twAnswers').replaceChildren();
  const land=((towerStart.land??(Math.random()*3|0))+1)%3;towerStart.land=land;
  // 가로 화면이면 왼쪽에 탑, 오른쪽에 문제와 책장을 둔다
  const top=side=>{$('towerRun').classList.toggle('side',side);return $('twTop').offsetTop+$('twTop').offsetHeight};
  $('towerRun').className=W?'':'no3d';
  r.scene=W?W.tower($('twScene'),{hat:hat(),land,at:towerAt,room:top,knock:f=>{if(towerLive(r))knock(f)}}):towerFlat();
  $('twHear').onclick=()=>towerRead(r);towerAsk(r)
}
// 3D 토막이 움직이면 그 위의 투명한 버튼도 같은 자리로 옮긴다
function towerAt(i,x,y,w,h){
  const b=$('twAnswers').children[i];if(!b)return;
  b.style.transform=`translate(${x-w/2}px,${y-h/2}px)`;b.style.width=w+'px';b.style.height=h+'px'
}
// 나무끼리 부딪치는 소리: 짧은 잡음을 나무 울림으로 거른다. f 는 세기 0~1
function knock(f){
  const c=audioContext();if(!c)return;resumeAudio();
  try{
    const n=c.sampleRate*.09|0,b=knock.b??=c.createBuffer(1,n,c.sampleRate);
    if(!knock.on){knock.on=1;const d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/n*9)}
    const t=c.currentTime,g=c.createGain();g.gain.value=.25+f*.6;g.connect(c.destination);
    for(const[hz,q,v]of[[330,7,1.6],[820,9,1],[1750,6,.4]]){
      const s=c.createBufferSource(),w=c.createBiquadFilter(),a=c.createGain();
      s.buffer=b;w.type='bandpass';w.frequency.value=hz*(.88+Math.random()*.24);w.Q.value=q;a.gain.value=v;
      s.connect(w);w.connect(a);a.connect(g);s.start(t)
    }
  }catch{}
}
function towerRead(r){
  if(!towerLive(r)||r.busy)return;
  hush();
  try{
    const u=new SpeechSynthesisUtterance(r.deck[r.n].ko);
    u.lang='ko-KR';u.rate=.9;speechSynthesis.speak(u)
  }catch{$('twNote').textContent='위 문장과 뜻이 같은 블록을 뽑아요!'}
}
// 3D가 안 되는 기기: 평평한 블록으로 쌓는다. 오답이 쌓일수록 위층이 더 기울고, 층마다 엇갈려 밀린다
function towerFlat(){
  $('twScene').innerHTML='<div id="twStack"></div>';
  const stack=$('twStack');let misses=0;
  const tilt=(layer,i)=>{
    if(!misses)return;
    const side=i%2?1:-1,shift=i?misses*(Math.min(i,7)*.95+side*3.4):0,angle=i?misses*(Math.min(i,4)*.62+side*.75):0;
    layer.style.transform='translateX('+shift+'%) rotate('+angle+'deg)'
  };
  const add=c=>{
    const i=stack.children.length,layer=document.createElement('div');layer.className='twLayer twC'+c;
    layer.innerHTML=i%2?'<i></i><i></i><i></i>':'<i></i>';tilt(layer,i);stack.append(layer)
  };
  for(let i=0;i<3;i++)add(i);
  return{
    ask(){},hover(){},
    async pull(i){$('twAnswers').children[i].style.visibility='hidden';await sleep(200);add(i);knock(1)},
    async miss(i,m){misses=m;[...stack.children].forEach(tilt);await sleep(300)},
    async fall(){
      [...stack.querySelectorAll('i')].forEach((el,j)=>el.animate?.([{transform:'none'},{transform:'translate('+(j%2?1:-1)*(65+Math.random()*130)+'px,70vh) rotate('+(j%2?1:-1)*90+'deg)',opacity:0}],{duration:780,delay:j*13,fill:'forwards',easing:'ease-in'}));
      for(let j=0;j<5;j++)setTimeout(knock,j*130,.8);
      await sleep(1000)
    },
    win:()=>sleep(500)
  }
}
function towerProgress(r){
  $('twCount').textContent=r.n+' / 7';
  $('twMeter').innerHTML=Array.from({length:7},(_,i)=>i<r.n?'<i class="lit"></i>':'<i></i>').join('')
}
function towerHint(r){
  return ['뜻이 같은 영어 블록을 뽑아요!','살짝 흔들려요! · 실수 1/4','탑이 기울었어요! · 실수 2/4','한 번 더 틀리면 무너져요!'][r.misses]
}
function towerAsk(r){
  const q=r.deck[r.n];r.busy=false;towerProgress(r);
  $('twKo').textContent=q.ko;$('twNote').textContent=towerHint(r);
  $('twAnswers').replaceChildren();
  q.choices.forEach((en,i)=>{
    const b=document.createElement('button');b.lang='en';b.className='twC'+i;b.textContent=en;
    b.onpointerenter=b.onpointerdown=b.onfocus=()=>{if(!r.busy)r.scene.hover(i)};
    b.onpointerleave=b.onblur=()=>r.scene.hover(-1);
    b.onclick=()=>towerPull(r,q,b,i);$('twAnswers').append(b)
  });
  r.scene.ask(q.choices);
  towerRead(r)
}
async function towerPull(r,q,b,i){
  if(!towerLive(r)||r.busy||b.disabled||r.deck[r.n]!==q)return;
  r.busy=true;hush();r.scene.hover(-1);
  const blocks=[...$('twAnswers').children];
  blocks.forEach(x=>x.disabled=true);
  const ok=b.textContent===q.en;
  knock(.25);
  if(ok){
    r.n++;
    if(r.n===7)rewardMini(r);
    await r.scene.pull(i);if(!towerLive(r))return;
    towerProgress(r);$('twNote').textContent='정답! 한 층 더 쌓았어요!';tone(440+r.n*55,.05,.21);
    await sleep(650);if(!towerLive(r))return;
    if(r.n<7)return towerAsk(r);
    $('twNote').textContent='7층까지 다 쌓았어요!';fan();
    await r.scene.win();if(!towerLive(r))return
  }else if(++r.misses<4){
    $('twNote').textContent=towerHint(r);b.dataset.missed='1';
    tone(205,0,.18);tone(155,.14,.23);
    await r.scene.miss(i,r.misses);if(!towerLive(r))return;
    blocks.forEach(x=>x.disabled=!!x.dataset.missed);
    r.busy=false;return
  }else{
    $('twNote').textContent='네 번째 실수! 탑이 무너져요!';
    [230,175,110,65].forEach((v,j)=>tone(v,.13+j*.135,.24,.1,'triangle'));
    await r.scene.fall(i);if(!towerLive(r))return
  }
  const title=ok?'7층 완성! ★ +1':'다시 쌓아 볼까요?';
  const msg=ok?'7문제 모두 맞혔어요!':'정답 '+r.n+' / 7';
  card('<h2>'+title+'</h2><p>'+msg+'</p><p id="twReview"></p><p class="mcSum">모은 별 <b>★ '+purse().toLocaleString()+'</b></p><button class="go" data-a="again">'+(ok?'한 판 더':'다시 도전')+'</button><button class="alt" data-a="pick">스테이지 고르기</button>',
    a=>a==='again'?towerStart(r.id):towerPick(),'mc');
  $('twReview').textContent=ok?'별 1개를 받았어요!':q.ko+'\n'+q.en
}

// 기초 스테이지가 앞에 생겼으니 예전 기록이 있어도 한 번은 스테이지 1부터 보여 준다
if(!P.ord){P.ord=1;P.last=ORDER[0]}stage=P.last;G=gof(stage);const cur=get('readytalk-cur',null);front();
if(cur&&EP[cur.e]&&stageOpen(Math.floor(cur.e/6))&&Date.now()-cur.at<90000){if(cur.C)C=cur.C;begin(cur.e,cur.t,cur.me,{i:cur.i,sc:cur.sc,f:cur.f})}
window.RT={grade,EP};
}
