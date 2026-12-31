// WebGL(그래픽 가속)이 안 켜지는 컴퓨터에서 같은 3D 블록 그림을 CPU로 그린다. world.js 가 THREE.WebGLRenderer 대신 쓴다
// 움직이지 않는 물건은 한 번만 그려 두고, 움직이는 물건만 매번 다시 그린다. world.js 가 쓰는 것만 지원한다:
// MeshPhong/MeshBasic, 반구광+방향광 하나, CanvasTexture, InstancedMesh, 투명, 그림자
function SOFT(T){
const el=document.createElement('canvas'),g=el.getContext('2d'),big=document.createElement('canvas'),bg=big.getContext('2d');
let W=1,H=1,k=1,live=false,Q=1,ratio=1,cw=0,ch=0,clearA=1,img=null,px,zb,lit,stamp,sn=0,memo=null,slow=0;
const GAM=new Uint8Array(4097);for(let i=0;i<4097;i++){const v=i/4096;GAM[i]=Math.round(255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055))}
const LIN=new Float32Array(256);for(let i=0;i<256;i++){const v=i/255;LIN[i]=v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}
const out=v=>GAM[v>=1?4096:v<=0?0:v*4096|0],SN=1024;
const mvp=new T.Matrix4(),pv=new T.Matrix4(),mw=new T.Matrix4(),im=new T.Matrix4(),nm=new T.Matrix3(),tv=new T.Vector3();
let V=new Float32Array(0);const N=11; // 꼭짓점마다: 화면 x,y, 1/w, 반구광, 방향광, 반짝임, 그림자 x,y,z, u,v
const texs=new WeakMap();
function tex(t,want){let m=texs.get(t);if(!m){m=[];let c=t.image;for(;;){const w=c.width,h=c.height;m.push({w,h,d:c.getContext('2d').getImageData(0,0,w,h).data});if(w<32||h<32)break;const n=document.createElement('canvas');n.width=w>>1;n.height=h>>1;n.getContext('2d').drawImage(c,0,0,n.width,n.height);c=n}texs.set(t,m)}
  let i=0;while(i<m.length-1&&m[i].w>want*1.5)i++;return m[i]}
/* 빛 */
function lightsOf(s){const L={h:null,d:null};s.traverse(o=>{if(o.isHemisphereLight)L.h=o;if(o.isDirectionalLight)L.d=o});const d=L.d;L.dir=new T.Vector3().setFromMatrixPosition(d.matrixWorld).normalize();d.shadow.camera.updateProjectionMatrix();d.shadow.updateMatrices(d);L.m=d.shadow.matrix.elements;return L}
/* 물건 하나(또는 여러 개 복사)의 꼭짓점을 화면으로 옮겨 삼각형마다 fn 을 부른다 */
function each(o,f){if(o.isInstancedMesh){for(let i=0;i<o.count;i++){im.fromArray(o.instanceMatrix.array,i*16);f(mw.multiplyMatrices(o.matrixWorld,im))}}else f(o.matrixWorld)}
function room(n){if(V.length<n*N)V=new Float32Array(n*N*1.5|0)}
function shadowMap(ms,L){const S=new Float32Array(SN*SN).fill(1);for(const o of ms){if(!o.castShadow)continue;const p=o.geometry.attributes.position.array,ix=o.geometry.index&&o.geometry.index.array,n=p.length/3;room(n);
    each(o,m=>{mvp.multiplyMatrices(o_sm(L),m);const e=mvp.elements;for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2];V[i*3]=(e[0]*x+e[4]*y+e[8]*z+e[12])*SN;V[i*3+1]=(e[1]*x+e[5]*y+e[9]*z+e[13])*SN;V[i*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}
      const c=ix?ix.length:n;for(let i=0;i<c;i+=3){const a=(ix?ix[i]:i)*3,b=(ix?ix[i+1]:i+1)*3,q=(ix?ix[i+2]:i+2)*3,x0=V[a],y0=V[a+1],x1=V[b],y1=V[b+1],x2=V[q],y2=V[q+1],ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(!ar)continue;
        const ya=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),yb=Math.min(SN-1,Math.floor(Math.max(y0,y1,y2)-.5)),xa=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),xb=Math.min(SN-1,Math.floor(Math.max(x0,x1,x2)-.5));
        for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){const u=((x+.5-x0)*(y2-y0)-(x2-x0)*(y+.5-y0))/ar,v=((x1-x0)*(y+.5-y0)-(x+.5-x0)*(y1-y0))/ar;if(u<0||v<0||u+v>1)continue;const z=V[a+2]+u*(V[b+2]-V[a+2])+v*(V[q+2]-V[a+2]),j=y*SN+x;if(z<S[j])S[j]=z}}})}return S}
