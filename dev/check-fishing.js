// 빈칸 낚시 문제(fishing.js)를 확인한다: node dev/check-fishing.js  (모든 문제를 보려면 뒤에 list)
const fs=require('fs'),vm=require('vm'),path=require('path'),root=path.join(__dirname,'..'),c={console};c.window=c;vm.createContext(c);
const out=vm.runInContext(['data','art','more','more2','more3','g2','grammars','grammar-talk','hero','fishing'].map(f=>fs.readFileSync(path.join(root,f+'.js'),'utf8')).join('\n;')+`
;(()=>{const bad=[],list=[];for(const me of[0,1]){setHero(me);for(const g of GRAMMARS)g.ids.forEach((k,n)=>{
  const at=g.name+' 스테이지 '+(n+1);if(!FISHING[k])return bad.push(at+': 문제가 없어요');const q=fishQuiz(k),seen=new Set;
  if(q.length<12)bad.push(at+': 문제가 '+q.length+'개뿐이에요');if(!me)list.push('## '+at+' '+STG[k][1]);
  for(const x of q){const id=x.e+'-'+x.i,w=at+' '+id+': ';if(x.at<0)bad.push(w+'정답 '+x.ok+' 이(가) 문장에 없어요');if((x.e/6|0)!==k)bad.push(w+'다른 스테이지의 대사예요');if(seen.has(id))bad.push(w+'같은 문장이 두 번 나와요');seen.add(id);
    if(!x.no.length||x.no.length>2||new Set([x.ok,...x.no]).size!==x.no.length+1)bad.push(w+'틀린 말이 이상해요');if(x.at>=0&&!/[.!?] $|^$/.test(x.pre)&&/^[A-Z]/.test(x.ok))bad.push(w+'문장 가운데인데 큰 글자예요');
    for(const y of x.no)if(y!=='I'&&/^[A-Z]/.test(y)!==/^[A-Z]/.test(x.ok))bad.push(w+'큰 글자를 맞춰 주세요: '+y);if(!me)list.push(id+' '+x.pre+'['+x.ok+'|'+x.no.join('|')+']'+x.post+'  '+x.ko)}})}
return{bad,list}})()`,c);
if(process.argv[2]==='list')console.log(out.list.join('\n'));out.bad.forEach(x=>console.error(x));console.log(out.bad.length?'고칠 것 '+out.bad.length+'개':'모두 괜찮아요 ('+out.list.filter(x=>x[0]!=='#').length+'문제)');process.exitCode=out.bad.length?1:0;
