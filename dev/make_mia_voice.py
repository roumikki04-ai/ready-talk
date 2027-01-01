# 미아가 주인공일 때의 음성을 만든다: voice/m<번호>.mp3/json (스테이지마다 하나, 번호는 voice.mp3 = m1, v2 = m2 …) 와 voice/mroom
# 바뀌는 줄만 담는다: 주인공 대사(미아 목소리), 미아가 하던 상대역(토니 목소리), 이름이 바뀐 상대의 줄. 나머지는 게임이 원래 파일에서 읽는다
# 준비: pip install kokoro-onnx onnx scipy soundfile, ffmpeg, node. 모델 폴더에 kokoro-v1.0.onnx 와 voices-v1.0.bin
#   (https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)
# 사용: python dev/make_mia_voice.py <모델 폴더> [스테이지 번호(1부터) 또는 room ...]   번호가 없으면 모두
import re,sys,os,io,json,subprocess,numpy as np,onnxruntime as o,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
K=sys.argv[1];ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# 높낮이 예측 앞뒤로 모델을 둘로 나눈다 (한 번만)
def split():
    import onnx;from onnx import helper,TensorProto as P
    F='/encoder/F0_proj/Conv_output_0';m=onnx.load(K+'/kokoro-v1.0.onnx');a=onnx.ModelProto();a.CopyFrom(m);del a.graph.output[:]
    a.graph.output.extend([helper.make_tensor_value_info(F,P.FLOAT,None),helper.make_tensor_value_info('/encoder/Clip_output_0',P.FLOAT,None)]);onnx.save(a,K+'/a.onnx')
    for n in m.graph.node:
        for i,x in enumerate(n.input):
            if x==F:n.input[i]='f0_in'
    m.graph.input.append(helper.make_tensor_value_info('f0_in',P.FLOAT,[1,1,'T']));onnx.save(m,K+'/b.onnx')
# 억양을 살린 목소리: 모델이 예측한 높낮이(F0)를 꺼내 문장 종류에 맞게 고친 뒤 다시 넣는다
from kokoro_onnx.tokenizer import Tokenizer
SR=24000;T=Tokenizer();VO=np.load(K+'/voices-v1.0.bin')
def sess(p,n=1):
    s=o.SessionOptions();s.intra_op_num_threads=n;s.inter_op_num_threads=1;return o.InferenceSession(p,s)
A=B=None;SHORT=[]
def init(n=1):
    global A,B;A=sess(K+'/a.onnx',n);B=sess(K+'/b.onnx',n)
J=('am_puck',1.2);V={1:('af_heart',1.12),2:('bf_emma',.95),3:('am_michael',1),4:('af_sarah',1),5:('bm_george',1),6:('am_echo',1.17),7:('af_bella',1),8:('am_eric',.93),9:('af_nova',1.03),10:('af_kore',1),11:('bm_lewis',.92),12:('am_liam',.97),13:('af_sky',1.24)}
WH=r"^(?:(?:and|so|but|okay|now|then|wow|oh|hey|mia|tony|emma|yes|no|great|good|hello|hi|guess)[, ]+)*(?:what|who|whose|where|when|why|how|which)\b"
def kind(s):
    b=re.sub(r"[^a-z' ,]",'',s.lower()).strip()
    if s.endswith('?'):
        if re.search(WH,b) or re.search(r'\bor\b',b):return 'wh'
        return 'yn'
    return 'ex' if s.endswith('!') else 'st'
