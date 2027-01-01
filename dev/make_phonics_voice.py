# 파닉스 소리책의 목소리를 만든다: voice/phonics.mp3, voice/phonics.json
# 소리 이름: 낱소리 a b k …(phonics.js 의 SOUNDS), 글자 이름 nA, 낱말 w-cat, 천천히 읽는 낱말 z-cat
# 준비: pip install kokoro-onnx onnx scipy soundfile, ffmpeg. 모델 폴더에 kokoro-v1.0.onnx 와 voices-v1.0.bin
#   (https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0)
# 사용: python dev/make_phonics_voice.py <모델 폴더>
# 모델은 낱소리만 시키면 엉뚱한 소리를 붙인다. 그래서 "say: bus." 처럼 말하게 하고 필요한 곳만 잘라 쓴다
# CUT 의 시각은 af_sarah 목소리의 소리 그림(스펙트로그램)을 보고 잡은 것이라, 목소리나 빠르기를 바꾸면 다시 잡아야 한다
import sys,os,io,json,subprocess,numpy as np,onnxruntime as o,soundfile as sf
from scipy.signal import butter,sosfiltfilt
from kokoro_onnx.tokenizer import Tokenizer
K=sys.argv[1];ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));SR=24000;T=Tokenizer()
# 여러 목소리를 재 보니 af_sarah 가 bed, bad, bud 의 모음을 가장 또렷하게 나눠 읽었다
VO=np.load(K+'/voices-v1.0.bin')['af_sarah'];D_='/encoder/Clip_output_0'
if not os.path.exists(K+'/len.onnx'):   # 소리마다의 길이도 내놓게 한다 (한 번만)
    import onnx;m=onnx.load(K+'/kokoro-v1.0.onnx');m.graph.output.extend([onnx.helper.make_tensor_value_info(D_,onnx.TensorProto.FLOAT,None)]);onnx.save(m,K+'/len.onnx')
_o=o.SessionOptions();_o.intra_op_num_threads=1;M=o.InferenceSession(K+'/len.onnx',_o,providers=['CPUExecutionProvider'])
# 소리: (말할 낱말, 빠르기, 시작, 끝, 들어올 때, 나갈 때, 길게 이을 길이)
CUT=dict(a=('ˈæd',.35,.17,.55,.02,.1,0),e=('ˈɛd',.35,.16,.5,.02,.1,0),u=('ˈʌd',.35,.16,.5,.02,.1,0),A=('ˈA',.6,0,9,.001,.01,0),
 s=('sˈʌn',.35,.02,.17,.04,.1,.4),n=('sˈʌn',.35,.66,.78,.03,.1,.4),l=('lˈɛt',.35,.02,.11,.03,.1,.4),
 k=('kˈæt',.6,0,.088,.001,.03,0),t=('tˈɛn',.6,0,.085,.001,.03,0),p=('pˈɛt',.6,0,.078,.001,.03,0),b=('bˈʌs',.6,None,.12,.003,.075,0),d=('dˈɛd',.6,0,.13,.001,.075,0),
 ks=('ˈæks',.6,.415,.62,.003,.05,0),ul=('ˈæpəl',.5,-.32,9,.02,.06,0))
CUT.update(i=('ˈɪd',.35,.05,.38,.02,.1,0),o=('ˈɑd',.35,.17,.58,.02,.1,0),f=('ˈɪf',.4,.46,.68,.04,.1,.35),g=('ɡˈʌm',.6,0,.13,.001,.075,0),h=('hˈæt',.4,0,.07,.01,.05,0),
 j=('ʤˈʌmp',.6,0,.14,.001,.06,0),m=('sˈʌm',.35,.66,.76,.03,.1,.4),kw=('kwˈɪz',.6,0,.18,.001,.07,0),r=('ɹˈʌn',.35,.01,.1,.03,.1,.35),v=('vˈæn',.35,.01,.09,.03,.1,.35),
 w=('wˈʌn',.5,.02,.2,.02,.09,0),y=('jˈʌŋ',.5,.03,.2,.02,.08,0),z=('zˈu',.35,.09,.17,.03,.1,.4),
 E=('ˈi',.5,.03,.32,.01,.08,0),I=('ˈI',.5,.02,.46,.01,.06,0),O=('ˈO',.5,.03,.42,.01,.06,0),U=('ˈu',.5,0,.36,.01,.06,0),yU=('jˈu',.5,0,.5,.01,.06,0),
 oi=('ˈY',.5,0,9,.001,.05,0),ow=('ˈW',.5,0,9,.001,.05,0),aw=('ˈɔ',.5,.01,.32,.01,.08,0),oo=('bˈʊd',.35,.2,.5,.02,.1,0),ar=('ˈɑɹ',.5,0,9,.001,.05,0),
 or_=('ˈɔɹ',.5,.01,9,.001,.05,0),er=('ˈɜɹ',.5,.02,9,.01,.05,0),uh=('ˈʌd',.35,.2,.38,.03,.08,0),
 sh=('ʃˈɑp',.35,.02,.24,.04,.1,.4),ch=('ʧˈʌk',.6,0,.12,.001,.03,0),th=('tˈuθ',.4,.48,.7,.05,.1,.35),ng=('sˈɪŋ',.5,.48,.58,.03,.1,.4))
