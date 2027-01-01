// quest-art.js 의 그림을 뽑아 webp 로 저장한다. playwright 가 있어야 한다. 사용: node dev/render-art.js [저장할 폴더]
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),root=path.join(__dirname,'..'),out=path.resolve(process.argv[2]||root);
const MIME={'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2'};
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']}),p=await b.newPage();p.on('pageerror',e=>{console.error(e);process.exitCode=1});
await p.route('**/*',r=>{const u=decodeURIComponent(new URL(r.request().url()).pathname).slice(1)||'index.html',f=path.join(root,u);if(!fs.existsSync(f))return r.fulfill({status:404,body:''});let d=fs.readFileSync(f);
  // world.js 안쪽 도구를 그림 원본에 건네준다
  if(u==='world.js'){const s=d.toString(),t=s.replace('const pc={};\nreturn{','const pc={};\nwindow.ART_KIT={T,PI,add,rb,bx,cy,ball,G,pic,card,starS,cloud,tree,lights,body,monster,thing,cone,disc,still};\nreturn{');if(s===t)throw Error('world.js 의 모양이 바뀌었어요');d=t}
  r.fulfill({body:d,contentType:MIME[path.extname(f)]||'application/octet-stream'})});
await p.goto('http://art.local/');await p.waitForFunction(()=>window.ART_KIT);await p.addScriptTag({path:path.join(__dirname,'quest-art.js')});
const r=await p.evaluate(async()=>{await document.fonts.load('40px "Black Han Sans"','apple');const A=QUEST_ART(ART_KIT),img=u=>new Promise(o=>{const i=new Image;i.onload=()=>o(i);i.src=u});
  const sheet=async(w,h,list)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const k=c.getContext('2d');k.imageSmoothingQuality='high';for(const[u,x,y,a,b]of list)k.drawImage(await img(u),x,y,a,b);return c.toDataURL('image/webp',.9)};
  // 섬마다 칸의 가운데, 바닥은 같은 높이에 맞춘다
  const L=[],N=1152;for(let i=0;i<9;i++){const u=A.land(i,N),c=document.createElement('canvas');c.width=c.height=N;const k=c.getContext('2d');k.drawImage(await img(u),0,0);const d=k.getImageData(0,0,N,N).data;let x0=N,x1=0,y0=N,y1=0;for(let y=0;y<N;y++)for(let x=0;x<N;x++)if(d[(y*N+x)*4+3]>20){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
    if(!y0||!x0||x1===N-1||y1===N-1)throw Error('섬이 칸을 넘어요: '+i);const s=Math.min(1,372*3/(y1-y0))/3;L.push([u,i%3*384+192-(x0+x1)/2*s,(i/3|0)*384+379-y1*s,N*s,N*s])}
  // 제목은 빈 가장자리를 자르고 너비 1000 에 맞춘다. 높이는 글자를 따라간다 (index.html 의 width, height 도 맞출 것)
  const TW=3000,TH=3000,tu=A.title(TW,TH),tc=document.createElement('canvas');tc.width=TW;tc.height=TH;const tk=tc.getContext('2d');tk.drawImage(await img(tu),0,0);const td=tk.getImageData(0,0,TW,TH).data;let l=TW,r=0,t=TH,b=0;for(let y=0;y<TH;y++)for(let x=0;x<TW;x++)if(td[(y*TW+x)*4+3]>20){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
  if(!l||!t||r===TW-1||b===TH-1)throw Error('제목이 칸을 넘어요');const ts=992/(r-l),H=Math.ceil((b-t)*ts)+8;
  return{'title':await sheet(1000,H,[[tu,500-(l+r)/2*ts,H/2-(t+b)/2*ts,TW*ts,TH*ts]]),'sky-islands':await sheet(1152,1152,L),'word-quest':await sheet(1650,550,[[A.banner(3300,1100),0,0,1650,550]]),'mind-cards':await sheet(720,468,[[A.cards(2160,1404),0,0,720,468]])}});
for(const k in r){const f=path.join(out,k+'.webp');fs.writeFileSync(f,Buffer.from(r[k].split(',')[1],'base64'));console.log(f,fs.statSync(f).size)}await b.close()})();