SPD={'yn':.92,'wh':.92,'ex':.95,'st':.9};RNG={'yn':1.3,'wh':1.45,'ex':1.6,'st':1.35}
VOW='aeiouæɑɒɔəɚɛɜɪʊʌᵻɐAIOWY'
def bump(n,c,w):return np.exp(-.5*((np.arange(n)-c)/w)**2)
def shape(f,d,ph,sents):
    """f: F0 (프레임 두 배), d: 소리마다의 길이, ph: 소리 글자, sents: 문장 종류들"""
    n=len(f);st=np.zeros(n);vo=f>50
    if vo.sum()<6:return f
    med=np.median(f[vo]);st[vo]=12*np.log2(f[vo]/med);at=np.concatenate([[0],np.cumsum(d)])*2
    # 문장 경계: 소리 글자 안의 .!? 를 센다
    cut=[i for i,c in enumerate(ph) if c in'.!?'];cut=(cut+[len(ph)-1]*len(sents))[:len(sents)];a=0
    for k,z in zip(sents,cut):
        P=ph[a:z+1];i0=int(at[a+1]);i1=int(min(n,at[min(z+1,len(ph))+1]));v=np.where(vo[i0:i1])[0]+i0
        if len(v)>3:
            seg=st[v]*RNG[k];x=v.astype(float);stress=[j for j,c in enumerate(P) if c=='ˈ'] or [j for j,c in enumerate(P) if c in VOW][-1:]
            def vowel(j):
                while j<len(P) and P[j] not in VOW:j+=1
                return at[a+1+min(j,len(P)-1)]
            nuc=vowel(stress[-1]);end=v[-1];first=vowel(stress[0])
            if k=='yn':  # 네/아니요 물음: 중요한 낱말에서 낮아졌다가 끝까지 쭉 올라간다
                short=end-nuc<16;nuc=end-18 if short else nuc;SHORT.append(bool(short));L=max(8,end-nuc)*(.8 if short else 1);p=np.clip((x-nuc)/L,0,1);tgt=-1.5+9*p**1.25;w=np.clip((x-nuc+4)/8,0,1);seg=seg*(1-w)+tgt*w
            elif k=='wh':seg=seg+3*np.exp(-.5*((x-first)/9)**2)+1.5*np.exp(-.5*((x-nuc)/8)**2)-2.5*np.clip((x-nuc-6)/max(8,end-nuc),0,1)
            elif k=='ex':seg=seg+1+3.5*np.exp(-.5*((x-nuc-3)/9)**2)-2*np.clip((x-nuc-10)/max(8,end-nuc),0,1)
            else:seg=seg+1.8*np.exp(-.5*((x-nuc)/9)**2)-1.5*np.clip((x-nuc-8)/max(8,end-nuc),0,1)
            m=np.convolve(np.pad(seg,2,'edge'),np.ones(5)/5,'valid');brk=np.zeros(len(v),bool);st[v]=11*np.tanh(m/11)
        a=z+1
    g=f.copy();g[vo]=med*2**(st[vo]/12);return g
def synth(text,v,sp=1.,tone=True):
    lang='en-gb' if v[0][0]=='b' else 'en-us';ph=T.phonemize(text,lang);tk=T.tokenize(ph);S=[s.strip() for s in re.findall(r'[^.!?]+[.!?]*',text) if s.strip()];ks=[kind(s) for s in S]
    s=(SPD[ks[-1]]*sp if tone else sp)/v[1];x={'tokens':np.array([[0,*tk,0]]),'style':VO[v[0]][len(tk)].astype('f'),'speed':np.array([s],'f')}
    f,d=A.run(None,x);g=shape(f.ravel(),d.ravel(),ph,ks) if tone else f.ravel()
    a=B.run(None,{**x,'f0_in':g.reshape(1,1,-1).astype('f')})[0].ravel()
    a=np.interp(np.arange(0,len(a)-1,v[1]),np.arange(len(a)),a);on=np.where(np.abs(a)>.01)[0];a=a[max(0,on[0]-900):on[-1]+2400]
    return np.clip(a*(.12/np.sqrt((a**2).mean())),-.95,.95),ks,f.ravel(),g
# 낱말마다 읽기 시작하는 때(초)
def w8(w):
    p=T.phonemize(w,'en-us');return sum(2 if c in 'ːAIOWYaeiouæɑɔɛɜəɪʊʌᵻɐ' else 1 for c in p if c.isalpha() or c=='ː')+.5