const lm=new T.Matrix4(),o_sm=L=>lm.fromArray(L.m);
function shade(S,x,y,z){let r=0;x=x*SN-.5;y=y*SN-.5;for(let i=0;i<4;i++){const a=x+(i&1?.8:-.8)+.5|0,b=y+(i&2?.8:-.8)+.5|0;if(a<0||b<0||a>=SN||b>=SN||z<=S[b*SN+a])r++}return r/4}
/* 색칠 */
function draw(o,L,S,cam,still){const G=o.geometry,p=G.attributes.position.array,nr=G.attributes.normal.array,uv=G.attributes.uv&&G.attributes.uv.array,ix=G.index&&G.index.array,n=p.length/3,mt=o.material,C=mt.color,E=mt.emissive,sp=mt.specular,sh=mt.shininess||1,basic=mt.isMeshBasicMaterial,tr=mt.transparent,op=tr?mt.opacity:1,map=mt.map;
  const hi=L.h.intensity,di=L.d.intensity,hs=L.h.color,hg=L.h.groundColor,dc=L.d.color,lx=L.dir.x,ly=L.dir.y,lz=L.dir.z,cp=cam.position,sk=sp?(sh+8)/8:0;room(n);
  each(o,m=>{const e=mvp.multiplyMatrices(pv,m).elements,w=m.elements,l=L.m,q=nm.getNormalMatrix(m).elements;let near=true;
    for(let i=0,j=0;i<n;i++,j+=N){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],iw=1/(e[3]*x+e[7]*y+e[11]*z+e[15]);if(iw<=0)near=false;V[j]=((e[0]*x+e[4]*y+e[8]*z+e[12])*iw*.5+.5)*W;V[j+1]=(.5-(e[1]*x+e[5]*y+e[9]*z+e[13])*iw*.5)*H;V[j+2]=iw;
      const a=w[0]*x+w[4]*y+w[8]*z+w[12],b=w[1]*x+w[5]*y+w[9]*z+w[13],c=w[2]*x+w[6]*y+w[10]*z+w[14];let u=nr[i*3],v=nr[i*3+1],t=nr[i*3+2],nx=q[0]*u+q[3]*v+q[6]*t,ny=q[1]*u+q[4]*v+q[7]*t,nz=q[2]*u+q[5]*v+q[8]*t,k=1/(Math.hypot(nx,ny,nz)||1);nx*=k;ny*=k;nz*=k;
      const d=Math.max(0,nx*lx+ny*ly+nz*lz);V[j+3]=(ny*.5+.5)*iw;V[j+4]=d*iw;let s=0;if(sk&&d>0){let vx=cp.x-a,vy=cp.y-b,vz=cp.z-c;k=1/Math.hypot(vx,vy,vz);vx=vx*k+lx;vy=vy*k+ly;vz=vz*k+lz;k=1/Math.hypot(vx,vy,vz);const f=Math.max(0,(nx*vx+ny*vy+nz*vz)*k);s=Math.pow(f,sh)*sk*d*.25}V[j+5]=s*iw;
      const A=a+nx*.05,B=b+ny*.05,D=c+nz*.05;V[j+6]=(l[0]*A+l[4]*B+l[8]*D+l[12])*iw;V[j+7]=(l[1]*A+l[5]*B+l[9]*D+l[13])*iw;V[j+8]=(l[2]*A+l[6]*B+l[10]*D+l[14]-.0012)*iw;if(uv){V[j+9]=uv[i*2]*iw;V[j+10]=uv[i*2+1]*iw}}
    if(!near)return;const cnt=ix?ix.length:n;let tx=null;if(map){let a=1e9,b=-1e9;for(let i=0;i<n;i++){a=Math.min(a,V[i*N]);b=Math.max(b,V[i*N])}tx=tex(map,b-a)}
    for(let i=0;i<cnt;i+=3)tri((ix?ix[i]:i)*N,(ix?ix[i+1]:i+1)*N,(ix?ix[i+2]:i+2)*N,tx)});
  function tri(a,b,c,tx){const x0=V[a],y0=V[a+1],x1=V[b],y1=V[b+1],x2=V[c],y2=V[c+1],ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(mt.side===T.DoubleSide?ar===0:ar>=0)return;
    const ya=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),yb=Math.min(H-1,Math.floor(Math.max(y0,y1,y2)-.5)),mx=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),Mx=Math.min(W-1,Math.floor(Math.max(x0,x1,x2)-.5));if(ya>yb||mx>Mx)return;
    const du=(y2-y0)/ar,dv=-(y1-y0)/ar;for(let y=ya;y<=yb;y++){let xa=mx,xb=Mx;const Y=y+.5,X=mx+.5;let u=((X-x0)*(y2-y0)-(x2-x0)*(Y-y0))/ar,v=((x1-x0)*(Y-y0)-(X-x0)*(y1-y0))/ar;
      // 이 줄에서 삼각형 안에 드는 칸만
      for(const[f,d]of[[u,du],[v,dv],[1-u-v,-du-dv]]){if(d>0)xa=Math.max(xa,mx+Math.ceil(-f/d-1e-7));else if(d<0)xb=Math.min(xb,mx+Math.floor(-f/d+1e-7));else if(f<0)xb=-1}
      u+=du*(xa-mx);v+=dv*(xa-mx);let i=y*W+xa;for(let x=xa;x<=xb;x++,i++,u+=du,v+=dv){const t=1-u-v,iw=t*V[a+2]+u*V[b+2]+v*V[c+2];if(iw<=zb[i])continue;const z=1/iw,A=t*z,B=u*z,D=v*z;let r=C.r,gg=C.g,bb=C.b,al=op;
        if(tx){const U=Math.min(tx.w-1,Math.max(0,(A*V[a+9]+B*V[b+9]+D*V[c+9])*tx.w|0)),Z=Math.min(tx.h-1,Math.max(0,(1-(A*V[a+10]+B*V[b+10]+D*V[c+10]))*tx.h|0)),j=(Z*tx.w+U)*4,d=tx.d;al*=d[j+3]/255;if(tr&&al<.004)continue;r*=LIN[d[j]];gg*=LIN[d[j+1]];bb*=LIN[d[j+2]]}
        let on=1;if(!basic){const h=A*V[a+3]+B*V[b+3]+D*V[c+3];let d=A*V[a+4]+B*V[b+4]+D*V[c+4],s=0;if(d>.001){if(o.receiveShadow)on=shade(S,A*V[a+6]+B*V[b+6]+D*V[c+6],A*V[a+7]+B*V[b+7]+D*V[c+7],A*V[a+8]+B*V[b+8]+D*V[c+8]);s=(A*V[a+5]+B*V[b+5]+D*V[c+5])*di*on;d*=di*on}
          r=r*(hi*(hg.r+(hs.r-hg.r)*h)+d*dc.r)+s*sp.r*dc.r+E.r;gg=gg*(hi*(hg.g+(hs.g-hg.g)*h)+d*dc.g)+s*sp.g*dc.g+E.g;bb=bb*(hi*(hg.b+(hs.b-hg.b)*h)+d*dc.b)+s*sp.b*dc.b+E.b}
        let R=out(r),Gg=out(gg),Bb=out(bb),AA=255;if(tr&&al<1){const w=px[i],q=1-al,ba=w>>>24;R=R*al+(w&255)*q|0;Gg=Gg*al+(w>>8&255)*q|0;Bb=Bb*al+(w>>16&255)*q|0;AA=255*al+ba*q|0}
        px[i]=(AA<<24|Bb<<16|Gg<<8|R)>>>0;zb[i]=iw;if(still)lit[i]=on*255}}}}