CUT['or']=CUT.pop('or_')
NAME=dict(nA='ˈA',nB='bˈi',nC='sˈi',nD='dˈi',nE='ˈi',nF='ˈɛf',nG='ʤˈi',nH='ˈAʧ',nI='ˈI',nJ='ʤˈA',nK='kˈA',nL='ˈɛl',nM='ˈɛm',nN='ˈɛn',nO='ˈO',nP='pˈi',nQ='kjˈu',nR='ˈɑɹ',nS='ˈɛs',nT='tˈi',nU='jˈu',nV='vˈi',nW='dˈʌbəljˌu',nX='ˈɛks',nY='wˈI',nZ='zˈi')
# 낱말은 phonics.js 에서 가져와, 나눈 소리 그대로 읽힌다. 첫 모음에 힘을 준다
IPA=dict(a='æ',e='ɛ',i='ɪ',o='ɑ',u='ʌ',uh='ə',A='A',E='i',I='I',O='O',U='u',yU='ju',oi='Y',ow='W',aw='ɔ',oo='ʊ',ar='ɑɹ',er='ɜɹ',g='ɡ',j='ʤ',kw='kw',ks='ks',r='ɹ',y='j',ul='əl',ng='ŋ',sh='ʃ',ch='ʧ',th='θ',dh='ð');IPA['or']='ɔɹ'
VOWEL={'a','e','i','o','u','A','E','I','O','U','yU','oi','ow','aw','oo','ar','or','er'}
WORD={w:[x for x in p] for w,p in json.loads(subprocess.run(['node',ROOT+'/dev/check-phonics.js','--dump'],capture_output=True,check=True).stdout).items()}
WORD.update(cap=['k','a','p'],kit=['k','i','t'],hop=['h','o','p'],hope=['h','O','p'],cub=['k','u','b'])   # 끝에 e 를 붙이는 짝
def ipa(p):
    o_='';hit=False
    for x in p:
        q=IPA.get(x,x)
        if x in VOWEL and not hit:hit=True;q=('j' if x=='yU' else '')+'ˈ'+(q[1:] if x=='yU' else q)
        elif x=='er':q='əɹ'
        o_+=q
    return o_
WORD={w:ipa(p) for w,p in WORD.items()}
LOUD=dict(k=.085,t=.085,p=.075,s=.075,ks=.075,f=.05,th=.05,h=.06,sh=.08,ch=.085)   # 바람 소리는 목소리(.13)보다 작게
def rms(x):return np.sqrt(np.convolve(x**2,np.ones(240)/240,'same'))
def trim(x,th):e=np.where(rms(x)>th)[0];return x[max(0,e[0]-240):e[-1]+480]
def fade(x,i,o_):
    x=x.copy();i=int(i*SR);o_=int(o_*SR);x[:i]*=np.linspace(0,1,i);x[-o_:]*=np.cos(np.linspace(0,np.pi/2,o_));return x
def after(ph,sp,lead):   # lead 를 먼저 말하게 하고 그 뒤의 낱말만 떼어 낸다
    s=lead+ph+'.';tk=T.tokenize(s);assert len(tk)==len(s),s
    a,d=M.run(['audio',D_],{'tokens':np.array([[0,*tk,0]]),'style':VO[len(tk)].astype('f'),'speed':np.array([sp],'f')})
    a=a.ravel();t=np.concatenate([[0],np.cumsum(d.ravel())])*600;q=rms(a)<.006;j=int(t[3]);z=int(t[len(lead)+(3 if ph[0]!='ˈ' else 2)]);best=(0,0)
    while j<z:   # 둘 사이의 가장 긴 조용한 곳. 낱말 속 막힌 곳(k, p 앞)은 그보다 뒤라서 보지 않는다
        if q[j]:
            m=j
            while m<len(q) and q[m]:m+=1
            best=max(best,(m-j,m));j=m
        j+=1
    assert best[0]>SR*.04,(s,best);return trim(a[best[1]-60:],.005)
