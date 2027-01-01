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
M=o.InferenceSession(K+'/len.onnx',providers=['CPUExecutionProvider'])
# 소리: (말할 낱말, 빠르기, 시작, 끝, 들어올 때, 나갈 때, 길게 이을 길이)
CUT=dict(a=('ˈæd',.35,.17,.55,.02,.1,0),e=('ˈɛd',.35,.16,.5,.02,.1,0),u=('ˈʌd',.35,.16,.5,.02,.1,0),A=('ˈA',.6,0,9,.001,.01,0),
 s=('sˈʌn',.35,.02,.17,.04,.1,.4),n=('sˈʌn',.35,.66,.78,.03,.1,.4),l=('lˈɛt',.35,.02,.11,.03,.1,.4),
 k=('kˈæt',.6,0,.088,.001,.03,0),t=('tˈɛn',.6,0,.085,.001,.03,0),p=('pˈɛt',.6,0,.078,.001,.03,0),b=('bˈʌs',.6,None,.12,.003,.075,0),d=('dˈɛd',.6,0,.13,.001,.075,0),
 ks=('ˈæks',.6,.415,.62,.003,.05,0),ul=('ˈæpəl',.5,-.32,9,.02,.06,0))
NAME=dict(nA='ˈA',nB='bˈi',nC='sˈi')
WORD=dict(ant='ˈænt',apple='ˈæpəl',ax='ˈæks',bed='bˈɛd',bus='bˈʌs',bell='bˈɛl',cat='kˈæt',cup='kˈʌp',cake='kˈAk')
LOUD=dict(k=.085,t=.085,p=.075,s=.075,ks=.075)   # 바람 소리는 목소리(.13)보다 작게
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
    if ph[0]=='s':h=rms(sosfiltfilt(butter(4,5000,'high',fs=SR,output='sos'),x));return trim(fade(x[int(np.argmax(h>.3*h.max())):],.02,.02),.008)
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
O={k:sound(*c) for k,c in CUT.items()}
for k,p in NAME.items():O[k]=whole(p,.75)
for k,p in WORD.items():O['w-'+k]=whole(p,.7);O['z-'+k]=slow(O['w-'+k])
seg=[np.zeros(SR//4)];pos=SR//4;ix={}
for k,x in O.items():
    x=np.clip(x*LOUD.get(k,.13)/np.sqrt(np.mean(np.sort(x**2)[len(x)//4:])),-.95,.95);ix[k]=[round(pos/SR,3),round(len(x)/SR,3)];seg+=[x,np.zeros(SR//4)];pos+=len(x)+SR//4
b=io.BytesIO();sf.write(b,np.concatenate(seg),SR,format='WAV')
subprocess.run(['ffmpeg','-v','error','-y','-i','-','-b:a','64k',ROOT+'/voice/phonics.mp3'],input=b.getvalue(),check=True);json.dump(ix,open(ROOT+'/voice/phonics.json','w'));print(len(ix),'개',round(pos/SR),'초')
