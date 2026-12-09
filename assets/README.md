# C0SM0S — 이미지 경로 안내

모든 이미지는 `assets/img/` 아래에 있다고 가정하고 링크만 걸려 있습니다.
파일이 없으면 라벨이 적힌 그라데이션 박스가 대신 보이고, 파일을 넣으면 자동으로 이미지가 덮습니다.
경로 규칙을 바꾸고 싶다면 `js/common.js`의 `SV.p`만 수정하세요.

## 메인 / 월드
| 경로 | 용도 | 권장 비율 |
|---|---|---|
| `img/main/kv.webp` | 메인 키비주얼 | 16:9 이상 |
| `img/world/world_main.webp` | 세계관 페이지 소개 일러스트 | 4:3 |

## 길드 (`img/guilds/{maybon|spica|seiros}/`)
| 파일 | 용도 | 비율 |
|---|---|---|
| `cover.webp` | 길드 대표 이미지 | 21:9 (카드에서는 16:10으로 잘림) |
| `emblem.webp` | 엠블럼 | 1:1 |

## 캐릭터 (`img/characters/{id}/`)
id: tenki, lipday, midsummer, polanight, ostara, polaris, pollux, vega, sirius, abyss, helio, sunset

| 파일 | 용도 | 비율 |
|---|---|---|
| `portrait.webp` | 카드 썸네일 | 3:4 |
| `full.webp` | 개인 페이지 / 뷰어용 **배경 투명 전신 일러스트** (틀 없이 이미지만 표시). png도 가능, 확장자를 쓰는 경우 `js/common.js`의 `SV.p.full` 수정 | 세로로 긴 전신 |
| `banner.webp` | 배경용 가로 이미지 | 16:9 |
| `detail.webp` | 외형 섹션 디테일 컷 | 4:3 |
| `expr_{key}.webp` | 표정 (텐키: default, annoyed, smug, eating) | 1:1 |

## 갤러리 (`img/gallery/`)
`js/data.js`의 `gallery` 배열에 파일명과 비율(ar)이 적혀 있습니다.
셀카, 소품, 풍경처럼 비율이 다양한 이미지도 그대로 쓸 수 있습니다.

## 데이터 수정
캐릭터, 길드, 갤러리, 공지는 모두 `js/data.js` 한 곳에서 관리합니다.
새 캐릭터는 `characters` 배열에 한 블록을 추가하면 목록, 뷰어, 개인 페이지, 길드 페이지에 모두 반영됩니다.
`detail: 'draft'`로 두면 "상세 설정 제작 중" 표시가 붙고, 빈 항목(`looks`, `traits`, `ability` 등)은 해당 섹션이 자동으로 생략됩니다.

## 임시 테스트 이미지
`js/common.js` 상단의 `SV.testFull`에 임시 전신 이미지 주소가 들어 있어, 모든 캐릭터가 이 이미지를 씁니다.
실제 일러스트를 넣을 때는 그 줄을 지우거나 `''`로 바꾸면 `img/characters/{id}/full.webp`를 쓰기 시작합니다.
