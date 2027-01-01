// 파닉스 소리책. 칸(PH_GROUPS) → 글자나 글자 짝(PHONICS) → 낱말 → 소리 덩어리. 소리는 voice/phonics.mp3 (만드는 법: dev/make_phonics_voice.py)
// 새 낱말을 넣으려면: PHONICS 에 적고, 목소리를 다시 만들고, node dev/check-phonics.js 로 그림과 소리가 다 있는지 본다
// SOUNDS[소리] = [종류(v 모음, c 자음, q 소리 없음), 한글 힌트, 한 줄 설명]
const SOUNDS={
  a:['v','애','입을 크게 벌리고 “애”.'],e:['v','에','입을 조금만 벌리고 짧게 “에”. a보다 입이 작아요.'],i:['v','이','입에 힘을 빼고 짧게 “이”. “에”에 조금 가까워요.'],o:['v','아','입을 크게 벌리고 “아”.'],u:['v','어','입에 힘을 빼고 짧게 “어”.'],
  uh:['v','어','힘을 쭉 빼고 아주 약하게 “어”.'],
  A:['v','에이','“에”에서 “이”로 미끄러지듯 “에이”.'],E:['v','이-','입을 옆으로 벌리고 길게 “이-”.'],I:['v','아이','“아”에서 “이”로 미끄러지듯 “아이”.'],O:['v','오우','“오”에서 입술을 더 모아 “오우”.'],U:['v','우-','입술을 쭉 내밀고 길게 “우-”.'],yU:['v','유-','입술을 내밀며 길게 “유-”.'],
  oi:['v','오이','“오”를 길게, “이”는 짧게 “오이”.'],ow:['v','아우','입을 크게 벌렸다가 모으며 “아우”.'],aw:['v','오','턱을 내리고 입을 둥글게 “오”. “아”에 가까워요.'],oo:['v','우','입술에 힘을 빼고 짧게 “우”.'],
  ar:['v','아r','“아” 하다가 혀를 뒤로 당겨요.'],or:['v','오r','“오” 하다가 혀를 뒤로 당겨요.'],er:['v','어r','“어” 하면서 혀를 뒤로 당겨요.'],
  b:['c','ㅂ','입술을 꼭 붙였다가 터뜨려요. 목이 떨려요.'],p:['c','ㅍ','입술을 붙였다가 떼요. 바람만 나와요.'],m:['c','ㅁ','입술을 붙이고 코로 “음-”.'],
  d:['c','ㄷ','혀끝을 윗니 뒤에 댔다가 떼요. 목이 떨려요.'],t:['c','ㅌ','혀끝을 윗니 뒤에 댔다가 떼요. 바람만 나와요.'],n:['c','ㄴ','혀끝을 윗니 뒤에 대고 코로 “은-”.'],l:['c','ㄹ','혀끝을 윗니 뒤에 대고 “을-”.'],
  g:['c','ㄱ','혀 뒤쪽을 입천장에 붙였다가 떼요. 목이 떨려요.'],k:['c','ㅋ','혀 뒤쪽을 입천장에 붙였다가 떼요. 바람만 나와요.'],ng:['c','ㅇ','혀 뒤쪽을 입천장에 붙이고 코로 “응-”.'],
  f:['c','f','윗니를 아랫입술에 살짝 대고 바람을 불어요. ㅍ과 달라요.'],v:['c','v','윗니를 아랫입술에 살짝 대고 “브-”. 목이 떨려요. ㅂ과 달라요.'],
  th:['c','th','혀끝을 이 사이로 살짝 내밀고 바람을 불어요. ㅅ과 달라요.'],dh:['c','th','혀끝을 이 사이로 살짝 내밀고 목을 떨어요. ㄷ과 달라요.'],
  s:['c','ㅅ','이를 가까이 하고 바람을 “스-”. 목은 안 떨려요.'],z:['c','z','s와 입 모양은 같고 목을 떨어요. 벌이 “즈-” 하는 소리예요.'],
  sh:['c','쉬','입술을 내밀고 조용히 하라고 할 때처럼 “쉬-”.'],ch:['c','ㅊ','입술을 내밀고 “취” 하며 터뜨려요. 바람만 나와요.'],j:['c','ㅈ','입술을 내밀고 “쥐” 하며 터뜨려요. 목이 떨려요.'],
  h:['c','ㅎ','유리창에 입김을 불듯이 “흐”.'],r:['c','r','혀를 어디에도 대지 않고 입술을 둥글게 “(우)르”.'],w:['c','우','입술을 동그랗게 모았다가 벌려요.'],y:['c','이','“이” 하다가 다음 소리로 재빨리 넘어가요.'],
  kw:['c','쿠','q는 늘 u와 같이 다녀요. “ㅋ”와 “우”를 붙여요.'],ks:['c','ㅋㅅ','x는 두 소리를 붙여서 “ㅋ스”.'],ul:['c','을','끝에 오는 le는 “을” 하고 소리 나요.'],
  _:['q','쉿!','이 글자는 쉿! 소리가 안 나요.']
};
// 낱말: '영어|뜻|글자:소리 글자:소리 …'. 글자와 소리가 같으면 글자만. 소리 _ 는 안 나는 글자
// mouth: 입 모양(둘이면 첫째에서 둘째로 움직인다). pair: 끝에 e 가 붙어 바뀌는 두 낱말. head: 낱말 목록 제목
const PH_GROUPS=[['abc','ABC',[['','ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')]]],['short','단모음',[['짧게 톡 끊어서 말해요',['A','E','I','O','U']]]],['long','장모음',[['글자가 제 이름을 길게 말해요',['a_e','ai','ee','ea','i_e','igh','o_e','oa','ow1','u_e']]]],['diph','이중모음',[['한 소리에서 다른 소리로 미끄러져요',['oi','ou','ow']],['다른 모음 짝꿍',['aw','oo1','oo2']]]],['r','r 모음',[['모음 뒤에 r이 붙으면 소리가 바뀌어요',['ar','or','er','ir']]]],['cons','짝꿍 자음',[['두 글자가 모여 소리 하나를 내요',['sh','ch','th1','th2','ph','wh','ck','ng']]]]];
// 모음 글자는 ABC 와 단모음 두 칸에 있어서, 들어온 칸(at.g)을 먼저 본다
const phGroup=at=>{const has=g=>g[2].some(x=>x[1].includes(at.l)),g=PH_GROUPS.find(g=>g[0]===at.g);return g&&(!PHONICS[at.l]||has(g))?g:PH_GROUPS.find(has)||PH_GROUPS[0]};
const PHONICS=(()=>{const D={
  A:['에이','a','wide',['입을 크게 벌려요.','턱을 아래로 쭉 내리고 “애”!'],'bed의 “에”보다 입을 더 크게 벌려요.',['ant|개미|a n t','apple|사과|a pp:p le:ul','ax|도끼|a x:ks']],
  B:['비','b','shut',['입술을 꼭 붙여요.','터뜨리며 짧게 “브”! 목에 손을 대면 떨려요.'],'“으”를 길게 붙이지 않아요. “브으” 말고 짧게!',['bed|침대|b e d','bus|버스|b u s','bell|종|b e ll:l']],
  C:['씨','k','back',['혀 뒤쪽을 입천장에 붙여요.','떼면서 바람만 “크”! 목은 안 떨려요.'],'이름은 “씨”지만 여기서는 “크” 소리예요.',['cat|고양이|c:k a t','cup|컵|c:k u p','cake|케이크|c:k a:A k e:_']],
  D:['디','d','tip',['혀끝을 윗니 뒤에 대요.','떼면서 짧게 “드”! 목이 떨려요.'],'“으”를 길게 붙이지 않아요.',['dog|개|d o g','duck|오리|d u ck:k','drum|북|d r u m']],
  E:['이','e','mid',['입을 조금만 벌려요.','힘을 빼고 짧게 “에”!'],'a의 “애”보다 입이 작아요.',['egg|달걀|e gg:g','nest|둥지|n e s t','tent|텐트|t e n t'],'E 소리가 나는 낱말'],
  F:['에프','f','lip',['윗니를 아랫입술에 살짝 대요.','그대로 바람을 “프-” 불어요.'],'두 입술을 붙이면 p가 돼요. ㅍ과 달라요.',['fish|물고기|f i sh','fox|여우|f o x:ks','frog|개구리|f r o g']],
  G:['쥐','g','back',['혀 뒤쪽을 입천장에 붙여요.','떼면서 짧게 “그”! 목이 떨려요.'],'이름은 “쥐”지만 여기서는 “그” 소리예요.',['gum|껌|g u m','gift|선물|g i f t','goat|염소|g oa:O t']],
  H:['에이치','h','mid',['입을 벌리고 힘을 빼요.','유리창에 입김을 불듯이 “흐”!'],'목은 안 떨려요. 바람만 나와요.',['hat|모자|h a t','hen|암탉|h e n','hippo|하마|h i pp:p o:O']],
  I:['아이','i','mid',['입에 힘을 빼요.','짧게 “이”! “에”에 조금 가까워요.'],'길게 끌면 다른 소리가 돼요. 짧게!',['pig|돼지|p i g','milk|우유|m i l k','igloo|이글루|i g l oo:U'],'I 소리가 나는 낱말'],
  J:['제이','j','push',['입술을 앞으로 내밀어요.','“쥐” 하며 짧게 터뜨려요. 목이 떨려요.'],'z와 달라요. j는 입술을 내밀어요.',['jam|잼|j a m','jet|제트기|j e t','jug|물병|j u g']],
  K:['케이','k','back',['혀 뒤쪽을 입천장에 붙여요.','떼면서 바람만 “크”!'],'c와 소리가 똑같아요.',['key|열쇠|k ey:E','kite|연|k i:I t e:_','king|왕|k i ng']],
  L:['엘','l','tip',['혀끝을 윗니 뒤에 꼭 대요.','댄 채로 “(을)르”!'],'r은 혀를 대지 않아요. l은 꼭 대요.',['log|통나무|l o g','lamp|램프|l a m p','lemon|레몬|l e m o:uh n']],
  M:['엠','m','shut',['입술을 꼭 붙여요.','코로 소리를 내며 “음-”!'],'입술을 떼지 않고 길게 낼 수 있어요.',['map|지도|m a p','mask|가면|m a s k','moon|달|m oo:U n']],
  N:['엔','n','tip',['혀끝을 윗니 뒤에 대요.','코로 소리를 내며 “은-”!'],'m은 입술을 붙이고, n은 혀끝을 대요.',['net|그물|n e t','nut|도토리|n u t','nest|둥지|n e s t']],
  O:['오우','o','wide',['입을 크게 벌려요.','입술을 동그랗게 하지 말고 “아”!'],'한글 “오”가 아니에요. “아”에 가까워요.',['box|상자|b o x:ks','sock|양말|s o ck:k','frog|개구리|f r o g'],'O 소리가 나는 낱말'],
  P:['피','p','shut',['입술을 꼭 붙여요.','떼면서 바람만 “프”! 손바닥에 바람이 느껴져요.'],'b와 입 모양이 같아요. p는 목이 안 떨려요.',['pig|돼지|p i g','pen|펜|p e n','pan|프라이팬|p a n']],
  Q:['큐','kw','back>round',['“크” 하고 바로 입술을 모아요.','붙여서 “쿠”!'],'q는 늘 u와 같이 다녀요.',['queen|여왕|qu:kw ee:E n','quiz|퀴즈|qu:kw i z','quack|꽥꽥|qu:kw a ck:k']],
  R:['아r','r','round',['입술을 둥글게 모아요.','혀를 어디에도 대지 않고 “(우)르”!'],'혀가 입천장에 닿으면 l이 돼요.',['rug|깔개|r u g','rabbit|토끼|r a bb:b i t','robot|로봇|r o:O b o t']],
  S:['에스','s','teeth',['이를 가까이 모아요.','사이로 바람을 “스-” 내보내요.'],'목은 안 떨려요. 뱀 소리예요.',['sun|해|s u n','sock|양말|s o ck:k','sled|썰매|s l e d']],
  T:['티','t','tip',['혀끝을 윗니 뒤에 대요.','떼면서 바람만 “트”!'],'“으”를 길게 붙이지 않아요.',['tent|텐트|t e n t','taxi|택시|t a x:ks i:E','tree|나무|t r ee:E']],
  U:['유','u','mid',['입에 힘을 빼고 조금 벌려요.','짧게 “어”!'],'한글 “우”가 아니에요.',['cup|컵|c:k u p','sun|해|s u n','truck|트럭|t r u ck:k'],'U 소리가 나는 낱말'],
  V:['비','v','lip',['윗니를 아랫입술에 살짝 대요.','그대로 목을 떨며 “브-”!'],'두 입술을 붙이면 b가 돼요.',['van|승합차|v a n','vest|조끼|v e s t','vase|꽃병|v a:A s e:_']],
  W:['더블유','w','round>mid',['입술을 동그랗게 모아요.','“우” 하다가 얼른 벌려요.'],'입술을 꼭 모았다가 시작해요.',['web|거미줄|w e b','wig|가발|w i g','window|창문|w i n d ow:O']],
  X:['엑스','ks','back>teeth',['“크” 하고 바로 “스”!','두 소리를 붙여요.'],'x는 낱말 끝에 자주 와요.',['box|상자|b o x:ks','fox|여우|f o x:ks','ax|도끼|a x:ks'],'X로 끝나는 낱말'],
  Y:['와이','y','smile>mid',['“이” 하고 시작해요.','다음 소리로 재빨리 넘어가요.'],'yes는 “이에스”를 붙여 읽는 느낌이에요.',['yes|네, 맞아요|y e s','yarn|털실|y ar n','yoyo|요요|y o:O y o:O']],
  Z:['지','z','teeth',['이를 가까이 모아요.','s처럼 하면서 목을 떨어요. “즈-”!'],'j와 달라요. 벌이 나는 소리예요.',['zebra|얼룩말|z e:E b r a:uh','zigzag|지그재그|z i g z a g','zoo|동물원|z oo:U']],
  a_e:['a_e','A','mid>smile',['끝에 e가 오면 a가 제 이름을 말해요.','“에이”!'],'끝의 e는 소리가 안 나요.',['cake|케이크|c:k a:A k e:_','snake|뱀|s n a:A k e:_','cape|망토|c:k a:A p e:_'],,['cap','cape']],
  ai:['ai · ay','A','mid>smile',['ai와 ay는 둘 다 “에이”예요.'],'ai는 가운데에, ay는 주로 끝에 와요.',['train|기차|t r ai:A n','snail|달팽이|s n ai:A l','crayon|크레용|c:k r ay:A o:uh n']],
  ee:['ee','E','smile',['입을 옆으로 쭉 벌려요.','길게 “이-”!'],'i의 짧은 “이”보다 길고 힘이 있어요.',['bee|꿀벌|b ee:E','tree|나무|t r ee:E','cheese|치즈|ch ee:E s:z e:_']],
  ea:['ea','E','smile',['ea도 ee처럼 길게 “이-”!'],'ea는 가끔 “에”로도 읽어요. (feather)',['seal|물개|s ea:E l','leaf|나뭇잎|l ea:E f','tea|차|t ea:E']],
  i_e:['i_e','I','wide>smile',['끝에 e가 오면 i가 제 이름을 말해요.','“아이”!'],'끝의 e는 소리가 안 나요.',['bike|자전거|b i:I k e:_','kite|연|k i:I t e:_','dice|주사위|d i:I c:s e:_'],,['kit','kite']],
  igh:['igh · y','I','wide>smile',['igh는 세 글자가 “아이” 하나예요.','짧은 낱말 끝의 y도 “아이”예요.'],'gh는 소리가 안 나요.',['light|신호등 불빛|l igh:I t','night|밤|n igh:I t','fly|날다|f l y:I']],
  o_e:['o_e','O','mid>round',['끝에 e가 오면 o가 제 이름을 말해요.','“오우”!'],'끝의 e는 소리가 안 나요.',['bone|뼈|b o:O n e:_','globe|지구본|g l o:O b e:_','rope|줄|r o:O p e:_'],,['hop','hope']],
  oa:['oa','O','mid>round',['두 글자가 모여 “오우”!'],'“오아”라고 읽지 않아요.',['boat|배|b oa:O t','goat|염소|g oa:O t','coat|외투|c:k oa:O t']],
  ow1:['ow','O','mid>round',['ow가 “오우” 소리를 낼 때예요.'],'ow는 “아우”로도 읽어요. (cow)',['snow|눈|s n ow:O','window|창문|w i n d ow:O','rainbow|무지개|r ai:A n b ow:O']],
  u_e:['u_e','yU','round',['끝에 e가 오면 u가 “유-” 또는 “우-”가 돼요.'],'cube는 “유-”, tube는 “우-”예요.',['cube|정육면체|c:k u:yU b e:_','tube|튜브|t u:U b e:_','flute|플루트|f l u:U t e:_'],,['cub','cube']],
  oi:['oi · oy','oi','round>smile',['입술을 둥글게 “오” 하고 시작해요.','재빨리 “이”로 넘어가요.'],'oi는 가운데에, oy는 끝에 와요.',['coin|동전|c:k oi n','toy|장난감|t oy:oi','boy|남자아이|b oy:oi']],
  ou:['ou','ow','wide>round',['입을 크게 벌려 “아” 하고 시작해요.','입술을 모으며 “우”!'],'“오우”가 아니라 “아우”예요.',['cloud|구름|c:k l ou:ow d','house|집|h ou:ow s e:_','mouse|생쥐|m ou:ow s e:_']],
  ow:['ow','ow','wide>round',['ou처럼 “아우”라고 읽어요.'],'ow는 “오우”로도 읽어요. (snow)',['cow|젖소|c:k ow','owl|부엉이|ow l','crown|왕관|c:k r ow n']],
  aw:['aw','aw','wide',['턱을 내리고 입을 조금 둥글게 해요.','길게 “오-”!'],'입술을 꽉 모으지 않아요. “아”에 가까워요.',['paw|동물 발|p aw','saw|톱|s aw','draw|그리다|d r aw']],
  oo1:['oo','U','round',['입술을 쭉 내밀어요.','길게 “우-”!'],'길게 끌어요.',['moon|달|m oo:U n','broom|빗자루|b r oo:U m','boots|장화|b oo:U t s']],
  oo2:['oo','oo','mid',['입술에 힘을 빼요.','짧게 “우”!'],'moon의 oo보다 짧아요.',['book|책|b oo k','foot|발|f oo t','cookie|쿠키|c:k oo k ie:E']],
  ar:['ar','ar','wide>round',['입을 크게 벌려 “아” 해요.','혀를 뒤로 당겨요.'],'혀끝은 어디에도 안 닿아요.',['car|자동차|c:k ar','star|별|s t ar','shark|상어|sh ar k']],
  or:['or','or','round',['입술을 둥글게 “오” 해요.','혀를 뒤로 당겨요.'],'혀끝은 어디에도 안 닿아요.',['corn|옥수수|c:k or n','horse|말|h or s e:_','fork|포크|f or k']],
  er:['er','er','mid>round',['“어” 하면서 혀를 뒤로 당겨요.'],'낱말 끝에 자주 와요.',['spider|거미|s p i:I d er','ladder|사다리|l a dd:d er','hamster|햄스터|h a m s t er']],
  ir:['ir · ur','er','mid>round',['ir과 ur도 er과 똑같이 “어r”!'],'세 가지 모두 소리가 같아요.',['bird|새|b ir:er d','girl|여자아이|g ir:er l','turtle|거북이|t ur:er t le:ul']],
  sh:['sh','sh','push',['입술을 앞으로 내밀어요.','조용히 하라고 할 때처럼 “쉬-”!'],'목은 안 떨려요.',['fish|물고기|f i sh','shell|조개껍데기|sh e ll:l','shark|상어|sh ar k']],
  ch:['ch','ch','push',['입술을 앞으로 내밀어요.','“취” 하며 터뜨려요. 바람만 나와요.'],'sh는 길게, ch는 짧게 끊어요.',['chest|보물 상자|ch e s t','cheese|치즈|ch ee:E s:z e:_','cherry|체리|ch e rr:r y:E']],
  th1:['th','th','tongue',['혀끝을 이 사이로 살짝 내밀어요.','그대로 바람을 불어요.'],'ㅅ이나 ㄸ가 아니에요. 혀가 보여야 해요!',['three|셋|th r ee:E','tooth|이|t oo:U th','bath|목욕|b a th']],
  th2:['th','dh','tongue',['혀끝을 이 사이로 살짝 내밀어요.','이번에는 목을 떨어요.'],'혀 모양은 three와 같고 목만 떨려요.',['mother|엄마|m o:u th:dh er','father|아빠|f a:o th:dh er','feather|깃털|f ea:e th:dh er']],
  ph:['ph','f','lip',['p와 h가 모이면 f 소리예요.','윗니를 아랫입술에 대고 바람을 불어요.'],'p 소리가 아니에요.',['phone|전화기|ph:f o:O n e:_','photo|사진|ph:f o:O t o:O','dolphin|돌고래|d o l ph:f i n']],
  wh:['wh','w','round>mid',['w처럼 입술을 모았다가 벌려요.'],'h는 거의 안 들려요.',['whale|고래|wh:w a:A l e:_','wheel|배의 키|wh:w ee:E l','whistle|호루라기|wh:w i s t:_ le:ul']],
  ck:['ck','k','back',['c와 k가 모여도 “크” 한 번이에요.'],'짧은 모음 뒤, 낱말 끝에 와요.',['duck|오리|d u ck:k','sock|양말|s o ck:k','truck|트럭|t r u ck:k']],
  ng:['ng','ng','back',['혀 뒤쪽을 입천장에 붙여요.','코로 소리를 내며 “응-”!'],'끝에 “그”를 붙이지 않아요.',['ring|반지|r i ng','king|왕|k i ng','sing|노래하다|s i ng']]};
  const MAGIC={A:'a가 “에이”',I:'i가 “아이”',O:'o가 “오우”',U:'u가 “우-”',yU:'u가 “유-”'};
  return Object.fromEntries(Object.entries(D).map(([id,[name,s,mouth,tips,watch,words,head,pair]])=>{const abc=id.length===1;return[id,{id,name,abc,show:abc?id+' '+id.toLowerCase():name,s,hint:abc?{b:'브',p:'프',m:'음',d:'드',t:'트',n:'은',l:'을',g:'그',k:'크',f:'프(f)',v:'브(v)',s:'스',z:'즈',j:'쥐',h:'흐',r:'(우)르',y:'이',ks:'크스'}[s]||SOUNDS[s][1]:SOUNDS[s][1],mouth,tips,watch,pair,head:head||(abc?id+'로 시작하는 낱말':name+'가 들어간 낱말'),
    words:words.map(w=>{const[en,ko,p]=w.split('|');let v='',v_='';return[en,ko,p.split(' ').map(q=>{const[g,x=g]=q.split(':');let note;
      if(x==='_'&&g==='e'&&MAGIC[v]&&/^[aiou]$/.test(v_))note=`끝에 온 e는 쉿! 소리가 안 나요. 대신 앞의 ${MAGIC[v]}가 돼요.`;
      else if(x==='_')note=`이 ${g}는 쉿! 소리가 안 나요.`;
      else if(/^([b-df-hj-np-tv-z])\1$/.test(g))note='글자가 두 개여도 소리는 한 번만 나요.';
      else if(g==='ck')note='c와 k가 모여 소리 하나예요. 바람만 “ㅋ”.';
      if(SOUNDS[x][0]==='v'){v=x;v_=g}return[g,x,note]})]})}]}))
})();
// 입 모양: 블록 얼굴의 아래쪽
const MOUTHS={
  wide:['크게 벌린 입','<rect x="54" y="28" width="92" height="96" rx="26" fill="#d9525f"/><rect x="63" y="37" width="74" height="78" rx="19" fill="#5e1722"/><path d="M68 42h64v11a5 5 0 0 1-5 5H73a5 5 0 0 1-5-5z" fill="#fff"/><path d="M68 104c0-14 14-20 32-20s32 6 32 20c-6 8-14 11-32 11s-26-3-32-11z" fill="#ff8792"/>'],
  mid:['조금 벌린 입','<rect x="54" y="46" width="92" height="58" rx="24" fill="#d9525f"/><rect x="63" y="55" width="74" height="40" rx="16" fill="#5e1722"/><path d="M69 57h62v7a5 5 0 0 1-5 5H74a5 5 0 0 1-5-5z" fill="#fff"/><path d="M72 90c4-9 14-12 28-12s24 3 28 12c-6 4-14 5-28 5s-22-1-28-5z" fill="#ff8792"/>'],
  smile:['옆으로 벌린 입','<path d="M34 56c20 10 112 10 132 0 6 22-20 46-66 46S28 78 34 56z" fill="#d9525f"/><path d="M46 68c24 6 84 6 108 0-4 14-24 24-54 24S50 82 46 68z" fill="#fff"/><path d="M48 79c24 4 80 4 104 0" stroke="#5e1722" stroke-width="4" fill="none"/>'],
  round:['동그랗게 모은 입술','<ellipse cx="100" cy="76" rx="35" ry="37" fill="#d9525f"/><ellipse cx="100" cy="76" rx="27" ry="29" fill="#e8707b"/><ellipse cx="100" cy="76" rx="15" ry="17" fill="#5e1722"/>'],
  push:['앞으로 내민 입술','<rect x="58" y="44" width="84" height="64" rx="28" fill="#d9525f"/><rect x="69" y="55" width="62" height="42" rx="15" fill="#5e1722"/><path d="M73 57h54v16H73zM73 79h54v16H73z" fill="#fff"/><path d="M152 62l16-7M155 76h19M152 90l16 7" stroke="#2f7de1" stroke-width="6" stroke-linecap="round"/>'],
  teeth:['가까이 모은 이','<rect x="46" y="48" width="108" height="56" rx="22" fill="#d9525f"/><rect x="55" y="56" width="90" height="40" rx="14" fill="#5e1722"/><path d="M58 58h84v16H58zM58 78h84v16H58z" fill="#fff"/><path d="M79 58v36M100 58v36M121 58v36" stroke="#cfd8e3" stroke-width="2.5"/>'],
  shut:['꼭 붙인 입술','<rect x="56" y="62" width="88" height="17" rx="8.5" fill="#d9525f"/><rect x="60" y="77" width="80" height="18" rx="9" fill="#e8707b"/><path d="M62 78h76" stroke="#8c2431" stroke-width="5" stroke-linecap="round"/>'],
  lip:['윗니를 댄 아랫입술','<rect x="56" y="50" width="88" height="18" rx="9" fill="#d9525f"/><path d="M62 62h76v8H62z" fill="#5e1722"/><path d="M66 62h68v19a4 4 0 0 1-4 4H70a4 4 0 0 1-4-4z" fill="#fff"/><path d="M89 62v22M111 62v22" stroke="#cfd8e3" stroke-width="2.5"/><rect x="54" y="80" width="92" height="22" rx="11" fill="#e8707b"/>'],
  tongue:['이 사이로 내민 혀','<rect x="48" y="44" width="104" height="62" rx="24" fill="#d9525f"/><rect x="57" y="53" width="86" height="44" rx="15" fill="#5e1722"/><path d="M60 55h80v14H60zM60 85h80v11H60z" fill="#fff"/><path d="M72 68h56v18c0 12-12 19-28 19s-28-7-28-19z" fill="#ff8792"/><path d="M100 74v18" stroke="#d9606e" stroke-width="4" stroke-linecap="round"/>'],
  tip:['윗니 뒤에 댄 혀끝','<rect x="52" y="36" width="96" height="78" rx="24" fill="#d9525f"/><rect x="61" y="45" width="78" height="60" rx="17" fill="#5e1722"/><path d="M78 102V72c0-10 9-16 22-16s22 6 22 16v30z" fill="#ff8792"/><path d="M66 47h68v10a5 5 0 0 1-5 5H71a5 5 0 0 1-5-5z" fill="#fff"/><path d="M100 92V72m-9 8 9-9 9 9" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'],
  back:['혀 뒤쪽이 올라간 입','<rect x="52" y="38" width="96" height="74" rx="24" fill="#d9525f"/><rect x="61" y="47" width="78" height="56" rx="17" fill="#5e1722"/><path d="M76 98V72c0-14 10-20 24-20s24 6 24 20v26z" fill="#d9606e"/><path d="M67 92c6-10 18-13 33-13s27 3 33 13c-6 8-16 11-33 11s-27-3-33-11z" fill="#ff8792"/><path d="M100 88V64m-10 9 10-10 10 10" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>']};