// 움직이는 물건이 바닥에 드리우는 그림자
function drop(o,L){if(!o.castShadow)return;const p=o.geometry.attributes.position.array,ix=o.geometry.index&&o.geometry.index.array,n=p.length/3;room(n);const e=pv.elements,kx=L.dir.x/L.dir.y,kz=L.dir.z/L.dir.y,w=o.matrixWorld.elements;
  for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2],b=w[1]*x+w[5]*y+w[9]*z+w[13],a=w[0]*x+w[4]*y+w[8]*z+w[12]-kx*b,c=w[2]*x+w[6]*y+w[10]*z+w[14]-kz*b,iw=1/(e[3]*a+e[11]*c+e[15]);V[i*3]=((e[0]*a+e[8]*c+e[12])*iw*.5+.5)*W;V[i*3+1]=(.5-(e[1]*a+e[9]*c+e[13])*iw*.5)*H;V[i*3+2]=iw}
  const cn=ix?ix.length:n;for(let i=0;i<cn;i+=3){const a=(ix?ix[i]:i)*3,b=(ix?ix[i+1]:i+1)*3,c=(ix?ix[i+2]:i+2)*3,x0=V[a],y0=V[a+1],x1=V[b],y1=V[b+1],x2=V[c],y2=V[c+1],ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(ar>=0)continue;const ia=V[a+2],ib=V[b+2]-ia,ic=V[c+2]-ia,ya=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5)),yb=Math.min(H-1,Math.floor(Math.max(y0,y1,y2)-.5)),xa=Math.max(0,Math.ceil(Math.min(x0,x1,x2)-.5)),xb=Math.min(W-1,Math.floor(Math.max(x0,x1,x2)-.5));
    for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){const j=y*W+x;if(stamp[j]===sn||lit[j]<128)continue;const u=(x+.5-x0)*(y2-y0)-(x2-x0)*(y+.5-y0),v=(x1-x0)*(y+.5-y0)-(x+.5-x0)*(y1-y0);if(u>0||v>0||u+v<ar)continue;const d=zb[j]/(ia+(u*ib+v*ic)/ar);if(d<.985||d>1.02)continue;stamp[j]=sn;const q=px[j];px[j]=(q&0xff000000|(q>>16&255)*.76<<16|(q>>8&255)*.75<<8|(q&255)*.74)>>>0}}}
