// 파닉스 소리책. 글자(PHONICS) → 그 글자로 시작하는 낱말 → 소리 덩어리. 소리는 voice/phonics.mp3 (만드는 법: dev/make_phonics_voice.py)
// 새 글자를 넣으려면: 소리(SOUNDS)와 글자(PHONICS)를 더하고, 목소리를 만들고, 낱말 그림이 world.js 의 PROP 에 있는지 본다
// SOUNDS[소리] = [종류(v 모음, c 자음, q 소리 없음), 한글 힌트, 한 줄 설명]
const SOUNDS={
  a:['v','애','입을 크게 벌리고 “애”.'],
  e:['v','에','입을 조금만 벌리고 짧게 “에”. a보다 입이 작아요.'],
  u:['v','어','입에 힘을 빼고 짧게 “어”.'],
  A:['v','에이','a가 자기 이름을 말해요. “에이”.'],
  b:['c','ㅂ','입술을 꼭 붙였다가 터뜨려요. 목이 떨려요.'],
  k:['c','ㅋ','혀 뒤쪽을 입천장에 붙였다가 떼요. 바람만 나와요.'],
  t:['c','ㅌ','혀끝을 윗니 뒤에 댔다가 떼요. 바람만 나와요.'],
  p:['c','ㅍ','입술을 붙였다가 떼요. 바람만 나와요.'],
  d:['c','ㄷ','혀끝을 윗니 뒤에 댔다가 떼요. 목이 떨려요.'],
  s:['c','ㅅ','이 사이로 바람을 “스—” 내보내요. 목은 안 떨려요.'],
  n:['c','ㄴ','혀끝을 윗니 뒤에 대고 코로 “은—”.'],
  l:['c','ㄹ','혀끝을 윗니 뒤에 대고 “을—”.'],
  ks:['c','ㅋㅅ','x는 두 소리를 붙여서 “ㅋ스”.'],
  ul:['c','을','끝에 오는 le는 “을” 하고 소리 나요.'],
  '':['q','','끝에 온 e는 쉿! 소리가 안 나요. 대신 앞의 a가 “에이”가 돼요.']
};
// mouth: 입 모양 그림. tips: 소리 내는 법. watch: 자주 틀리는 것. words: [영어, 뜻, [[글자, 소리, 이 낱말에서만 쓰는 설명]…]]
const PHONICS={
  A:{name:'에이',s:'a',hint:'애',mouth:'wide',tips:['입을 크게 벌려요.','턱을 아래로 쭉 내리고 “애”!'],watch:'bed의 “에”보다 입을 더 크게 벌려요.',
    words:[['ant','개미',[['a','a'],['n','n'],['t','t']]],['apple','사과',[['a','a'],['pp','p','p가 두 개여도 소리는 한 번만 나요.'],['le','ul']]],['ax','도끼',[['a','a'],['x','ks']]]]},
  B:{name:'비',s:'b',hint:'브',mouth:'shut',tips:['입술을 꼭 붙여요.','터뜨리며 짧게 “브”! 목에 손을 대면 떨려요.'],watch:'“으”를 길게 붙이지 않아요. “브으” 말고 짧게!',
    words:[['bed','침대',[['b','b'],['e','e'],['d','d']]],['bus','버스',[['b','b'],['u','u'],['s','s']]],['bell','종',[['b','b'],['e','e'],['ll','l','l이 두 개여도 소리는 한 번만 나요.']]]]},
  C:{name:'씨',s:'k',hint:'크',mouth:'back',tips:['혀 뒤쪽을 입천장에 붙여요.','떼면서 바람만 “크”! 목은 안 떨려요.'],watch:'이름은 “씨”지만 여기서는 “크” 소리예요.',
    words:[['cat','고양이',[['c','k'],['a','a'],['t','t']]],['cup','컵',[['c','k'],['u','u'],['p','p']]],['cake','케이크',[['c','k'],['a','A'],['k','k'],['e','']]]]}
};
// 입 모양: 블록 얼굴의 아래쪽. wide 크게 벌림, shut 꼭 다묾, back 혀 뒤가 올라감
const mouthPic=k=>`<svg viewBox="0 0 200 150" role="img" aria-label="${{wide:'크게 벌린 입',shut:'꼭 붙인 입술',back:'혀 뒤쪽이 올라간 입'}[k]}"><rect x="8" y="-30" width="184" height="172" rx="20" fill="#ffd0a3"/><path d="M8 122v0a20 20 0 0 0 20 20h144a20 20 0 0 0 20-20v-8a20 20 0 0 1-20 20H28a20 20 0 0 1-20-20z" fill="#eeb482"/><rect x="90" y="4" width="20" height="13" rx="6" fill="#eeb482"/><circle cx="30" cy="48" r="13" fill="#ff8f8f88"/><circle cx="170" cy="48" r="13" fill="#ff8f8f88"/>${{
  wide:'<rect x="54" y="28" width="92" height="96" rx="26" fill="#d9525f"/><rect x="63" y="37" width="74" height="78" rx="19" fill="#5e1722"/><path d="M68 42h64v11a5 5 0 0 1-5 5H73a5 5 0 0 1-5-5z" fill="#fff"/><path d="M68 104c0-14 14-20 32-20s32 6 32 20c-6 8-14 11-32 11s-26-3-32-11z" fill="#ff8792"/>',
  shut:'<rect x="56" y="62" width="88" height="17" rx="8.5" fill="#d9525f"/><rect x="60" y="77" width="80" height="18" rx="9" fill="#e8707b"/><path d="M62 78h76" stroke="#8c2431" stroke-width="5" stroke-linecap="round"/><path d="M40 66l-14-8M38 79H21M40 92l-14 8M160 66l14-8M162 79h17M160 92l14 8" stroke="#2f7de1" stroke-width="6" stroke-linecap="round"/>',
  back:'<rect x="52" y="38" width="96" height="74" rx="24" fill="#d9525f"/><rect x="61" y="47" width="78" height="56" rx="17" fill="#5e1722"/><path d="M76 98V72c0-14 10-20 24-20s24 6 24 20v26z" fill="#d9606e"/><path d="M67 92c6-10 18-13 33-13s27 3 33 13c-6 8-16 11-33 11s-27-3-33-11z" fill="#ff8792"/><path d="M100 88V64m-10 9 10-10 10 10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'}[k]}</svg>`;
