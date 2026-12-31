// 오늘의 미션과 특별 스티커. 진행은 game.js, 그림은 world.js 의 SPEC
// 미션: [세는 것, 목표, 한국어, 설명]. 하루에 세 개: 첫 줄은 날마다, 둘째와 셋째 줄은 날짜에 따라 하나씩 돌아가며 나온다
// 세는 것: ep 오늘 끝낸 편, say 통과한 말, perf PERFECT, combo 가장 길게 이은 콤보, boss 이긴 보스, act 연기하기, blind 안 보고 하기, fever 피버
const MISSION=[
 [['ep',2,'두 편 하기','따라 하기, 연기하기, 안 보고 하기 중 하나를 끝내면 한 편이에요']],
 [['perf',5,'PERFECT 5번 받기','또박또박 말하면 나와요'],['say',12,'말 12번 통과하기','GREAT부터 통과예요'],['combo',7,'콤보 7 만들기','틀리지 않고 일곱 번 이어 말해요']],
 [['boss',1,'보스 1번 이기기','따라 하기를 끝내면 보스가 나와요'],['act',1,'연기하기 1번 끝내기','역할을 골라 대화해요'],['fever',1,'피버 1번 켜기','다섯 번 이어서 통과하면 켜져요'],['blind',1,'안 보고 하기 1번 끝내기','한국어만 보고 말해요']]];
// 특별 스티커: [번호 이름(id), 영어, 한국어]. 스티커마다 보통과 황금이 있다. 기록(P.sp)은 순서*2(황금은 +1)로 남으니 순서를 바꾸지 않고 맨 뒤에만 더한다
const SPECIAL=[
 ['disco','a disco ball','미러볼'],['spot','a spotlight','무대 조명'],['wand','a magic wand','요술봉'],['rainbow','a rainbow','무지개'],['unicorn','a unicorn','유니콘'],
 ['dragon','a baby dragon','아기 용'],['headphones','headphones','헤드폰'],['jukebox','a jukebox','주크박스'],['airballoon','a hot-air balloon','열기구'],['ferris','a Ferris wheel','대관람차'],
 ['diamond','a diamond','다이아몬드'],['shield','a shield','방패'],['potion','a magic potion','마법 물약'],['carpet','a magic carpet','마법 양탄자'],['cape','a hero cape','영웅 망토']];
