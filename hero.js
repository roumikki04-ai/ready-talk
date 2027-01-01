// 주인공 고르기. ME 0 = 토니(대본 그대로), 1 = 미아. 첫 화면에서 아이를 누르면 바뀌고 P.me 로 저장된다
// 미아가 주인공이면 미아가 상대역이던 편은 토니가 상대가 된다. 이야기 속에만 나오던 미아는 새 친구 엠마가 된다 (she, her 를 배우는 문장이라 여자아이여야 한다)
// 음성은 아직 토니가 주인공인 것뿐이다. 말이 달라진 줄(voiceOff)은 녹음 대신 기기 목소리로 읽어 글자와 소리를 맞춘다
let ME=0;const voiceOff=new Set();
const heroName=()=>ME?'미아':'토니';
const setHero=(()=>{
  const SWAP={Tony:'Mia',Mia:'Tony','토니':'미아','미아':'토니'},PASS={Tony:'Mia',Mia:'Emma','토니':'미아','미아':'엠마'};
  const put=(s,m)=>s.replace(/Tony|Mia|토니|미아/g,w=>m[w]);
  // 이름만 바꿔서는 말이 안 되는 곳. 에피소드: [[바꿀 말, 새 말], ...]
  const FIX={135:[['우리 오빠','우리 형'],['오빠의','형의'],['토니의 오빠','토니의 형']],139:[['boy','girl'],['남자아이','여자아이']],168:[['boy','girl']]};
  const ep=EP.map((x,e)=>{const m=WHO[e]===1?SWAP:PASS,f=s=>(FIX[e]||[]).reduce((a,[p,q])=>a.replaceAll(p,q),put(s,m));
    return[{t:x.t,place:x.place,who:x.who,quiz:x.quiz,lines:x.lines},{t:f(x.t),place:f(x.place),who:f(x.who),quiz:x.quiz.map(f),lines:x.lines.map(([w,en,ko])=>[w,f(en),f(ko)])}]});
  // 문법 설명의 예문은 그 스테이지의 대사와 글자까지 같아야 소리가 나온다
  const talk=Object.entries(TALK).map(([k,T])=>{const old=ep.slice(k*6,k*6+6),line=s=>{for(const[a,b]of old){const i=a.lines.findIndex(l=>l[1]===s);if(i>=0)return b.lines[i][1]}return s};
    return[k,[T,T.map(([q,a,...xs])=>[put(q,PASS),put(a,PASS),...xs.map(line)])]]});
  ep.forEach(([a,b],e)=>a.lines.forEach((l,i)=>{if(l[1]!==b.lines[i][1])voiceOff.add(e+'-'+i)}));
  return k=>{ME=k?1:0;ep.forEach((v,e)=>Object.assign(EP[e],v[ME]));talk.forEach(([k,v])=>{TALK[k]=v[ME]})}
})();
