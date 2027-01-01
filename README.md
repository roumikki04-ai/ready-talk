# 토니의 레디 토크

영어로 말하며 노는 블록 연극 게임입니다. 빌드 과정이 없는 정적 웹사이트라서, 이 폴더를 그대로 올리면 됩니다.

- **마이크:** https 주소로 열어야 합니다. 크롬, 엣지, 사파리처럼 음성 인식이 있는 브라우저에서 됩니다. 없으면 단어 카드로 합니다.
- **목소리:** 게임은 목소리를 저장하지 않습니다. 다만 브라우저가 목소리를 자기 회사 서버로 보내 글자로 바꿀 수 있습니다.
- **기록:** 레벨, 별, 스티커는 하는 사람의 브라우저 안에만 저장됩니다.

## 안에 든 다른 사람의 것 (`licenses/`)

- 글꼴 Black Han Sans, Lilita One: SIL Open Font License 1.1
- three.js: MIT
- 영어 음성: Kokoro 음성 모델(Apache 2.0)로 만든 컴퓨터 목소리

## 제목과 단어 배틀 그림 다시 뽑기 (`dev/`)

`title.webp`, `word-quest.webp`, `sky-islands.webp`, `mind-cards.webp`는 게임의 3D 블록과 캐릭터로 지은 그림입니다. 모양은 `dev/quest-art.js`에 있고, `node dev/render-art.js`를 실행하면 네 파일이 새로 저장됩니다. (Node와 Playwright가 필요합니다. 게임을 하는 데에는 필요 없습니다.)