const mouthPic=m=>`<div class="phMouth">${m.split('>').map(k=>`<svg viewBox="0 0 200 150" role="img" aria-label="${MOUTHS[k][0]}"><rect x="8" y="-30" width="184" height="172" rx="20" fill="#ffd0a3"/><path d="M8 114v8a20 20 0 0 0 20 20h144a20 20 0 0 0 20-20v-8a20 20 0 0 1-20 20H28a20 20 0 0 1-20-20z" fill="#eeb482"/><rect x="90" y="4" width="20" height="13" rx="6" fill="#eeb482"/><circle cx="30" cy="48" r="13" fill="#ff8f8f88"/><circle cx="170" cy="48" r="13" fill="#ff8f8f88"/>${MOUTHS[k][1]}</svg>`).join('<b aria-hidden="true">▼</b>')}</div>`;
// 화면을 그린다. at = {g:칸, l:글자, w:낱말 차례}. api: pic(낱말) 그림, play(소리 이름) → 길이(초), stop(), go({g,l,w}) 화면 옮기기
function phonicsView(el,at,api){
  const L=PHONICS[at.l],G_=phGroup(at),go=a=>api.go({g:G_[0],...a}),W_=L?.words[at.w],keys=G_[2].flatMap(x=>x[1]),box=document.createElement('div');let turn=0;
  const q=(s,f)=>box.querySelectorAll(s).forEach((b,i)=>b.onclick=()=>f(i,b)),wait=s=>new Promise(r=>setTimeout(r,s*1000)),dark=()=>box.querySelectorAll('.lit').forEach(x=>x.classList.remove('lit'));
  // 소리를 하나 내는 동안 단추에 불을 켠다
  const one=async(k,b)=>{const t=++turn;dark();b?.classList.add('lit');const d=await api.play(k);await wait(Math.max(.35,d));if(t===turn)b?.classList.remove('lit')};
  // 배우는 글자만 색을 칠한 낱말
  const tint=w=>{const k=w[2].findIndex(([g,s])=>s===L.s&&(!L.abc||L.id.toLowerCase()===g[0]||L.head[1]===' ')),magic=/_e$/.test(L.id);return w[2].map(([g,s],i)=>(i===k||(k<0&&/^[AEIOUy]+$/.test(s)&&magic&&g===L.id[0])||(magic&&s==='_'))?`<u>${g}</u>`:g).join('')};
  box.className='ph';
  if(!L){
    const face=k=>{const x=PHONICS[k];return x.abc?`${k}<i>${k.toLowerCase()}</i>`:x.name};
    box.innerHTML=`<div class="phTabs" role="group" aria-label="소리 묶음">${PH_GROUPS.map(g=>`<button aria-pressed="${g===G_}">${g[1]}</button>`).join('')}</div>${G_[2].map(([t,ks])=>`<p class="phAsk">${t||'글자를 누르면 소리를 배워요'}</p><div class="phAbc${G_[0]==='abc'?'':' two'}">${ks.map(k=>`<button data-l="${k}"><b lang="en">${face(k)}</b>${G_[0]==='abc'?'':`<small>“${PHONICS[k].hint}” <span lang="en">${PHONICS[k].words[0][0]}</span></small>`}</button>`).join('')}</div>`).join('')}`;
    q('.phTabs button',i=>api.go({g:PH_GROUPS[i][0]}));q('[data-l]',(i,b)=>go({l:b.dataset.l}))
  }else if(!W_){
    const n=keys.indexOf(at.l);
    box.innerHTML=`<div class="phBig"><button class="phNav" ${n?'':'disabled'} aria-label="앞 글자">‹</button><b lang="en" class="${SOUNDS[L.s][0]}${L.abc?'':' pair'}">${L.abc?`${at.l}<i>${at.l.toLowerCase()}</i>`:L.name}</b><button class="phNav" ${n<keys.length-1?'':'disabled'} aria-label="다음 글자">›</button></div>
    <div class="phTwo">${L.abc?`<button data-k="n${at.l}"><small>이름은</small><b>“${L.name}”</b></button>`:''}<button class="snd" data-k="${L.s}"><small>소리는</small><b>“${L.hint}”</b></button>${at.l==='u_e'?'<button class="snd" data-k="U"><small>이 소리도</small><b>“우-”</b></button>':''}</div>
    ${L.pair?`<div class="phPair"><button data-k="w-${L.pair[0]}"><b lang="en">${L.pair[0]}</b></button><span>+ e →</span><button data-k="w-${L.pair[1]}"><b lang="en">${L.pair[1].slice(0,-1)}<u>e</u></b></button></div>`:''}
    <div class="phHow">${mouthPic(L.mouth)}<div>${L.tips.map(x=>`<p>${x}</p>`).join('')}<p class="phWatch">${L.watch}</p></div></div>
    <h2>${L.head}</h2><div class="phWords">${L.words.map(w=>`<button>${api.pic(w[0])}<b lang="en">${tint(w)}</b><small>${w[1]}</small></button>`).join('')}</div>`;
    q('.phNav',i=>go({l:keys[n+(i?1:-1)]}));q('[data-k]',(i,b)=>one(b.dataset.k,b));q('.phWords button',i=>go({l:at.l,w:i}))
  }else{
    const[en,ko,parts]=W_,tell=i=>{const[g,s,x]=parts[i];box.querySelector('.phTell').innerHTML=`<b lang="en" class="${SOUNDS[s][0]}">${g}</b><span>${x||SOUNDS[s][2]}</span>`},mute=i=>parts[i][1]==='_';
    box.innerHTML=`<button class="phPic" aria-label="${en} 듣기">${api.pic(en)}<span>${ko}</span></button>
    <div class="phParts${parts.length>4?' many':''}">${parts.map(([g,s])=>`<button class="${SOUNDS[s][0]}" style="flex-grow:${g.length+(/[mw]/.test(g)?1:.6)}"><b lang="en">${g}</b><small>${SOUNDS[s][1]}</small></button>`).join('')}</div>
    <p class="phTell" role="status"><span>글자를 하나씩 눌러 소리를 들어 봐요</span></p>
    <button class="go phMix">합쳐서 읽기</button>
    <div class="phFoot"><button ${at.w?'':'disabled'}>‹ 앞 낱말</button><button>${at.w<L.words.length-1?'다음 낱말 ›':'다 했어요!'}</button></div>`;
    const chips=[...box.querySelectorAll('.phParts button')];
    chips.forEach((b,i)=>b.onclick=()=>{tell(i);if(!mute(i))one(parts[i][1],b);else{turn++;api.stop();dark();b.classList.add('lit')}});
    box.querySelector('.phPic').onclick=e=>one('w-'+en,e.currentTarget);
    // 하나씩 → 천천히 이어서 → 보통 빠르기
    box.querySelector('.phMix').onclick=async()=>{const t=++turn,say=box.querySelector('.phTell'),on=f=>chips.forEach((c,i)=>c.classList.toggle('lit',!mute(i)&&f(i))),alive=()=>t===turn&&box.isConnected;dark();
      say.innerHTML='<span>하나씩…</span>';for(let i=0;i<parts.length;i++){if(mute(i))continue;on(j=>j===i);const d=await api.play(parts[i][1]);await wait(d+.3);if(!alive())return}
      say.innerHTML='<span>천천히 이어서…</span>';on(()=>true);let d=await api.play('z-'+en);await wait(d+.4);if(!alive())return;
      say.innerHTML=`<b lang="en" class="all">${en}!</b><span>${ko}</span>`;d=await api.play('w-'+en);await wait(d+.3);if(alive())on(()=>false)};
    q('.phFoot button',i=>go(i?at.w<L.words.length-1?{l:at.l,w:at.w+1}:{l:at.l}:{l:at.l,w:at.w-1}))
  }
  el.replaceChildren(box);
  return{hello(){if(L&&!W_)one(L.s,box.querySelector('.snd'));else if(W_)one('w-'+W_[0],box.querySelector('.phPic'))},stop(){turn++}}
}
