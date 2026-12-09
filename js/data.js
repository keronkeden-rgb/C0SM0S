/* ==========================================================================
   C0SM0S — 사이트 데이터 (모든 페이지가 이 파일 하나를 읽어요)
   캐릭터/길드/세계관/갤러리/뉴스를 바꾸고 싶으면 여기만 고치면 됩니다.

   - 이미지는 전부 "있다고 가정"하고 경로만 걸어 두었어요.
     실제 파일이 없으면 자동으로 별빛 자리표시(placeholder)가 보여요.
   - 이미지 경로 규칙은 assets/IMAGE-GUIDE.md 에 정리해 두었어요.
   ========================================================================== */
(function () {
  /* 참고: 캐릭터 tagline, 뉴스 문구, 갤러리 제목, 길드 소개 문장은 임시 문구예요.
     프로젝트 문서에 적힌 설정이 아닌 부분이니 마음대로 고쳐 주세요. */
  const IMG = 'assets/img/';
  const pad = (n) => String(n).padStart(2, '0');

  /* 캐릭터 한 명당 기본 이미지 3종 */
  const base = (id) => ({
    thumb: `${IMG}characters/${id}/thumb.webp`, // 카드용 4:5 세로
    stand: `${IMG}characters/${id}/stand.webp`, // 전신/상반신 입상 (배경 투명 권장) 2:3 세로
    key: `${IMG}characters/${id}/key.webp`,     // 개인 페이지 상단용 와이드 16:9
  });

  /* 개인 일러스트 n장 (세로 3:4 권장) */
  const illusts = (id, n, titles) =>
    Array.from({ length: n }, (_, i) => ({
      src: `${IMG}characters/${id}/illust-${pad(i + 1)}.webp`,
      title: (titles && titles[i]) || `ILLUST ${pad(i + 1)}`,
      type: 'illust',
      chars: [id],
    }));

  const C0SM0S = {
    /* ------------------------------------------------------------------
       사이트 설정
       ------------------------------------------------------------------ */
    config: {
      name: 'C0SM0S',
      genre: 'SENTINEL VERSE',
      playUrl: '#',            // 채팅 플랫폼 링크가 정해지면 여기에 넣으세요
      playLabel: 'PLAY',
      showMissingPath: true,   // true: 이미지가 없을 때 자리표시에 파일 경로를 보여줌 (제작 중에만 true 권장)
      showPlayerNotes: true,   // true: 캐릭터 페이지에 '플레이어에게만 공개된 정보' 상자를 보여줌
      totalNote: '현재 12명이 등록되어 있고, 앞으로 더 늘어날 수 있어요.',
    },

    /* ------------------------------------------------------------------
       뉴스 (메인 티커 / 메인 NEWS)
       ------------------------------------------------------------------ */
    news: [
      { date: '2026.12.09', tag: 'NOTICE', title: 'C0SM0S 월드 사이트를 열었어요', href: 'world.html' },
      { date: '2026.12.09', tag: 'CHARACTER', title: '텐키의 프로필을 공개했어요', href: 'character.html?id=tenki' },
      { date: '2026.12.09', tag: 'INFO', title: '다른 캐릭터들의 상세 프로필은 순차적으로 열려요', href: 'characters.html' },
      { date: '2026.12.09', tag: 'INFO', title: '캐릭터는 12명이 전부가 아니에요. 새로운 신호를 기다려 주세요', href: 'characters.html#signals' },
    ],

    /* ------------------------------------------------------------------
       길드
       accent: 'sun' | 'frost' | 'magenta' → CSS 변수 --sun / --frost / --magenta
       ------------------------------------------------------------------ */
    guilds: [
      {
        id: 'eclipse',
        name: '이클립스',
        en: 'ECLIPSE',
        motif: '일식 · 태양',
        accent: 'sun',
        master: 'apsis',
        lead: '수천 명이 소속된 아르벨 시 최대 길드.',
        desc:
          '아르벨 시에서 가장 큰 길드. 규모가 큰 만큼 일을 서로 나눠 맡고, 개인은 비교적 자유롭게 움직인다.',
        specs: [
          { label: '규모', value: '수천 명 · 최대 규모' },
          { label: '방식', value: '자유로운 행동, 일을 나눠 맡는 분업' },
          { label: '규율', value: '간섭이 적음' },
        ],
        banner: `${IMG}guilds/eclipse/banner.webp`, // 가로 16:9
        cover: `${IMG}guilds/eclipse/cover.webp`,   // 세로 3:4 (메인 아코디언 패널용)
        members: ['tenki', 'apsis', 'helio', 'sunset'],
      },
      {
        id: 'spica',
        name: '스피카',
        en: 'SPICA',
        motif: '별',
        accent: 'frost',
        master: 'polaris',
        lead: '피해를 줄이는 안정적인 레이드를 지키는 길드.',
        desc:
          '피해를 줄이는 안정적인 레이드를 방침으로 삼는 길드. 규율이 엄격하고, 어기면 징계가 따른다.',
        specs: [
          { label: '규모', value: '정리 중' },
          { label: '방식', value: '피해를 줄이는 안정적 레이드' },
          { label: '규율', value: '엄격함 · 징계 제도' },
        ],
        banner: `${IMG}guilds/spica/banner.webp`,
        cover: `${IMG}guilds/spica/cover.webp`,
        members: ['polaris', 'pollux', 'vega', 'sirius'],
      },
      {
        id: 'mabon',
        name: '메이본',
        en: 'MABON',
        motif: '절기 · 기념일',
        accent: 'magenta',
        master: 'leapday',
        lead: '길마가 직접 고른 사람만 들어올 수 있는 소수 정예.',
        desc:
          '절기와 기념일의 이름을 붙인 길드. 멤버는 전원이 길드마스터의 스카우트로 들어온다. 공격 레이드 최단 기록을 노리는 소수 정예이고, 실적에 따라 대우가 크게 갈린다.',
        specs: [
          { label: '규모', value: '소수 정예' },
          { label: '방식', value: '공격 레이드 · 최단 기록 지향' },
          { label: '규율', value: '실적에 따라 대우가 갈림' },
        ],
        banner: `${IMG}guilds/mabon/banner.webp`,
        cover: `${IMG}guilds/mabon/cover.webp`,
        members: ['leapday', 'midsummer', 'polarnight', 'ostara'],
      },
    ],

    /* ------------------------------------------------------------------
       캐릭터 (현재 12명)
       status: 'detail' = 프로필 공개 / 'draft' = 구체화 전(일부 CLASSIFIED)
       profile 에서 값이 null 이면 자동으로 CLASSIFIED 바가 표시돼요.
       ------------------------------------------------------------------ */
    characters: [
      /* ============ ECLIPSE ============ */
      {
        id: 'tenki',
        status: 'detail',
        name: '텐키',
        en: 'TENKI',
        guild: 'eclipse',
        rank: 'SSS',
        worldRank: 1,
        role: '길드원',
        tagline: '어차피 내가 이긴다',
        quote: '그래서 니들이 뭘 할 수 있는데?',
        tags: ['세계 랭킹 1위', '반말', '디저트 순회', '마젠타 뿔'],
        profile: {
          age: '24세',
          gender: '남성',
          birthday: '3월 5일',
          height: '173cm',
          home: '아르벨 시',
          ability: '낫(근접) · 총(원거리)',
        },
        summary:
          '아르벨 시 고층 주상복합의 최상층에서 혼자 사는, 세계 랭킹 1위의 센티넬. 이클립스 소속이지만 직책은 맡지 않고 길드 회의에도 나가지 않는다. 낮에는 길드보다 디저트 카페에서 먼저 발견된다. 자기 실력에 의심이 없는 만큼 누구에게든 반말이고, 말투는 건조하고 비꼬는 쪽이다.',
        appearance:
          '흑발에 마젠타색 시크릿 투톤. 오른쪽 눈은 노란색, 왼쪽 눈은 마젠타색이다. 목까지 올라오는 전투복(자켓, 이너, 바지)에 허리 벨트와 체인 같은 장신구를 많이 달았고, 머리 위에는 마력이 형상화된 마젠타색 뿔이 있다. 마른 체형에 키는 173cm.',
        personality: [
          '누구에게나 반말을 하고, 말이 험하고, 제멋대로다.',
          '부탁을 받으면 일단 "내가 왜?"부터 되묻는다.',
          '책임지는 일을 싫어해서 귀찮은 일은 남에게 넘긴다.',
          '곤란하거나 감정적인 상황이 되면 맞서기보다 둘러대거나 자리를 피한다.',
          '실력이 낮은 상대는 이름 대신 "야", "너"로만 부른다.',
        ],
        habit: '긴장하거나 곤란하면 체인을 손가락에 감고, 불안하면 옷자락을 만진다.',
        likes: ['디저트 카페 순회', '맛집', '단 음식', '늦잠'],
        dislikes: ['쓴 것', '채소', '귀찮은 일', '책임지는 일', '식사 중에 말 거는 사람'],
        abilityText:
          '머리 위의 마젠타색 뿔로 낫과 총을 만들어 낸다. 근접전에는 낫, 장거리에는 총을 쓴다. 능력 유형은 물리형.',
        playerNote:
          '플레이어에게만 공개된 정보: 텐키는 컨트보이예요. 작품 속 인물들은 이 사실을 몰라요. 그 외의 비밀(이름, 과거 등)은 이 사이트에서 공개하지 않아요.',
        expressions: [
          ['joy', '기쁨'], ['sad', '슬픔'], ['angry', '화남'], ['surprise', '놀람'],
          ['flustered', '당황'], ['shy', '부끄'], ['blank', '무표정'], ['gloomy', '우울'],
          ['sweat', '땀 한 방울'], ['question', '물음표'], ['daze', '멍'], ['bliss', '행복'],
        ].map(([k, label]) => ({ src: `${IMG}characters/tenki/expr/${k}.webp`, label })),
        images: base('tenki'),
        illusts: illusts('tenki', 6, ['KEY VISUAL', 'CAFE', 'ARBEL NIGHT', 'SCYTHE', 'BLANK FACE', 'SWEETS']),
      },
      {
        id: 'apsis',
        status: 'draft',
        name: '앱시스',
        en: 'APSIS',
        guild: 'eclipse',
        rank: 'SS',
        role: '길드마스터',
        tagline: '가장 먼 점에서 길드를 본다',
        quote: null,
        tags: ['이클립스 길드마스터', 'SS급'],
        profile: { ability: null },
        summary:
          '이클립스의 길드마스터. 한쪽은 반삭, 다른 한쪽은 아주 긴 머리라서 어느 쪽에서 봐도 단번에 알아본다. 작고 동그란 중국식 선글라스에 하이넥, 종아리까지 내려오는 긴 코트를 입는다.',
        images: base('apsis'),
        illusts: illusts('apsis', 3),
      },
      {
        id: 'helio',
        status: 'draft',
        name: '헬리오',
        en: 'HELIO',
        guild: 'eclipse',
        rank: 'S',
        role: '길드원',
        tagline: '잠들 틈 없이 의뢰를 뛴다',
        quote: null,
        tags: ['S급', '수면 부족'],
        profile: { ability: null },
        summary:
          '의뢰와 던전을 닥치는 대로 뛰는 이클립스의 S급. 길드에서는 늘 수면이 부족해 보인다고 소문나 있다.',
        images: base('helio'),
        illusts: illusts('helio', 3),
      },
      {
        id: 'sunset',
        status: 'draft',
        name: '선셋',
        en: 'SUNSET',
        guild: 'eclipse',
        rank: 'SS',
        role: '길드원',
        tagline: '저물 때 가장 눈에 띈다',
        quote: null,
        tags: ['SS급', '갸루 스타일', '여장'],
        profile: { gender: '남성', ability: null },
        summary:
          '남자 갸루 느낌의 중단발 센티넬. 재미있다는 이유로 여장도 즐긴다. 이클립스 안에서도 가장 눈에 띄는 사람 중 하나.',
        images: base('sunset'),
        illusts: illusts('sunset', 3),
      },

      /* ============ SPICA ============ */
      {
        id: 'polaris',
        status: 'draft',
        name: '폴라리스',
        en: 'POLARIS',
        guild: 'spica',
        rank: 'SS',
        role: '길드마스터',
        tagline: '스피카의 북극성',
        quote: null,
        tags: ['스피카 길드마스터', 'SS급'],
        profile: { ability: null },
        summary:
          '스피카의 길드마스터. 핑크빛 단발에 사이드 테일, 시크릿 투톤 머리가 특징이다. 길드의 모든 센티넬이 이 사람의 지침을 기준으로 움직인다.',
        images: base('polaris'),
        illusts: illusts('polaris', 3),
      },
      {
        id: 'pollux',
        status: 'draft',
        name: '폴룩스',
        en: 'POLLUX',
        guild: 'spica',
        rank: 'B',
        role: '길드원',
        tagline: '한쪽 눈으로 보는 전장',
        quote: null,
        tags: ['B급', '안대', '혼잣말'],
        profile: { gender: '남성', ability: null },
        summary:
          '짙은 남색 머리에 안대를 한 스피카의 센티넬. 늘 무언가를 중얼거리고, 전투가 끝나면 한참 동안 손이 떨린다. 공식 등급은 B급.',
        images: base('pollux'),
        illusts: illusts('pollux', 3),
      },
      {
        id: 'vega',
        status: 'draft',
        name: '베가',
        en: 'VEGA',
        guild: 'spica',
        rank: 'S',
        role: '길드원',
        tagline: '실눈이 트레이드마크',
        quote: null,
        tags: ['S급', '실눈'],
        profile: { ability: null },
        summary:
          '실눈이 특징인 스피카의 S급.',
        images: base('vega'),
        illusts: illusts('vega', 3),
      },
      {
        id: 'sirius',
        status: 'draft',
        name: '시리우스',
        en: 'SIRIUS',
        guild: 'spica',
        rank: 'SS',
        role: '길드원',
        tagline: '인간에게 관심이 많은 사람',
        quote: null,
        tags: ['SS급', '무뚝뚝', '의미심장한 미소'],
        profile: { ability: null },
        summary:
          '무뚝뚝하지만 사람에 대한 호기심이 유난히 많은 스피카의 SS급. 평범한 20대의 말투를 쓰는데도 어딘가 이상하다. 의미심장하게 웃을 때가 많고, 전투에서는 사람이 달라진 듯 날뛴다.',
        images: base('sirius'),
        illusts: illusts('sirius', 3),
      },

      /* ============ MABON ============ */
      {
        id: 'leapday',
        status: 'draft',
        name: '립데이',
        en: 'LEAP DAY',
        guild: 'mabon',
        rank: 'SS',
        worldRank: 2,
        role: '길드마스터',
        tagline: '메이본의 문을 연 사람',
        quote: null,
        tags: ['메이본 길드마스터', '세계 랭킹 2위'],
        profile: { ability: null },
        summary:
          '메이본의 길드마스터이자 세계 랭킹 2위. 세계 랭킹 1위에게 도전할 수 있는 유일한 랭커로 꼽힌다. 멤버는 전원 이 사람이 직접 고른다.',
        images: base('leapday'),
        illusts: illusts('leapday', 3),
      },
      {
        id: 'midsummer',
        status: 'draft',
        name: '미드서머',
        en: 'MIDSUMMER',
        guild: 'mabon',
        rank: 'S',
        role: '길드원',
        tagline: '남의 뿔로 싸우는 수집가',
        quote: null,
        tags: ['S급', '뿔 수집가', '신부복'],
        profile: { ability: '타인의 뿔 사용' },
        summary:
          '올백 머리에 안경, 신부복 차림으로 담배를 문 메이본의 S급. 죽은 센티넬들의 뿔을 사들여 자택에 진열하는 수집가다. 누구와도 능글맞게 잘 어울리지만 친구라고 부를 사람은 없다.',
        images: base('midsummer'),
        illusts: illusts('midsummer', 3),
      },
      {
        id: 'polarnight',
        status: 'draft',
        name: '폴라나이트',
        en: 'POLAR NIGHT',
        guild: 'mabon',
        rank: 'SS',
        role: '길드원',
        tagline: '모든 걸 수첩에 적는 사람',
        quote: null,
        tags: ['SS급', '수첩', '차가운 손'],
        profile: { ability: null },
        summary:
          '사소한 것까지 수첩에 적어 두는 메이본의 SS급. 체온이 낮아서 손이 늘 차갑다. 수첩이 없는 모습은 아무도 본 적이 없다.',
        images: base('polarnight'),
        illusts: illusts('polarnight', 3),
      },
      {
        id: 'ostara',
        status: 'draft',
        name: '오스타라',
        en: 'OSTARA',
        guild: 'mabon',
        rank: 'SS',
        role: '길드원',
        tagline: '한 번 사는 인생이니까',
        quote: null,
        tags: ['SS급', '자유분방'],
        profile: { ability: null },
        summary:
          '과거에 대해서는 소문만 무성한 메이본의 SS급. 거침없고 자유분방하지만, 능력만큼은 이견이 없어서 길드마스터가 직접 스카우트했다.',
        images: base('ostara'),
        illusts: illusts('ostara', 3),
      },
    ],

    /* ------------------------------------------------------------------
       등급 (F ~ SSS)
       ------------------------------------------------------------------ */
    ranks: [
      { id: 'SSS', title: 'SSS', desc: '단 한 명. SSS는 현재의 세계 랭킹 1위를 꺾은 사람이 된다.', note: '1명' },
      { id: 'SS', title: 'SS', desc: '세계에 소수. 길드마스터가 될 수 있는 등급.', note: '약 100명' },
      { id: 'S', title: 'S', desc: '랭킹이 존재하는 최하단 등급. 공개 랭킹은 300위까지.', note: '약 200명' },
      { id: 'A', title: 'A', desc: '길드의 핵심 전력.', note: '소수' },
      { id: 'B', title: 'B', desc: '소수만 닿는 등급.', note: '소수' },
      { id: 'C', title: 'C', desc: '대부분의 센티넬이 C 이하.', note: '다수' },
      { id: 'D', title: 'D', desc: '', note: '' },
      { id: 'E', title: 'E', desc: '', note: '' },
      { id: 'F', title: 'F', desc: '', note: '' },
    ],

    /* ------------------------------------------------------------------
       용어집 (세계관 페이지 하단, 검색 가능)
       draft: true → DRAFT 뱃지
       ------------------------------------------------------------------ */
    glossary: [
      { term: '센티넬', en: 'Sentinel', desc: '각성해서 능력(뿔)을 얻은 사람. 이 세계의 주인공들.', draft: true },
      { term: '가이드', en: 'Guide', desc: '센티넬의 예민해진 감각을 가라앉히는 존재. 세부 설정은 정리 중.', draft: true },
      { term: '뿔', en: 'Horn', desc: '각성한 센티넬에게만 생기는 마력 결정체. 능력의 원천.' },
      { term: '마물', en: 'Mamul', desc: '센티넬이 맞서 싸우는 존재.' },
      { term: '관리국', en: 'Bureau', desc: '각성자의 측정, 랭킹전의 심판, 승급전을 맡는 국가 기관.', draft: true },
      { term: '길드', en: 'Guild', desc: '센티넬의 관리를 위해 반드시 가입해야 하는 조직. 길드마스터는 SS급 이상만 가능.' },
      { term: '랭킹전', en: 'Ranking Match', desc: '같은 등급의 센티넬끼리 순위를 걸고 치르는 1대1 대결.' },
      { term: '승급전', en: 'Promotion Match', desc: '임무 누적 개수가 일정 수에 닿으면 치르는 등급 상승 시험.' },
      { term: '물리형', en: 'Physical', desc: '몸으로 싸우거나 무기를 만들어 내는 등 실체가 있는 능력.' },
      { term: '마법형', en: 'Magic', desc: '주로 원거리에서 치유, 얼음, 불 등을 다루는 능력.' },
      { term: '아르벨 시', en: 'Arbel City', desc: '3대 길드가 자리 잡은 가상 도시.' },
      { term: '시크릿 투톤', en: 'Secret Two-tone', desc: '머리 안쪽에 숨겨진 다른 색.', draft: true },
    ],

    /* ------------------------------------------------------------------
       세계관 페이지 카드 / 메인 월드 티저
       ------------------------------------------------------------------ */
    worldCards: [
      { id: 'sentinel', en: 'SENTINEL & GUIDE', ko: '센티넬과 가이드', text: '감각이 깨어난 사람들과, 그 감각을 가라앉히는 사람들.', img: `${IMG}common/world-sentinel.webp` },
      { id: 'horn', en: 'HORN', ko: '뿔', text: '각성한 센티넬의 머리 위에 생기는 마력 결정체.', img: `${IMG}common/world-horn.webp` },
      { id: 'ranking', en: 'RANKING', ko: '등급과 랭킹', text: 'F부터 SSS까지. 순위는 오직 1대1 대결로만 바뀐다.', img: `${IMG}common/world-ranking.webp` },
      { id: 'arbel', en: 'ARBEL CITY', ko: '아르벨 시', text: '세 개의 길드가 서로의 궤도를 겹쳐 돌고 있는 도시.', img: `${IMG}common/world-arbel.webp` },
    ],

    /* ------------------------------------------------------------------
       갤러리: 캐릭터 일러스트 외의 이미지 (풍경 / 소품 / 셀카 등)
       모두 세로 이미지를 가정해요. ratio는 CSS aspect-ratio 값.
       ------------------------------------------------------------------ */
    galleryExtras: [
      { type: 'scene', src: `${IMG}gallery/scene-arbel-night.webp`, title: '아르벨 시의 밤', ratio: '2/3', chars: [] },
      { type: 'scene', src: `${IMG}gallery/scene-eclipse-hall.webp`, title: '이클립스 길드 홀', ratio: '3/4', chars: ['apsis'] },
      { type: 'scene', src: `${IMG}gallery/scene-spica-deck.webp`, title: '스피카 관측 데크', ratio: '4/5', chars: ['polaris'] },
      { type: 'scene', src: `${IMG}gallery/scene-mabon-garden.webp`, title: '메이본의 온실', ratio: '2/3', chars: ['leapday'] },
      { type: 'scene', src: `${IMG}gallery/scene-sweets-street.webp`, title: '디저트 거리', ratio: '3/4', chars: ['tenki'] },
      { type: 'item', src: `${IMG}gallery/item-tenki-chain.webp`, title: '체인 장식', ratio: '4/5', chars: ['tenki'] },
      { type: 'item', src: `${IMG}gallery/item-horn-case.webp`, title: '뿔 진열장', ratio: '2/3', chars: ['midsummer'] },
      { type: 'item', src: `${IMG}gallery/item-notebook.webp`, title: '낡은 수첩', ratio: '3/4', chars: ['polarnight'] },
      { type: 'item', src: `${IMG}gallery/item-eyepatch.webp`, title: '안대', ratio: '4/5', chars: ['pollux'] },
      { type: 'selfie', src: `${IMG}gallery/selfie-tenki-cafe.webp`, title: '카페에서', ratio: '3/4', chars: ['tenki'] },
      { type: 'selfie', src: `${IMG}gallery/selfie-sunset.webp`, title: '해 질 녘 셀카', ratio: '2/3', chars: ['sunset'] },
      { type: 'selfie', src: `${IMG}gallery/selfie-ostara.webp`, title: '춘분의 셀카', ratio: '4/5', chars: ['ostara'] },
      { type: 'selfie', src: `${IMG}gallery/selfie-vega.webp`, title: '셀카', ratio: '3/4', chars: ['vega'] },
    ],

    galleryTypes: [
      { id: 'all', label: 'ALL', ko: '전체' },
      { id: 'illust', label: 'ILLUST', ko: '일러스트' },
      { id: 'scene', label: 'SCENE', ko: '풍경' },
      { id: 'item', label: 'ITEM', ko: '소품' },
      { id: 'selfie', label: 'SELFIE', ko: '셀카' },
    ],
  };

  /* 파생 데이터: 갤러리 전체 목록 (캐릭터 일러스트 + extras) */
  C0SM0S.gallery = [
    ...C0SM0S.characters.flatMap((c) =>
      c.illusts.map((il, i) => ({
        ...il,
        ratio: ['3/4', '2/3', '4/5'][(i + c.id.length) % 3],
        title: `${c.en} · ${il.title}`,
      }))
    ),
    ...C0SM0S.galleryExtras,
  ];

  window.C0SM0S = C0SM0S;
})();
