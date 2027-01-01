// 단어 배틀 그림(word-quest.webp, sky-islands.webp)과 캐치캐치워드 카드 그림(mind-cards.webp)의 원본.
// 게임의 world.js 도구와 캐릭터를 그대로 빌려 짓는다. 그림을 다시 뽑는 법: node dev/render-art.js
function QUEST_ART(K){
const{T,PI,add,rb,bx,cy,ball,G,pic,card,starS,cloud,tree,lights,body,monster,thing,cone,disc,still,piece,IT,fishy,FISHC,plank,grain,PLANKC}=K;
const rnd=n=>{const v=Math.sin(n*127.1)*43758.5;return v-Math.floor(v)};
const star=(p,x,y,z,r,c='#ffc928',rz=0)=>{const o=add(p,new T.ExtrudeGeometry(starS(r,.5),{depth:r*.3,bevelEnabled:true,bevelSize:r*.09,bevelThickness:r*.09,bevelSegments:2}),c,x,y,z);o.rotation.z=rz;return o};
const glow=(c,e)=>new T.MeshPhongMaterial({color:new T.Color(c).convertSRGBToLinear(),emissive:new T.Color(e).convertSRGBToLinear(),shininess:40});
// 떠 있는 섬: 모서리가 계단처럼 깎인 블록 세 겹
function isle(g,top,soil,deep,edge){
  rb(g,0,-.9,0,8,.9,5.6,top,.1);rb(g,0,-.92,0,6.2,.9,7.4,top,.1);
  if(edge)[[-3.2,2.55],[-1.5,3.45],[.7,3.45],[2.4,3.45],[3.75,1.2],[3.75,-.9]].forEach(([x,z],i)=>rb(g,x,-1.35-i%2*.25,z,i>3?.62:1.15,.9,i>3?1.15:.62,edge,.08));
  rb(g,0,-1.9,0,7.2,1.1,4.9,soil,.1);rb(g,0,-1.92,0,5.4,1.1,6.6,soil,.1);
  rb(g,-.3,-2.85,0,5,1.1,4.4,deep,.1);rb(g,.3,-3.6,.1,2.9,.9,2.7,soil,.1);rb(g,1.9,-2.6,1.6,1.3,.9,1.3,soil,.1);rb(g,-2.1,-2.5,1.7,1.2,.7,1.2,deep,.1)}
const rock=(g,x,z,s,c='#8d9aab')=>{rb(g,x,0,z,s*1.3,s*.9,s*1.1,c,.1);rb(g,x-s*.75,0,z+s*.3,s*.8,s*.55,s*.8,c,.08)};
const bush=(g,x,z,s=1,c='#52c262')=>{rb(g,x,0,z,.9*s,.5*s,.8*s,c,.08);rb(g,x+.1*s,.4*s,z,.5*s,.35*s,.5*s,c,.07)};
const flower=(g,x,z,c='#ffffff',s=1)=>{const q=G(g,x,0,z);q.scale.setScalar(s);bx(q,0,0,0,.1,.5,.1,'#3f9d4a');for(const[a,b]of[[-.22,0],[.22,0],[0,-.22],[0,.22]])rb(q,a,.5+b,0,.26,.26,.16,c,.05);rb(q,0,.5,.06,.24,.24,.18,'#ffc928',.05)};
// 뿔을 각지게
const flat=o=>{const n=o.geometry.toNonIndexed();n.computeVertexNormals();o.geometry=n;return o};
const roof=(g,x,y,z,r,h,c)=>{const o=flat(cone(g,r,h,c,x,y+h/2,z,4));o.rotation.y=PI/4;return o};
const teeth=(g,x,y,z,w,d,c,s=.36)=>{for(const a of[-1,0,1])for(const b of[-1,0,1])if(a||b)rb(g,x+a*(w-s)/2,y,z+b*(d-s)/2,s,s,s,c,.05)};
const flag=(g,x,y,z,c)=>{cy(g,x,y,z,.05,1,'#8a5427');bx(g,x+.36,y+.55,z,.7,.42,.06,c)};
const gem=(g,x,y,z,r,h,c,tz=0)=>{const q=G(g,x,y,z);q.rotation.z=tz;flat(cy(q,0,0,0,r*.8,h,c,r,6));flat(cone(q,r,r*1.5,c,0,h+r*.75,0,6))};
const snowPine=(g,x,z,s)=>{const q=G(g,x,0,z);q.scale.setScalar(s);bx(q,0,0,0,.4,.8,.4,'#8a5427');[[2,.6],[1.5,1.35],[1,2.1]].forEach(([w,y])=>{rb(q,0,y,0,w,.5,w,'#2f9e78',.08);rb(q,0,y+.42,0,w*.86,.26,w*.86,'#ffffff',.08)})};
const LAND=[
 // 레벨 2 해변
 g=>{isle(g,'#f7dc98','#c98f4a','#a86a34');rb(g,2.7,-.95,1.7,3.1,1.02,2.9,'#4fb4f0',.1);rb(g,1.9,-.95,2.75,2.6,1,2.1,'#4fb4f0',.1);rb(g,1.5,-2.2,3.55,1.5,2.2,.6,'#4fb4f0',.1);rb(g,1.5,-2.5,3.6,1.8,.55,.8,'#ffffff',.12);
  rb(g,1.05,-.1,1.35,.42,.26,1.1,'#ffffff',.1);rb(g,.6,-.1,2.55,.42,.26,1.9,'#ffffff',.1);rb(g,2.5,-.1,.35,3,.26,.42,'#ffffff',.1);
  const q=G(g,-.5,0,-1);q.scale.setScalar(1.35);for(let i=0;i<5;i++)rb(q,i*i*.045,i*.56,0,.5-i*.03,.62,.5,i%2?'#a56a35':'#b97a42',.06);for(let i=0;i<6;i++){const l=G(q,.72,2.85,0,i*PI/3+.3);rb(l,0,-.05,.75,.62,.18,1.3,i%2?'#3fae4e':'#52c262',.06).rotation.x=.16;rb(l,0,-.48,1.6,.52,.18,1,i%2?'#3fae4e':'#52c262',.06).rotation.x=.75}for(const[x,z]of[[.5,.4],[.98,.35]])ball(q,x,2.6,z,.2,'#6b3f1a');
  rock(g,-2.6,-1,1.3);const c=thing('crab',1.9);c.position.set(-1.5,0,2);c.rotation.y=.35;g.add(c);bush(g,-3.1,1.3,1)},
 // 레벨 3 버섯 숲
 g=>{isle(g,'#6bdc5a','#a56a35','#8a5427','#52c262');tree(g,-2.5,-1.3,.95);tree(g,-.2,-2.5,1.12,'#4bbb58');tree(g,2.8,-1.5,.82);
  const m=(x,z,s)=>{const q=G(g,x,0,z);q.scale.setScalar(s);rb(q,0,0,0,1,1.5,1,'#fff3df',.14);rb(q,0,1.35,0,3.1,.75,2.8,'#e8402c',.16);rb(q,0,2,0,2.2,.65,2,'#e8402c',.16);for(const[a,b,c]of[[-.95,1.55,1.4],[.35,1.65,1.4],[1.15,1.45,1.4]])rb(q,a,b,c-.02,.44,.4,.12,'#ffffff',.05);rb(q,-.35,2.15,1,.5,.36,.12,'#ffffff',.05);rb(q,.3,2.6,.2,.55,.12,.5,'#ffffff',.05);rb(q,-1.52,1.6,.2,.12,.4,.5,'#ffffff',.05)};m(.9,.6,1.05);m(-1.3,1.9,.5);
  flower(g,-2.6,1.5);flower(g,2.7,1.7,'#ff9dbd');flower(g,.2,2.9);bush(g,-3.2,.5,.9)},
 // 레벨 4 사막
 g=>{isle(g,'#f5cf7a','#d99a4a','#b97a36','#e9b95c');for(let i=0;i<6;i++)rb(g,-.6,i*.78,-.7,5-i*.85,.8,4.3-i*.72,i%2?'#e9b95c':'#f0c66e',.07);rb(g,-.6,0,1.45,1.9,1.7,.7,'#e0aa4c',.07);rb(g,-.6,-.02,1.8,1,1.25,.12,'#4a2a1a',.04);
  const q=G(g,2.75,0,1.2);rb(q,0,0,0,.8,2.7,.8,'#3fae4e',.14);for(const[s,y]of[[-1,1],[1,1.4]]){rb(q,s*.7,y,0,.8,.48,.5,'#3fae4e',.1);rb(q,s*.95,y+.1,0,.48,1.1,.5,'#3fae4e',.1)}rb(q,0,2.65,0,.55,.3,.55,'#ff7a9c',.08);
  rock(g,1.2,2.6,.6,'#b9a58a');bush(g,-2.8,2,.9)},
 // 레벨 7 얼음 성
 g=>{isle(g,'#eef8ff','#6fc3f5','#4fa8ea','#d3ecfb');for(const[x,z]of[[-2.4,3.1],[-.6,3.7],[1.6,3.7],[3.2,2.6]]){const c=cone(g,.24,1.3,'#dff6ff',x,-1.95,z,4);c.rotation.x=PI}
  const a='#a5dcfb',b='#8ccdf7',r='#3f8fe0';rb(g,0,0,-.9,4,2,2.2,a,.08);teeth(g,0,1.95,-.9,4,2.2,'#dff6ff',.42);rb(g,0,0,-1,1.9,4.1,1.9,b,.08);teeth(g,0,4.05,-1,2,2,'#dff6ff');roof(g,0,4.2,-1,1.35,1.9,r);
  for(const s of[-1,1]){rb(g,s*2,0,-.5,1.25,2.9,1.25,b,.08);teeth(g,s*2,2.85,-.5,1.3,1.3,'#dff6ff',.3);roof(g,s*2,3,-.5,.95,1.5,r);rb(g,s*2,1.7,.12,.3,.55,.08,'#2f6fc0',.03)}rb(g,0,0,.2,1.1,1.5,.2,'#2f6fc0',.06);rb(g,0,2.7,-.06,.45,.75,.1,'#2f6fc0',.03);
  snowPine(g,-3.1,1,.8);snowPine(g,3.1,1,.8);for(const[x,z,h]of[[-1.7,2,.9],[-1,2.6,.5],[1.6,2.2,.7]])gem(g,x,0,z,.38,h,'#7fdcff')},
 // 레벨 6 과자
 g=>{isle(g,'#ff9dbd','#e0a05a','#c98442','#ffc4d8');const c=thing('cake',4);c.position.set(-1.2,0,-.5);g.add(c);const l=thing('lollipop',4.4);l.position.set(2.3,0,-.6);l.rotation.y=.15;g.add(l);
  [[-2.9,2,.8,'#6d3316'],[-1.6,2.8,.6,'#ffc928'],[-.6,2.6,.7,'#4fd1c5'],[.6,2.9,.6,'#8f5fd0'],[1.7,2,.8,'#fff3df'],[2.9,1.8,.6,'#2f9be8'],[1.75,2.8,.5,'#e8402c']].forEach(([x,z,s,c],i)=>rb(g,x,0,z,s,s,s,c,.09).rotation.y=i*.35)},
 // 레벨 5 화산
 g=>{const d='#6b5b78',e='#57496a',L=glow('#ff7a1e','#b03000'),Y=glow('#ffc928','#a05000');isle(g,d,'#8a5040','#6d3c34',e);for(let i=0;i<5;i++)rb(g,0,i*.66,-.6,5.6-i*.9,.71,4.6-i*.72,i%2?e:d,.1);
  for(let i=0;i<5;i++){const z=-.6+(4.6-i*.72)/2;rb(g,.35-i*.05,i*.66-.02,z-.1,.95,.76,.42,L,.06);if(i<4)rb(g,.35-i*.05,i*.66+.53,z-.35,.95,.22,.7,L,.06)}
  for(let i=1;i<4;i++){const z=-.6+(4.6-i*.72)/2;rb(g,-1.3+i*.1,i*.66-.02,z-.1,.6,.76,.4,L,.06)}
  rb(g,.35,-.16,2.5,1.6,.25,2.2,L,.08);rb(g,.35,-1.9,3.55,1.1,1.95,.5,L,.08);rb(g,0,3.2,-.6,1.5,.35,1.2,Y,.08);
  for(const[x,y,s]of[[-.55,3.9,.42],[.5,3.95,.5],[-1.2,3.6,.3],[1.25,3.6,.32]])rb(g,x,y,-.2,s,s,s,x>0?Y:L,.07);
  const k=G(g,0,4.75,-.8);rb(k,0,0,0,3.3,.85,1.4,'#8f859c',.14);rb(k,-.3,.6,0,1.9,.7,1.2,'#a59bb1',.14);rock(g,-2.9,1.7,.8,e);rock(g,2.8,1.6,.9,e)},
 // 레벨 8 수정 동굴
 g=>{const a='#8a5fd0',b='#7548b8',c='#9b73dc';isle(g,a,'#5d3a94','#4a2d7a',b);rb(g,0,0,-2.6,5.2,4.6,1,'#3a1f66',.08);
  [[-2.7,0,1.7,1.7],[-2.8,1.6,1.5,1.5],[-2.3,3,1.6,1.4],[2.7,0,1.7,1.7],[2.8,1.6,1.5,1.5],[2.3,3,1.6,1.4],[-1.1,4,1.7,1.3],[.4,4.3,1.7,1.3],[1.5,3.9,1.3,1.2]].forEach(([x,y,w,h],i)=>{rb(g,x,y,-1.4+rnd(i)*.4,w,h,2.3,[a,b,c][i%3],.12)});
  rb(g,-3.1,0,.5,1.1,1,1.2,c,.1);rb(g,3.2,0,.3,1,.8,1.1,b,.1);rb(g,.4,-.14,1.9,2.9,.2,1.9,glow('#4fd1e8','#0a5a70'),.08);
  const P=glow('#ff6fd8','#7a1a70'),V=glow('#c77dff','#4a1a8a'),B=glow('#7ef0ff','#0f6a80');gem(g,-.3,0,-.9,.55,1.8,P);gem(g,.65,0,-.7,.42,1.1,V,-.22);gem(g,-1.15,0,-.6,.4,1,V,.22);gem(g,-2.5,0,1.7,.45,1.2,P,.12);gem(g,-1.8,0,2.2,.3,.6,V,-.15);gem(g,2.8,0,1.6,.42,1.1,B,-.1);gem(g,2.2,0,2.4,.28,.5,B,.1)},
 // 레벨 9 무지개
 g=>{isle(g,'#f1f5ff','#c9dcf8','#b0c9f0','#dde8fc');['#e8402c','#ff8a2e','#ffd83d','#5cc24f','#2f9be8','#8f5fd0'].forEach((c,i)=>{const r=3.5-i*.42,n=12;for(let j=0;j<n;j++){const a=(j+.5)*PI/n,o=rb(g,0,0,0,2*r*Math.tan(PI/n/2)+.1,.44,1.1,c,.04);o.position.set(Math.cos(a)*r,.3+Math.sin(a)*r*1.1,-1);o.rotation.z=a-PI/2}});
  cloud(g,-2.6,0,.1,.85);cloud(g,2.8,0,0,.8);cloud(g,-2.1,0,1.9,.55);star(g,1,1.15,1.7,1.15,'#ffc928',.1);star(g,-.7,.5,2.6,.45,'#ffe27a',-.2)},
 // 레벨 10 성
 g=>{isle(g,'#6bdc5a','#a56a35','#8a5427','#52c262');const a='#fff0cf',b='#f5dfae',r='#2f7de1';rb(g,0,0,-1,4,2.2,2.2,a,.08);teeth(g,0,2.15,-1,4,2.2,b,.44);rb(g,0,0,-1.3,1.9,4.2,1.9,b,.08);teeth(g,0,4.15,-1.3,2,2,a);roof(g,0,4.3,-1.3,1.35,1.7,r);flag(g,0,5.8,-1.3,'#ffc928');
  for(const s of[-1,1]){rb(g,s*2.1,0,-.6,1.3,3,1.3,b,.08);teeth(g,s*2.1,2.95,-.6,1.35,1.35,a,.32);roof(g,s*2.1,3.1,-.6,1,1.4,r);flag(g,s*2.1,4.3,-.6,'#ffc928');rb(g,s*2.1,1.7,.06,.34,.6,.08,'#4a3f66',.03)}
  rb(g,0,0,.1,1.5,1.75,.2,'#ffc928',.06);rb(g,0,0,.16,1.15,1.5,.2,'#2f5fb0',.06);rb(g,0,2.9,-.36,.45,.7,.1,'#4a3f66',.03);for(let i=0;i<3;i++){rb(g,0,0,.6+i*.62,1.9,.54-i*.17,.7,'#ffc928',.05);rb(g,0,.02,.62+i*.62,1.3,.56-i*.17,.72,'#e8402c',.05)}rb(g,0,-.03,2.95,1.3,.12,1.5,'#e8402c',.04);
  tree(g,-3.05,1,.5);tree(g,3.05,1,.5);flower(g,-1.7,2.4);flower(g,1.8,2.5);flower(g,-2.5,2.6,'#ff9dbd',.8)}];
const dl=s=>s.traverse(o=>{if(o.isDirectionalLight)o.shadow.mapSize.set(4096,4096)});
return{
 land(i,px){const s=new T.Scene();lights(s,.97);dl(s);const g=G(s,0,0,0,-.42);LAND[i](g);const c=new T.PerspectiveCamera(20,1,1,120),y=1.3,d=33.5;c.position.set(0,y+d*.4,d*.92);c.lookAt(0,y,0);return still(s,c,px,px)},
 banner(w,h){const s=new T.Scene();s.background=new T.Color('#35a7f8');lights(s,.98);dl(s);
  s.traverse(o=>{if(o.isDirectionalLight)Object.assign(o.shadow.camera,{left:-24,right:24})});
  bx(s,0,-1,-6,90,1,34,'#6bdc5a');
  for(const[x,z,a,h]of[[-22,-19,9,3],[-14,-20,8,4.3],[-6,-19,9,2.6],[3,-20,8,3.6],[12,-19,10,4.8],[22,-20,10,3.4]])rb(s,x,0,z,a,h,4,h>3.5?'#74d86a':'#8fe67f',.2);
  cloud(s,-15.5,8.3,-12,.95);cloud(s,-1.6,8.1,-12,1.1);cloud(s,13.6,8.5,-11,1);rb(s,10.2,8.1,-13,2,2,.6,glow('#ffdf3d','#8a6000'),.1);
  tree(s,13,-5,1.45);tree(s,15.5,-8,1.3,'#4bbb58');tree(s,-3.4,-11,.95);tree(s,-15.2,-11,1.1);
  for(const[x,z,c]of[[-1.2,1.5,'#ffffff'],[3.2,1.8,'#ff9dbd'],[11.4,1.2,'#ffffff'],[5.5,2,'#ffffff'],[-8,-3,'#ff9dbd'],[-5.5,-1.5,'#ffffff'],[-11,-1,'#ffffff']])flower(s,x,z,c,1.25);
  for(const[x,z]of[[.2,.8],[4.3,1.2],[12,0],[-4,-4],[-9.5,-2.5]])bush(s,x,z,.9);
  const t=body(0,null,true);t.f.material.map=t.F.t;t.g.position.set(2.1,1.75,0);t.g.rotation.set(0,.68,-.16);t.g.scale.setScalar(1.08);t.A[0].rotation.set(.5,0,-.55);t.A[1].rotation.set(-1.75,0,.28);t.L[1].rotation.x=-1.15;t.K[1].rotation.x=.5;t.L[0].rotation.x=.55;t.K[0].rotation.x=.9;t.h.rotation.set(-.05,-.5,.04);s.add(t.g);
  const m=monster(0);m.g.position.set(8,1.15,-.4);m.g.rotation.set(0,-.42,-.17);m.g.scale.setScalar(1.05);m.A[0].rotation.z=-1.1;m.A[1].rotation.z=1.1;s.add(m.g);
  [[5.05,5.6,.3,.62,'#ffc928',.2],[4.7,1.5,1.2,.38,'#ff7a9c',-.3],[5.9,7.3,-.5,.42,'#4fd1c5',.3],[10.9,5.5,0,.55,'#ffc928',-.2],[.1,6.9,-.5,.48,'#ffc928',-.25]].forEach(a=>star(s,...a));
  const c=new T.PerspectiveCamera(24,w/h,1,120);c.position.set(-.4,5.5,21);c.lookAt(-.4,4.3,0);return still(s,c,w,h)},
 cards(w,h){const s=new T.Scene();lights(s,1.1);dl(s);const a=G(s,-2.05,0,0,.2);a.rotation.z=.1;rb(a,0,-2.9,0,4.5,5.8,.5,'#8f5fd0',.16);rb(a,0,-2.5,.1,3.7,5,.5,'#ffffff',.1);const p=G(a,0,-1.75,.9);p.scale.set(1.35,1.35,.6);ball(p,0,1.05,0,1.1,'#ea3a35').scale.set(1.05,.95,1);for(const e of[-1,1])ball(p,e*.4,1.38,.02,.8,'#ea3a35');rb(p,0,2,0,.2,.7,.2,'#6b3f1a',.05).rotation.z=-.12;rb(p,.5,2.25,0,.9,.4,.4,'#5cc24f',.14).rotation.z=.35;rb(p,-.66,1.45,.78,.26,.36,.1,'#ffb3ac',.05);
  const b=G(s,2.25,-.35,-.6,-.2);b.rotation.z=-.1;rb(b,0,-2.3,0,5,4.6,.5,'#2f9be8',.16);rb(b,0,-1.9,.1,4.2,3.8,.5,'#ffffff',.1);card(b,.12,0,.37,4,2,pic(800,400,k=>{k.font='230px "Black Han Sans"';k.textAlign='center';k.textBaseline='middle';k.fillStyle='#5930a4';k.fillText('apple',400,190)}));
  star(s,.5,3.05,-.9,.55,'#ffc928',.2);star(s,4.7,2.6,.4,.42,'#ffc928',-.2);star(s,-4.6,2.9,.4,.42,'#ffc928',-.2);star(s,.35,-3.1,.9,.45,'#ffc928',.15);
  const c=new T.PerspectiveCamera(20,w/h,1,80);c.position.set(0,1.2,21.5);c.lookAt(0,-.05,0);return still(s,c,w,h)},
 // 펫 점프 달리기 칸: 통나무를 뛰어넘는 강아지
 petrun(w,h){const s=new T.Scene();lights(s,1.1);dl(s);rb(s,0,-2.7,0,9.4,1,3.4,'#74c957',.14);rb(s,0,-2.66,.1,9.3,1,2,'#f0d49c',.1);rb(s,0,-3.4,0,8.8,.8,3,'#a8703f',.14);const b=G(s,0,-1.72,0);bush(b,-3.7,-.9,1.3);bush(b,3.8,-.9,1.1);
  const l=G(s,.5,-1.66,.1,.25),o=cy(l,0,0,0,.62,2.6,'#9a6132');o.rotation.x=PI/2;o.position.y=.6;disc(l,0,.6,1.32,.5,.08,'#f0cf9a');disc(l,0,.6,1.37,.24,.08,'#c9965a');
  const g=G(s,.3,-.1,.3);g.rotation.z=.16;const p=piece(IT.puppy,3);p.rotation.y=.8;p.scale.setScalar(1.15);g.add(p);
  for(const[x,y,q]of[[-2.6,-.9,.5],[-3.3,-.3,.36],[-1.9,-.3,.3]])rb(s,x,y,.4,q,q,q,'#ffffff',.1);star(s,3.2,2.4,0,.5,'#ffc928',-.2);star(s,-2.9,2.3,0,.42,'#ffc928',.2);
  const c=new T.PerspectiveCamera(20,w/h,1,80);c.position.set(0,2,21.5);c.lookAt(0,.05,0);return still(s,c,w,h)},
 // 빈칸 낚시 칸: 낚싯바늘에 걸려 물 위로 뛰어오른 물고기
 fishing(w,h){const s=new T.Scene();lights(s,1.1);dl(s);rb(s,0,-3.3,0,9.2,1.6,3.4,'#2f9be0',.2);rb(s,0,-1.9,0,9.3,.34,3.5,'#a9ecff',.12);for(const[x,z,r]of[[-1.5,1.2,.5],[1.6,1.3,.42],[0,1.5,.34],[-2.4,.6,.34],[2.5,.5,.36]])rb(s,x,-1.5+r*.5,z,r,r,r,'#ffffff',.12);
  const g=G(s,.2,.35,.3,-.25);g.rotation.z=.42;g.scale.setScalar(1.55);fishy(g,2.9,FISHC[0]);const l=cy(s,2.75,1.75,.3,.05,2.4,'#ffffff');l.rotation.z=-.12;ball(s,2.68,1.85,.3,.3,'#e8402c');ball(s,2.7,2.05,.3,.24,'#ffffff');
  const q=G(s,-3.4,-1.95,1.1,.3);q.scale.setScalar(.62);fishy(q,2.6,FISHC[1]);const r=G(s,3.6,-2.05,1.1,2.9);r.scale.setScalar(.55);fishy(r,2.6,FISHC[2]);star(s,-3.1,2.3,0,.48,'#ffc928',.2);star(s,-4,.6,0,.34,'#ffc928',-.2);star(s,4,.5,0,.36,'#ffc928',.2);
  const c=new T.PerspectiveCamera(20,w/h,1,80);c.position.set(0,2,21.5);c.lookAt(0,-.15,0);return still(s,c,w,h)},
 tower(w,h){const s=new T.Scene();lights(s,1.1);dl(s);rb(s,0,-3.3,0,9.2,.9,4.4,'#74c957',.14);rb(s,0,-3.9,0,8.6,.8,4,'#a8703f',.14);cy(s,-.7,-2.42,.1,2.75,.24,'#b9c4d4',2.6,40);const b=G(s,0,-2.4,0);bush(b,-3.9,-.8,1.2);bush(b,4,.9,.9);
  // 기우뚱한 탑과, 막 내려앉는 토막
  const g=G(s,-.7,-2.18,.1,.38),W=grain(512,128),wd=['#dca469','#e6b47c','#cf9358'];g.scale.setScalar(.86);const at=(q,i,x=0,z=0)=>{q.position.set(x-i*i*.045,.46+i*.92,z);q.rotation.z=i*.022;return q};
  for(const z of[-.66,.66])at(plank(g,4.8,.92,1.24,wd[z>0?0:2],'',W),0,0,z);for(let k=-1;k<2;k++)at(plank(g,1.5,.92,2.6,wd[k+1],'',W),1,k*1.56);
  ['I can jump!','It is a cat!'].forEach((t,i)=>at(plank(g,4.8,.92,2.6,PLANKC[i+1],t,W),i+2).rotation.y=i?.06:-.05);const f=plank(g,4.8,.92,2.6,PLANKC[0],'Good job!',W);f.position.set(.1,5.25,0);f.rotation.set(.1,-.1,-.16);
  const m=body(0,null);m.f.material.map=m.F.y;m.A[0].rotation.z=-2.7;m.A[1].rotation.z=2.7;m.g.scale.setScalar(.62);m.g.position.set(3.1,-2.4,.9);m.g.rotation.y=-.35;s.add(m.g);star(s,3.3,2.5,0,.5,'#ffc928',.2);star(s,-4,1.9,0,.4,'#ffc928',-.2);star(s,-4,-.3,0,.28,'#ffc928',.2);
  const c=new T.PerspectiveCamera(20,w/h,1,80);c.position.set(0,2.6,21.5);c.lookAt(0,-.25,0);return still(s,c,w,h)}}
}
