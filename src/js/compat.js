// Detailed compatibility (궁합) between two people: saju (일간·일지·월지·띠·오행 보완·강약), zodiac and numerology.
// Pure calculation plus original prose written for this site.
(function () {
  var S = window.Saju, D = window.SajuData, ST = window.StarData, ND = window.NumData;
  var mod = S.mod;
  var esc = S.esc;

  var STEM_HAP = [[0, 5], [1, 6], [2, 7], [3, 8], [4, 9]];
  var STEM_CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];
  var BR_WONJIN = [[0, 7], [1, 6], [2, 9], [3, 8], [4, 11], [5, 10]];
  var SAMHAP = [[8, 0, 4, '수'], [11, 3, 7, '목'], [2, 6, 10, '화'], [5, 9, 1, '금']];

  function inPairs(list, a, b) {
    return list.some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); });
  }

  // ---- relation of two day stems ----
  function stemRelation(sa, sb) {
    var ea = S.STEM_EL[sa], eb = S.STEM_EL[sb];
    if (inPairs(STEM_HAP, sa, sb)) return 'hap';
    if (inPairs(STEM_CHUNG, sa, sb)) return 'chung';
    if (ea === eb) return 'same';
    if (mod(ea + 1, 5) === eb) return 'a-gen-b';
    if (mod(eb + 1, 5) === ea) return 'b-gen-a';
    if (mod(ea + 2, 5) === eb) return 'a-con-b';
    return 'b-con-a';
  }
  var STEM_SCORE = { hap: 94, 'a-gen-b': 84, 'b-gen-a': 84, same: 70, chung: 48, 'a-con-b': 58, 'b-con-a': 58 };

  function stemRelText(rel, na, nb, sa, sb) {
    var ea = S.STEM_EL[sa], eb = S.STEM_EL[sb];
    var ka = S.EL_KO[ea], kb = S.EL_KO[eb];
    var pa = S.STEMS_KO[sa] + S.STEMS[sa], pb = S.STEMS_KO[sb] + S.STEMS[sb];
    var head = na + '님의 일간은 ' + pa + '(' + ka + '), ' + nb + '님의 일간은 ' + pb + '(' + kb + ')입니다. ';
    switch (rel) {
      case 'hap': return {
        title: '천간합 — 서로 끌리는 관계',
        text: head + '두 일간이 천간합(' + S.STEMS_KO[sa] + S.STEMS_KO[sb] + '합)을 이루는 아주 드문 조합입니다.',
        attract: '처음부터 낯설지 않고 서로의 기운이 자석처럼 끌립니다. 말하지 않아도 분위기를 읽고 맞춰 가는 편안함이 큽니다.',
        friction: '너무 잘 맞아서 한쪽이 상대에게 휩쓸리면 자기 색을 잃을 수 있습니다. 합이 깊을수록 헤어짐도 상처가 큽니다.',
        tip: '각자의 시간과 취미, 친구 관계를 지켜야 합이 오래 갑니다. 좋은 관계일수록 작은 불만을 바로 말하세요.'
      };
      case 'chung': return {
        title: '천간충 — 부딪히며 자극하는 관계',
        text: head + '두 일간이 천간충으로 마주 서 있어 생각의 방향이 정반대로 부딪히기 쉽습니다.',
        attract: '서로에게 없는 면을 보여 주기 때문에 강한 호기심과 자극이 생깁니다. 지루할 틈이 없는 관계입니다.',
        friction: '의견이 갈릴 때 양보 없이 팽팽하게 맞서며 말이 날카로워질 수 있습니다. 작은 일이 큰 다툼으로 번지기 쉽습니다.',
        tip: '논쟁에서 이기려 하지 말고 "너는 그렇게 생각하는구나"를 먼저 말하세요. 감정이 오르면 하루 쉬고 이야기하세요.'
      };
      case 'same': return {
        title: '비화 — 닮은 기운의 관계',
        text: head + '같은 ' + ka + ' 기운이라 성향과 가치관이 닮았습니다.',
        attract: '말이 잘 통하고 서로를 이해하는 속도가 빠른 친구 같은 관계입니다. 취향과 생활 리듬이 비슷해 편안합니다.',
        friction: '장점도 단점도 닮아서 같은 지점에서 함께 막히거나 서로의 고집이 부딪힐 수 있습니다. 주도권 경쟁이 생기기도 합니다.',
        tip: '역할을 나눠 서로 다른 영역을 맡으세요. 상대의 단점이 곧 내 단점의 거울임을 기억하세요.'
      };
      case 'a-gen-b': return {
        title: '상생 — ' + na + '님이 ' + nb + '님을 살리는 관계',
        text: head + ka + S.EUN[ea] + ' ' + kb + '을(를) 낳고 키우는 상생 구조입니다.',
        attract: na + '님이 자연스럽게 베풀고 지지하며, ' + nb + '님은 그 힘으로 성장하고 안정감을 얻습니다. 함께 있을수록 ' + nb + '님이 빛나는 관계입니다.',
        friction: '주는 쪽이 지치면 서운함이 쌓이고, 받는 쪽은 당연하게 여기기 쉽습니다. ' + na + '님이 일방적으로 맞추는 구조가 되지 않게 주의하세요.',
        tip: na + '님은 힘들 때 한계를 말하고, ' + nb + '님은 고마움을 자주 표현하세요. 가끔은 역할을 바꿔 보는 것도 좋습니다.'
      };
      case 'b-gen-a': return {
        title: '상생 — ' + nb + '님이 ' + na + '님을 살리는 관계',
        text: head + kb + S.EUN[eb] + ' ' + ka + '을(를) 낳고 키우는 상생 구조입니다.',
        attract: nb + '님이 자연스럽게 베풀고 지지하며, ' + na + '님은 그 힘으로 성장하고 안정감을 얻습니다. 함께 있을수록 ' + na + '님이 빛나는 관계입니다.',
        friction: '주는 쪽이 지치면 서운함이 쌓이고, 받는 쪽은 당연하게 여기기 쉽습니다. ' + nb + '님이 일방적으로 맞추는 구조가 되지 않게 주의하세요.',
        tip: nb + '님은 힘들 때 한계를 말하고, ' + na + '님은 고마움을 자주 표현하세요. 가끔은 역할을 바꿔 보는 것도 좋습니다.'
      };
      case 'a-con-b': return {
        title: '상극 — ' + na + '님이 ' + nb + '님을 이끄는 관계',
        text: head + ka + S.EUN[ea] + ' ' + kb + '을(를) 제어하는 상극 구조입니다.',
        attract: na + '님이 방향을 잡고 이끌며, ' + nb + '님은 그 단단한 힘에 매력과 안정감을 느낍니다. 긴장감이 오히려 관계의 자극이 됩니다.',
        friction: na + '님의 조언이 ' + nb + '님에게는 간섭이나 통제로 느껴질 수 있습니다. ' + nb + '님이 위축되면 속마음을 숨기게 됩니다.',
        tip: na + '님은 결론보다 질문으로 먼저 다가가고, ' + nb + '님은 불편함을 참지 말고 부드럽게 표현하세요.'
      };
      default: return {
        title: '상극 — ' + nb + '님이 ' + na + '님을 이끄는 관계',
        text: head + kb + S.EUN[eb] + ' ' + ka + '을(를) 제어하는 상극 구조입니다.',
        attract: nb + '님이 방향을 잡고 이끌며, ' + na + '님은 그 단단한 힘에 매력과 안정감을 느낍니다. 긴장감이 오히려 관계의 자극이 됩니다.',
        friction: nb + '님의 조언이 ' + na + '님에게는 간섭이나 통제로 느껴질 수 있습니다. ' + na + '님이 위축되면 속마음을 숨기게 됩니다.',
        tip: nb + '님은 결론보다 질문으로 먼저 다가가고, ' + na + '님은 불편함을 참지 말고 부드럽게 표현하세요.'
      };
    }
  }

  // What the partner's day stem is to me (십신 in relationship terms).
  var GOD_IN_LOVE = {
    '비견': '동등한 동반자입니다. 친구처럼 편하고 서로를 존중하지만 주도권 경쟁이 생길 수 있습니다.',
    '겁재': '나와 닮았지만 경쟁심을 자극하는 사람입니다. 재정과 자존심 문제는 미리 선을 정해 두세요.',
    '식신': '내가 마음 편히 베풀고 즐거워지는 사람입니다. 여유와 웃음이 많은 관계가 됩니다.',
    '상관': '내 표현력을 끌어내는 사람입니다. 솔직한 대화가 늘지만 비판이 날카로워질 수 있어 말을 다듬어야 합니다.',
    '편재': '활동적이고 짜릿한 인연입니다. 만남에 설렘이 크지만 소유욕과 씀씀이 문제를 점검해야 합니다.',
    '정재': '안정적이고 현실적인 파트너입니다. 성실하게 일상을 함께 꾸려 가는 든든한 인연입니다.',
    '편관': '카리스마로 나를 긴장시키고 성장시키는 사람입니다. 매력이 크지만 압박감을 느끼지 않도록 경계가 필요합니다.',
    '정관': '반듯하고 책임감 있는 파트너입니다. 신뢰와 예의가 바탕이 되는 안정적인 인연입니다.',
    '편인': '독특한 영감과 거리감을 함께 주는 사람입니다. 서로의 개인 공간을 존중할 때 깊어집니다.',
    '정인': '나를 이해하고 돌봐 주는 사람입니다. 정서적 안정과 의지가 되는 따뜻한 인연입니다.'
  };

  // ---- branch relations ----
  function branchRel(a, b) {
    var types = [];
    if (a === b) types.push('동일');
    if (inPairs([[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]], a, b)) types.push('육합');
    SAMHAP.forEach(function (g) { if (a !== b && g.indexOf(a) >= 0 && g.indexOf(b) >= 0 && g.slice(0, 3).indexOf(a) >= 0) types.push('삼합'); });
    if (mod(a - b, 12) === 6) types.push('충');
    S.branchPairRels(a, b).forEach(function (t) { if (t === '형' || t === '해' || t === '파') types.push(t); });
    if (inPairs(BR_WONJIN, a, b)) types.push('원진');
    var out = [];
    types.forEach(function (t) { if (out.indexOf(t) < 0) out.push(t); });
    return out;
  }
  var BRANCH_SCORE = { '육합': 94, '삼합': 86, '동일': 74, '해': 56, '파': 56, '형': 52, '원진': 52, '충': 44 };
  function branchScore(types) {
    if (!types.length) return 68;
    var good = types.filter(function (t) { return t === '육합' || t === '삼합'; });
    var bad = types.filter(function (t) { return t === '충' || t === '형' || t === '해' || t === '파' || t === '원진'; });
    var s = good.length ? Math.max.apply(null, good.map(function (t) { return BRANCH_SCORE[t]; })) : (types.indexOf('동일') >= 0 ? 74 : 68);
    bad.forEach(function (t) { s -= good.length ? 10 : (68 - BRANCH_SCORE[t]) / (bad.length > 1 ? 1.5 : 1); });
    if (!good.length && bad.length) s = Math.min.apply(null, bad.map(function (t) { return BRANCH_SCORE[t]; })) - (bad.length - 1) * 4;
    return Math.max(30, Math.min(98, Math.round(s)));
  }
  var BRANCH_TEXT = {
    '육합': '두 지지가 육합으로 손을 잡습니다. 감정의 결이 맞고 서로에게 의지하는 정이 깊어 오래 이어지는 인연입니다.',
    '삼합': '두 지지가 삼합의 한 축을 이룹니다. 같은 목표를 향해 힘을 모으면 둘이 합쳐 더 큰 힘이 나는 협력형 인연입니다.',
    '동일': '같은 지지로 성향과 생활 리듬이 닮았습니다. 이해는 빠르지만 같은 약점이 겹칠 수 있습니다.',
    '충': '두 지지가 정면으로 충돌합니다. 감정의 기복과 다툼이 잦을 수 있으나 서로를 크게 자극하고 변화시키는 인연입니다. 다투더라도 말투를 거칠게 하지 않는 약속이 중요합니다.',
    '형': '두 지지가 형(刑)으로 날을 세웁니다. 가까울수록 상처 주는 말이 오가기 쉬우며, 서로 단련시키는 관계입니다. 사과와 인정에 빨라지면 오히려 단단해집니다.',
    '해': '두 지지가 해(害)로 은근히 서운함을 쌓기 쉽습니다. 겉으로 드러나지 않는 오해가 쌓이지 않도록 마음을 자주 확인하세요.',
    '파': '두 지지가 파(破)로 약속이나 계획이 어긋나기 쉽습니다. 일정과 약속을 확인하고 기대치를 미리 맞추는 것이 좋습니다.',
    '원진': '원진(怨嗔)은 끌리면서도 미운 마음이 함께 생기는 관계입니다. 사소한 말 한마디에 서운함이 커질 수 있으니 표현을 부드럽게 하세요.'
  };

  var BR_NAMES = S.BRANCHES_KO;
  function branchText(types, label) {
    if (!types.length) return label + '는 특별한 합이나 충이 없는 무난한 관계입니다. 큰 마찰이 없고 노력에 따라 관계의 결이 달라집니다.';
    return types.map(function (t) { return BRANCH_TEXT[t]; }).join(' ');
  }

  // ---- strength combination ----
  function levelClass(level) {
    return (level === '신강' || level === '극신강') ? 's' : (level === '중화' ? 'm' : 'w');
  }
  function strengthText(a, b, na, nb) {
    var ca = levelClass(a.level), cb = levelClass(b.level);
    var k = ca + cb;
    var map = {
      ss: na + '님과 ' + nb + '님 모두 일간의 힘이 강한 편입니다. 서로 주관과 추진력이 뚜렷해 시너지도, 주도권 다툼도 큽니다. 영역을 나누고 한쪽이 한 걸음 물러서는 지혜가 필요합니다.',
      sm: na + '님이 힘 있게 이끌고 ' + nb + '님이 유연하게 균형을 잡아 주는 구조입니다. 역할 분담이 자연스럽지만 이끄는 쪽이 일방적이지 않게 의견을 물어 주세요.',
      sw: na + '님이 이끌고 ' + nb + '님이 따르며 의지하는 안정적인 구조입니다. 다만 ' + nb + '님이 자기 의견을 숨기지 않고, ' + na + '님이 상대의 속도를 존중해야 합니다.',
      ms: nb + '님이 힘 있게 이끌고 ' + na + '님이 유연하게 균형을 잡아 주는 구조입니다. 역할 분담이 자연스럽지만 이끄는 쪽이 일방적이지 않게 의견을 물어 주세요.',
      mm: '두 분 모두 균형 잡힌 기운을 지녀 서로 맞춰 가기 쉽습니다. 큰 쏠림이 없어 안정적이지만 변화를 만들고 싶다면 함께 새로운 도전을 시도해 보세요.',
      mw: na + '님이 안정적으로 중심을 잡고 ' + nb + '님이 기대어 쉴 수 있는 구조입니다. ' + nb + '님이 지치지 않게 휴식과 격려를 충분히 주세요.',
      ws: nb + '님이 이끌고 ' + na + '님이 따르며 의지하는 안정적인 구조입니다. 다만 ' + na + '님이 자기 의견을 숨기지 않고, ' + nb + '님이 상대의 속도를 존중해야 합니다.',
      wm: nb + '님이 안정적으로 중심을 잡고 ' + na + '님이 기대어 쉴 수 있는 구조입니다. ' + na + '님이 지치지 않게 휴식과 격려를 충분히 주세요.',
      ww: '두 분 모두 일간의 힘이 부드러운 편이라 서로를 배려하고 의지합니다. 결정을 서로 미루다 기회를 놓치지 않도록 한 사람이 책임을 맡는 날을 정해 보세요.'
    };
    return map[k];
  }
  function strengthScore(a, b) {
    var ca = levelClass(a.level), cb = levelClass(b.level);
    if (ca === 'm' && cb === 'm') return 82;
    if ((ca === 's' && cb === 'w') || (ca === 'w' && cb === 's')) return 88;
    if (ca === 'm' || cb === 'm') return 80;
    if (ca === 's' && cb === 's') return 62;
    return 70;
  }

  // ---- element complement ----
  function complement(Aa, Ab) {
    var needA = Aa.yongsin.mainEl, needB = Ab.yongsin.mainEl;
    var giveB = Ab.strength.els[needA];  // how much of what A needs does B carry
    var giveA = Aa.strength.els[needB];
    var score = 56;
    var okA = giveB >= 22, okB = giveA >= 22;
    if (okA) score += 16; else if (giveB >= 14) score += 7;
    if (okB) score += 16; else if (giveA >= 14) score += 7;
    var excessA = Aa.strength.els.indexOf(Math.max.apply(null, Aa.strength.els));
    var excessB = Ab.strength.els.indexOf(Math.max.apply(null, Ab.strength.els));
    if (excessA === excessB) score -= 6;
    return { score: Math.max(36, Math.min(98, score)), needA: needA, needB: needB, giveB: giveB, giveA: giveA, okA: okA, okB: okB, excessA: excessA, excessB: excessB };
  }

  // ---- zodiac ----
  var ELEM_PAIR = {
    same: '같은 원소라 감정을 느끼고 표현하는 방식이 비슷해 편안합니다.',
    good: '서로의 기운을 북돋우는 원소 조합입니다. 한쪽의 열정(혹은 안정)이 다른 쪽을 자연스럽게 키워 줍니다.',
    bad: '원소의 성질이 서로 반대여서 속도와 표현 방식의 차이가 큽니다. 차이를 인정하는 대화가 필요합니다.',
    mid: '서로 다른 장점을 지닌 원소 조합입니다. 서로의 속도를 조율하면 보완이 잘 됩니다.'
  };
  function elemPairKind(ea, eb) {
    if (ea === eb) return 'same';
    var pair = [ea, eb].sort().join('+');
    if (pair === '공기+불' || pair === '물+흙') return 'good';
    if (pair === '물+불' || pair === '공기+흙') return 'bad';
    return 'mid';
  }

  // ---- numerology ----
  function group(n) {
    var r = n === 11 ? 2 : n === 22 ? 4 : n === 33 ? 6 : n;
    return [1, 5, 7].indexOf(r) >= 0 ? 1 : ([2, 4, 8].indexOf(r) >= 0 ? 2 : 3);
  }
  function lpCompat(a, b) {
    var ga = group(a), gb = group(b);
    if (a === b) return { score: 78, text: '같은 생명수 ' + a + '를 가졌습니다. 인생관과 삶의 과제가 닮아 서로를 잘 이해하지만 같은 약점도 공유합니다.' };
    if (ga === gb) return { score: 88, text: '생명수 ' + a + '과 ' + b + '은 같은 흐름의 숫자 그룹입니다. 사고방식과 속도가 잘 맞아 자연스럽게 호흡합니다.' };
    var key = [ga, gb].sort().join('-');
    if (key === '1-2') return { score: 66, text: '생명수 ' + a + '과 ' + b + '은 자유·도전의 흐름과 안정·현실의 흐름이 만납니다. 변화를 원하는 쪽과 안정을 원하는 쪽의 조율이 과제이지만 서로를 균형 잡아 줍니다.' };
    if (key === '1-3') return { score: 74, text: '생명수 ' + a + '과 ' + b + '은 자유·도전의 흐름과 감성·표현의 흐름이 만납니다. 서로를 자극해 새로운 경험과 대화가 풍성해집니다.' };
    return { score: 80, text: '생명수 ' + a + '과 ' + b + '은 안정·현실의 흐름과 감성·표현의 흐름이 만납니다. 현실을 책임지는 쪽과 분위기를 살리는 쪽으로 역할이 나뉘어 보완이 잘 됩니다.' };
  }

  function bar(label, score) {
    return '<div class="bar"><span>' + label + '</span><div class="track"><div class="fill" style="width:' + score + '%;background:linear-gradient(90deg,#f2a93b,#ff7a59)"></div></div><span class="n">' + score + '</span></div>';
  }
  function tbl(head, rows) {
    return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }
  function reduce9(n) {
    while (n > 9 && n !== 11 && n !== 22 && n !== 33) n = String(n).split('').reduce(function (x, c) { return x + +c; }, 0);
    return n;
  }
  function py(dt, year) {
    var r = function (n) { while (n > 9) n = String(n).split('').reduce(function (x, c) { return x + +c; }, 0); return n; };
    return r(r(dt.m) + r(dt.d) + r(year));
  }

  // opts: { n1, n2, d1, d2, g1, g2 }
  function detail(a, b, o) {
    var n1 = o.n1, n2 = o.n2;
    var A1 = S.analyze(a, { gender: o.g1 }), A2 = S.analyze(b, { gender: o.g2 });
    var thisYear = new Date().getFullYear();

    // components
    var rel = stemRelation(a.day.s, b.day.s);
    var stemScore = STEM_SCORE[rel];
    var stemT = stemRelText(rel, n1, n2, a.day.s, b.day.s);
    var god12 = S.godOf(a.day.s, b.day.s); // partner as seen by person 1
    var god21 = S.godOf(b.day.s, a.day.s);

    var dayRel = branchRel(a.day.b, b.day.b);
    var dayScore = branchScore(dayRel);
    var monthRel = branchRel(a.month.b, b.month.b);
    var monthScore = branchScore(monthRel);
    var yearRel = branchRel(a.year.b, b.year.b);
    var yearScore = branchScore(yearRel);

    var comp = complement(A1, A2);
    var strScore = strengthScore(A1.strength, A2.strength);

    var sg1 = S.sunSign(o.d1.y, o.d1.m, o.d1.d, null), sg2 = S.sunSign(o.d2.y, o.d2.m, o.d2.d, null);
    var diff = mod(sg2.index - sg1.index, 12);
    var aspect = ST.ASPECT[diff > 6 ? 12 - diff : diff];
    var EL4 = ['불', '흙', '공기', '물'];
    var el1 = EL4[sg1.index % 4], el2 = EL4[sg2.index % 4];
    var starScore = Math.min(99, aspect.score + (el1 && el1 === el2 ? 4 : 0));

    var lp1 = S.lifePath(o.d1.y, o.d1.m, o.d1.d), lp2 = S.lifePath(o.d2.y, o.d2.m, o.d2.d);
    var lpc = lpCompat(lp1, lp2);

    // spouse-star check
    var spouse = [];
    function spouseNote(name, gender, god, other) {
      if (gender === '남' && (god === '정재' || god === '편재')) spouse.push(name + '님에게 ' + other + '님은 남성의 배우자성인 재성(' + god + ')에 해당합니다. 인연의 상징이 강하게 맞닿은 조합입니다.');
      if (gender === '여' && (god === '정관' || god === '편관')) spouse.push(name + '님에게 ' + other + '님은 여성의 배우자성인 관성(' + god + ')에 해당합니다. 인연의 상징이 강하게 맞닿은 조합입니다.');
    }
    spouseNote(n1, o.g1, god12, n2);
    spouseNote(n2, o.g2, god21, n1);

    // weighted total
    var weights = [['성향 조화', stemScore, 20], ['정서·애정', dayScore, 22], ['가치관', monthScore, 10], ['띠 흐름', yearScore, 8],
      ['오행 보완', comp.score, 14], ['강약 균형', strScore, 8], ['별자리', starScore, 9], ['수비학', lpc.score, 9]];
    var wsum = 0, total = 0;
    weights.forEach(function (w) { total += w[1] * w[2]; wsum += w[2]; });
    var raw = total / wsum; // weighted average clusters around 72, so stretch it for a readable spread
    var score = Math.max(32, Math.min(98, Math.round(70 + (raw - 72) * 1.6)));
    var grade = score >= 90 ? '천생연분' : score >= 80 ? '아주 좋은 궁합' : score >= 70 ? '좋은 궁합' : score >= 60 ? '노력하면 좋은 궁합' : '서로 배워가는 궁합';

    // cross-chart pillar table
    var pillarPairs = [['일주 ↔ 일주', a.day, b.day], ['월주 ↔ 월주', a.month, b.month], ['년주 ↔ 년주', a.year, b.year],
      [n1 + ' 일주 ↔ ' + n2 + ' 월주', a.day, b.month], [n1 + ' 월주 ↔ ' + n2 + ' 일주', a.month, b.day]];
    var crossRows = pillarPairs.map(function (p) {
      var st = '';
      if (inPairs(STEM_HAP, p[1].s, p[2].s)) st = '천간합'; else if (inPairs(STEM_CHUNG, p[1].s, p[2].s)) st = '천간충'; else st = '-';
      var br = branchRel(p[1].b, p[2].b);
      return [p[0], S.ganji(p[1]).replace(/\(.*\)/, '') + ' · ' + S.ganji(p[2]).replace(/\(.*\)/, ''), st, br.length ? br.join('·') : '-'];
    });

    // yearly timing
    var y1 = A1.years[0], y2 = A2.years[0];
    var p1y = py(o.d1, thisYear), p2y = py(o.d2, thisYear);
    var yearNote = n1 + '님의 올해는 ' + S.ganji(y1.p) + '년(' + y1.godStem + '), 개인년수 ' + p1y + '이고, ' + n2 + '님의 올해는 ' + S.ganji(y2.p) + '년(' + y2.godStem + '), 개인년수 ' + p2y + '입니다. ';
    var sameFlow = p1y === p2y ? '개인년수가 같아 올해 같은 주제를 함께 겪습니다. 서로의 고민을 공감하기 쉬운 해입니다.' :
      (Math.abs(p1y - p2y) === 1 ? '개인년수가 한 단계 차이로 이어져 서로의 앞뒤 단계를 이해하고 응원하기 좋은 해입니다.' :
        '개인년수의 주제가 달라 한쪽이 바쁜 시기에 다른 쪽은 쉬어 가는 등 속도가 어긋날 수 있어 서로의 일정을 존중해야 합니다.');

    // summary lists
    var strengths = [], cautions = [];
    if (rel === 'hap') strengths.push('일간이 천간합을 이루어 끌림과 편안함이 큽니다.');
    if (rel === 'a-gen-b' || rel === 'b-gen-a') strengths.push('일간이 상생하여 서로를 키워 주는 관계입니다.');
    if (rel === 'same') strengths.push('같은 기운으로 말이 잘 통합니다.');
    if (dayRel.indexOf('육합') >= 0) strengths.push('일지가 육합으로 정서적 유대가 깊습니다.');
    if (dayRel.indexOf('삼합') >= 0) strengths.push('일지가 삼합의 축이라 목표를 함께 이루기 좋습니다.');
    if (comp.okA && comp.okB) strengths.push('서로 필요한 오행을 채워 주는 보완 관계입니다.');
    else if (comp.okA || comp.okB) strengths.push('한쪽이 상대에게 필요한 오행을 채워 줍니다.');
    if (starScore >= 80) strengths.push('별자리 흐름이 조화로워 자연스럽게 호흡합니다.');
    if (lpc.score >= 80) strengths.push('수비학의 숫자 흐름이 잘 맞습니다.');
    if (rel === 'chung') cautions.push('일간충으로 의견 충돌이 잦을 수 있습니다.');
    if (rel === 'a-con-b' || rel === 'b-con-a') cautions.push('상극 구조라 한쪽이 위축되지 않게 배려가 필요합니다.');
    ['충', '형', '해', '파', '원진'].forEach(function (t) { if (dayRel.indexOf(t) >= 0) cautions.push('일지의 ' + t + ' 관계로 가까울수록 감정이 상하기 쉽습니다.'); });
    if (yearRel.indexOf('충') >= 0) cautions.push('띠가 충 관계라 생활 습관과 가치관 차이를 인정해야 합니다.');
    if (comp.excessA === comp.excessB) cautions.push('두 사람 모두 ' + S.EL_KO[comp.excessA] + ' 기운이 강해 같은 약점이 함께 드러날 수 있습니다.');
    if (strScore <= 62) cautions.push('둘 다 강한 기운이라 주도권 다툼에 주의해야 합니다.');
    if (!strengths.length) strengths.push('큰 장점은 두드러지지 않지만, 노력으로 쌓아 가는 안정적인 관계입니다.');
    if (!cautions.length) cautions.push('뚜렷한 갈등 요인은 적습니다. 익숙함에 소홀해지지 않도록 감사 표현을 이어 가세요.');

    function li(list) { return '<ul class="tree">' + list.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>'; }
    function pair(label, ex) { return '<li><b>' + label + ':</b> ' + ex + '</li>'; }

    var html = '' +
      '<h3>1. 분야별 궁합 점수</h3>' +
      '<div class="bars">' + weights.map(function (w) { return bar(w[0], w[1]); }).join('') + '</div>' +
      '<p class="muted">점수는 각 항목의 비중(성향 20 · 정서 22 · 가치관 10 · 띠 8 · 오행 14 · 강약 8 · 별자리 9 · 수비학 9)을 곱해 종합한 값이며, 재미와 참고용입니다.</p>' +
      '<h3>2. 이 관계의 장점과 주의점</h3>' +
      '<p><b>장점</b></p>' + li(strengths) + '<p><b>주의점</b></p>' + li(cautions) +
      (spouse.length ? '<p><b>배우자성</b></p>' + li(spouse) : '') +
      '<h3>3. 성향 궁합 — 일간의 관계</h3>' +
      '<p><b>' + stemT.title + '</b></p><p>' + stemT.text + '</p>' +
      '<ul class="tree">' + pair('끌리는 점', stemT.attract) + pair('부딪히는 점', stemT.friction) + pair('관계를 좋게 하는 법', stemT.tip) + '</ul>' +
      '<p>서로가 서로에게 어떤 존재인지 십신으로 보면 다음과 같습니다.</p>' +
      '<ul class="tree">' +
      '<li><b>' + n1 + '님에게 ' + n2 + '님은 ' + god12 + ':</b> ' + GOD_IN_LOVE[god12] + '</li>' +
      '<li><b>' + n2 + '님에게 ' + n1 + '님은 ' + god21 + ':</b> ' + GOD_IN_LOVE[god21] + '</li></ul>' +
      '<h3>4. 각자의 연애 스타일</h3>' +
      '<ul class="tree"><li><b>' + n1 + '님:</b> ' + D.DM_DETAIL[a.day.s].love + '</li><li><b>' + n2 + '님:</b> ' + D.DM_DETAIL[b.day.s].love + '</li></ul>' +
      '<p>두 사람의 연애 속도와 표현 방식은 ' + (rel === 'chung' || rel === 'a-con-b' || rel === 'b-con-a' ? '다소 다를 수 있으니 "나는 이렇게 느꼈어"로 시작하는 말하기가 도움이 됩니다.' : '비교적 잘 맞아 자연스럽게 가까워지는 편입니다.') + ' 다툼이 생겼을 때는 ' +
      (dayRel.indexOf('충') >= 0 || dayRel.indexOf('형') >= 0 ? '감정이 가라앉을 때까지 잠시 시간을 둔 뒤 먼저 사과하는 쪽이 이기는 관계라고 생각하세요.' : '바로 대화로 풀고 작은 선물이나 말로 마음을 표현하면 쉽게 회복됩니다.') + '</p>' +
      '<h3>5. 정서·애정 궁합 — 일지(배우자 자리)</h3>' +
      '<p>일지는 ' + n1 + '님 ' + S.BRANCHES[a.day.b] + '(' + BR_NAMES[a.day.b] + '), ' + n2 + '님 ' + S.BRANCHES[b.day.b] + '(' + BR_NAMES[b.day.b] + ')입니다. ' + (dayRel.length ? '두 사람의 일지는 <b>' + dayRel.join(' · ') + '</b> 관계입니다.' : '') + '</p>' +
      '<p>' + branchText(dayRel, '일지') + '</p>' +
      '<ul class="tree">' +
      '<li><b>' + n1 + '님의 배우자 자리:</b> ' + A1.spouseGod + ' — ' + D.SPOUSE[A1.spouseGod] + '</li>' +
      '<li><b>' + n2 + '님의 배우자 자리:</b> ' + A2.spouseGod + ' — ' + D.SPOUSE[A2.spouseGod] + '</li></ul>' +
      '<h3>6. 가치관 궁합 — 월지</h3>' +
      '<p>월지는 ' + n1 + '님 ' + S.BRANCHES[a.month.b] + ', ' + n2 + '님 ' + S.BRANCHES[b.month.b] + '입니다. 월지는 사회적 환경과 삶을 대하는 태도를 보여 줍니다. ' + branchText(monthRel, '월지') + '</p>' +
      '<p>각자의 사주 틀은 ' + n1 + '님 ' + A1.gyeok[0] + ', ' + n2 + '님 ' + A2.gyeok[0] + '입니다. ' + (A1.gyeok[0] === A2.gyeok[0] ? '같은 격국이라 일과 인생에 대한 기준이 닮았습니다.' : '서로 다른 격국이라 일을 풀어 가는 방식이 달라 서로에게서 배울 점이 많습니다.') + '</p>' +
      '<h3>7. 띠 궁합</h3>' +
      '<p>' + n1 + '님은 <b>' + S.ANIMALS[a.year.b] + '띠</b>, ' + n2 + '님은 <b>' + S.ANIMALS[b.year.b] + '띠</b>입니다. ' + (yearRel.length ? '두 띠는 <b>' + yearRel.join(' · ') + '</b> 관계입니다. ' : '') + branchText(yearRel, '두 띠') + '</p>' +
      '<ul class="tree"><li><b>' + S.ANIMALS[a.year.b] + '띠:</b> ' + D.ANIMAL_TEXT[a.year.b] + '</li><li><b>' + S.ANIMALS[b.year.b] + '띠:</b> ' + D.ANIMAL_TEXT[b.year.b] + '</li></ul>' +
      '<h3>8. 오행 보완 — 서로 채워 주는 기운</h3>' +
      '<p>' + n1 + '님에게 필요한 기운은 ' + S.EL_KO[comp.needA] + '(' + (comp.okA ? '상대에게 ' + comp.giveB + '% 있어 채워 줌' : '상대에게 ' + comp.giveB + '%로 부족') + '), ' +
      n2 + '님에게 필요한 기운은 ' + S.EL_KO[comp.needB] + '(' + (comp.okB ? '상대에게 ' + comp.giveA + '% 있어 채워 줌' : '상대에게 ' + comp.giveA + '%로 부족') + ')입니다.</p>' +
      '<p>' + (comp.okA && comp.okB ? '서로가 상대에게 필요한 기운을 가지고 있어 함께 있을수록 균형이 맞춰지는 이상적인 보완 관계입니다.' :
        (comp.okA || comp.okB ? '한쪽이 다른 쪽의 부족한 기운을 채워 주는 구조입니다. 도움을 받는 쪽은 고마움을 표현하고, 주는 쪽은 부담을 느끼지 않게 서로 돌아보세요.' :
          '서로의 부족한 기운을 직접 채워 주기는 어렵습니다. 각자 필요한 기운(색·활동·환경)을 스스로 보충하면서 서로의 차이를 이해해 주세요.')) + '</p>' +
      '<p>' + (comp.excessA === comp.excessB ? '두 사람 모두 ' + S.EL_KO[comp.excessA] + ' 기운이 가장 강해 닮은 장점과 같은 약점을 함께 지닙니다.' : n1 + '님은 ' + S.EL_KO[comp.excessA] + ', ' + n2 + '님은 ' + S.EL_KO[comp.excessB] + ' 기운이 가장 강해 서로 다른 매력을 지닙니다.') + '</p>' +
      '<h3>9. 일간의 강약 조합</h3>' +
      '<p>' + n1 + '님은 <b>' + A1.strength.level + '</b>, ' + n2 + '님은 <b>' + A2.strength.level + '</b>입니다. ' + strengthText(A1.strength, A2.strength, n1, n2) + '</p>' +
      '<h3>10. 두 사주의 교차 관계</h3>' + tbl(['비교', '간지', '천간', '지지'], crossRows) +
      '<h3>11. 별자리 궁합</h3>' +
      '<p>' + n1 + '님은 <b>' + sg1.name + '</b>, ' + n2 + '님은 <b>' + sg2.name + '</b>입니다. 두 별자리는 <b>' + aspect.name + '</b> 관계입니다. ' + aspect.text + '</p>' +
      (el1 && el2 ? '<p>' + el1 + ' 원소와 ' + el2 + ' 원소의 조합: ' + ELEM_PAIR[elemPairKind(el1, el2)] + '</p>' : '') +
      '<h3>12. 수비학 궁합</h3>' +
      '<p>' + lpc.text + '</p>' +
      '<h3>13. 올해(' + thisYear + '년) 두 사람의 흐름</h3>' +
      '<p>' + yearNote + sameFlow + '</p>' +
      '<h3>14. 종합 조언</h3>' +
      '<ul class="tree">' +
      '<li><b>이 관계의 핵심:</b> ' + stemT.attract + '</li>' +
      '<li><b>가장 조심할 점:</b> ' + (cautions[0]) + '</li>' +
      '<li><b>대화 팁:</b> ' + stemT.tip + '</li>' +
      '<li><b>함께 성장하는 법:</b> ' + (dayScore >= 80 ? '정서적 유대가 이미 좋습니다. 공동의 목표를 하나 정해 함께 이루는 경험을 쌓으세요.' : '정서적 거리를 좁히는 시간이 필요합니다. 일주일에 한 번 서로의 하루를 묻는 대화 시간을 정해 보세요.') + '</li></ul>';

    return { score: score, grade: grade, html: html, parts: weights };
  }

  S.compatDetail = detail;
})();
