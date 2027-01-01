# 토니의 레디 토크

영어로 말하며 노는 블록 연극 게임입니다. 빌드 과정이 없는 정적 웹사이트라서, 이 폴더를 그대로 올리면 됩니다.

- **마이크:** https 주소로 열어야 합니다. 크롬, 엣지, 사파리처럼 음성 인식이 있는 브라우저에서 됩니다. 없으면 단어 카드로 합니다.
- **목소리:** 게임은 목소리를 저장하지 않습니다. 다만 브라우저가 목소리를 자기 회사 서버로 보내 글자로 바꿀 수 있습니다.
- **주인공:** 첫 화면에 선 토니나 미아를 누르면 그 아이가 주인공이 됩니다. 이름과 대본을 바꾸는 일은 `hero.js`가 합니다. 주인공 목소리는 아직 토니 것 하나입니다.
- **기록:** 레벨, 별, 스티커는 하는 사람의 브라우저 안에만 저장됩니다.

## 안에 든 다른 사람의 것 (`licenses/`)

- 글꼴 Black Han Sans, Lilita One: SIL Open Font License 1.1
- three.js: MIT
- 영어 음성: Kokoro 음성 모델(Apache 2.0)로 만든 컴퓨터 목소리

## 단어 배틀 그림 다시 뽑기 (`dev/`)

`word-quest.webp`, `word-quest-mia.webp`(미아가 주인공일 때), `sky-islands.webp`, `mind-cards.webp`, `pet-run.webp`, `fishing.webp`, `tower.webp`는 게임의 3D 블록과 캐릭터로 지은 그림입니다. 모양은 `dev/quest-art.js`에 있고, `node dev/render-art.js`를 실행하면 일곱 파일이 새로 저장됩니다. (Node와 Playwright가 필요합니다. 게임을 하는 데에는 필요 없습니다.)

## 빈칸 낚시 문제 고치기

문제는 `fishing.js`에 스테이지별로 있습니다. 문장은 대본에서 가져오고, 여기에는 어느 대사의 어떤 말을 빈칸으로 할지와 틀린 말만 적습니다. 고친 뒤 `node dev/check-fishing.js`를 실행하면 대사와 맞지 않는 문제를 찾아 줍니다.

## 파닉스 소리책에 글자 더하기

글자, 발음 설명, 낱말은 `phonics.js`에 있습니다. 목소리는 `dev/make_phonics_voice.py`로 만들어 `voice/phonics.mp3`에 넣습니다. 낱소리는 기계가 정확히 낸 것인지 알기 어려우니, 더할 때마다 꼭 귀로 들어 봅니다. 고친 뒤 `node dev/check-phonics.js`를 실행하면 철자와 소리가 맞지 않거나 목소리가 없는 낱말을 찾아 줍니다. 낱말 그림은 `world.js`의 `WORDS`와 `WORDPIC`에 있습니다.
