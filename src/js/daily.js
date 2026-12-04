// Daily / monthly luck (일운·월운): today's day pillar (일진) measured against the person's own chart.
// The 일진 is the same for everybody on a given date; what changes per person is how it relates to their
// 일간, 용신 and the four branches of their chart. Prose is original text written for this site.
(function () {
  var S = window.Saju, E = window.Ephem;
  var mod = S.mod;

  var DAY_GOD = {
    '비견': { head: '나를 믿고 밀고 나가는 날', text: '나와 같은 기운이 힘을 보태 자신감과 주체성이 커집니다. 동료와의 협력, 혼자 집중해야 하는 일에 좋습니다.', todo: '독립적인 업무, 운동, 새 시작', dont: '고집 부리기, 남과 비교하며 경쟁하기' },
    '겁재': { head: '경쟁이 붙는 날', text: '승부욕과 추진력이 커지지만 돈과 자존심이 시험받습니다. 비교하고 다투기 쉬운 날입니다.', todo: '체력 쓰는 일, 한 가지에 몰입', dont: '충동구매, 보증·돈거래, 내기, 말다툼' },
    '식신': { head: '여유와 재능이 흐르는 날', text: '마음이 편안하고 표현력이 좋아집니다. 맛있는 음식과 좋은 대화가 어울리며 아이디어가 잘 풀립니다.', todo: '창작, 요리·취미, 가벼운 모임', dont: '과식, 느슨해져 마감 놓치기' },
    '상관': { head: '표현과 변화의 날', text: '재치와 비판 정신이 살아나 말과 아이디어가 날카로워집니다. 틀을 깨는 시도에 좋지만 말실수에 주의하세요.', todo: '발표, 기획, 새로운 시도', dont: '윗사람에게 직설적인 비판, 감정적인 메시지' },
    '편재': { head: '활동적인 재물의 날', text: '사람과 돈이 움직이는 날입니다. 영업, 거래, 이동이 활발하고 뜻밖의 기회가 오지만 씀씀이도 커집니다.', todo: '영업·미팅, 새로운 거래, 외출', dont: '과한 소비, 무리한 투자' },
    '정재': { head: '꾸준함이 보상받는 날', text: '성실하게 해 온 일이 현실적인 결과로 돌아옵니다. 정리·정산·계획에 어울리는 안정적인 날입니다.', todo: '가계 정리, 계약·정산, 저축', dont: '인색하게 굴며 기회 놓치기' },
    '편관': { head: '압박을 이겨내는 날', text: '일과 책임의 압박이 커지고 긴장되는 날입니다. 침착하게 우선순위를 정하면 오히려 실력을 인정받습니다.', todo: '어려운 업무 먼저 처리, 규칙적인 운동', dont: '무리한 일정, 감정적 대응, 안전 소홀' },
    '정관': { head: '신뢰와 명예의 날', text: '반듯하게 행동할수록 평가가 좋아집니다. 공적인 일, 약속, 면접·시험에 좋은 날입니다.', todo: '보고·면담, 공식적인 일, 약속 지키기', dont: '규칙 어기기, 체면에 매달리기' },
    '편인': { head: '직관과 연구의 날', text: '생각이 깊어지고 독특한 아이디어가 떠오릅니다. 혼자 공부하거나 구상하기에 좋지만 마음이 예민해질 수 있습니다.', todo: '공부·연구, 구상, 혼자만의 시간', dont: '생각에 갇혀 결정 미루기, 지나친 걱정' },
    '정인': { head: '도움과 배움의 날', text: '귀인과 문서의 운이 좋아지고 마음이 안정됩니다. 배우고 정리하며 주변의 도움을 받아들이기 좋은 날입니다.', todo: '공부, 서류·계약 검토, 어른께 조언 구하기', dont: '의존하며 미루기, 게으름' }
  };

  var REL_PLACE = { '일지': '내면과 가까운 사람', '월지': '직장과 사회생활', '년지': '바깥 환경과 인간관계', '시지': '사적인 계획과 자녀' };
  var DAILY_REL = {
    '육합': '손을 잡는 기운 — 인연과 협력의 기회가 열립니다.',
    '충': '부딪히는 기운 — 변동과 갈등, 이동수가 있으니 서두르지 말고 한 템포 늦추세요.',
    '형': '날을 세우는 기운 — 말다툼과 마찰에 주의하고 사과는 빠르게 하세요.',
    '해': '은근히 서운해지는 기운 — 오해가 쌓이지 않게 마음을 확인하세요.',
    '파': '계획이 어긋나기 쉬운 기운 — 약속과 일정을 한 번 더 확인하세요.'
  };

  var PERSONAL_DAY = {
    1: '새로 시작하고 결정하기 좋은 날', 2: '협력과 대화, 기다림의 날', 3: '표현하고 만나기 좋은 날',
    4: '정리와 실무에 집중하기 좋은 날', 5: '변화와 이동, 새로운 경험의 날', 6: '가족과 가까운 사람을 돌보는 날',
    7: '쉬면서 생각을 정리하는 날', 8: '성과와 돈 문제를 다루기 좋은 날', 9: '마무리하고 비우기 좋은 날'
  };

  var HOUR_RANGE = ['23:00~01:00', '01:00~03:00', '03:00~05:00', '05:00~07:00', '07:00~09:00', '09:00~11:00',
    '11:00~13:00', '13:00~15:00', '15:00~17:00', '17:00~19:00', '19:00~21:00', '21:00~23:00'];

  var STEM_CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];

  function clamp(v) { return Math.max(30, Math.min(98, Math.round(v))); }

  function dayPillar(y, m, d) {
    var i = mod(S.jdn(y, m, d) + 49, 60);
    return { s: i % 10, b: i % 12 };
  }

  function scoreDay(r, A, y, m, d, gender) {
    var ds = r.day.s;
    var p = dayPillar(y, m, d);
    var de = S.STEM_EL[ds];
    var gs = S.godOf(ds, p.s);
    var gb = S.godOf(ds, S.principal(p.b));
    var stage = S.stageOf(ds, p.b);
    var fav = [A.yongsin.mainEl].concat(A.yongsin.helpEls);
    var lv = A.strength.level;
    var strong = lv === '신강' || lv === '극신강', weak = lv === '신약' || lv === '극신약';
    // elements that add to an already-heavy side
    var unfav = [];
    if (strong) unfav = [de, mod(de + 4, 5)];
    else if (weak) unfav = [mod(de + 1, 5), mod(de + 2, 5), mod(de + 3, 5)];
    var es = S.STEM_EL[p.s], eb = S.STEM_EL[S.principal(p.b)];

    var total = 62, notes = [];
    if (fav.indexOf(es) >= 0) { total += 10; notes.push('오늘의 천간(' + S.STEMS_KO[p.s] + ')이 내게 필요한 기운을 채워 줍니다.'); }
    else if (unfav.indexOf(es) >= 0) { total -= 8; notes.push('오늘의 천간(' + S.STEMS_KO[p.s] + ')이 이미 강한 쪽을 더 키워 균형이 흔들릴 수 있습니다.'); }
    if (fav.indexOf(eb) >= 0) total += 6; else if (unfav.indexOf(eb) >= 0) total -= 5;
    if (['장생', '관대', '건록', '제왕'].indexOf(stage) >= 0) total += 4;
    if (['병', '사', '절'].indexOf(stage) >= 0) total -= 4;

    // relations with the natal branches
    var rels = [];
    [['일지', r.day], ['월지', r.month], ['년지', r.year], ['시지', r.hour]].forEach(function (x) {
      if (!x[1]) return;
      S.branchPairRels(p.b, x[1].b).forEach(function (t) { if (DAILY_REL[t]) rels.push({ place: x[0], branch: x[1].b, type: t }); });
    });
    var dayRels = rels.filter(function (x) { return x.place === '일지'; }).map(function (x) { return x.type; });
    var weight = { '육합': 8, '충': -10, '형': -6, '해': -4, '파': -4 };
    rels.forEach(function (x) { total += weight[x.type] * (x.place === '일지' ? 1 : 0.5); });
    // stem relation with the day master
    var stemRel = null;
    if (mod(ds - p.s, 10) === 5 || mod(p.s - ds, 10) === 5) { stemRel = '합'; total += 6; notes.push('오늘의 천간이 나의 일간과 합(' + S.STEMS_KO[ds] + S.STEMS_KO[p.s] + '합)을 이룹니다. 사람과 일이 자연스럽게 끌려옵니다.'); }
    else if (STEM_CHUNG.some(function (c) { return (c[0] === ds && c[1] === p.s) || (c[1] === ds && c[0] === p.s); })) { stemRel = '충'; total -= 6; notes.push('오늘의 천간이 나의 일간과 충돌합니다. 의견 충돌과 긴장에 주의하세요.'); }

    var is = function (g, list) { return list.indexOf(g) >= 0; };
    var mod_ = { money: 0, work: 0, love: 0, health: 0, study: 0 };
    if (is(gs, ['정재', '편재'])) mod_.money += 8; if (is(gb, ['정재', '편재'])) mod_.money += 4;
    if (gs === '겁재') mod_.money -= 8; if (gb === '겁재') mod_.money -= 4;
    if (is(gs, ['식신', '상관'])) mod_.money += 3;
    if (is(gs, ['정관', '편관'])) mod_.work += (gs === '정관' ? 9 : 5); if (is(gb, ['정관', '편관'])) mod_.work += 3;
    if (gs === '상관') mod_.work -= 5;
    if (gender === '남' && is(gs, ['정재', '편재'])) mod_.love += 8;
    if (gender === '여' && is(gs, ['정관', '편관'])) mod_.love += 8;
    if (is(gs, ['식신'])) mod_.love += 3;
    if (dayRels.indexOf('육합') >= 0) mod_.love += 8;
    if (dayRels.indexOf('충') >= 0) mod_.love -= 10;
    if (dayRels.indexOf('형') >= 0 || dayRels.indexOf('해') >= 0) mod_.love -= 5;
    var clashes = rels.filter(function (x) { return x.type === '충' || x.type === '형'; }).length;
    mod_.health -= clashes * 6;
    if (['장생', '건록', '제왕', '관대'].indexOf(stage) >= 0) mod_.health += 5;
    if (['병', '사', '절'].indexOf(stage) >= 0) mod_.health -= 7;
    if (is(gs, ['정인', '편인', '식신'])) mod_.study += 8; if (gs === '상관') mod_.study += 3; if (gs === '편재') mod_.study -= 3;

    var parts = {};
    Object.keys(mod_).forEach(function (k) { parts[k] = clamp(total + mod_[k]); });
    return { y: y, m: m, d: d, p: p, godStem: gs, godBranch: gb, stage: stage, rels: rels, notes: notes, stemRel: stemRel, total: clamp(total), parts: parts, fav: fav };
  }

  // Best and worst 시진 of the day for this chart.
  function hours(r, A, dayRes) {
    var fav = dayRes.fav;
    var dayStem = dayRes.p.s;
    var list = [];
    for (var h = 0; h < 12; h++) {
      var st = mod((dayStem % 5) * 2 + h, 10);
      var s = 60;
      if (fav.indexOf(S.STEM_EL[st]) >= 0) s += 6;
      if (fav.indexOf(S.STEM_EL[S.principal(h)]) >= 0) s += 6;
      S.branchPairRels(h, r.day.b).forEach(function (t) { s += ({ '육합': 8, '충': -10, '형': -6, '해': -4, '파': -4 })[t] || 0; });
      list.push({ h: h, score: s });
    }
    var sorted = list.slice().sort(function (a, b) { return b.score - a.score; });
    return { best: sorted.slice(0, 2), worst: sorted[sorted.length - 1] };
  }

  function lowerYear(text) { return text.replace(/해입니다/g, '달입니다').replace(/올해/g, '이번 달'); }

  // y/m/d = KST calendar date to evaluate (default today).
  function daily(r, o) {
    o = o || {};
    var now = o.now ? E.kstParts(o.now) : E.kstParts(Date.now());
    var A = S.analyze(r, { gender: o.gender });
    var today = scoreDay(r, A, now.y, now.m, now.d, o.gender);
    var hr = hours(r, A, today);
    var wd = new Date(Date.UTC(now.y, now.m - 1, now.d)).getUTCDay();

    // month pillar (by solar term) for the date
    var mon = S.calc(now.y, now.m, now.d, null);
    var monthGod = S.godOf(r.day.s, mon.month.s);
    var monthBranchGod = S.godOf(r.day.s, S.principal(mon.month.b));
    var monthRels = [];
    [['일지', r.day], ['월지', r.month], ['년지', r.year]].forEach(function (x) {
      S.branchPairRels(mon.month.b, x[1].b).forEach(function (t) { if (DAILY_REL[t]) monthRels.push(x[0] + ' ' + t); });
    });

    // next 7 days
    var week = [];
    for (var i = 0; i < 7; i++) {
      var ms = E.kstMs(now.y, now.m, now.d + i, 12, 0);
      var q = E.kstParts(ms);
      var res = scoreDay(r, A, q.y, q.m, q.d, o.gender);
      var w = new Date(Date.UTC(q.y, q.m - 1, q.d)).getUTCDay();
      week.push({ res: res, weekday: w });
    }
    return { now: now, weekday: wd, A: A, today: today, hours: hr, month: { p: mon.month, god: monthGod, branchGod: monthBranchGod, rels: monthRels }, week: week };
  }

  S.daily = daily;
  S.dailyText = { DAY_GOD: DAY_GOD, REL_PLACE: REL_PLACE, DAILY_REL: DAILY_REL, PERSONAL_DAY: PERSONAL_DAY, HOUR_RANGE: HOUR_RANGE, lowerYear: lowerYear };
})();
