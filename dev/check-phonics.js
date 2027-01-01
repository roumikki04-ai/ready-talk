// 파닉스 소리책 점검: 글자를 이으면 낱말이 되는지, 소리와 목소리가 다 있는지. 사용: node dev/check-phonics.js (--dump 는 목소리 만들기용)
const fs=require('fs'),path=require('path'),vm=require('vm'),root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const c={};vm.runInNewContext(read('phonics.js')+';out={SOUNDS,PHONICS,PH_GROUPS}',c);const{SOUNDS,PHONICS,PH_GROUPS}=c.out;
if(process.argv[2]==='--dump'){const W={};for(const L of Object.values(PHONICS))for(const[w,,p]of L.words)W[w]=p.map(x=>x[1]).filter(x=>x!=='_');process.stdout.write(JSON.stringify(W));process.exit()}
const ix=JSON.parse(read('voice/phonics.json')),bad=[],seen={},need=k=>k in ix||bad.push('목소리 없음: '+k);let n=0;
for(const[id,L]of Object.entries(PHONICS)){if(!PH_GROUPS.some(g=>g[2].some(x=>x[1].includes(id))))bad.push('칸에 없음: '+id);need(L.s);if(L.abc)need('n'+id);L.pair?.forEach(w=>need('w-'+w));
  for(const[w,,p]of L.words){n++;if(p.map(x=>x[0]).join('')!==w)bad.push('글자가 안 맞음: '+w);for(const x of p){if(!SOUNDS[x[1]])bad.push('모르는 소리: '+w+' '+x[1]);if(x[1]!=='_')need(x[1])}need('w-'+w);need('z-'+w);const k=p.map(x=>x[1]).join();if(seen[w]&&seen[w]!==k)bad.push('소리가 서로 다름: '+w);seen[w]=k}}
console.log(Object.keys(PHONICS).length+'칸, 낱말 '+n+'개(서로 다른 것 '+Object.keys(seen).length+'개)');bad.forEach(x=>console.log(x));process.exitCode=bad.length?1:0;
