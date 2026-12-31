// 첫 화면에서 고르는 그래머 묶음. ids = 그 그래머에 보여 줄 스테이지 번호(STG 순서)를 화면 순서대로 적은 것
// 새 그래머: 새 파일(g2.js 등)에서 스테이지를 추가한 뒤 여기에 {name,ids} 를 한 줄 더한다. 자세한 방법은 dev/GUIDE.md
const GRAMMARS=[{name:'Grammar 1',ids:ORDER},{name:'Grammar 2',ids:Array.from({length:20},(_,i)=>20+i)}];
// 아직 없는 다음 그래머의 이름 (첫 화면에 '곧 나와요'로 보인다). 없으면 ''
const SOON='Grammar 3';
