// Tabbed reading: 사주명리 · 별자리 · 수비학 · 종합분석.
// Every text is generated from the birth date with fixed rules (no outside data).
(function () {
  var S = window.Saju;
  var esc = S.esc;
  var mod = S.mod;

  var EL_NATURE = ['나무', '불', '흙', '쇠', '물'];
  var EL_COLOR_NAME = ['초록색·청록색', '붉은색·주황색', '노란색·베이지색', '흰색·은색', '검은색·남색'];
  var EL_DIR = ['동쪽', '남쪽', '중앙', '서쪽', '북쪽'];
  var EL_NUM = ['3, 8', '2, 7', '5, 10', '4, 9', '1, 6'];
  var EL_SEASON = ['봄', '여름', '환절기', '가을', '겨울'];
  var EL_VIRTUE = ['인(仁) — 어짊과 성장', '예(禮) — 열정과 표현', '신(信) — 믿음과 중심', '의(義) — 결단과 원칙', '지(智) — 지혜와 유연함'];
  var EL_CAREER = [
    '교육, 기획, 출판, 디자인, 환경·의료처럼 사람과 아이디어를 키우는 분야',
    '방송, 예술, 마케팅, 강연, 스포츠처럼 자신을 드러내고 표현하는 분야',
    '부동산, 금융 관리, 행정, 컨설팅, 중재처럼 신뢰와 안정이 중요한 분야',
    '법률, 군·경찰, 엔지니어링, 경영 전략, 정밀 기술처럼 원칙과 결단이 필요한 분야',
    '연구, 무역, 정보기술, 심리 상담, 여행·물류처럼 흐름과 지혜를 다루는 분야'
  ];
  var EL_STRENGTH = [
    '성장에 대한 의지가 강하고 새로운 일을 시작하는 힘이 있습니다.',
    '열정과 표현력이 넘쳐 주변에 활력을 불어넣습니다.',
    '참을성과 포용력이 있어 사람들이 기대고 싶어 합니다.',
    '판단이 분명하고 맺고 끊음이 확실합니다.',
    '생각이 깊고 상황에 맞게 유연하게 대처합니다.'
  ];
  var EL_CAUTION = [
    '고집이 세지면 타협이 어려워질 수 있으니 한 발 물러서는 여유가 필요합니다.',
    '감정이 앞서 성급해지기 쉬우니 중요한 결정은 하루 묵혀 두세요.',
    '변화를 미루다 기회를 놓칠 수 있으니 작은 도전부터 시작해 보세요.',
    '말이 날카롭게 전달될 수 있으니 부드러운 표현을 의식해 보세요.',
    '생각이 많아 실행이 늦어질 수 있으니 기한을 정해 움직이세요.'
  ];

  // ----- 십신 (Ten Gods) -----
  function tenGod(dayStem, el, yang) {
    var de = S.STEM_EL[dayStem];
    var dYang = dayStem % 2 === 0;
    var same = dYang === yang;
    if (el === de) return same ? '비견' : '겁재';
    if (el === mod(de + 1, 5)) return same ? '식신' : '상관';
    if (el === mod(de + 2, 5)) return same ? '편재' : '정재';
    if (el === mod(de + 3, 5)) return same ? '편관' : '정관';
    return same ? '편인' : '정인';
  }

  var GOD_MEANING = {
    '비견': '나와 같은 기운. 자립심과 주체성, 동료·형제의 힘을 뜻합니다.',
    '겁재': '경쟁하는 같은 기운. 승부욕과 추진력, 때로는 재물의 분산을 뜻합니다.',
    '식신': '내가 낳는 기운. 재능, 먹을 복, 여유로운 표현력을 뜻합니다.',
    '상관': '내가 낳는 날선 기운. 창의력과 비판 정신, 틀을 깨는 힘을 뜻합니다.',
    '편재': '내가 다스리는 큰 재물. 사업 감각, 활동적인 돈의 흐름을 뜻합니다.',
    '정재': '내가 다스리는 바른 재물. 꾸준한 수입, 성실함과 신용을 뜻합니다.',
    '편관': '나를 다스리는 강한 기운. 도전, 압박을 이겨내는 카리스마를 뜻합니다.',
    '정관': '나를 다스리는 바른 기운. 명예, 책임감, 조직 안의 신뢰를 뜻합니다.',
    '편인': '나를 돕는 독특한 기운. 직관, 특수한 재능과 연구심을 뜻합니다.',
    '정인': '나를 돕는 바른 기운. 학문, 어머니의 보살핌, 문서 운을 뜻합니다.'
  };

  var YEAR_LUCK = {
    '비견': '나와 같은 기운이 들어오는 해입니다. 자신감이 커지고 독립적인 일을 벌이기 좋지만, 동업이나 돈거래는 신중히 하세요.',
    '겁재': '경쟁과 승부의 기운이 강한 해입니다. 추진력은 좋으나 지출이 늘 수 있으니 재정 관리에 신경 쓰세요.',
    '식신': '재능과 여유의 해입니다. 하고 싶던 공부나 취미, 창작을 시작하면 결실이 따릅니다.',
    '상관': '표현과 변화의 해입니다. 새로운 아이디어가 빛나지만, 윗사람과의 말다툼은 피하는 것이 좋습니다.',
    '편재': '활동적인 재물의 해입니다. 사업 확장, 투자, 이동이 많아지며 기회가 넓어집니다.',
    '정재': '안정적인 재물의 해입니다. 꾸준히 쌓아 온 노력이 수입과 신용으로 돌아옵니다.',
    '편관': '도전과 시험의 해입니다. 압박이 있지만 이겨내면 한 단계 성장하는 계기가 됩니다.',
    '정관': '명예와 책임의 해입니다. 승진, 자격, 인정받는 일이 생기기 쉽습니다.',
    '편인': '직관과 연구의 해입니다. 전문 분야를 깊게 파고들거나 새로운 기술을 익히기 좋습니다.',
    '정인': '배움과 도움의 해입니다. 귀인의 도움, 계약·문서 운이 좋아집니다.'
  };

  function yinYang(i) { return i % 2 === 0 ? '양' : '음'; }

  function pillarList(label, hanja, p) {
    if (!p) return '<li><b>' + label + ' (' + hanja + '):</b> 알 수 없음 (태어난 시간 미입력)</li>';
    var se = S.STEM_EL[p.s], be = S.BRANCH_EL[p.b];
    return '<li><b>' + label + ' (' + hanja + '): ' + S.STEMS[p.s] + S.BRANCHES[p.b] + ' (' + S.STEMS_KO[p.s] + S.BRANCHES_KO[p.b] + ')</b><ul>' +
      '<li>천간: ' + S.STEMS[p.s] + ['木', '火', '土', '金', '水'][se] + ' (' + S.STEMS_KO[p.s] + S.EL_SHORT[se] + ') - ' + yinYang(p.s) + '의 ' + EL_NATURE[se] + '</li>' +
      '<li>지지: ' + S.BRANCHES[p.b] + ['木', '火', '土', '金', '水'][be] + ' (' + S.BRANCHES_KO[p.b] + S.EL_SHORT[be] + ') - ' + yinYang(p.b) + '의 ' + EL_NATURE[be] + ' (' + S.ANIMALS[p.b] + ')</li>' +
      '</ul></li>';
  }

  // ----- 별자리 -----
  var SIGNS = {
    '양자리': { range: '3월 21일 ~ 4월 19일', el: '불', mode: '활동궁', planet: '화성', key: '개척·용기·솔직함', good: '사자자리, 사수자리, 쌍둥이자리', color: '빨간색', day: '화요일',
      text: '황도 12궁의 첫 번째 별자리로, 무엇이든 먼저 시작하는 개척자입니다. 망설임 없이 행동하고 솔직하게 감정을 드러내며, 경쟁 상황에서 오히려 힘이 납니다.', care: '시작은 빠르지만 마무리가 약해질 수 있으니 끝까지 해내는 습관을 들이세요.' },
    '황소자리': { range: '4월 20일 ~ 5월 20일', el: '흙', mode: '고정궁', planet: '금성', key: '안정·감각·끈기', good: '처녀자리, 염소자리, 게자리', color: '초록색', day: '금요일',
      text: '편안함과 아름다움을 사랑하는 감각파입니다. 서두르지 않고 차근차근 쌓아 올리며, 한번 마음먹은 일은 끝까지 지켜냅니다.', care: '변화를 지나치게 꺼리면 기회를 놓칠 수 있으니 새로운 경험에도 마음을 열어 보세요.' },
    '쌍둥이자리': { range: '5월 21일 ~ 6월 21일', el: '공기', mode: '변통궁', planet: '수성', key: '호기심·소통·재치', good: '천칭자리, 물병자리, 양자리', color: '노란색', day: '수요일',
      text: '호기심이 많고 말과 글에 재능이 있는 소통가입니다. 다양한 관심사를 오가며 정보를 빠르게 흡수하고, 어디서든 분위기를 밝게 만듭니다.', care: '관심이 쉽게 옮겨 가니 중요한 일 하나에 집중하는 시간을 따로 정해 두세요.' },
    '게자리': { range: '6월 22일 ~ 7월 22일', el: '물', mode: '활동궁', planet: '달', key: '보살핌·감수성·가족', good: '전갈자리, 물고기자리, 황소자리', color: '은색', day: '월요일',
      text: '정이 많고 가까운 사람을 지키려는 마음이 강합니다. 감수성이 풍부해 다른 사람의 기분을 잘 알아차리고, 따뜻한 보금자리를 만드는 데 재능이 있습니다.', care: '상처를 마음에 오래 담아 두기 쉬우니 감정을 솔직하게 나누는 연습이 필요합니다.' },
    '사자자리': { range: '7월 23일 ~ 8월 22일', el: '불', mode: '고정궁', planet: '태양', key: '자신감·리더십·관대함', good: '양자리, 사수자리, 천칭자리', color: '금색', day: '일요일',
      text: '태양처럼 당당하고 존재감이 큰 리더입니다. 무대 위에서 빛나며, 아끼는 사람에게는 아낌없이 베푸는 너그러움이 있습니다.', care: '인정받고 싶은 마음이 커지면 자존심이 상하기 쉬우니 남의 공도 함께 빛내 주세요.' },
    '처녀자리': { range: '8월 23일 ~ 9월 22일', el: '흙', mode: '변통궁', planet: '수성', key: '분석·성실·섬세함', good: '황소자리, 염소자리, 전갈자리', color: '남색', day: '수요일',
      text: '꼼꼼하고 분석적인 완벽주의자입니다. 작은 부분까지 놓치지 않으며, 실용적인 방법으로 문제를 해결하고 남을 돕는 데서 보람을 느낍니다.', care: '스스로에게 너무 엄격해지기 쉬우니 70점에서도 만족하는 여유를 가지세요.' },
    '천칭자리': { range: '9월 23일 ~ 10월 23일', el: '공기', mode: '활동궁', planet: '금성', key: '조화·균형·미적 감각', good: '쌍둥이자리, 물병자리, 사자자리', color: '분홍색', day: '금요일',
      text: '균형과 조화를 중시하는 외교관입니다. 공정하게 판단하려 애쓰고 세련된 미적 감각을 지녔으며, 사람 사이의 갈등을 부드럽게 풀어냅니다.', care: '모두를 만족시키려다 결정을 미루기 쉬우니 내 마음의 기준을 먼저 세우세요.' },
    '전갈자리': { range: '10월 24일 ~ 11월 22일', el: '물', mode: '고정궁', planet: '명왕성·화성', key: '집중·통찰·열정', good: '게자리, 물고기자리, 처녀자리', color: '자주색', day: '화요일',
      text: '깊이 파고드는 집중력과 꿰뚫어 보는 통찰력을 지녔습니다. 겉으로는 차분하지만 속에는 뜨거운 열정이 있고, 한번 맺은 인연에 끝까지 충실합니다.', care: '의심이 깊어지면 관계가 경직될 수 있으니 믿음을 먼저 건네 보세요.' },
    '사수자리': { range: '11월 23일 ~ 12월 21일', el: '불', mode: '변통궁', planet: '목성', key: '자유·모험·낙천', good: '양자리, 사자자리, 물병자리', color: '보라색', day: '목요일',
      text: '넓은 세상을 향해 활을 겨누는 모험가입니다. 낙천적이고 솔직하며, 여행과 배움을 통해 시야를 넓히는 것을 즐깁니다.', care: '약속을 가볍게 여기는 것처럼 보일 수 있으니 작은 약속부터 꼭 지키세요.' },
    '염소자리': { range: '12월 22일 ~ 1월 19일', el: '흙', mode: '활동궁', planet: '토성', key: '책임·인내·목표', good: '황소자리, 처녀자리, 물고기자리', color: '갈색', day: '토요일',
      text: '높은 산을 한 걸음씩 오르는 노력파입니다. 책임감이 강하고 현실적인 목표를 세워 꾸준히 이뤄 내며, 시간이 갈수록 빛을 발합니다.', care: '일에 몰두하다 휴식을 잊기 쉬우니 스스로를 돌보는 시간을 꼭 챙기세요.' },
    '물병자리': { range: '1월 20일 ~ 2월 18일', el: '공기', mode: '고정궁', planet: '천왕성·토성', key: '독창성·자유·인류애', good: '쌍둥이자리, 천칭자리, 사수자리', color: '하늘색', day: '토요일',
      text: '남다른 생각으로 미래를 내다보는 혁신가입니다. 틀에 얽매이지 않고 독창적인 아이디어를 내며, 모두에게 이로운 일에 관심이 많습니다.', care: '감정 표현이 서툴러 차가워 보일 수 있으니 마음을 말로 전해 보세요.' },
    '물고기자리': { range: '2월 19일 ~ 3월 20일', el: '물', mode: '변통궁', planet: '해왕성·목성', key: '공감·상상력·예술성', good: '게자리, 전갈자리, 염소자리', color: '청록색', day: '목요일',
      text: '풍부한 상상력과 깊은 공감 능력을 지닌 몽상가입니다. 예술적 감수성이 뛰어나고, 다른 사람의 아픔을 내 일처럼 느낍니다.', care: '현실과 꿈의 경계가 흐려지기 쉬우니 구체적인 계획으로 꿈을 붙잡으세요.' }
  };

  var WEST_EL_TEXT = {
    '불': '열정과 행동력의 원소로, 직관적으로 움직이고 분위기를 주도합니다.',
    '흙': '현실과 안정의 원소로, 눈에 보이는 결과를 차근차근 만들어 냅니다.',
    '공기': '지성과 소통의 원소로, 생각과 사람을 연결하는 데 능합니다.',
    '물': '감정과 직관의 원소로, 마음의 흐름을 깊이 읽어 냅니다.'
  };
  var MODE_TEXT = {
    '활동궁': '계절이 시작되는 별자리로, 먼저 움직이고 일을 시작하는 힘이 있습니다.',
    '고정궁': '계절의 한가운데 별자리로, 한번 정한 것을 지키는 끈기가 있습니다.',
    '변통궁': '계절이 바뀌는 별자리로, 변화에 맞춰 유연하게 적응합니다.'
  };

  // ----- 수비학 -----
  function reduce(n, keepMaster) {
    while (n > 9 && !(keepMaster && (n === 11 || n === 22 || n === 33))) {
      n = String(n).split('').reduce(function (a, c) { return a + +c; }, 0);
    }
    return n;
  }

  var NUM = {
    1: { name: '개척자', key: '독립·리더십·시작', text: '스스로 길을 만드는 사람입니다. 독립심이 강하고 새로운 일을 처음 시작하는 데 탁월합니다.', care: '혼자 모든 것을 해내려 하기보다 도움을 받아들이는 법을 배우세요.' },
    2: { name: '조율자', key: '협력·배려·균형', text: '사람 사이를 잇는 다리 같은 사람입니다. 섬세하게 마음을 살피고 협력으로 일을 완성합니다.', care: '남의 기대에 맞추느라 자신을 잃지 않도록 주의하세요.' },
    3: { name: '표현가', key: '창의·소통·기쁨', text: '말과 글, 예술로 세상을 밝히는 사람입니다. 밝은 에너지로 주변을 즐겁게 만듭니다.', care: '에너지가 여러 곳으로 흩어지지 않게 우선순위를 정하세요.' },
    4: { name: '건설자', key: '성실·질서·기반', text: '튼튼한 토대를 쌓는 사람입니다. 계획적이고 성실해 맡은 일을 끝까지 책임집니다.', care: '규칙에 얽매여 융통성을 잃지 않도록 여유를 두세요.' },
    5: { name: '모험가', key: '자유·변화·경험', text: '다양한 경험으로 성장하는 사람입니다. 변화를 두려워하지 않고 새로운 환경에 빠르게 적응합니다.', care: '자유를 좇다 책임을 놓치지 않도록 균형을 잡으세요.' },
    6: { name: '보호자', key: '사랑·책임·조화', text: '가족과 공동체를 돌보는 사람입니다. 책임감과 따뜻한 마음으로 주변을 품습니다.', care: '남을 돌보느라 자신을 소홀히 하지 않도록 하세요.' },
    7: { name: '탐구자', key: '분석·지혜·내면', text: '진리를 찾아 깊이 생각하는 사람입니다. 분석력과 직관이 뛰어나 본질을 꿰뚫습니다.', care: '혼자만의 세계에 머물지 말고 생각을 나누는 시간을 가지세요.' },
    8: { name: '성취자', key: '야망·권위·풍요', text: '목표를 현실로 만드는 사람입니다. 실행력과 경영 감각이 있어 물질적 성취를 이룹니다.', care: '성과에만 매달려 관계를 놓치지 않도록 주의하세요.' },
    9: { name: '인도주의자', key: '포용·이상·나눔', text: '더 큰 세상을 품는 사람입니다. 너그럽고 이상이 높아 많은 사람에게 영감을 줍니다.', care: '지나간 일에 미련을 두기보다 새로운 장을 여는 용기를 가지세요.' },
    11: { name: '직관의 메신저 (마스터 넘버)', key: '영감·직관·이상', text: '2의 섬세함에 강한 영감이 더해진 마스터 넘버입니다. 직관이 뛰어나고 사람들에게 깨달음을 전하는 역할을 합니다.', care: '예민함이 불안으로 번지지 않도록 마음을 안정시키는 습관을 들이세요.' },
    22: { name: '위대한 건설자 (마스터 넘버)', key: '비전·실현·규모', text: '4의 성실함에 큰 비전이 더해진 마스터 넘버입니다. 꿈을 현실의 구조물로 바꾸는 힘이 있습니다.', care: '스스로에게 거는 기대가 너무 커지지 않도록 단계별로 나아가세요.' },
    33: { name: '헌신의 스승 (마스터 넘버)', key: '사랑·치유·헌신', text: '6의 사랑에 깊은 헌신이 더해진 마스터 넘버입니다. 다른 사람을 치유하고 이끄는 따뜻한 힘이 있습니다.', care: '모든 짐을 혼자 지려 하지 말고 경계를 세우세요.' }
  };

  var PERSONAL_YEAR = {
    1: '새로운 9년 주기가 시작되는 해입니다. 씨앗을 뿌리듯 새로운 계획을 세우고 시작하세요.',
    2: '협력과 기다림의 해입니다. 서두르기보다 관계를 다지며 때를 기다리세요.',
    3: '표현과 사교의 해입니다. 만남이 많아지고 창의적인 일이 잘 풀립니다.',
    4: '기초를 다지는 해입니다. 성실하게 일하고 생활의 틀을 정비하세요.',
    5: '변화와 이동의 해입니다. 예상치 못한 기회가 오니 열린 마음으로 받아들이세요.',
    6: '가정과 책임의 해입니다. 가족, 연인, 가까운 사람과의 관계에 마음을 쓰세요.',
    7: '성찰과 공부의 해입니다. 내면을 돌아보고 전문성을 키우기 좋습니다.',
    8: '성과와 수확의 해입니다. 그동안의 노력이 재물과 인정으로 돌아옵니다.',
    9: '마무리와 정리의 해입니다. 끝낼 것은 끝내고 다음 주기를 준비하세요.'
  };

  // ----- Tab bodies -----
  function sajuTab(r, dt, o) {
    var name = esc(o.name);
    var c = r.counts;
    var max = Math.max.apply(null, c), min = Math.min.apply(null, c);
    var strong = c.indexOf(max), weak = c.indexOf(min);
    var de = S.STEM_EL[r.day.s];
    var gods = [];
    [['년간', r.year], ['월간', r.month], ['시간', r.hour]].forEach(function (x) {
      if (x[1]) gods.push([x[0], S.STEMS[x[1].s], tenGod(r.day.s, S.STEM_EL[x[1].s], x[1].s % 2 === 0)]);
    });
    [['년지', r.year], ['월지', r.month], ['일지', r.day], ['시지', r.hour]].forEach(function (x) {
      if (x[1]) gods.push([x[0], S.BRANCHES[x[1].b], tenGod(r.day.s, S.BRANCH_EL[x[1].b], x[1].b % 2 === 0)]);
    });
    var thisYear = new Date().getFullYear();
    var yp = S.calc(thisYear, 6, 15, null).year;
    var yGod = tenGod(r.day.s, S.STEM_EL[yp.s], yp.s % 2 === 0);

    return '' +
      '<p>' + name + '님의 사주팔자를 풀이해 드립니다. ' +
      (r.hour ? '태어난 시까지 포함한 여덟 글자(사주팔자)를 모두 바탕으로 풀이합니다.' :
        '태어난 시를 알 수 없어 삼주(년주, 월주, 일주)를 바탕으로 풀이하며, 이는 사주 해석의 깊이에 다소 한계가 있음을 미리 알려드립니다. 하지만 주어진 정보만으로도 타고난 기질과 운의 흐름을 충분히 엿볼 수 있습니다.') + '</p>' +
      '<hr>' +
      '<h3>1. 사주팔자 (년주·월주·일주·시주)</h3>' +
      '<p>' + name + '님은 ' + dt.y + '년 ' + (o.lunar ? '음력' : '양력') + ' ' + dt.m + '월 ' + dt.d + '일에 태어나셨습니다.<br>생년월일' + (r.hour ? '시' : '') + '를 바탕으로 한 사주는 다음과 같습니다.</p>' +
      '<div class="pillars">' + S.pillarHtml('시주', r.hour) + S.pillarHtml('일주', r.day) + S.pillarHtml('월주', r.month) + S.pillarHtml('년주', r.year) + '</div>' +
      '<ul class="tree">' + pillarList('년주', '年柱', r.year) + pillarList('월주', '月柱', r.month) + pillarList('일주', '日柱', r.day) + pillarList('시주', '時柱', r.hour) + '</ul>' +
      '<h3>2. 일간 — 나를 나타내는 글자</h3>' +
      '<p>일주의 천간 <b class="' + S.EL_CLASS[de] + '">' + S.STEMS[r.day.s] + '(' + S.STEMS_KO[r.day.s] + ')</b>은 ' + yinYang(r.day.s) + '의 ' + EL_NATURE[de] + '로, 사주의 주인공인 ' + name + '님 자신을 뜻합니다. ' + S.DAY_MASTER[r.day.s] + '</p>' +
      '<p>' + S.EL_KO[de] + '의 덕목은 ' + EL_VIRTUE[de] + '이며, ' + EL_SEASON[de] + '의 기운과 닮았습니다.</p>' +
      '<h3>3. 오행 분포</h3>' + S.barsHtml(c) +
      '<p style="margin-top:12px">가장 강한 기운은 <b class="' + S.EL_CLASS[strong] + '">' + S.EL_KO[strong] + '</b>, 가장 약한 기운은 <b class="' + S.EL_CLASS[weak] + '">' + S.EL_KO[weak] + '</b>입니다. ' + S.EL_ADVICE[weak] + '</p>' +
      '<h3>4. 십신 — 글자 사이의 관계</h3>' +
      '<p>일간 ' + S.STEMS[r.day.s] + '을 기준으로 다른 글자들이 어떤 역할을 하는지 살펴봅니다.</p>' +
      '<ul class="gods">' + gods.map(function (g) { return '<li><span>' + g[0] + ' ' + g[1] + '</span><b>' + g[2] + '</b><em>' + GOD_MEANING[g[2]] + '</em></li>'; }).join('') + '</ul>' +
      '<h3>5. ' + thisYear + '년 운세 (' + S.STEMS_KO[yp.s] + S.BRANCHES_KO[yp.b] + '년 · ' + S.STEMS[yp.s] + S.BRANCHES[yp.b] + ')</h3>' +
      '<p>올해의 천간 ' + S.STEMS[yp.s] + '은 ' + name + '님에게 <b>' + yGod + '</b>에 해당합니다. ' + YEAR_LUCK[yGod] + '</p>' +
      '<p>띠: <b>' + S.ANIMALS[r.year.b] + '띠</b> (' + S.BRANCHES[r.year.b] + ')</p>';
  }

  function starTab(dt, o) {
    var signName = S.zodiac(dt.m, dt.d);
    var z = SIGNS[signName];
    return '' +
      '<p>' + esc(o.name) + '님의 태양 별자리는 <b>' + signName + '</b>입니다. 태어난 날 태양이 머물던 별자리로, 겉으로 드러나는 성격과 삶의 방향을 보여 줍니다.</p>' +
      '<hr>' +
      '<div class="chips">' +
      '<div class="chip"><div class="k">기간</div><div class="v">' + z.range + '</div></div>' +
      '<div class="chip"><div class="k">원소 · 성질</div><div class="v">' + z.el + ' · ' + z.mode + '</div></div>' +
      '<div class="chip"><div class="k">수호성</div><div class="v">' + z.planet + '</div></div>' +
      '</div>' +
      '<h3>1. 성격</h3><p>' + z.text + '</p><p>키워드: <b>' + z.key + '</b></p>' +
      '<h3>2. 원소와 성질</h3><ul class="tree">' +
      '<li><b>' + z.el + '의 원소:</b> ' + WEST_EL_TEXT[z.el] + '</li>' +
      '<li><b>' + z.mode + ':</b> ' + MODE_TEXT[z.mode] + '</li></ul>' +
      '<h3>3. 주의할 점</h3><p>' + z.care + '</p>' +
      '<h3>4. 잘 맞는 별자리 · 행운</h3><ul class="tree">' +
      '<li><b>잘 맞는 별자리:</b> ' + z.good + '</li>' +
      '<li><b>행운의 색:</b> ' + z.color + '</li>' +
      '<li><b>행운의 요일:</b> ' + z.day + '</li></ul>';
  }

  function numTab(dt, o) {
    var lp = S.lifePath(dt.y, dt.m, dt.d);
    var bd = reduce(dt.d, true);
    var thisYear = new Date().getFullYear();
    var py = reduce(reduce(dt.m) + reduce(dt.d) + reduce(thisYear));
    var n = NUM[lp], b = NUM[bd];
    var digits = String(dt.y) + String(dt.m) + String(dt.d);
    return '' +
      '<p>수비학은 생년월일의 숫자를 더해 한 자리(또는 11·22·33 마스터 넘버)로 줄여 타고난 성향을 읽는 방법입니다.</p>' +
      '<hr>' +
      '<div class="chips">' +
      '<div class="chip"><div class="k">생명수</div><div class="v">' + lp + '</div></div>' +
      '<div class="chip"><div class="k">생일수</div><div class="v">' + bd + '</div></div>' +
      '<div class="chip"><div class="k">' + thisYear + ' 개인년수</div><div class="v">' + py + '</div></div>' +
      '</div>' +
      '<h3>1. 생명수 ' + lp + ' — ' + n.name + '</h3>' +
      '<p>계산: ' + digits.split('').join(' + ') + ' → <b>' + lp + '</b></p>' +
      '<p>' + n.text + '</p><p>키워드: <b>' + n.key + '</b></p><p>' + n.care + '</p>' +
      '<h3>2. 생일수 ' + bd + ' — ' + b.name + '</h3>' +
      '<p>태어난 날(' + dt.d + '일)이 주는 재능입니다. ' + b.text + '</p>' +
      '<h3>3. ' + thisYear + '년 개인년수 ' + py + '</h3>' +
      '<p>계산: ' + dt.m + '월 + ' + dt.d + '일 + ' + thisYear + '년 → <b>' + py + '</b></p>' +
      '<p>' + PERSONAL_YEAR[py] + '</p>';
  }

  function totalTab(r, dt, o) {
    var name = esc(o.name);
    var c = r.counts;
    var strong = c.indexOf(Math.max.apply(null, c));
    var weak = c.indexOf(Math.min.apply(null, c));
    var de = S.STEM_EL[r.day.s];
    var z = SIGNS[S.zodiac(dt.m, dt.d)];
    var lp = S.lifePath(dt.y, dt.m, dt.d);
    var n = NUM[lp];
    var westMatch = { '불': 1, '흙': 2, '공기': 3, '물': 4 }[z.el];
    var harmony = (westMatch === de || (z.el === '공기' && de === 0))
      ? '동양의 일간 기운과 서양 별자리의 원소가 같은 방향을 가리켜, 타고난 성향이 뚜렷하고 일관됩니다.'
      : '동양의 일간 기운과 서양 별자리의 원소가 서로 다른 색을 띠어, 상황에 따라 여러 얼굴을 보여 주는 입체적인 성향입니다.';

    return '' +
      '<p>사주명리, 별자리, 수비학 세 가지 관점을 하나로 모아 ' + name + '님의 모습을 정리했습니다.</p>' +
      '<hr>' +
      '<h3>1. 핵심 키워드</h3>' +
      '<div class="kw"><span class="' + S.EL_CLASS[de] + '">' + S.EL_KO[de] + ' 일간</span><span>' + S.zodiac(dt.m, dt.d) + '</span><span>생명수 ' + lp + ' · ' + n.name.replace(/ \(.*\)/, '') + '</span></div>' +
      '<p>' + harmony + '</p>' +
      '<h3>2. 강점</h3><ul class="tree">' +
      '<li><b>사주:</b> ' + EL_STRENGTH[de] + ' 특히 ' + S.EL_KO[strong] + ' 기운이 넉넉해 ' + EL_STRENGTH[strong] + '</li>' +
      '<li><b>별자리:</b> ' + z.key + '의 기질이 돋보입니다.</li>' +
      '<li><b>수비학:</b> ' + n.key + '의 힘을 타고났습니다.</li></ul>' +
      '<h3>3. 주의할 점</h3><ul class="tree">' +
      '<li>' + EL_CAUTION[strong] + '</li>' +
      '<li>' + z.care + '</li>' +
      '<li>' + n.care + '</li></ul>' +
      '<h3>4. 어울리는 일</h3><p>' + EL_CAREER[de] + '에서 능력을 발휘하기 좋습니다.</p>' +
      '<h3>5. 행운을 부르는 요소</h3>' +
      '<p>부족한 <b class="' + S.EL_CLASS[weak] + '">' + S.EL_KO[weak] + '</b> 기운을 채우면 균형이 좋아집니다.</p>' +
      '<div class="chips">' +
      '<div class="chip"><div class="k">행운의 색</div><div class="v">' + EL_COLOR_NAME[weak] + '</div></div>' +
      '<div class="chip"><div class="k">행운의 방향</div><div class="v">' + EL_DIR[weak] + '</div></div>' +
      '<div class="chip"><div class="k">행운의 숫자</div><div class="v">' + EL_NUM[weak] + '</div></div>' +
      '</div>' +
      '<h3>6. 한 줄 조언</h3>' +
      '<p class="advice">“' + S.DAY_MASTER[r.day.s].split('. ')[0] + '. 그 힘을 믿되, ' + EL_CAUTION[strong].replace(/\.$/, '') + '.”</p>';
  }

  var TABS = [
    ['saju', '☯', '사주명리'],
    ['star', '✦', '별자리'],
    ['num', '∞', '수비학'],
    ['total', '◈', '종합분석']
  ];

  // opts: { name, lunar }
  function tabsHtml(r, dt, opts) {
    var o = opts || {};
    if (!o.name) o.name = '당신';
    var bodies = {
      saju: sajuTab(r, dt, o),
      star: starTab(dt, o),
      num: numTab(dt, o),
      total: totalTab(r, dt, o)
    };
    return '<div class="reading">' +
      '<div class="tabs" role="tablist">' + TABS.map(function (t, i) {
        return '<button type="button" class="tab' + (i === 0 ? ' on' : '') + '" role="tab" aria-selected="' + (i === 0) + '" data-tab="' + t[0] + '">' +
          '<span class="ti" aria-hidden="true">' + t[1] + '</span><span class="tl">' + t[2] + '</span></button>';
      }).join('') + '</div>' +
      TABS.map(function (t, i) {
        return '<div class="tab-panel' + (i === 0 ? '' : ' hidden') + '" role="tabpanel" data-panel="' + t[0] + '"><article class="prose">' + bodies[t[0]] + '</article></div>';
      }).join('') +
      S.SOURCE_HTML +
      '</div>';
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.reading .tab');
    if (!btn) return;
    var root = btn.closest('.reading');
    var key = btn.getAttribute('data-tab');
    root.querySelectorAll('.tab').forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('on', on);
      b.setAttribute('aria-selected', on);
    });
    root.querySelectorAll('.tab-panel').forEach(function (p) {
      p.classList.toggle('hidden', p.getAttribute('data-panel') !== key);
      if (p.getAttribute('data-panel') === key) p.scrollTop = 0;
    });
  });

  S.tabsHtml = tabsHtml;
})();