function size(){W=Math.max(1,Math.round(cw*k));H=Math.max(1,Math.round(ch*k));if(!img||img.width!==W||img.height!==H){img=new ImageData(W,H);px=new Uint32Array(img.data.buffer);zb=new Float32Array(W*H);lit=new Uint8Array(W*H);stamp=new Uint32Array(W*H);sn=0;memo=null}}
const list=s=>{const a=[];s.traverseVisible(o=>{if(o.isMesh)a.push(o)});return a},key=o=>o.matrixWorld.elements.join()+(o.material.map?o.material.map.uuid:o.material.uuid),top=(o,s)=>{while(o.parent&&o.parent!==s)o=o.parent;return o};
const far=(ms,cam)=>ms.map(o=>[o,tv.setFromMatrixPosition(o.matrixWorld).distanceToSquared(cam.position)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
function paint(ms,L,S,cam,still){for(const o of ms)if(!o.material.transparent)draw(o,L,S,cam,still);for(const o of far(ms.filter(o=>o.material.transparent),cam))draw(o,L,S,cam,still)}
function clear(s){const b=s.background;px.fill(b?(255<<24|b.b*255<<16|b.g*255<<8|b.r*255)>>>0:clearA?0xff000000:0);zb.fill(0);lit.fill(0)}
return{domElement:el,soft:true,shadowMap:{},cost:0,setPixelRatio(v){ratio=v},setClearColor(c,a){clearA=a},
 // 화면용(live)은 느리면 스스로 조금 거칠게 그리고, 사진용은 두 배로 그려 줄인다
 setSize(w,h,style){live=style!==false;cw=w;ch=h;if(live){k=Math.min(1.25,Math.max(1.25,ratio),1600/w)*Q;el.style.width=w+'px';el.style.height=h+'px'}else k=2;size();el.width=live?W:w;el.height=live?H:h},
 render(s,cam){const t0=performance.now();s.updateMatrixWorld();cam.updateMatrixWorld();pv.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);
  if(!live){clear(s);const L=lightsOf(s),ms=list(s);paint(ms,L,shadowMap(ms,L),cam,true);big.width=W;big.height=H;bg.putImageData(img,0,0);g.clearRect(0,0,cw,ch);g.imageSmoothingQuality='high';g.drawImage(big,0,0,cw,ch);memo=null;return}
  const ms=list(s),ck=pv.elements.join();let redo=!memo||memo.s!==s||memo.ck!==ck;if(!memo||memo.s!==s)memo={s,mv:new Set(),keys:new Map()};
  const seen=new Set(ms),M=memo;if(!redo){for(const o of ms){const t=top(o,s);if(M.mv.has(t))continue;const q=M.keys.get(o);if(q===undefined)M.mv.add(t);else if(q!==key(o)){M.mv.add(t);redo=true}}for(const o of M.keys.keys())if(!seen.has(o)){redo=true;break}}
  if(redo){M.ck=ck;M.keys.clear();const fix=ms.filter(o=>!M.mv.has(top(o,s)));fix.forEach(o=>M.keys.set(o,key(o)));clear(s);M.L=lightsOf(s);M.S=shadowMap(fix,M.L);paint(fix,M.L,M.S,cam,true);M.p=px.slice();M.z=zb.slice()}else{px.set(M.p);zb.set(M.z)}
  const mv=ms.filter(o=>M.mv.has(top(o,s)));sn++;mv.forEach(o=>drop(o,M.L));paint(mv,M.L,M.S,cam,false);g.putImageData(img,0,0);
  const c=this.cost=performance.now()-t0;if(!redo){slow=c>45?slow+1:0;if(slow>6&&Q>.5){Q*=.8;slow=0;this.setSize(cw,ch)}}}}
}
