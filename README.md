# C0SM0S 세계관 소개 사이트

센티넬 버스 AI 채팅 세계관 소개용 정적 사이트예요. 빌드 없이 `index.html`을 열면 바로 보여요.

## 파일 구성
- `index.html` 메인
- `world.html` 세계관 (센티넬, 뿔, 등급과 랭킹, 아르벨 시, 용어집)
- `guilds.html` 길드별 소개와 소속 캐릭터 (`#eclipse` `#spica` `#mabon`)
- `characters.html` 캐릭터 목록 (길드, 등급, 검색, 정렬)
- `viewer.html` 캐릭터 모아보기 (한 명씩 스크롤, `#tenki` 처럼 시작 위치 지정)
- `character.html?id=tenki` 캐릭터 개인 페이지와 개인 일러스트
- `gallery.html` 일러스트, 풍경, 소품, 셀카
- `css/` 공통(base, components)과 페이지별 스타일
- `js/data.js` 모든 내용이 들어 있는 데이터 파일. 대부분의 수정은 여기서 끝나요.
- `assets/IMAGE-GUIDE.md` 필요한 이미지 경로와 비율 목록

## 꼭 알아둘 것
- `data.js`의 캐릭터 tagline, 뉴스 문구, 갤러리 제목, 길드 소개 문장, 가이드 설명은 임시 문구예요.
- 이미지가 없으면 자리표시가 보여요. 다 넣은 뒤 `showMissingPath`를 `false`로 바꾸세요.
- 폰트는 Google Fonts(Barlow Condensed, Syncopate, Noto Serif KR)와 Pretendard를 CDN으로 불러와요.