// 화면을 그린다. at = {l:글자, w:낱말 차례}. api: pic(낱말) 그림, play(소리 이름) → 길이(초), stop(), go({l,w}) 화면 옮기기
function phonicsView(el,at,api){
  const L=PHONICS[at.l],W_=L?.words[at.w],keys=Object.keys(PHONICS),box=document.createElement('div');let turn=0;
  const q=(s,f)=>box.querySelectorAll(s).forEach((b,i)=>b.onclick=()=>f(i,b)),wait=s=>new Promise(r=>setTimeout(r,s*1000));
  // 소리를 하나 내는 동안 단추에 불을 켠다
  const one=async(k,b)=>{const t=++turn;box.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));b?.classList.add('lit');const d=await api.play(k);await wait(Math.max(.35,d));if(t===turn)b?.classList.remove('lit')};
  box.className='ph';
  if(!L){
    box.innerHTML=`<p class="phAsk">글자를 누르면 소리를 배워요</p><div class="phAbc">${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c=>`<button data-l="${c}" ${PHONICS[c]?'':'disabled'} aria-label="${c}${PHONICS[c]?'':', 곧 나와요'}"><b lang="en">${c}<i>${c.toLowerCase()}</i></b></button>`).join('')}</div><p class="phSoon">지금은 ${keys.join(', ')}를 배울 수 있어요. 나머지 글자는 곧 나와요.</p>`;
    q('[data-l]:not(:disabled)',(i,b)=>api.go({l:b.dataset.l}))
  }else if(!W_){
    const n=keys.indexOf(at.l);
    box.innerHTML=`<div class="phBig"><button class="phNav" ${n?'':'disabled'} aria-label="앞 글자">‹</button><b lang="en" class="${SOUNDS[L.s][0]}">${at.l}<i>${at.l.toLowerCase()}</i></b><button class="phNav" ${n<keys.length-1?'':'disabled'} aria-label="다음 글자">›</button></div>
    <div class="phTwo"><button><small>이름은</small><b>“${L.name}”</b></button><button class="snd"><small>소리는</small><b>“${L.hint}”</b></button></div>
    <div class="phHow">${mouthPic(L.mouth)}<div>${L.tips.map(x=>`<p>${x}</p>`).join('')}<p class="phWatch">${L.watch}</p></div></div>
    <h2>${at.l}로 시작하는 낱말</h2><div class="phWords">${L.words.map(w=>`<button>${api.pic(w[0])}<b lang="en"><u>${w[0][0]}</u>${w[0].slice(1)}</b><small>${w[1]}</small></button>`).join('')}</div>`;
    q('.phNav',i=>api.go({l:keys[n+(i?1:-1)]}));q('.phTwo button',(i,b)=>one(i?L.s:'n'+at.l,b));q('.phWords button',i=>api.go({l:at.l,w:i}))
  }else{
    const[en,ko,parts]=W_,tell=i=>{const[g,s,x]=parts[i];box.querySelector('.phTell').innerHTML=`<b lang="en" class="${SOUNDS[s][0]}">${g}</b><span>${x||SOUNDS[s][2]}</span>`};
    box.innerHTML=`<button class="phPic" aria-label="${en} 듣기">${api.pic(en)}<span>${ko}</span></button>
    <div class="phParts">${parts.map(([g,s])=>`<button class="${SOUNDS[s][0]}"><b lang="en">${g}</b><small>${SOUNDS[s][1]||'쉿!'}</small></button>`).join('')}</div>
    <p class="phTell" role="status"><span>글자를 하나씩 눌러 소리를 들어 봐요</span></p>
    <button class="go phMix">합쳐서 읽기</button>
    <div class="phFoot"><button ${at.w?'':'disabled'}>‹ 앞 낱말</button><button>${at.w<L.words.length-1?'다음 낱말 ›':at.l+' 다 했어요!'}</button></div>`;
    const chips=[...box.querySelectorAll('.phParts button')];
    chips.forEach((b,i)=>b.onclick=()=>{tell(i);if(parts[i][1])one(parts[i][1],b);else{turn++;api.stop();box.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));b.classList.add('lit')}});
    box.querySelector('.phPic').onclick=e=>one('w-'+en,e.currentTarget);
    // 하나씩 → 천천히 이어서 → 보통 빠르기
    box.querySelector('.phMix').onclick=async()=>{const t=++turn,say=box.querySelector('.phTell'),on=f=>chips.forEach((c,i)=>c.classList.toggle('lit',!!parts[i][1]&&f(i))),alive=()=>t===turn&&box.isConnected;box.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));
      say.innerHTML='<span>하나씩…</span>';for(let i=0;i<parts.length;i++){if(!parts[i][1])continue;on(j=>j===i);const d=await api.play(parts[i][1]);await wait(d+.3);if(!alive())return}
      say.innerHTML='<span>천천히 이어서…</span>';on(()=>true);let d=await api.play('z-'+en);await wait(d+.4);if(!alive())return;
      say.innerHTML=`<b lang="en" class="all">${en}!</b><span>${ko}</span>`;d=await api.play('w-'+en);await wait(d+.3);if(alive())on(()=>false)};
    q('.phFoot button',i=>api.go(i?at.w<L.words.length-1?{l:at.l,w:at.w+1}:{l:at.l}:{l:at.l,w:at.w-1}))
  }
  el.replaceChildren(box);
  return{hello(){if(L&&!W_)one(L.s,box.querySelector('.snd'));else if(W_)one('w-'+W_[0],box.querySelector('.phPic'))},stop(){turn++}}
}
