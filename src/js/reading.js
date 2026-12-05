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

  // ----- helpers for the detailed tabs -----
  var SD = window.SajuData, ST = window.StarData, ND = window.NumData, E = window.Ephem;
  var RS = window.RichSaju || {}, RO = window.RichOther || {};
  var EL_HANJA = ['木', '火', '土', '金', '水'];

  function pctBars(labels, values, colors, suffix) {
    var max = Math.max.apply(null, values.concat([1]));
    return '<div class="bars">' + labels.map(function (l, i) {
      return '<div class="bar"><span>' + l + '</span><div class="track"><div class="fill" style="width:' + Math.round(values[i] / max * 100) + '%;background:' + colors[i] + '"></div></div><span class="n">' + values[i] + (suffix || '') + '</span></div>';
    }).join('') + '</div>';
  }
  function tbl(head, rows) {
    return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function ageText(a) { return Math.floor(a) + '세'; }
  function clock(hh, mm) { return hh + '시 ' + (mm < 10 ? '0' : '') + mm + '분'; }
  function elSpan(el, text) { return '<b class="' + S.EL_CLASS[el] + '">' + text + '</b>'; }
  function stemCell(s) { return '<span class="' + S.EL_CLASS[S.STEM_EL[s]] + '">' + S.STEMS[s] + '(' + S.STEMS_KO[s] + ')</span>'; }
  function branchCell(b) { return '<span class="' + S.EL_CLASS[S.BRANCH_EL[b]] + '">' + S.BRANCHES[b] + '(' + S.BRANCHES_KO[b] + ')</span>'; }

  // ----- Tab bodies -----
  function sajuTab(r, dt, o) {
    var name = esc(o.name);
    var A = S.analyze(r, { gender: o.gender });
    var det = A.detail;
    var c = r.counts;
    var de = S.STEM_EL[r.day.s];
    var now = new Date();
    var thisYear = now.getFullYear();
    var st = A.strength, yg = A.yongsin;
    var places = [['hour', '시주'], ['day', '일주'], ['month', '월주'], ['year', '년주']];

    // 1. chart table
    var table = tbl(['구분'].concat(places.map(function (p) { return p[1]; })), [
      ['천간 십신'].concat(places.map(function (p) { var d = det[p[0]]; return d ? d.godStem : '?'; })),
      ['천간'].concat(places.map(function (p) { var d = det[p[0]]; return d ? stemCell(d.p.s) : '?'; })),
      ['지지'].concat(places.map(function (p) { var d = det[p[0]]; return d ? branchCell(d.p.b) : '?'; })),
      ['지지 십신(정기)'].concat(places.map(function (p) { var d = det[p[0]]; return d ? d.godBranch : '?'; })),
      ['지장간'].concat(places.map(function (p) {
        var d = det[p[0]];
        return d ? d.hidden.map(function (h) { return S.STEMS[h.stem] + (h.main ? '<sup>정</sup>' : ''); }).join(' ') : '?';
      })),
      ['12운성'].concat(places.map(function (p) { var d = det[p[0]]; return d ? d.stage : '?'; })),
      ['납음오행'].concat(places.map(function (p) { var d = det[p[0]]; return d ? d.napeum[0] : '?'; }))
    ]);

    var ambiguity = r.ambiguous
      ? '<p class="warn">⚠ ' + dt.m + '월 ' + dt.d + '일은 절기(' + r.ambiguous.name + ')가 바뀌는 날로, 입기 시각은 약 ' + clock(r.ambiguous.hh, r.ambiguous.mm) + '입니다. ' +
        (r.ambiguous.known ? '입력하신 시진이 이 시각을 포함하므로 년주·월주가 바뀔 수 있습니다. 정확한 출생 시각으로 한 번 더 확인해 보세요.' : '태어난 시간을 모르면 년주·월주가 하루 안에서도 달라질 수 있습니다. 출생 시간을 알면 선택해 주세요.') + '</p>'
      : '';

    // 3. weighted strength
    var groupColors = ['#f2a93b', '#4aa55a', '#c9922e', '#e8553a', '#3f7fd0'];
    var gBars = pctBars(SD.GROUP_NAME, st.groups, groupColors, '%');
    var maxG = st.groups.indexOf(Math.max.apply(null, st.groups));
    var minG = st.groups.indexOf(Math.min.apply(null, st.groups));

    // 4. 용신
    var yongMain = yg.mainEl;
    var yongText = '<p>일간의 힘과 주변 기운을 저울질하면 이 사주는 <b>' + st.level + '</b>(일간을 돕는 힘 ' + st.ratio + '%)입니다. ' + SD.STRENGTH_TEXT[st.level] + '</p>' +
      '<p>사주의 틀은 월지에서 읽는 <b>' + A.gyeok[0] + '</b>입니다. ' + A.gyeok[1] + '</p>' +
      '<p>균형을 잡아 주는 <b>용신(用神) 후보</b>는 ' + elSpan(yongMain, S.EL_KO[yongMain]) + '(' + SD.GROUP_NAME[yg.main] + ')이며, 보조가 되는 기운은 ' +
      yg.helpEls.map(function (e) { return elSpan(e, S.EL_KO[e]); }).join(', ') + '입니다. ' +
      '색상은 ' + EL_COLOR_NAME[yongMain] + ', 방향은 ' + EL_DIR[yongMain] + ', 숫자는 ' + EL_NUM[yongMain] + ' 쪽이 이 기운과 통합니다.</p>' +
      (yg.season ? '<p>' + yg.season.text + '</p>' : '') +
      '<p class="muted">※ 용신은 학파마다 보는 방식이 다릅니다. 여기서는 일간의 강약(억부)과 태어난 계절(조후)만으로 보는 간단한 방식입니다.</p>';

    // 5. gods list
    var gods = [];
    [['년간', r.year], ['월간', r.month], ['시간', r.hour]].forEach(function (x) {
      if (x[1]) gods.push([x[0], S.STEMS[x[1].s], S.godOf(r.day.s, x[1].s)]);
    });
    [['년지', r.year], ['월지', r.month], ['일지', r.day], ['시지', r.hour]].forEach(function (x) {
      if (x[1]) gods.push([x[0], S.BRANCHES[x[1].b], S.godOf(r.day.s, S.principal(x[1].b))]);
    });

    // 6. 12운성 by place
    var stageHtml = '<ul class="tree">' + places.slice().reverse().map(function (p) {
      var d = det[p[0]];
      if (!d) return '<li><b>' + p[1] + ':</b> 출생 시간을 입력하면 풀이됩니다.</li>';
      return '<li><b>' + SD.PILLAR_PLACE[p[0]] + ' · ' + d.stage + ':</b> ' + SD.STAGE_TEXT[d.stage] + '</li>';
    }).join('') + '</ul>';

    // 7. life areas
    var dm = SD.DM_DETAIL[r.day.s];
    var strongEl = c.indexOf(Math.max.apply(null, c));
    var weakEl = c.indexOf(Math.min.apply(null, c));
    var wEls = st.els;
    var wStrong = wEls.indexOf(Math.max.apply(null, wEls));
    var wWeak = wEls.indexOf(Math.min.apply(null, wEls));
    var areas = '<ul class="tree">' +
      (RS.DM_MONTH && r.month ? '<li><b>태어난 계절의 결:</b> ' + RS.DM_MONTH[r.day.s][r.month.b] + '</li>' : '') +
      '<li><b>성격:</b> ' + S.DAY_MASTER[r.day.s] + ' ' + EL_STRENGTH[de] + ' ' + EL_CAUTION[wStrong] + '</li>' +
      '<li><b>연애·결혼:</b> ' + dm.love + ' 배우자 자리(일지)는 <b>' + A.spouseGod + '</b>의 기운으로, ' + SD.SPOUSE[A.spouseGod] + '</li>' +
      '<li><b>직업:</b> ' + dm.career + '</li>' +
      '<li><b>재물:</b> ' + dm.wealth + ' 재성(재물의 기운)이 사주 안에 ' + st.groups[2] + '%로, ' + (st.groups[2] >= 25 ? '재물의 기운이 큰 편이니 기회를 잡되 욕심을 다스리세요.' : st.groups[2] >= 10 ? '무난한 편이니 꾸준한 관리가 중요합니다.' : '적은 편이니 계획과 기록으로 재물 흐름을 눈에 보이게 하세요.') + '</li>' +
      '<li><b>건강:</b> ' + dm.health + ' ' + SD.HEALTH_EXCESS[wStrong] + ' ' + SD.HEALTH_LACK[wWeak] + '</li>' +
      '<li><b>대인관계:</b> ' + dm.relation + '</li>' +
      '</ul>';

    // 8. sinsal
    var sinHtml = A.sinsal.length
      ? '<ul class="tree">' + A.sinsal.map(function (x) { return '<li><b>' + x.name + '</b> (' + x.where + '): ' + x.text + '</li>'; }).join('') + '</ul>'
      : '<p>두드러지는 신살이 없습니다. 특별한 길흉에 치우치지 않고 노력한 만큼 운이 따르는 구성입니다.</p>';
    if (A.sinsal.voids) sinHtml += '<p class="muted">일주의 공망은 ' + A.sinsal.voids.map(function (b) { return S.BRANCHES[b] + '(' + S.BRANCHES_KO[b] + ')'; }).join(', ') + '입니다.</p>';

    // 9. relations
    var relHtml = A.rels.length
      ? '<ul class="tree">' + A.rels.map(function (x) { return '<li><b>' + x.desc + '</b><br>' + (x.extra || SD.REL_TEXT[x.type] || '') + '</li>'; }).join('') + '</ul>'
      : '<p>원국 안에서 합·충·형·해·파가 뚜렷하게 나타나지 않습니다. 글자들 사이의 마찰이 적고 비교적 잔잔한 구성입니다.</p>';

    // 10. luck cycles
    var luckHtml = '';
    if (A.luck) {
      var L = A.luck;
      luckHtml = '<p>' + (L.forward ? '순행' : '역행') + ' 대운이며, 만 ' + L.startYears + '세 ' + L.startMonths + '개월부터 10년 단위로 운이 바뀝니다. (절기까지의 일수를 3일 = 1년으로 환산)</p>' +
        tbl(['나이', '간지', '천간 십신', '지지 십신', '12운성'], L.cycles.slice(0, 8).map(function (cy, i) {
          return [(i === L.current ? '▶ ' : '') + ageText(cy.from) + '~' + ageText(cy.to - 1), S.ganji(cy.p), cy.godStem, cy.godBranch, cy.stage];
        }));
      if (L.current >= 0) {
        var cur = L.cycles[L.current];
        luckHtml += '<p>지금은 <b>' + S.ganji(cur.p) + ' 대운</b>(천간 ' + cur.godStem + ')입니다. ' + (RS.DECADE_DEEP ? RS.DECADE_DEEP[cur.godStem] : SD.DECADE_TEXT[cur.godStem]) + '</p>';
      } else if (L.ageNow < L.startAge) {
        luckHtml += '<p>아직 첫 대운이 시작되기 전으로, 월주의 기운이 지배하는 시기입니다.</p>';
      }
    } else {
      luckHtml = '<p>성별 정보가 있어야 대운(10년 운)을 계산할 수 있습니다.</p>';
    }

    // 11. yearly luck
    var yl = A.years;
    var yearHtml = tbl(['해', '간지', '천간 십신', '지지 십신', '일지·월지 등과의 관계'], yl.map(function (y) {
      return [y.year + '년', S.ganji(y.p), y.godStem, y.godBranch, y.rels.length ? y.rels.join(', ') : '특별한 충돌·합 없음'];
    }));
    var y0 = yl[0];
    var yearText = '<p>올해 ' + thisYear + '년은 <b>' + S.ganji(y0.p) + '년</b>입니다. 천간 ' + S.STEMS[y0.p.s] + '은 ' + name + '님에게 <b>' + y0.godStem + '</b>에 해당합니다. ' + (RS.YEAR_DEEP ? RS.YEAR_DEEP[y0.godStem] : YEAR_LUCK[y0.godStem]) +
      ' 지지 ' + S.BRANCHES[y0.p.b] + '은 <b>' + y0.godBranch + '</b>의 기운으로 ' + GOD_MEANING[y0.godBranch].replace(/^.*?\. /, '') + '</p>' +
      '<p>12운성으로는 일간이 올해 <b>' + y0.stage + '</b>에 해당하여, ' + SD.STAGE_TEXT[y0.stage] + '</p>' +
      (y0.rels.length ? '<p>원국과의 관계: ' + y0.rels.join(', ') + '. 충·형이 있으면 이동·변화와 건강 관리에, 합이 있으면 인연과 협력에 마음을 쓰세요.</p>' : '');

    var napDay = det.day.napeum;
    return '' +
      '<p>' + name + '님의 사주팔자를 풀이해 드립니다. ' +
      (r.hour ? '태어난 시까지 포함한 여덟 글자(사주팔자)를 모두 바탕으로 풀이합니다.' :
        '태어난 시를 알 수 없어 삼주(년주, 월주, 일주)를 바탕으로 풀이하며, 시주·자녀·말년 부분은 생략됩니다. 하지만 타고난 기질과 운의 큰 흐름은 충분히 살펴볼 수 있습니다.') + '</p>' +
      ambiguity + '<hr>' +
      '<h3>1. 사주팔자 (년주·월주·일주·시주)</h3>' +
      '<p>' + name + '님은 ' + dt.y + '년 ' + (o.lunar ? '음력' : '양력') + ' ' + dt.m + '월 ' + dt.d + '일에 태어나셨습니다.<br>절기의 정확한 시각을 기준으로 계산한 사주는 다음과 같습니다.</p>' +
      '<div class="pillars">' + S.pillarHtml('시주', r.hour) + S.pillarHtml('일주', r.day) + S.pillarHtml('월주', r.month) + S.pillarHtml('년주', r.year) + '</div>' +
      table +
      '<ul class="tree">' + pillarList('년주', '年柱', r.year) + pillarList('월주', '月柱', r.month) + pillarList('일주', '日柱', r.day) + pillarList('시주', '時柱', r.hour) + '</ul>' +
      '<h3>2. 일주 — 나의 대표 이미지</h3>' +
      '<p><b>' + S.ganji(r.day) + '일주</b> · ' + SD.ILJU[A.dayIdx] + '</p>' +
      '<p>일주의 천간 <b class="' + S.EL_CLASS[de] + '">' + S.STEMS[r.day.s] + '(' + S.STEMS_KO[r.day.s] + ')</b>은 ' + yinYang(r.day.s) + '의 ' + EL_NATURE[de] + '로, 사주의 주인공인 ' + name + '님 자신을 뜻합니다. ' + S.DAY_MASTER[r.day.s] + '</p>' +
      '<p>' + S.EL_KO[de] + '의 덕목은 ' + EL_VIRTUE[de] + '이며, ' + EL_SEASON[de] + '의 기운과 닮았습니다.</p>' +
      '<p>일주의 납음오행은 <b>' + napDay[0] + '(' + napDay[1] + ')</b>입니다. ' + napDay[2] + '</p>' +
      (RS.ILJU_DEEP ? '<p>' + RS.ILJU_DEEP[A.dayIdx] + '</p>' : '') +
      '<h3>3. 오행과 십신의 세력</h3>' +
      '<p><b>글자 수 기준 오행</b></p>' + S.barsHtml(c) +
      '<p style="margin-top:12px"><b>지장간과 월령을 반영한 세력</b></p>' + pctBars(S.EL_KO, wEls, S.EL_COLOR, '%') +
      '<p style="margin-top:12px">가장 강한 기운은 ' + elSpan(wStrong, S.EL_KO[wStrong]) + ', 가장 약한 기운은 ' + elSpan(wWeak, S.EL_KO[wWeak]) + '입니다. ' + S.EL_ADVICE[wWeak] + '</p>' +
      '<p style="margin-top:12px"><b>십신 5그룹 세력</b></p>' + gBars +
      '<p style="margin-top:12px">가장 두드러지는 그룹은 <b>' + SD.GROUP_NAME[maxG] + '</b>입니다. ' + SD.GROUP_HIGH[maxG] + '</p>' +
      '<p>가장 약한 그룹은 <b>' + SD.GROUP_NAME[minG] + '</b>입니다. ' + SD.GROUP_LOW[minG] + '</p>' +
      '<h3>4. 일간의 강약 · 격국 · 용신</h3>' + yongText +
      '<h3>5. 십신 — 글자 사이의 관계</h3>' +
      '<p>일간 ' + S.STEMS[r.day.s] + '을 기준으로 다른 글자들이 어떤 역할을 하는지 살펴봅니다. 지지는 지장간의 정기(주된 기운)를 기준으로 합니다.</p>' +
      '<ul class="gods">' + gods.map(function (g) { return '<li><span>' + g[0] + ' ' + g[1] + '</span><b>' + g[2] + '</b><em>' + GOD_MEANING[g[2]] + '</em></li>'; }).join('') + '</ul>' +
      '<h3>6. 12운성 — 기운의 단계</h3>' + stageHtml +
      '<h3>7. 분야별 풀이</h3>' + areas +
      '<h3>8. 신살 — 특별한 기운</h3>' + sinHtml +
      '<h3>9. 합·충·형·해·파</h3>' + relHtml +
      '<h3>10. 대운 — 10년 단위의 흐름</h3>' + luckHtml +
      '<h3>11. 세운 — 올해와 앞으로 5년</h3>' + yearText + yearHtml +
      '<h3>12. 띠</h3>' +
      '<p><b>' + S.ANIMALS[r.year.b] + '띠</b> (' + S.BRANCHES[r.year.b] + '): ' + SD.ANIMAL_TEXT[r.year.b] + '</p>';
  }

  var WEEKDAY = ['일', '월', '화', '수', '목', '금', '토'];
  function todayTab(r, dt, o) {
    var name = esc(o.name);
    var T = S.dailyText;
    var dd = S.daily(r, { gender: o.gender });
    var t = dd.today, A = dd.A;
    var now = dd.now;
    var g = T.DAY_GOD[t.godStem];
    var fav = t.fav[0];
    var thisYear = now.y;
    var py = pyOf(dt, thisYear);
    var pm = reduce(py + now.m);
    var pd = reduce(pm + now.d);
    var scoreBars = pctBars(['총운', '재물운', '직장·명예', '애정운', '건강운', '학업·창의'], [t.total, t.parts.money, t.parts.work, t.parts.love, t.parts.health, t.parts.study], ['#0071e3', '#f2a93b', '#3f7fd0', '#e8553a', '#4aa55a', '#8a6fd6'], '점');
    var relHtml = t.rels.length
      ? '<ul class="tree">' + t.rels.map(function (x) { return '<li><b>' + x.place + ' ' + S.BRANCHES[x.branch] + ' · ' + x.type + ':</b> ' + T.REL_PLACE[x.place] + ' 쪽에서 ' + T.DAILY_REL[x.type] + '</li>'; }).join('') + '</ul>'
      : '<p>오늘의 지지는 내 사주의 네 지지와 합·충이 없어 큰 변동 없이 평온하게 흐릅니다.</p>';
    var hb = dd.hours.best.map(function (x) { return '<b>' + S.HOURS[x.h] + '</b>(' + T.HOUR_RANGE[x.h] + ')'; }).join(', ');
    var hw = dd.hours.worst;
    var weekRows = dd.week.map(function (w, i) {
      var rs = w.res;
      return [(i === 0 ? '오늘' : rs.m + '/' + rs.d) + ' (' + WEEKDAY[w.weekday] + ')', S.ganji(rs.p), rs.godStem, rs.total + '점', T.DAY_GOD[rs.godStem].head];
    });
    var mo = dd.month;
    var monthText = '<p>이번 달(' + now.m + '월)은 <b>' + S.ganji(mo.p) + '월</b>로, 월간 ' + S.STEMS[mo.p.s] + '은 ' + name + '님에게 <b>' + mo.god + '</b>입니다. ' +
      T.lowerYear(YEAR_LUCK[mo.god]) + (mo.rels.length ? ' 원국과의 관계: ' + mo.rels.join(', ') + '.' : '') + '</p>';
    return '' +
      '<p>' + name + '님의 <b>' + now.y + '년 ' + now.m + '월 ' + now.d + '일(' + WEEKDAY[dd.weekday] + ')</b> 운세입니다. 오늘의 일진은 <b>' + S.ganji(t.p) + '일</b>이며, 날짜의 간지는 모든 사람이 같지만 풀이는 ' + name + '님의 일간(' + S.STEMS_KO[r.day.s] + ')과 사주와의 관계로 달라집니다. 이 탭은 열 때마다 오늘 날짜로 새로 계산됩니다.</p>' +
      '<hr>' +
      '<h3>1. 오늘의 한 줄</h3>' +
      '<p class="advice">“' + g.head + '”</p>' +
      '<p>오늘의 천간 ' + S.STEMS[t.p.s] + '은 일간에게 <b>' + t.godStem + '</b>, 지지 ' + S.BRANCHES[t.p.b] + '은 <b>' + t.godBranch + '</b>의 기운입니다. ' + g.text + '</p>' +
      '<ul class="tree"><li><b>하면 좋은 일:</b> ' + g.todo + '</li><li><b>조심할 일:</b> ' + g.dont + '</li></ul>' +
      '<h3>2. 분야별 운세</h3>' + scoreBars +
      (RO.TODAY_EXT && RO.TODAY_EXT[t.godStem] ? '<ul class="tree"><li><b>애정:</b> ' + RO.TODAY_EXT[t.godStem].love + '</li><li><b>직장·학업:</b> ' + RO.TODAY_EXT[t.godStem].work + '</li><li><b>재물:</b> ' + RO.TODAY_EXT[t.godStem].money + '</li><li><b>건강:</b> ' + RO.TODAY_EXT[t.godStem].health + '</li><li><b>저녁 마무리:</b> ' + RO.TODAY_EXT[t.godStem].night + '</li></ul>' : '') +
      '<p class="muted">점수는 오늘의 일진이 용신·일간·원국 지지와 맺는 관계로 계산한 값이며, 재미와 참고용입니다.</p>' +
      (t.notes.length ? '<ul class="tree">' + t.notes.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '') +
      '<h3>3. 내 사주와 오늘의 관계</h3>' +
      '<p>12운성으로 일간은 오늘 <b>' + t.stage + '</b>에 해당합니다. ' + SD.STAGE_TEXT[t.stage] + '</p>' + relHtml +
      '<h3>4. 오늘의 행운 요소</h3>' +
      '<div class="chips">' +
      '<div class="chip"><div class="k">행운의 색</div><div class="v">' + EL_COLOR_NAME[fav] + '</div></div>' +
      '<div class="chip"><div class="k">행운의 방향</div><div class="v">' + EL_DIR[fav] + '</div></div>' +
      '<div class="chip"><div class="k">행운의 숫자</div><div class="v">' + EL_NUM[fav] + '</div></div>' +
      '</div>' +
      '<p>기운이 좋은 시간대는 ' + hb + '입니다. 중요한 약속이나 결정은 이 시간에 잡아 보세요. 반대로 <b>' + S.HOURS[hw.h] + '</b>(' + T.HOUR_RANGE[hw.h] + ')에는 서두르지 않는 것이 좋습니다.</p>' +
      '<h3>5. 수비학 — 오늘의 개인일수 ' + pd + '</h3>' +
      '<p>계산: 개인년수 ' + py + ' → 개인월수 ' + pm + ' → 개인일수 <b>' + pd + '</b>. 오늘은 <b>' + T.PERSONAL_DAY[pd] + '</b>입니다.</p>' +
      '<h3>6. 이번 달 월운</h3>' + monthText +
      '<h3>7. 앞으로 7일</h3>' + tbl(['날짜', '일진', '십신', '점수', '흐름'], weekRows) +
      '<p class="muted">※ 출생 시간과 장소를 반영하는 달 별자리·행성 위치 기반의 일일 별자리 운세는 제공하지 않습니다.</p>';
  }

  function starTab(r, dt, o) {
    var sg = S.sunSign(dt.y, dt.m, dt.d, r.hour ? r.hour.b : null);
    var z = SIGNS[sg.name];
    var ex = ST.EXT[sg.index];
    var decan = Math.min(2, Math.floor(sg.deg / 10));
    var subSign = S.SIGN_NAMES[(sg.index + 4 * decan) % 12];
    var subZ = SIGNS[subSign];

    var cuspHtml = '';
    if (sg.cusp) {
      cuspHtml = '<p class="warn">⚠ ' + dt.m + '월 ' + dt.d + '일은 태양이 ' + S.SIGN_NAMES[sg.cusp.from] + '에서 ' + S.SIGN_NAMES[sg.cusp.to] + '로 넘어가는 날입니다. ' +
        '이동 시각은 약 ' + clock(sg.cusp.hh, sg.cusp.mm) + '(한국 시간)입니다. ' +
        (sg.cusp.known ? '입력하신 시간을 기준으로 <b>' + sg.name + '</b>로 계산했으며, 정확한 출생 시각과 지역에 따라 달라질 수 있습니다.' : '출생 시간을 모르면 두 별자리의 성향이 함께 나타날 수 있습니다. 지금은 낮 12시 기준으로 <b>' + sg.name + '</b>로 계산했습니다.') + '</p>';
    } else if (sg.deg < 1.5 || sg.deg > 28.5) {
      cuspHtml = '<p class="muted">태양이 별자리 경계 가까이에 있어(' + sg.deg.toFixed(1) + '°) 이웃 별자리(' + S.SIGN_NAMES[sg.deg < 1.5 ? (sg.index + 11) % 12 : (sg.index + 1) % 12] + ')의 성향도 약하게 섞일 수 있습니다.</p>';
    }

    // compatibility table
    var rows = [];
    for (var i = 0; i < 12; i++) {
      var diff = mod(i - sg.index, 12);
      var key = diff > 6 ? 12 - diff : diff;
      var asp = ST.ASPECT[key];
      var bonus = SIGNS[S.SIGN_NAMES[i]].el === z.el ? 4 : 0;
      rows.push({ name: S.SIGN_NAMES[i], asp: asp, score: Math.min(99, asp.score + bonus) });
    }
    var sorted = rows.slice().sort(function (a, b) { return b.score - a.score; });
    var best = sorted.slice(0, 3), hard = sorted.slice(-2);
    var compHtml = tbl(['별자리', '관계', '궁합 점수'], rows.map(function (x) { return [x.name, x.asp.name, x.score + '점']; }));

    return '' +
      '<p>' + esc(o.name) + '님의 태양 별자리는 <b>' + sg.name + '</b>입니다. 태어난 날 태양이 머물던 별자리로, 겉으로 드러나는 성격과 삶의 방향을 보여 줍니다. ' +
      '태양의 실제 위치(황경 ' + sg.lon.toFixed(1) + '°)를 계산해 판정했습니다.</p>' + cuspHtml +
      '<hr>' +
      '<div class="chips">' +
      '<div class="chip"><div class="k">기간(대략)</div><div class="v">' + z.range + '</div></div>' +
      '<div class="chip"><div class="k">원소 · 성질</div><div class="v">' + z.el + ' · ' + z.mode + '</div></div>' +
      '<div class="chip"><div class="k">수호성</div><div class="v">' + z.planet + '</div></div>' +
      '</div>' +
      '<h3>1. 성격</h3><p>' + z.text + '</p><p>키워드: <b>' + z.key + '</b></p>' +
      '<ul class="tree"><li><b>강점:</b> ' + ex.strengths.join(' · ') + '</li><li><b>약점:</b> ' + ex.weaknesses.join(' · ') + '</li></ul>' +
      '<p>' + ex.myth + '</p>' +
      '<h3>2. 원소와 성질</h3><ul class="tree">' +
      '<li><b>' + z.el + '의 원소:</b> ' + WEST_EL_TEXT[z.el] + '</li>' +
      '<li><b>' + z.mode + ':</b> ' + MODE_TEXT[z.mode] + '</li></ul>' +
      '<h3>3. 데칸 — 태양의 세부 위치</h3>' +
      '<p>태양은 ' + sg.name + '의 ' + sg.deg.toFixed(1) + '° 지점으로, ' + ST.DECAN_RANGE[decan] + ' 구간입니다. ' +
      (decan === 0 ? '별자리 본연의 성향이 가장 순수하게 나타납니다.' : subSign + '의 기질(' + subZ.key + ')이 부수적으로 섞여 나타납니다.') + '</p>' +
      '<h3>4. 사랑</h3><p>' + ex.love + '</p>' +
      '<h3>5. 직업과 재물</h3><p>' + ex.career + '</p><p>' + ex.money + '</p>' +
      '<h3>6. 건강</h3><p>' + ex.health + '</p>' +
      '<h3>7. 주의할 점</h3><p>' + z.care + '</p>' +
      (RO.STAR_DEEP ? '<h3>8. 내면의 모습</h3><p>' + RO.STAR_DEEP[sg.index].inner + '</p>' +
        '<h3>9. 관계 속의 나</h3><p>' + RO.STAR_DEEP[sg.index].relation + '</p>' +
        '<h3>10. 성장 과제와 일상 팁</h3><p>' + RO.STAR_DEEP[sg.index].growth + '</p><p>' + RO.STAR_DEEP[sg.index].daily + '</p>' : '') +
      '<h3>' + (RO.STAR_DEEP ? '11' : '8') + '. 상징과 행운</h3><ul class="tree">' +
      '<li><b>행운의 색:</b> ' + z.color + '</li>' +
      '<li><b>행운의 요일:</b> ' + z.day + '</li>' +
      '<li><b>탄생석:</b> ' + ex.stone + '</li>' +
      '<li><b>꽃:</b> ' + ex.flower + '</li>' +
      '<li><b>관련 신체:</b> ' + ex.body + '</li></ul>' +
      '<h3>' + (RO.STAR_DEEP ? '12' : '9') + '. 별자리 궁합</h3>' +
      '<p>가장 잘 맞는 별자리는 ' + best.map(function (x) { return '<b>' + x.name + '</b>'; }).join(', ') + '입니다. 전통적으로는 ' + z.good + '이 잘 맞는 것으로 봅니다.</p>' +
      '<p>' + best[0].name + ': ' + best[0].asp.text + '</p>' +
      '<p>조율이 필요한 별자리는 ' + hard.map(function (x) { return '<b>' + x.name + '</b>'; }).join(', ') + '입니다. ' + hard[1].asp.text + '</p>' +
      compHtml;
  }

  function pyOf(dt, year) { return reduce(reduce(dt.m) + reduce(dt.d) + reduce(year)); }

  function numTab(r, dt, o) {
    var lp = S.lifePath(dt.y, dt.m, dt.d);
    var bd = reduce(dt.d, true);
    var now = new Date();
    var thisYear = now.getFullYear();
    var py = pyOf(dt, thisYear);
    var n = NUM[lp], b = NUM[bd];
    var ex = ND.EXT[lp];
    var digits = String(dt.y) + String(dt.m) + String(dt.d);
    var lpSingle = reduce(lp);

    // pinnacles & challenges
    var m1 = reduce(dt.m), d1 = reduce(dt.d), y1 = reduce(dt.y);
    var p1 = reduce(m1 + d1, true), p2 = reduce(d1 + y1, true), p3 = reduce(p1 + p2, true), p4 = reduce(m1 + y1, true);
    var c1 = Math.abs(m1 - d1), c2 = Math.abs(d1 - y1), c3 = Math.abs(c1 - c2), c4 = Math.abs(m1 - y1);
    var end1 = 36 - lpSingle;
    var ages = [[0, end1], [end1, end1 + 9], [end1 + 9, end1 + 18], [end1 + 18, null]];
    var ageNow = (now - E.kstMs(dt.y, dt.m, dt.d, 12, 0)) / (365.2425 * 86400000);
    var pins = [p1, p2, p3, p4], chs = [c1, c2, c3, c4];
    var pinRows = pins.map(function (p, i) {
      var cur = ageNow >= ages[i][0] && (ages[i][1] === null || ageNow < ages[i][1]);
      return [(cur ? '▶ ' : '') + (i + 1) + '단계', ages[i][1] === null ? ages[i][0] + '세 이후' : ages[i][0] + '~' + (ages[i][1] - 1) + '세', p + ' · ' + NUM[p].name.replace(/ \(.*\)/, ''), NUM[p].key, chs[i]];
    });

    // missing numbers and karmic debt
    var present = {};
    digits.split('').forEach(function (ch) { present[+ch] = true; });
    var missing = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(function (k) { return !present[k]; });
    var karma = [];
    function chain(v) { // intermediate sums while reducing
      var seen = [];
      while (v > 9) { seen.push(v); v = String(v).split('').reduce(function (a, c) { return a + +c; }, 0); }
      return seen;
    }
    var sumAll = digits.split('').reduce(function (a, c) { return a + +c; }, 0);
    chain(sumAll).forEach(function (v) { if (ND.KARMA[v] && karma.indexOf(v) < 0) karma.push(v); });
    if (ND.KARMA[dt.d] && karma.indexOf(dt.d) < 0) karma.push(dt.d);

    var pyRows = [];
    for (var yy = thisYear; yy < thisYear + 3; yy++) {
      var pv = pyOf(dt, yy);
      pyRows.push([yy + '년', pv, ND.PY[pv].work]);
    }
    var pm = reduce(py + now.getMonth() + 1);

    return '' +
      '<p>수비학은 생년월일의 숫자를 더해 한 자리(또는 11·22·33 마스터 넘버)로 줄여 타고난 성향을 읽는 방법입니다.</p>' +
      '<hr>' +
      '<div class="chips">' +
      '<div class="chip"><div class="k">생명수</div><div class="v">' + lp + '</div></div>' +
      '<div class="chip"><div class="k">생일수</div><div class="v">' + bd + '</div></div>' +
      '<div class="chip"><div class="k">' + thisYear + ' 개인년수</div><div class="v">' + py + '</div></div>' +
      '</div>' +
      '<h3>1. 생명수 ' + lp + ' — ' + n.name + '</h3>' +
      '<p>계산: ' + digits.split('').join(' + ') + ' = ' + sumAll + (sumAll === lp ? '' : ' → <b>' + lp + '</b>') + '</p>' +
      '<p>' + n.text + '</p><p>키워드: <b>' + n.key + '</b></p>' +
      '<ul class="tree"><li><b>강점:</b> ' + ex.strengths.join(' · ') + '</li><li><b>과제:</b> ' + ex.challenges.join(' · ') + '</li>' +
      '<li><b>사랑:</b> ' + ex.love + '</li><li><b>직업:</b> ' + ex.career + '</li><li><b>재물:</b> ' + ex.money + '</li></ul>' +
      '<p>' + n.care + '</p>' +
      (RO.NUM_DEEP && RO.NUM_DEEP[lp] ? '<p>' + RO.NUM_DEEP[lp].inner + '</p>' +
        '<ul class="tree"><li><b>건강:</b> ' + RO.NUM_DEEP[lp].health + '</li><li><b>관계:</b> ' + RO.NUM_DEEP[lp].relation + '</li><li><b>성장 과제:</b> ' + RO.NUM_DEEP[lp].growth + '</li></ul>' : '') +
      '<h3>2. 생일수 ' + bd + (dt.d !== bd ? ' (태어난 날 ' + dt.d + '일)' : '') + ' — ' + b.name + '</h3>' +
      '<p>태어난 날이 주는 재능입니다. ' + ND.BDAY[dt.d] + ' ' + b.text + '</p>' +
      '<h3>3. 인생의 4단계 — 피너클과 도전수</h3>' +
      '<p>인생을 네 시기로 나누어, 각 시기에 주어지는 기회(피너클)와 과제(도전수)를 봅니다.</p>' +
      tbl(['단계', '나이', '피너클', '키워드', '도전수'], pinRows) +
      '<ul class="tree">' + chs.map(function (ch, i) { return '<li><b>' + (i + 1) + '단계 도전수 ' + ch + ':</b> ' + ND.CHALLENGE[ch] + '</li>'; }).join('') + '</ul>' +
      '<h3>4. 부족한 숫자와 카르마</h3>' +
      (missing.length ? '<ul class="tree">' + missing.map(function (k) { return '<li>' + ND.MISSING[k] + '</li>'; }).join('') + '</ul>' : '<p>생년월일에 1~9의 숫자가 모두 들어 있어 뚜렷하게 부족한 숫자가 없습니다.</p>') +
      (karma.length ? '<ul class="tree">' + karma.map(function (k) { return '<li>' + ND.KARMA[k] + '</li>'; }).join('') + '</ul>' : '<p>생년월일에서 눈에 띄는 카르마 수(13·14·16·19)는 발견되지 않았습니다.</p>') +
      '<h3>5. ' + thisYear + '년 개인년수 ' + py + '</h3>' +
      '<p>계산: ' + dt.m + '월 + ' + dt.d + '일 + ' + thisYear + '년 → <b>' + py + '</b></p>' +
      '<p>' + PERSONAL_YEAR[py] + '</p>' +
      '<ul class="tree"><li><b>일·커리어:</b> ' + ND.PY[py].work + '</li><li><b>사랑·관계:</b> ' + ND.PY[py].love + '</li><li><b>조언:</b> ' + ND.PY[py].tip + '</li></ul>' +
      '<p>이번 달(' + (now.getMonth() + 1) + '월)의 개인월수는 <b>' + pm + '</b>으로 <b>' + ND.PM[pm] + '</b>입니다.</p>' +
      '<h3>6. 앞으로 3년의 흐름</h3>' + tbl(['해', '개인년수', '주제'], pyRows);
  }

  function totalTab(r, dt, o) {
    var name = esc(o.name);
    var A = S.analyze(r, { gender: o.gender });
    var st = A.strength, yg = A.yongsin;
    var c = r.counts;
    var strong = st.els.indexOf(Math.max.apply(null, st.els));
    var weak = st.els.indexOf(Math.min.apply(null, st.els));
    var de = S.STEM_EL[r.day.s];
    var sg = S.sunSign(dt.y, dt.m, dt.d, r.hour ? r.hour.b : null);
    var z = SIGNS[sg.name];
    var lp = S.lifePath(dt.y, dt.m, dt.d);
    var n = NUM[lp];
    var thisYear = new Date().getFullYear();
    var py = pyOf(dt, thisYear);
    var y0 = A.years[0];
    var westMatch = { '불': 1, '흙': 2, '공기': 3, '물': 4 }[z.el];
    var harmony = (westMatch === de || (z.el === '공기' && de === 0))
      ? '동양의 일간 기운과 서양 별자리의 원소가 같은 방향을 가리켜, 타고난 성향이 뚜렷하고 일관됩니다.'
      : '동양의 일간 기운과 서양 별자리의 원소가 서로 다른 색을 띠어, 상황에 따라 여러 얼굴을 보여 주는 입체적인 성향입니다.';
    var ym = yg.mainEl;

    return '' +
      '<p>사주명리, 별자리, 수비학 세 가지 관점을 하나로 모아 ' + name + '님의 모습을 정리했습니다.</p>' +
      '<hr>' +
      '<h3>1. 핵심 키워드</h3>' +
      '<div class="kw"><span class="' + S.EL_CLASS[de] + '">' + S.EL_KO[de] + ' 일간 · ' + S.ganji(r.day).replace(/\(.*\)/, '') + '</span><span>' + st.level + '</span><span>' + A.gyeok[0] + '</span><span>' + sg.name + '</span><span>생명수 ' + lp + ' · ' + n.name.replace(/ \(.*\)/, '') + '</span></div>' +
      '<p>' + SD.ILJU[A.dayIdx] + '. ' + harmony + '</p>' +
      (RO.WEST_EAST ? '<p>' + RO.WEST_EAST[z.el][r.day.s] + '</p>' : '') +
      (RO.NUM_EL ? '<p>' + RO.NUM_EL[de][reduce(lp) - 1] + '</p>' : '') +
      '<h3>2. 강점</h3><ul class="tree">' +
      '<li><b>사주:</b> ' + EL_STRENGTH[de] + ' 특히 ' + S.EL_KO[strong] + ' 기운이 넉넉해 ' + EL_STRENGTH[strong] + '</li>' +
      '<li><b>격국:</b> ' + A.gyeok[1] + '</li>' +
      '<li><b>별자리:</b> ' + ST.EXT[sg.index].strengths.join(' · ') + '의 기질이 돋보입니다.</li>' +
      '<li><b>수비학:</b> ' + ND.EXT[lp].strengths.join(' · ') + '의 힘을 타고났습니다.</li></ul>' +
      '<h3>3. 주의할 점</h3><ul class="tree">' +
      '<li>' + EL_CAUTION[strong] + '</li>' +
      '<li>' + SD.STRENGTH_TEXT[st.level] + '</li>' +
      '<li>' + z.care + '</li>' +
      '<li>' + n.care + '</li></ul>' +
      '<h3>4. 어울리는 일</h3>' +
      '<p>' + EL_CAREER[de] + '에서 능력을 발휘하기 좋습니다. 별자리로는 ' + ST.EXT[sg.index].career + '</p>' +
      '<p>수비학으로는 ' + ND.EXT[lp].career + '</p>' +
      '<h3>5. 행운을 부르는 요소</h3>' +
      '<p>사주의 균형을 맞추는 용신 기운은 ' + elSpan(ym, S.EL_KO[ym]) + '입니다. 가장 약한 ' + elSpan(weak, S.EL_KO[weak]) + ' 기운도 함께 의식하면 균형이 좋아집니다.</p>' +
      '<div class="chips">' +
      '<div class="chip"><div class="k">행운의 색</div><div class="v">' + EL_COLOR_NAME[ym] + '</div></div>' +
      '<div class="chip"><div class="k">행운의 방향</div><div class="v">' + EL_DIR[ym] + '</div></div>' +
      '<div class="chip"><div class="k">행운의 숫자</div><div class="v">' + EL_NUM[ym] + '</div></div>' +
      '</div>' +
      '<h3>6. 올해(' + thisYear + '년) 종합</h3>' +
      '<ul class="tree">' +
      '<li><b>사주:</b> 올해는 ' + S.ganji(y0.p) + '년으로 ' + y0.godStem + '의 해입니다. ' + YEAR_LUCK[y0.godStem] + '</li>' +
      '<li><b>수비학:</b> 개인년수 ' + py + ' — ' + PERSONAL_YEAR[py] + '</li>' +
      '<li><b>실천 조언:</b> ' + ND.PY[py].tip + '</li></ul>' +
      '<h3>7. 한 줄 조언</h3>' +
      '<p class="advice">“' + S.DAY_MASTER[r.day.s].split('. ')[0] + '. 그 힘을 믿되, ' + EL_CAUTION[strong].replace(/\.$/, '') + '.”</p>';
  }

  var TABS = [
    ['today', '☼', '오늘'],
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
      today: todayTab(r, dt, o),
      saju: sajuTab(r, dt, o),
      star: starTab(r, dt, o),
      num: numTab(r, dt, o),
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
