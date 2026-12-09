/* =========================================================
   C0SM0S — 사이트 데이터
   캐릭터/길드/갤러리는 여기만 수정하면 모든 페이지에 반영됩니다.
   ※ 비밀 설정(스포일러)은 일부러 이 파일에 넣지 않았습니다.
     공개 사이트의 소스에서 그대로 보이기 때문입니다.
   ========================================================= */
window.SV = {
  site: {
    title: 'C0SM0S',      // 가제
    titleKo: '코스모스',
    sub: 'AI CHAT WORLD GUIDE',
    catch: '빛나는 뿔, 흩어진 별. 이곳에서 이야기가 시작된다.' // 임시 카피
  },

  notices: [
    { date: '2026.12.09', tag: 'INFO',      text: '세계관 소개 사이트를 오픈했습니다. (제작 중)' },
    { date: '2026.12.09', tag: 'CHARACTER', text: '텐키의 상세 프로필을 공개했습니다.' },
    { date: '2026.12.09', tag: 'COMING',    text: '나머지 11명의 상세 설정과 신규 캐릭터를 준비 중입니다.' }
  ],

  /* ---------- 길드 ---------- */
  guilds: [
    {
      id: 'maybon', name: '메이본', en: 'MAYBON', color: 'gold',
      concept: '절기 · 기념일', leader: 'lipday',
      tagline: '스카우트로만 문이 열리는 길드',
      desc: '길드마스터가 직접 스카우트한 센티넬들로만 이루어진 길드. 코드네임은 절기와 기념일에서 따온다.'
    },
    {
      id: 'spica', name: '스피카', en: 'SPICA', color: 'blue',
      concept: '별', leader: 'polaris',
      tagline: '별의 이름을 짊어진 센티넬들',
      desc: '별의 이름을 코드네임으로 쓰는 길드.'
    },
    {
      id: 'seiros', name: '세이로스', en: 'SEIROS', color: 'magenta',
      concept: '태양', leader: 'abyss',
      tagline: '태양 아래, 가장 눈부신 이름들',
      desc: '태양과 관련된 이름을 코드네임으로 쓰는 대형 길드. 세계 최강의 센티넬가 일개 길드원으로 적을 두고 있다.'
    }
  ],

  /* ---------- 랭크 ---------- */
  ranks: [
    { r: 'SSS', desc: '최상위 등급 · 세계 최강' },
    { r: 'SS', desc: '세계에서 손에 꼽히는 최상위 센티넬' },
    { r: 'S',  desc: '최상위권 센티넬' },
    { r: 'A',  desc: '준비 중' },
    { r: 'B',  desc: '준비 중' },
    { r: '…',  desc: '세부 랭크 체계는 정리 중' }
  ],

  /* ---------- 캐릭터 ---------- */
  characters: [
    {
      id: 'tenki', no: 1, name: '텐키', en: 'TENKI', guild: 'seiros', rank: 'SSS', detail: 'full',
      title: '세계 최강의 SSS랭크 센티넬',
      summary: '어차피 내가 이긴다. 막말과 깔보는 태도는 허세가 아니라 실력에서 나온다. 길드마스터 제안은 "그딴 건 니들끼리 해"라며 걷어차고, 일개 길드원 1로 남아 있지만 사실상 길드마스터 취급을 받는다.',
      tags: ['세계 최강', '반말', '단 음식', '오드아이', '낫 · 총'],
      profile: [
        ['코드네임', '텐키 (14세 각성 때부터 사용 중인 활동명)'],
        ['본명', '???', true],
        ['나이 / 성별', '24세 / 남성'],
        ['키', '173cm · 마른 체형'],
        ['랭크', 'SSS — 세계 최강'],
        ['소속', '세이로스 (길드원 1)'],
        ['거주지', '아르벨 시'],
        ['무기', '낫 · 총 (마젠타)']
      ],
      looks: [
        '흑발, 시크릿 투톤. 어깨까지 오는 길이에 긴 앞머리가 한쪽 눈을 덮는다.',
        '머리끝이 날카롭게 뻗쳐 있고, 정수리에 더듬이 같은 머리카락(아호게)이 한 가닥 있다.',
        '한쪽 귀 아래로 마젠타 리본으로 묶은 짧은 땋은 머리, 같은 쪽에 작은 만두머리가 하나 있다.',
        '오드아이. 오른쪽은 노란색, 왼쪽은 마젠타색. 눈매가 올라가 있다.',
        '머리 위에 몸에 붙지 않고 떠 있는 중간 길이의 마젠타색 뿔. 마력이 형상화된 것이다.',
        '목까지 올라오는 하이넥 테크웨어. 라이트 그레이 자켓에 흰색 이너, 차콜 그레이 바지.',
        '허리 벨트, 체인, 귀 피어싱 등 장신구가 많다. 몸에서 달달한 단내가 난다.',
        '남들 눈에는 잘생긴 쪽보다 조금 귀여운 쪽에 가깝다. (본인은 절대 인정하지 않는다.)'
      ],
      traits: [
        { h: '누구에게나 반말', t: '입이 험하고 제멋대로다. 존댓말은 협회 공식 보고 자리에서만 짧게 쓴다.' },
        { h: '실력에 대한 무한한 믿음', t: '"어차피 내가 이긴다"는 기조라 쉽게 당황하지 않는다. 허세처럼 보여도 꼭 허세만은 아니다.' },
        { h: '제 잘난 맛에 산다', t: '은근히 사람을 깔본다. 실력이 낮은 센티넬는 이름 대신 "야", "너"로 부른다.' },
        { h: '책임은 질색', t: '길드 회의에 나가지 않는다. 자유를 중요시하고 귀찮은 일은 전부 남에게 넘긴다.' },
        { h: '적이 많다', t: '그래서 니들이 뭘 할 수 있는데? — 비웃고 끝이다.' }
      ],
      innerHint: '단단한 태도 뒤에, 누구에게도 보이고 싶지 않은 무언가가 있다.',
      ability: {
        name: '뿔 무기화',
        desc: '센티넬 공통 능력인 뿔의 무기화. 텐키는 주로 낫과 총을 만든다.',
        points: ['근접전 — 낫', '장거리 — 총', '무기 색 — 전부 마젠타']
      },
      likes: ['슈크림 (최애)', '달고 짜고 매운 자극적인 음식', '유명 디저트 카페 순회'],
      dislikes: ['쓴 것', '채소', '"돼지"라는 말'],
      daily: [
        '집에 자주 있다. 대식가이고, 혼자 디저트 카페를 돌아다닌다.',
        '식사 중에 아는 척 말을 걸면 "먹는데 귀찮게 말 걸지 말고 꺼져".',
        '가끔 일주일 가까이 연락이 닿지 않는다. 사유는 알려져 있지 않다.'
      ],
      quotes: [
        '아니 그딴 귀찮은 건 니들끼리나 해. 난 갈 거니까.',
        '그딴 실력 갖고 센티넬 자칭하는 거 안 부끄럽냐?'
      ],
      relations: [
        { id: 'lipday', text: '세계 랭킹 2위, 메이본 길드마스터. 텐키를 강하게 의식한다.' }
      ],
      secrets: 4,
      expressions: [
        { k: 'default', label: '기본' },
        { k: 'annoyed', label: '짜증' },
        { k: 'smug',    label: '당연하지' },
        { k: 'eating',  label: '슈크림' }
      ]
    },

    /* ---------- MAYBON ---------- */
    {
      id: 'lipday', no: 2, name: '립데이', en: 'LIPDAY', guild: 'maybon', rank: 'SS', detail: 'draft',
      title: '메이본 길드마스터 · 세계 랭킹 2위',
      summary: '메이본의 길드마스터. 멤버 전원을 직접 스카우트했다. 세계 랭킹 2위.',
      tags: ['길드마스터', '세계 랭킹 2위', '도미넌트'],
      profile: [['코드네임', '립데이'], ['본명', '인터칼러리 노엘'], ['랭크', 'SS · 세계 랭킹 2위'], ['소속', '메이본 (길드마스터)']],
      looks: [], traits: [{ h: '도미넌트 성향', t: '' }], ability: null,
      relations: [{ id: 'tenki', text: '세계 1위인 텐키에게 강한 열등감과 질투를 품고 있다.' }], secrets: 0
    },
    {
      id: 'midsummer', no: 3, name: '미드서머', en: 'MIDSUMMER', guild: 'maybon', rank: 'S', detail: 'draft',
      title: '뿔 수집가',
      summary: '죽은 센티넬의 뿔 무기를 사들여 자택에 진열하는 수집가. 누구와도 잘 어울리지만 친구라고 부를 사람은 없다.',
      tags: ['뿔 수집가', '능글맞음', '올백 · 신부복 · 안경'],
      profile: [['코드네임', '미드서머'], ['본명', '미드서머 이브'], ['랭크', 'S'], ['소속', '메이본']],
      looks: ['올백 머리, 안경, 신부복 차림, 담배.'],
      traits: [{ h: '능글맞은 사교가', t: '누구와도 잘 어울리지만, 누구와도 선을 긋는다.' }],
      ability: { name: '타인의 뿔 사용', desc: '보통은 양도받지 않는 한 다른 사람의 뿔을 쓸 수 없지만, 그는 쓸 수 있다. 다만 자신보다 등급이 높은 센티넬의 뿔은 몸에 과부하가 온다.', points: ['뿔은 원래 주인의 이름으로 부른다', '부서진 뿔은 쓸 수 없다'] },
      relations: [{ id: 'tenki', text: '텐키의 뿔을 손에 넣을 날을 고대하고 있다.' }], secrets: 0
    },
    {
      id: 'polanight', no: 4, name: '폴라나이트', en: 'POLANIGHT', guild: 'maybon', rank: 'SS', detail: 'draft',
      title: '기억을 대가로 쓰는 자',
      summary: '능력을 쓸 때마다 기억이 조금씩 지워진다. 그래서 사소한 것까지 수첩에 적는다.',
      tags: ['대가형 능력', '수첩', '차가운 손'],
      profile: [['코드네임', '폴라나이트'], ['본명', '할로우 비질'], ['랭크', 'SS'], ['소속', '메이본']],
      looks: ['체온이 낮아 손이 늘 차갑다.'],
      traits: [{ h: '기록하는 습관', t: '수첩을 잃어버리는 순간이 가장 큰 위기다.' }],
      ability: { name: '대가형 능력', desc: '능력을 사용할 때마다 기억이 조금씩 지워진다.', points: [] },
      relations: [], secrets: 0
    },
    {
      id: 'ostara', no: 5, name: '오스타라', en: 'OSTARA', guild: 'maybon', rank: 'SS', detail: 'draft',
      title: '한 번 사는 인생, 마음대로',
      summary: '문란하고 제멋대로이지만 능력만큼은 확실해서 스카우트된 센티넬. 한 번 사는 인생이니 마음대로 살자는 주의.',
      tags: ['자유분방', '쾌락주의', '이단 신앙'],
      profile: [['코드네임', '오스타라'], ['본명', '발푸르기스 레블'], ['랭크', 'SS'], ['소속', '메이본']],
      looks: [], traits: [], ability: null, relations: [], secrets: 0
    },

    /* ---------- SPICA ---------- */
    {
      id: 'polaris', no: 6, name: '폴라리스', en: 'POLARIS', guild: 'spica', rank: 'SS', detail: 'draft',
      title: '스피카 길드마스터',
      summary: '스피카의 길드마스터. 소속 센티넬들의 사정을 모두 알고 있다.',
      tags: ['길드마스터', '핑크 단발', '보추 스타일', '후타나리'],
      profile: [['코드네임', '폴라리스'], ['본명', '안드로메다 로드스타'], ['랭크', 'SS'], ['소속', '스피카 (길드마스터)']],
      looks: ['핑크색 단발에 사이드 테일, 시크릿 투톤. 보추 스타일.'],
      traits: [], ability: null, relations: [], secrets: 0
    },
    {
      id: 'pollux', no: 7, name: '폴룩스', en: 'POLLUX', guild: 'spica', rank: 'B', detail: 'draft',
      title: '한쪽 눈을 가린 B급 센티넬',
      summary: '항상 무언가 중얼거린다. 전투가 끝나면 한참 손이 떨린다. 가끔 공황 발작을 일으킨다.',
      tags: ['B급', '안대', '중얼거림'],
      profile: [['코드네임', '폴룩스'], ['본명', '메시에 네뷸라'], ['랭크', 'B'], ['소속', '스피카']],
      looks: ['짙은 남색 머리, 한쪽 눈에 안대. 한쪽 귀가 잘 들리지 않는다.'],
      traits: [{ h: '먼저 떠나는 사람', t: '버려질까 봐 먼저 떠난다.' }],
      ability: null, relations: [], secrets: 3
    },
    {
      id: 'vega', no: 8, name: '베가', en: 'VEGA', guild: 'spica', rank: 'S', detail: 'draft',
      title: '실눈의 S급 센티넬',
      summary: '아직 공개된 정보가 적다.',
      tags: ['S급', '실눈'],
      profile: [['코드네임', '베가'], ['본명', '라이라 트라이앵글'], ['랭크', 'S'], ['소속', '스피카']],
      looks: ['실눈.'], traits: [], ability: null, relations: [], secrets: 0
    },
    {
      id: 'sirius', no: 9, name: '시리우스', en: 'SIRIUS', guild: 'spica', rank: 'SS', detail: 'draft',
      title: '인간에게 호기심 많은 SS급',
      summary: '무뚝뚝하지만 인간에 대한 호기심이 많다. 평범한 20대 남성의 말투를 쓰고, 의미심장한 웃음을 자주 짓는다. 어딘가 이상하다.',
      tags: ['무뚝뚝', '호기심', '의미심장한 웃음'],
      profile: [['코드네임', '시리우스'], ['본명', '시리우스 비'], ['랭크', 'SS'], ['소속', '스피카']],
      looks: [], traits: [{ h: '전투광', t: '전투가 시작되면 사람이 달라진다.' }],
      ability: null, relations: [], secrets: 1
    },

    /* ---------- SEIROS ---------- */
    {
      id: 'abyss', no: 10, name: '앱시스', en: 'ABYSS', guild: 'seiros', rank: 'SS', detail: 'draft',
      title: '세이로스 길드마스터',
      summary: '세이로스의 길드마스터.',
      tags: ['길드마스터', '선글라스', '롱 코트'],
      profile: [['코드네임', '앱시스'], ['본명', '라그랑주 포인트'], ['랭크', 'SS'], ['소속', '세이로스 (길드마스터)']],
      looks: ['한쪽은 반삭, 다른 한쪽은 초장발. 작고 동그란 중국식 선글라스. 하이넥에 종아리까지 오는 긴 코트.'],
      traits: [], ability: null, relations: [], secrets: 0
    },
    {
      id: 'helio', no: 11, name: '헬리오', en: 'HELIO', guild: 'seiros', rank: 'S', detail: 'draft',
      title: '쉬지 못하는 S급',
      summary: '의뢰와 던전을 닥치는 대로 뛰는 센티넬. 만성 수면 부족. 사냥이 괴로워 보이지만 그만두지 않는다.',
      tags: ['S급', '수면 부족', '의뢰 중독'],
      profile: [['코드네임', '헬리오'], ['본명', '로시 리미트'], ['랭크', 'S'], ['소속', '세이로스']],
      looks: [], traits: [], ability: null, relations: [], secrets: 1
    },
    {
      id: 'sunset', no: 12, name: '선셋', en: 'SUNSET', guild: 'seiros', rank: 'SS', detail: 'draft',
      title: '여장도 즐기는 SS급',
      summary: '파파카츠에 푹 빠져 있어 대디가 자주 바뀐다. 여장은 재밌고 파파들이 좋아하니까 한다.',
      tags: ['남자 갸루', '파파카츠', '여장'],
      profile: [['코드네임', '선셋'], ['본명', '레트로 그레이드'], ['랭크', 'SS'], ['소속', '세이로스']],
      looks: ['중단발. 남자 갸루 느낌.'], traits: [], ability: null, relations: [], secrets: 0
    }
  ],

  /* ---------- 갤러리 (이미지는 있다고 가정) ---------- */
  galleryTypes: [
    { k: 'all', label: 'ALL', ko: '전체' },
    { k: 'illust', label: 'ILLUST', ko: '일러스트' },
    { k: 'expr', label: 'EXPRESSION', ko: '표정' },
    { k: 'selfie', label: 'SELFIE', ko: '셀카' },
    { k: 'scene', label: 'SCENE', ko: '풍경' },
    { k: 'prop', label: 'PROP', ko: '소품' }
  ],
  gallery: [
    { type: 'illust', ar: '3/4',  title: '텐키 — 메인 일러스트',   chars: ['tenki'],     src: 'assets/img/gallery/illust_tenki_01.webp' },
    { type: 'scene',  ar: '16/9', title: '아르벨 시 야경',         chars: [],            src: 'assets/img/gallery/scene_arbel_night.webp' },
    { type: 'selfie', ar: '9/16', title: '텐키 — 디저트 카페 셀카', chars: ['tenki'],     src: 'assets/img/gallery/selfie_tenki_01.webp' },
    { type: 'expr',   ar: '1/1',  title: '텐키 — 짜증',            chars: ['tenki'],     src: 'assets/img/characters/tenki/expr_annoyed.webp' },
    { type: 'prop',   ar: '1/1',  title: '마젠타 낫',              chars: ['tenki'],     src: 'assets/img/gallery/prop_scythe.webp' },
    { type: 'illust', ar: '4/5',  title: '메이본 길드 일러스트',    chars: ['lipday', 'midsummer', 'polanight', 'ostara'], src: 'assets/img/gallery/illust_maybon.webp' },
    { type: 'scene',  ar: '3/2',  title: '던전 입구',              chars: [],            src: 'assets/img/gallery/scene_dungeon.webp' },
    { type: 'selfie', ar: '9/16', title: '선셋 — 거울 셀카',       chars: ['sunset'],    src: 'assets/img/gallery/selfie_sunset_01.webp' },
    { type: 'prop',   ar: '4/3',  title: '미드서머의 뿔 진열장',    chars: ['midsummer'], src: 'assets/img/gallery/prop_horn_case.webp' },
    { type: 'illust', ar: '16/9', title: '스피카 길드 일러스트',    chars: ['polaris', 'pollux', 'vega', 'sirius'], src: 'assets/img/gallery/illust_spica.webp' },
    { type: 'expr',   ar: '1/1',  title: '텐키 — 슈크림',          chars: ['tenki'],     src: 'assets/img/characters/tenki/expr_eating.webp' },
    { type: 'prop',   ar: '1/1',  title: '폴라나이트의 수첩',       chars: ['polanight'], src: 'assets/img/gallery/prop_notebook.webp' },
    { type: 'scene',  ar: '16/9', title: '길드 본부 옥상',         chars: [],            src: 'assets/img/gallery/scene_rooftop.webp' },
    { type: 'selfie', ar: '9/16', title: '헬리오 — 새벽 셀카',     chars: ['helio'],     src: 'assets/img/gallery/selfie_helio_01.webp' },
    { type: 'illust', ar: '3/4',  title: '세이로스 길드 일러스트',  chars: ['abyss', 'helio', 'sunset', 'tenki'], src: 'assets/img/gallery/illust_seiros.webp' },
    { type: 'prop',   ar: '1/1',  title: '슈크림 한 상자',         chars: ['tenki'],     src: 'assets/img/gallery/prop_cream_puff.webp' }
  ]
};