def times(x,line):
    W=line.split(' ');g=[w8(w) for w in W];h=240;r=np.sqrt(np.array([np.mean(x[j:j+h]**2) for j in range(0,len(x)-h,h)]));q=r<.012;on=np.where(~q)[0];b,z=on[0]*.01,(on[-1]+1)*.01;runs=[];j=on[0]
    while j<on[-1]:
        if q[j]:
            m=j
            while q[m]:m+=1
            if m-j>=5:runs.append((j*.01,m*.01))
            j=m
        j+=1
    segs=[[]]
    for n,w in enumerate(W):
        segs[-1].append(n)
        if w[-1] in'.,!?' and n<len(W)-1:segs.append([])
    tot=sum(g);cuts=[];acc=0;last=b
    for sg in segs[:-1]:
        gs=sum(g[n] for n in sg);p=last+(z-last)*gs/(tot-acc);acc+=gs;c=[u for u in runs if u[0]>last and abs((u[0]+u[1])/2-p)<.45]
        u=max(c,key=lambda u:u[1]-u[0]-abs((u[0]+u[1])/2-p)*.3) if c else (p,p);cuts.append(u);last=u[1]
    st=[b]+[u[1] for u in cuts];en=[u[0] for u in cuts]+[z];t=[]
    for sg,x0,x1 in zip(segs,st,en):
        G=sum(g[n] for n in sg);c=0
        for n in sg:t.append(round(float(x0+(x1-x0)*c/G),2));c+=g[n]
    assert t==sorted(t) and len(t)==len(W) and t[-1]<len(x)/SR,(line,t);return t
# 미아가 주인공일 때의 대본은 hero.js 가 만든다. 줄: [에피소드, 줄, 누가, 영어, 목소리 번호(0 = 토니)]
DUMP="""const fs=require('fs'),vm=require('vm');let s=['data','art','more','more2','more3','g2','grammars','grammar-talk','room','hero'].map(f=>fs.readFileSync(f+'.js','utf8')).join('\\n');
s+=`;const O=EP.map(x=>x.lines);setHero(1);const L=[];EP.forEach((x,e)=>x.lines.forEach((l,i)=>{const p=l[0]?WHO[e]===1?0:WHO[e]:1;if(!l[0]||!p||l[1]!==O[e][i][1])L.push([e,i,l[0],l[1],p])}));out(JSON.stringify({lines:L,room:ROOM.map(i=>[i.id,i.s])}))`;vm.runInNewContext(s,{out:t=>process.stdout.write(t)})"""
def make(job):
    name,rows=job;init(1);out=[];ix={};pos=0
    for key,text,v in rows:
        for slow in ([False] if name=='mroom' else [False,True]):
            a=synth(text,v,.7 if slow else 1.)[0];n=len(a)/SR
            ix[key+('s' if slow else '')]=[round(pos/SR,3),round(n,3)]+([] if name=='mroom' else [times(a,text)]);out+=[a,np.zeros(SR//4)];pos+=len(a)+SR//4
    b=io.BytesIO();sf.write(b,np.concatenate(out).astype('f'),SR,format='WAV')
    subprocess.run(['ffmpeg','-v','error','-y','-i','-','-b:a','48k',f'{ROOT}/voice/{name}.mp3'],input=b.getvalue(),check=True)
    json.dump(ix,open(f'{ROOT}/voice/{name}.json','w'));return f'{name} {len(ix)} {pos/SR:.0f}s'
if __name__=='__main__':
    if not os.path.exists(K+'/b.onnx'):split()
    D=json.loads(subprocess.run(['node','-e',DUMP],cwd=ROOT,capture_output=True,check=True,text=True).stdout);jobs={}
    who=lambda p:V[p] if p else J
    for e,i,w,t,p in D['lines']:jobs.setdefault(f'm{e//6+1}',[]).append((f'{e}-{i}',t,who(p)))
    jobs['mroom']=[(k,t,V[1]) for k,t in D['room']];pick=['m'+x for x in sys.argv[2:]] or list(jobs)
    with ProcessPoolExecutor(os.cpu_count()) as ex:
        for r in ex.map(make,[(n,jobs[n]) for n in pick]):print(r,flush=True)