def whole(ph,sp):   # 낱말 하나를 깨끗하게. look 뒤에서 떼고, 앞에 남은 look 의 k 를 버린다
    x=after(ph,sp,'lˈʊk. ')
    c=ph.lstrip('ˈ')[0];band=(3000,'high') if c in 'sʃʤʧ' else ([90,350],'band') if c in 'nmlɹwjbvzdɡ' else None
    if band:h=rms(sosfiltfilt(butter(4,band[0],band[1],fs=SR,output='sos'),x));h[:int(.03*SR)]=0;return trim(fade(x[max(0,int(np.argmax(h>.35*h.max()))-240):],.01,.02),.008)
    q=rms(x)<.02;i=0
    while i<len(x)*.35:
        if q[i]:
            m=i
            while q[m]:m+=1
            if m-i>SR*.02:x=x[m-200:];break
            i=m
        i+=1
    return trim(x,.008)
def extend(x,L):   # 고른 소리를 겹쳐 이어 길게. 울림이 맞는 자리를 찾아 잇는다
    n=int(L*SR);y=x.copy();w=int(.03*SR);k=np.linspace(0,1,w)
    while len(y)<n:
        s=x[int(.02*SR):];r=max(range(0,min(len(s)-w-1,400),2),key=lambda q:np.dot(y[-w:],s[q:q+w])/(np.linalg.norm(s[q:q+w])+1e-6));s=s[r:]
        y=np.concatenate([y[:-w],y[-w:]*(1-k)+s[:w]*k,s[w:]])
    return y[:n]
def slow(x):   # 높이는 그대로 두고 두 배로 늘인다
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-af','atempo=0.5','-f','f32le','-'],input=x.astype('f').tobytes(),capture_output=True,check=True).stdout;return np.frombuffer(r,'f').astype(float)
def sound(ph,sp,a,b,i,u,L):
    x=after(ph,sp,'sˈA: ')
    if a is None:e=rms(x);j=max(0,int(np.argmax(e>.35*e.max()))-360);x=x[j:j+360+int(b*SR)]   # 터지는 때부터
    else:x=x[int(a*SR):int(b*SR)]
    return fade(extend(x,L) if L else x,i,u)
from concurrent.futures import ThreadPoolExecutor
USED={}
def clean(a):   # 앞말과 낱말 사이가 잘 떨어지는 앞말과 빠르기를 찾아 쓴다. k 로 끝나는 look 은 마지막 수단이다
    n=sum(c not in 'ˈˌ' for c in a[0])
    for sp in(a[1],a[1]*.85):
        for lead in['sˈA: ','nˈO: ','nˈO. ','hˈI! ','sˈA; ','bˈI. ']:
            try:x=after(a[0],sp,lead)
            except AssertionError:continue
            if len(x)<(.09*n+.08)*SR:continue   # 낱말 속 막힌 곳에서 잘린 것
            USED[a[0]]=lead+str(sp);return trim(x,.005 if a[0][0] in 'fθhs' else .008)
    USED[a[0]]='look';return whole(*a)
with ThreadPoolExecutor(4) as ex:
    O=dict(zip(CUT,ex.map(lambda c:sound(*c),CUT.values())));O.update(zip(NAME,ex.map(clean,[(p,.75) for p in NAME.values()])));W=dict(zip(WORD,ex.map(clean,[(p,.7) for p in WORD.values()])))
# 유성 th: v 의 낮은 울림에 th 의 바람을 얹는다 (모델이 낸 것은 울림이 거의 없었다)
lo=sosfiltfilt(butter(3,700,'low',fs=SR,output='sos'),O['v']);n_=min(len(lo),len(O['th']));nrm=lambda x:x/np.sqrt(np.mean(x**2));O['dh']=fade(nrm(lo[:n_])+.15*nrm(O['th'][:n_]),.03,.08)
for k,x in W.items():O['w-'+k]=x;O['z-'+k]=slow(x)
if len(sys.argv)>2:np.savez(sys.argv[2],**O);json.dump([WORD,USED],open(sys.argv[2]+'.json','w'))   # 살펴보기용
seg=[np.zeros(SR//4)];pos=SR//4;ix={}
for k,x in O.items():
    x=np.clip(x*LOUD.get(k,.13)/np.sqrt(np.mean(np.sort(x**2)[len(x)//4:])),-.95,.95);ix[k]=[round(pos/SR,3),round(len(x)/SR,3)];seg+=[x,np.zeros(SR//4)];pos+=len(x)+SR//4
b=io.BytesIO();sf.write(b,np.concatenate(seg),SR,format='WAV')
subprocess.run(['ffmpeg','-v','error','-y','-i','-','-b:a','64k',ROOT+'/voice/phonics.mp3'],input=b.getvalue(),check=True);json.dump(ix,open(ROOT+'/voice/phonics.json','w'));print(len(ix),'개',round(pos/SR),'초')
