// 스테이지마다 나오는 문법 설명 대화. TALK[스테이지 번호(STG 순서)] = [[토니가 묻는 말, 선생님이 답하는 말, 예문...], ...]
// *별표* 안의 글자는 빨간색으로 강조한다. 예문은 그 스테이지 대사와 글자까지 똑같아야 뜻과 목소리가 붙는다 (다르면 화면에 나오지 않는다)
const TALK={
/* ---- Grammar 1 ---- */
7:[
["선생님, 책은 그냥 *book*이라고 하면 안 돼요?","물건이 하나일 때는 앞에 *a*를 붙여요. ‘하나’라는 뜻이에요. *a book*, *a pencil*처럼요!","It is a book!"],
["그런데 사과는 왜 *a apple*이 아니라 *an apple*이에요?","‘아, 에, 이, 오, 우’ 같은 소리로 시작하는 말 앞에는 *an*을 써요. 그래야 말하기가 편하거든요. *an apple*, *an egg*!","Wow, it is an airplane!"],
["책이 여러 권이면요?","그때는 *a*를 빼고 뒤에 *s*를 붙여요. *a book*이 *books*가 돼요.","They are chairs and desks."],
["그럼 버스도 *s*만 붙여요?","*bus*처럼 ‘스’ 소리로 끝나는 말은 *es*를 붙여요. 그래서 *buses*예요.","Those are buses and taxis."],
["우유도 *a milk*라고 해요?","아니요. 우유나 빵은 하나, 둘 세기 어려워서 *a*도 *s*도 안 붙여요.","We need milk and bread."]],
8:[
["선생님, 미아 이야기를 할 때 계속 ‘미아, 미아’ 해야 해요?","아니요! 이름 대신 쓰는 짧은 말이 있어요. 미아는 여자니까 *She*라고 해요.","She rides a skateboard."],
["아빠는요?","남자 한 명은 *He*예요.","He bakes very well!"],
["나랑 너는 뭐라고 해요?","나는 *I*, 너는 *You*예요. *I*는 문장 어디에 있어도 늘 큰 글자로 써요.","You jump high!"],
["여러 명이면요?","나까지 들어가면 ‘우리’ *We*, 나를 빼면 ‘그들’ *They*예요.","We eat together.","They swim fast!"],
["물건도 이름 대신 부를 수 있어요?","그럼요. 물건이나 동물 하나는 *It*이라고 해요.","It looks great!"]],
9:[
["선생님, ‘나는 토니야’에서 ‘~야’는 영어로 뭐예요?","*am, are, is*예요. 모두 ‘~이다, ~하다’라는 뜻인데, 앞에 누가 오는지에 따라 골라 써요.","Hi! I am Tony."],
["*I* 뒤에는 뭐가 와요?","*I*의 짝꿍은 *am* 하나뿐이에요. *I am*!","I am sleepy."],
["그럼 *are*는 누구 짝꿍이에요?","*You, We, They*의 짝꿍이에요.","You are kind.","We are late!"],
["*is*는요?","*He, She, It*의 짝꿍이에요. 한 사람이나 물건 하나일 때죠.","She is nice.","It is a blue bus."]],
10:[
["선생님, ‘안 빨라요’처럼 아니라고 할 때는 어떻게 해요?","*am, are, is* 바로 뒤에 *not*만 넣으면 돼요. *It is fast*가 *It is not fast*가 돼요.","No, it is not fast."],
["*I* 뒤에도 똑같아요?","네, *I am not*이에요.","I am not scared!"],
["*not*을 맨 앞에 넣으면 안 돼요?","안 돼요. *not*의 자리는 늘 *am, are, is* 바로 뒤예요.","No, they are not monkeys."],
["물건 이름이 올 때는요?","*not* 뒤에 *a ball*처럼 이어서 말하면 돼요.","No, it is not a ball."]],
11:[
["선생님, 물어볼 때는 어떻게 해요?","*is*를 맨 앞으로 옮겨요. *It is a toy.*가 *Is it a toy?*가 돼요. 자리만 바꾸면 끝!","Is it a toy?"],
["‘너는 ~이니?’도 그렇게 해요?","네! *You are*를 뒤집어서 *Are you*로 시작해요.","Are you a pirate?"],
["나에 대해 물어볼 때는요?","*I am*을 뒤집어 *Am I*라고 해요.","Am I brave?"],
["대답은 어떻게 해요?","맞으면 *Yes*, 아니면 *No*로 시작해요. 아닐 때는 *not*도 넣어요.","Yes, it is!","No, it is not a bird."]],
12:[
["선생님, 뭔지 모를 때는 뭐라고 물어요?","‘무엇’이라는 뜻의 *What*을 맨 앞에 놓고 *is*를 붙여요.","What is it?"],
["여러 개를 물을 때는요?","*is* 대신 *are*를 써요.","What are they?"],
["이름도 *What*으로 물어요?","네. *What is* 뒤에 궁금한 것을 넣으면 돼요. 이름, 색깔, 값 모두 물을 수 있어요.","What is its name?","What is your favorite color?"],
["그럼 대답도 *Yes, No*로 해요?","아니요. 무엇인지 물었으니까 *It is*로 바로 알려 줘요.","It is a frog."]],
13:[
["선생님, *this*랑 *that*은 뭐가 달라요?","*this*는 가까이 있는 ‘이것’, *that*은 멀리 있는 ‘저것’이에요.","This is my toy house.","That is my bed."],
["언제 *this*를 쓰는지 헷갈려요.","손에 닿으면 *this*, 손가락으로 멀리 가리키면 *that*이라고 생각해 보세요.","That is a traffic light."],
["물어볼 때는요?","*is*를 앞으로 옮겨서 *Is this*, *Is that*이라고 해요.","Is this a door?"],
["물건 이름 앞에도 붙일 수 있어요?","그럼요. *this chick*은 ‘이 병아리’, *that hen*은 ‘저 암탉’이에요.","This chick is so small!","That hen is big!"]],
14:[
["선생님, 가까이에 딸기가 많으면 *this*예요?","여러 개니까 *these*로 바꿔요. ‘이것들’이라는 뜻이에요.","These are strawberries."],
["멀리 있는 게 많으면요?","*that*이 *those*로 바뀌어요. ‘저것들’이에요.","Those are oranges."],
["뒤에 *is*를 써도 돼요?","여러 개니까 *are*를 써요. 물건 이름에도 *s*를 붙이고요.","Those are zebras."],
["물어볼 때는요?","*are*를 앞으로 옮겨요. *Are these*, *Are those*!","Are these your shoes?","Are those ducks?"]],
15:[
["선생님, ‘내 거’라고 하려면 어떻게 해요?","물건 이름 앞에 *my*를 붙여요. *my balloon*은 ‘내 풍선’이에요.","My balloon is blue."],
["친구 거는요?","‘너의’는 *your*예요.","Your balloon is pretty."],
["미아 거랑 톰 거는요?","여자면 *her*, 남자면 *his*를 써요.","Her lunch box is pink.","His lunch box is empty!"],
["*a my balloon*이라고 해도 돼요?","안 돼요. *my, your, her, his*가 있으면 *a*는 빠져요.","Is this your phone?"]],
16:[
["선생님, *a*는 언제 써요?","여러 개 중에서 아무거나 하나를 말할 때 써요.","I want a hot dog."],
["*an*은요?","뜻은 *a*랑 똑같아요. ‘아, 에, 이, 오, 우’ 같은 소리로 시작하는 말 앞에 써요.","I want an orange.","Look! It is an owl."],
["그럼 *the*는 뭐예요?","서로 아는 ‘바로 그것’이에요. 앞에서 한 번 말한 것을 다시 말할 때 써요.","The owl is sleepy."],
["처음에는 *a*, 다음에는 *the*네요?","맞아요! 처음에는 *a cloud*, 그 구름을 다시 말할 때는 *the cloud*예요.","I see a cloud.","The cloud is a rabbit!"]],
0:[
["선생님, 처음 만난 친구한테 뭐라고 해요?","*Hi!* 하고 인사한 다음, *I am* 뒤에 이름을 말해요.","Hi, Mia! I am Tony."],
["친구 기분을 물어보고 싶어요.","*Are you* 뒤에 기분을 넣어요. 대답은 *Yes, I am*이에요.","Are you happy today?","Yes, I am very happy."],
["어디 있는지는 어떻게 물어요?","‘어디’라는 뜻의 *Where*로 시작해요. 대답할 때는 위면 *on*, 안이면 *in*, 아래면 *under*를 써요.","Where is my cat?","Look! It is under the table."],
["먹고 싶은 게 있을 때는요?","*I want* 뒤에 먹고 싶은 것을 말해요. 끝에 *please*를 붙이면 예의 바른 말이 돼요.","I want a hamburger, please."]],
1:[
["선생님, 그냥 코끼리 말고 ‘큰 코끼리’라고 하고 싶어요.","어떤 모습인지 알려 주는 말을 이름 바로 앞에 넣어요. *big elephant*!","It is a big elephant."],
["*a*는 어디에 둬요?","맨 앞이에요. *a*, 모습, 이름 순서예요. *a* + *long* + *nose*!","It is a long nose."],
["나이 많은 코끼리는 왜 *an old elephant*예요?","*a*와 *an*은 바로 뒤에 오는 말의 소리를 보고 골라요. *old*가 ‘오’ 소리로 시작하니까 *an*이에요.","No, it is an old elephant."],
["여러 개일 때는요?","*a*를 빼고 이름에만 *s*를 붙여요. *red*에는 *s*를 안 붙여요.","They are red apples."]],
2:[
["선생님, *I am*이랑 *You are*는 알아요. 소는 뭐라고 해요?","소 한 마리는 *it*과 같으니까 *is*를 써요.","The cow is big."],
["닭이 여러 마리면요?","여럿은 *they*와 같으니까 *are*를 써요.","Are the chickens hungry?"],
["미아처럼 이름이 오면요?","한 사람이니까 *is*예요. *Mia is*는 *She is*와 같아요.","Mia is at home.","Yes, she is sick."],
["누구인지 물어볼 때는요?","‘누구’라는 뜻의 *Who*로 시작해요.","Who is she?","She is my mom."]],
3:[
["선생님, ‘나는 연필이 있어요’는 어떻게 말해요?","‘가지고 있다’라는 뜻의 *have*를 써요.","I have a long pencil."],
["그런데 왜 미아는 *has*예요?","*he, she, it*처럼 한 사람이나 하나일 때는 *have*가 *has*로 바뀌어요.","Mia has a ruler."],
["기린도 *has*예요?","네! 기린 한 마리는 *it*이니까 *has*예요.","It has a long neck."],
["기린이 여러 마리면요?","*they*니까 다시 *have*예요. *I, you, we, they*는 *have*!","Wow, they have long legs."],
["아플 때도 *have*를 쓰던데요?","맞아요. ‘열이 나요’도 *I have a fever*라고 해요.","I have a fever."]],
4:[
["선생님, 지우개가 없을 때는요?","*have* 앞에 *don't*를 넣어요. ‘가지고 있지 않다’라는 뜻이에요.","I don't have an eraser."],
["미아가 없을 때도 *don't*예요?","한 사람이나 하나일 때는 *doesn't*를 써요.","No, she doesn't have one."],
["그럼 *doesn't has*예요?","아니에요! *doesn't* 뒤에는 늘 *have*가 와요. *has*로 쓰지 않아요.","It doesn't have legs."],
["‘우리’는 어느 쪽이에요?","*I, you, we, they*는 모두 *don't*예요.","No, we don't have milk."]],
5:[
["선생님, 친구가 가지고 있는지 물어보고 싶어요.","맨 앞에 *Do*를 놓아요. *Do you have* 뒤에 물건을 말하면 돼요.","Do you have a map?"],
["닭 한 마리에 대해 물을 때도 *Do*예요?","한 사람이나 하나일 때는 *Does*로 시작해요.","Does this chicken have a name?"],
["*Does* 뒤에는 *has*가 와요?","아니요. *Does*가 앞에 있으면 *has*가 *have*로 돌아와요.","Does it have a red X?"],
["대답은 어떻게 해요?","*Do*로 물으면 *do*로, *Does*로 물으면 *does*로 대답해요.","Yes, we do. Here you are.","Yes, it does. Look!"]],
6:[
["선생님, 이게 누구 가방인지 궁금해요.","‘누구의’라는 뜻의 *Whose*로 물어요. 뒤에 물건 이름을 붙여요.","Whose cap is this?"],
["내 거면 뭐라고 해요?","*my*를 붙여 *It is my backpack*이라고 해요.","Yes, it is my backpack."],
["여자 친구 거랑 남자 친구 거는요?","여자는 *her*, 남자는 *his*예요. 물건이 아니라 주인을 보고 골라요.","No, it is her book.","It is his cap."],
["이름으로도 말할 수 있어요?","네. 이름 뒤에 *'s*를 붙여요. *Leo's guitar*는 ‘레오의 기타’예요.","This is Leo's guitar.","His guitar is very big."]],
17:[
["선생님, 수영할 수 있다고 자랑하고 싶어요!","하는 말 앞에 *can*을 넣어요. *can*은 ‘할 수 있다’예요.","I can swim!"],
["못할 때는요?","*can't*라고 해요. ‘할 수 없다’라는 뜻이에요.","Wow! I can't swim."],
["로봇이 걸을 때는 *can walks*예요?","아니요. *can* 뒤에는 *s*를 안 붙여요. 누가 하든 *can walk*예요.","Yes! It can walk."],
["그럼 *can*은 안 바뀌어요?","네! *I can, you can, it can* 모두 똑같아서 쉬워요.","Yes, it can dance, too."]],
18:[
["선생님, 할 수 있는지 물어볼 때는요?","*can*을 맨 앞으로 옮겨요. *It can talk.*가 *Can it talk?*가 돼요.","Can it talk?"],
["도와 달라고 할 때도 써요?","네. *Can you*로 시작하면 ‘~해 줄래요?’라는 부탁도 돼요.","Can you help me, Dad?"],
["해도 되는지 물어볼 때는요?","*Can I*로 시작해요. ‘제가 ~해도 돼요?’라는 뜻이에요.","Can I push the cart?"],
["대답은요?","*can*으로 대답해요. 되면 *Yes, I can*이나 *Yes, it can*, 안 되면 *can't*를 써요.","Yes, I can. Listen!"]],
19:[
["선생님, *What*이랑 *How*는 뭐가 달라요?","*What*은 ‘무엇’, *How*는 ‘어떤지’를 물어요.","What is that sound?","How is the water today?"],
["안부를 물을 때는요?","*How are you?*라고 해요. ‘어떻게 지내요?’라는 뜻이에요.","I am okay. How are you?"],
["나이는 어떻게 물어요?","*How* 뒤에 *old*를 붙여요. *How old*는 ‘몇 살’이에요.","How old is he?"],
["그럼 *How big*은 ‘얼마나 커요’예요?","맞아요! *How* 뒤에 *big, fast, heavy*를 붙이면 ‘얼마나’가 돼요.","How big is it?","How fast is it?"]],
/* ---- Grammar 2 ---- */
20:[
["선생님, *am, are, is*를 다시 알려 주세요!","*I am*, *You are*, *It is*예요. *We*와 *They*는 *are*, *He*와 *She*는 *is*고요.","I am not scared. I am brave!"],
["아니라고 할 때는요?","바로 뒤에 *not*을 넣어요.","No, she is not in the tent."],
["여러 개가 아니라고 할 때도 같아요?","네. *They are not*이라고 하면 돼요.","They are not big. They are small!"],
["아니라고만 하면 궁금할 것 같아요.","그럼 진짜 답을 이어서 말해 주세요. ‘작지 않아요. 커요!’처럼요.","It is not small. It is big!"]],
21:[
["선생님, *Yes, No*로 대답하는 질문은 어떻게 만들어요?","*am, are, is*를 맨 앞으로 옮겨요. *It is cold.*가 *Is it cold?*가 돼요.","Is it cold?"],
["여러 개를 물을 때는요?","*They are*를 뒤집어서 *Are they*예요.","Are they spicy?"],
["*the goat*처럼 이름이 길어도 돼요?","그럼요. *Is*를 앞에 놓고 나머지를 그대로 이어요.","Is the goat hungry?"],
["‘나 아파요?’라고 물으면 대답은 뭐예요?","*Am I*로 물으면 상대는 *you are*로 대답해요. 나는 상대에게 ‘너’니까요!","Am I sick?","No, you are very healthy!"]],
22:[
["선생님, ‘우리 가방’은 어떻게 말해요?","‘우리의’는 *our*예요. *our bags*!","These are our bags!"],
["저 사람들 가방은요?","‘그들의’는 *their*를 써요.","Those are their bags."],
["*this, that, these, those*가 자꾸 헷갈려요.","가까우면 *this*, 멀면 *that*이에요. 여러 개가 되면 *these*와 *those*로 바뀌어요.","This is my suitcase.","Oh, these are my slippers!"],
["신발 한 켤레는 왜 *these*예요?","신발은 두 짝이니까 여러 개로 봐요. 그래서 *these are*예요.","These are his boots."]],
23:[
["선생님, *What, Who, Whose*는 뭐가 달라요?","*What*은 ‘무엇’, *Who*는 ‘누구’, *Whose*는 ‘누구의 것’이에요.","What is it?","Who are you?"],
["*Who*랑 *Whose*는 소리가 비슷해요.","사람이 궁금하면 *Who*, 물건의 주인이 궁금하면 *Whose*예요.","Whose mask is this?"],
["*Whose* 뒤에는 뭐가 와요?","물건 이름이 바로 와요. *Whose wallet*은 ‘누구의 지갑’이에요.","Whose wallet is it?"],
["주인을 알려 줄 때는요?","이름 뒤에 *'s*를 붙여요. *Leo's mask*는 ‘레오의 가면’이에요.","That is Leo's mask."]],
24:[
["선생님, 하나일 때랑 여러 개일 때를 다시 알려 주세요.","하나면 *a bee*, 여러 마리면 *bees*예요. 하나는 앞에 *a*, 여럿은 뒤에 *s*!","I see a bee!","No, I see many bees!"],
["*peach*에도 *s*만 붙여요?","‘치, 시, 스’ 소리로 끝나면 *es*를 붙여요. *tomato*도 *tomatoes*가 돼요.","I want two peaches and a pear.","Yes, and we need three tomatoes."],
["체리는 왜 *cherrys*가 아니에요?","*cherry*처럼 *y*로 끝나면 *y*를 *i*로 바꾸고 *es*를 붙여요. 그래서 *cherries*예요. *boy*처럼 *y* 앞이 *a, e, o, u*면 *s*만 붙여요.","I want some cherries."],
["모양이 확 바뀌는 것도 있어요?","있어요! *foot*은 *feet*, *child*는 *children*이 돼요. 이런 말은 통째로 외워요.","Your feet are so sandy!","Now two children can play!"]],
25:[
["선생님, 빵은 왜 *a bread*라고 안 해요?","빵, 물, 치즈는 하나, 둘 세기 어려워요. 그래서 *a*도 *s*도 안 붙여요.","Yes! I love bread and jam!"],
["그럼 ‘조금’은 어떻게 말해요?","*some*을 써요. 셀 수 있어도, 셀 수 없어도 쓸 수 있어요.","We need some bread.","Yes, we need some eggs."],
["물어볼 때는요?","있는지 물어볼 때는 *some* 대신 *any*를 많이 써요.","Do we need any butter?"],
["‘얼마나 많이’는요?","셀 수 있으면 *How many*, 셀 수 없으면 *How much*예요.","How many carrots do we need?","How much salt do we need?"],
["우유를 세고 싶으면요?","컵으로 세면 돼요. *a glass of milk*는 ‘우유 한 잔’이에요.","I want a glass of milk, please."]],
26:[
["선생님, *a*랑 *an*은 어떻게 골라요?","바로 뒤에 오는 말의 첫소리를 들어 보세요. ‘아, 에, 이, 오, 우’ 같은 소리면 *an*이에요.","It is an onion.","It is a potato."],
["그런데 *onion* 앞에 *the*도 쓰던데요?","어떤 양파인지 서로 알 때는 *the*를 써요. ‘바로 그 양파’예요.","We need the onion."],
["언제 *the*로 바꿔요?","처음 말할 때는 *an egg*, 그 알을 다시 말할 때는 *the egg*예요.","Look! There is an egg.","Wow! The egg is so big!"],
["배가 오래됐을 때는 왜 *an old ship*이에요?","*ship*이 아니라 바로 뒤의 *old*를 보고 골라요. ‘오’ 소리니까 *an*이죠.","You have an old ship."]],
27:[
["선생님, ‘둥지가 있어요’는 어떻게 말해요?","*There is* 뒤에 있는 것을 말해요. ‘~이 있다’라는 뜻이에요.","There is a nest!"],
["여러 개가 있으면요?","*There are*를 써요. 뒤에 오는 이름에는 *s*를 붙이고요.","Yes, there are two trees."],
["있는지 물어볼 때는요?","*is*나 *are*를 앞으로 옮겨요.","Is there a house?","Are there any eggs?"],
["없을 때는요?","*not*을 넣거나 *no*를 써요. *There are no*는 ‘하나도 없다’예요.","No, there is not a house.","There are no comic books!"]],
28:[
["선생님, 새를 멋지게 설명하고 싶어요!","모습을 알려 주는 말을 이름 앞에 넣어요. *noisy bird*는 ‘시끄러운 새’예요.","No, it is a noisy bird!"],
["이름 뒤에는 못 써요?","*is*나 *are* 뒤에는 혼자 올 수 있어요. *The corn is tall*처럼요.","Wow, the corn is so tall!"],
["길고 초록색이면 뭐부터 말해요?","크기나 길이를 먼저, 색깔을 나중에 말해요. *long green tail*!","It has a long green tail."],
["바지는 *blues pants*예요?","아니요. 모습을 알려 주는 말에는 *s*를 안 붙여요. 이름에만 붙여요.","Yes! I like the blue pants."]],
29:[
["선생님, 누가 더 큰지 말하고 싶어요.","말 뒤에 *er*을 붙이면 ‘더 ~한’이 돼요. *tall*은 *taller*!","I am taller than Mia!"],
["*than*은 뭐예요?","‘~보다’예요. 견줄 상대를 *than* 뒤에 말해요.","It is louder than a lion!"],
["*big*은 왜 *g*가 두 개가 돼요?","*big*처럼 짧게 끝나는 말은 끝 글자를 한 번 더 써요. *bigger*, *redder*!","It is bigger than our car!"],
["*heavy*는요?","*y*를 *i*로 바꾸고 *er*을 붙여요. *heavier*예요.","Am I heavier than before?"],
["둘 중에 뭐가 더 큰지 물으려면요?","*Which one*으로 시작해요. ‘어느 것’이라는 뜻이에요.","Which one is bigger?"]],
30:[
["선생님, 매일 하는 일은 어떻게 말해요?","누가 하는지 말하고, 하는 일을 이어서 말해요. *every day*를 붙이면 ‘매일’이에요.","I brush my teeth every night."],
["미아는 왜 *walk*가 아니라 *walks*예요?","*he, she, it*처럼 나도 너도 아닌 한 명이 하면 뒤에 *s*를 붙여요.","Mia walks to school."],
["*wash*에도 *s*를 붙여요?","‘시, 치, 스’ 소리로 끝나면 *es*예요. 그래서 *washes*가 돼요.","She washes her face."],
["우리나 소들처럼 여럿이면요?","*s*를 안 붙여요. *I, you, we, they*는 그대로예요.","We go to bed at nine.","The cows give fresh milk."]],
31:[
["선생님, 브로콜리를 안 좋아한다고 말하고 싶어요.","*like* 앞에 *don't*를 넣어요. *don't*는 *do not*을 줄인 말이에요.","I don't like broccoli."],
["소미가 안 먹을 때는요?","*he, she, it*처럼 한 명이면 *doesn't*를 써요.","Somi doesn't eat it."],
["그럼 *doesn't eats*예요?","아니요! *doesn't*가 이미 *es*를 가져갔어요. 그래서 *eat*에는 *s*를 안 붙여요.","She doesn't watch TV now."],
["낙타들처럼 여럿이면요?","*they*니까 *don't*예요.","They don't drink every day."]],
32:[
["선생님, *Is it jump high?*라고 물어도 돼요?","*jump*처럼 움직이는 말은 *Is* 대신 *Do*나 *Does*로 물어요.","Does it jump high?"],
["*Do*랑 *Does*는 어떻게 골라요?","*you, we, they*는 *Do*, *he, she, it*은 *Does*예요.","Do you play the trumpet?","Does Mia play music, too?"],
["*Does* 뒤에는 *plays*예요?","아니요. *Does*가 있으면 *s*가 사라져서 *play*가 돼요.","Does the baby stay in there?"],
["짧게 대답하려면요?","*Yes, it does*나 *No, they don't*처럼 *do*와 *does*로 대답해요.","Yes, it does!","No, they don't. They eat grass."]],
33:[
["선생님, 바로 지금 하는 일은 어떻게 말해요?","*am, are, is* 뒤에 하는 말을 쓰고 *ing*를 붙여요. ‘~하고 있다’예요.","I am sweeping the floor."],
["*is* 없이 *She drinking*은 안 돼요?","안 돼요. *is*와 *ing*는 늘 함께 다녀요.","She is drinking milk."],
["춤추는 건 *danceing*이에요?","*e*로 끝나면 *e*를 빼고 *ing*를 붙여요. *dance*는 *dancing*!","Yes, we are dancing!"],
["*dig*는요?","짧게 끝나는 말은 끝 글자를 한 번 더 써요. *digging*이에요.","You are digging a big hole!"]],
34:[
["선생님, 지금 안 자고 있다고 말하고 싶어요!","*am, are, is* 뒤에 *not*을 넣고 *ing* 말을 이어요.","I am not sleeping, Mom."],
["*not*은 어디에 들어가요?","*is*와 *ing* 말 사이예요. *is* + *not* + *moving*!","It is not moving!"],
["여러 명이면요?","*are not*이라고 해요.","We are not playing now."],
["*I don't sleeping*은 안 돼요?","안 돼요. *ing*가 있으면 *don't*가 아니라 *am not*이에요. *don't*는 ‘평소에 안 해요’일 때 써요.","I am not talking, Dad."]],
35:[
["선생님, 지금 하고 있는지 물어보려면요?","*am, are, is*를 맨 앞으로 옮겨요. *It is sleeping.*이 *Is it sleeping?*이 돼요.","Is it sleeping?"],
["할머니한테 물을 때는요?","*Are you*로 시작하고 *ing* 말을 이어요.","Are you making a hat?"],
["자동차가 여러 대면요?","여럿이니까 *Are*로 시작해요.","Are the cars stopping?"],
["대답할 때 *ing*도 꼭 말해야 해요?","짧게 *Yes, it is*만 해도 돼요. 아니면 무엇을 하는지 말해 줘도 좋아요.","Yes, it is going fast.","No, it is thinking."]],
36:[
["선생님, 친구가 뭘 하는지 궁금해요.","*What*을 맨 앞에 놓고 *are you*와 *ing* 말을 이어요.","What are you doing?"],
["뭘 그리는지 물으려면요?","*doing* 자리에 *drawing*을 넣으면 돼요.","What are you drawing?"],
["누가 하는지 모를 때는요?","*Who is* 뒤에 바로 *ing* 말을 붙여요.","Who is helping you?"],
["그럼 대답은 어떻게 해요?","*What*이면 하는 일을, *Who*면 그 사람을 말해 줘요.","I am drawing a picture.","Somi is helping me."]],
37:[
["선생님, 어디 있는지 어떻게 말해요?","자리를 알려 주는 말을 써요. 위에 닿아 있으면 *on*, 안이면 *in*, 아래면 *under*예요.","It is on the table.","They are in the drawer.","They are under the bed."],
["바로 옆은요?","*next to*예요.","It is next to the vase."],
["앞이랑 뒤는요?","앞은 *in front of*, 뒤는 *behind*예요.","It is in front of the door.","It is behind the rock."],
["두 상자 사이에 있으면요?","*between*을 써요. 둘 사이에 쏙 들어간 거예요.","She is between the two boxes!"],
["*above*도 ‘위’예요?","네, 그런데 *on*은 닿아 있는 위, *above*는 떨어져 있는 위예요.","A fish is above us!"]],
38:[
["선생님, *should*랑 *must*는 뭐가 달라요?","*should*는 ‘하는 게 좋아요’, *must*는 ‘꼭 해야 해요’예요. *must*가 더 강해요.","We should look both ways.","Yes, you must wear it."],
["하면 안 될 때는요?","*must not*이라고 해요. ‘절대 하면 안 돼요’라는 뜻이에요.","I must not touch it."],
["해도 되는지 예의 바르게 묻고 싶어요.","*May I*로 시작해요. *Can I*보다 더 예의 바른 말이에요.","May I sit here?"],
["이 말들 뒤에도 *s*를 안 붙여요?","맞아요! *can, should, must, may* 뒤에는 늘 원래 모양이 와요.","Yes, you should take one."]],
39:[
["선생님, 게임 방법을 알려 줄 때는 어떻게 말해요?","하는 말로 바로 시작해요. *You* 없이 *Close your eyes!*라고 하면 ‘눈 감아!’예요.","Close your eyes!"],
["하지 말라고 할 때는요?","맨 앞에 *Don't*를 붙여요.","No! Don't eat it now!"],
["조금 더 친절하게 말하고 싶어요.","앞이나 뒤에 *please*를 붙여요.","Sit down and be quiet, please."],
["두 가지를 시켜도 돼요?","그럼요. *and*로 이어도 되고, 하나씩 짧게 말해도 돼요.","Raise your hands! Jump!"]]
};
