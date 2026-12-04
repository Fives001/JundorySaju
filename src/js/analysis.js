// Detailed saju analysis built on top of Saju.calc: hidden stems, ten gods, 12 stages, strength,
// 격국, 신살, 합충형해파, 대운 and 세운. Pure calculation, no prose except short labels.
(function () {
  var S = window.Saju, E = window.Ephem, D = window.SajuData;
  var mod = S.mod;

  var GOD_NAMES = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];

  function idx60(s, b) {
    for (var i = 0; i < 60; i++) if (i % 10 === s && i % 12 === b) return i;
    return 0;
  }
  function fromIdx(i) { i = mod(i, 60); return { s: i % 10, b: i % 12 }; }

  // group: 0 비겁 1 식상 2 재성 3 관성 4 인성 — relative to the day stem's element.
  function groupOf(dayStem, stem) {
    return mod(S.STEM_EL[stem] - S.STEM_EL[dayStem], 5);
  }
  function godOf(dayStem, stem) {
    var g = groupOf(dayStem, stem);
    var same = (dayStem % 2) === (stem % 2);
    return GOD_NAMES[g][same ? 0 : 1];
  }
  function principal(b) {
    var h = D.HIDDEN[b];
    return h[h.length - 1][0];
  }

  function stageOf(dayStem, b) {
    var start = D.STAGE_START[dayStem];
    var i = (dayStem % 2 === 0) ? mod(b - start, 12) : mod(start - b, 12);
    return D.STAGE_NAMES[i];
  }

  // ---- relations ----
  var STEM_HAP = [[0, 5], [1, 6], [2, 7], [3, 8], [4, 9]];
  var STEM_CHUNG = [[0, 6], [1, 7], [2, 8], [3, 9]];
  var BR_HAP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
  var BR_HAE = [[0, 7], [1, 6], [2, 5], [3, 4], [8, 11], [9, 10]];
  var BR_PA = [[0, 9], [1, 4], [2, 11], [3, 6], [5, 8], [7, 10]];
  var SAMHAP = [[8, 0, 4, '수'], [11, 3, 7, '목'], [2, 6, 10, '화'], [5, 9, 1, '금']]; // [생지, 왕지, 고지, 오행]
  var HYUNG_GROUPS = [[2, 5, 8], [1, 10, 7]];
  var SELF_HYUNG = [4, 6, 9, 11];

  function inPairs(list, a, b) {
    return list.some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); });
  }

  // Relations between two branches (used for natal chart and for 세운 vs. natal).
  function branchPairRels(a, b) {
    var out = [];
    if (inPairs(BR_HAP, a, b)) out.push('육합');
    if (mod(a - b, 12) === 6) out.push('충');
    if (inPairs(BR_HAE, a, b)) out.push('해');
    if (inPairs(BR_PA, a, b)) out.push('파');
    if ((a === 0 && b === 3) || (a === 3 && b === 0)) out.push('형');
    HYUNG_GROUPS.forEach(function (g) { if (a !== b && g.indexOf(a) >= 0 && g.indexOf(b) >= 0) out.push('형'); });
    if (a === b && SELF_HYUNG.indexOf(a) >= 0) out.push('형');
    return out;
  }

  function natalRelations(r) {
    var pos = [['년', r.year], ['월', r.month], ['일', r.day], ['시', r.hour]].filter(function (x) { return x[1]; });
    var res = [];
    for (var i = 0; i < pos.length; i++) {
      for (var j = i + 1; j < pos.length; j++) {
        var a = pos[i], b = pos[j];
        if (inPairs(STEM_HAP, a[1].s, b[1].s)) res.push({ type: '천간합', desc: a[0] + '간 ' + S.STEMS[a[1].s] + ' · ' + b[0] + '간 ' + S.STEMS[b[1].s] + ' (' + S.STEMS_KO[a[1].s] + S.STEMS_KO[b[1].s] + '합)' });
        if (inPairs(STEM_CHUNG, a[1].s, b[1].s)) res.push({ type: '천간충', desc: a[0] + '간 ' + S.STEMS[a[1].s] + ' · ' + b[0] + '간 ' + S.STEMS[b[1].s] + ' 충' });
        branchPairRels(a[1].b, b[1].b).forEach(function (t) {
          var extra = '';
          if (t === '충') extra = D.CLASH_TEXT[Math.min(a[1].b, b[1].b) + '-' + Math.max(a[1].b, b[1].b)] || '';
          res.push({ type: t, desc: a[0] + '지 ' + S.BRANCHES[a[1].b] + ' · ' + b[0] + '지 ' + S.BRANCHES[b[1].b] + ' ' + t, extra: extra });
        });
      }
    }
    var branches = pos.map(function (x) { return x[1].b; });
    SAMHAP.forEach(function (g) {
      var has = [g[0], g[1], g[2]].filter(function (x) { return branches.indexOf(x) >= 0; });
      var names = has.map(function (x) { return S.BRANCHES[x]; }).join('');
      if (has.length === 3) res.push({ type: '삼합', desc: names + ' 삼합 (' + g[3] + '국)' });
      else if (has.length === 2 && has.indexOf(g[1]) >= 0) res.push({ type: '반합', desc: names + ' 반합 (' + g[3] + ' 기운)' });
    });
    return res;
  }

  // ---- 신살 ----
  var CHEONEUL = { 0: [1, 7], 4: [1, 7], 6: [1, 7], 1: [0, 8], 5: [0, 8], 2: [11, 9], 3: [11, 9], 7: [2, 6], 8: [5, 3], 9: [5, 3] };
  var MUNCHANG = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3];
  var YANGIN = { 0: 3, 2: 6, 4: 6, 6: 9, 8: 0 };
  var SAMHAP_BASE = {
    2: { dohwa: 3, yeokma: 8, hwagae: 10 },
    1: { dohwa: 6, yeokma: 11, hwagae: 1 },
    0: { dohwa: 9, yeokma: 2, hwagae: 4 },
    3: { dohwa: 0, yeokma: 5, hwagae: 7 }
  };
  var GOEGANG = [[6, 4], [6, 10], [8, 4], [4, 10]]; // 庚辰 庚戌 壬辰 戊戌

  function sinsal(r) {
    var ds = r.day.s;
    var pos = [['년지', r.year], ['월지', r.month], ['일지', r.day], ['시지', r.hour]].filter(function (x) { return x[1]; });
    var out = [];
    function add(name, list) { if (list.length) out.push({ name: name, where: list.join(', '), text: D.SINSAL_TEXT[name] }); }
    function find(branches, skipDay) {
      var w = [];
      pos.forEach(function (p) { if (branches.indexOf(p[1].b) >= 0 && !(skipDay && p[0] === '일지')) w.push(p[0] + ' ' + S.BRANCHES[p[1].b]); });
      return w;
    }
    add('천을귀인', find(CHEONEL_FIX(ds)));
    add('문창귀인', find([MUNCHANG[ds]]));
    if (YANGIN[ds] !== undefined) add('양인살', find([YANGIN[ds]]));
    [['도화살', 'dohwa'], ['역마살', 'yeokma'], ['화개살', 'hwagae']].forEach(function (t) {
      var hits = {};
      [r.day.b, r.year.b].forEach(function (base) {
        var target = SAMHAP_BASE[base % 4][t[1]];
        find([target], false).forEach(function (w) { hits[w] = true; });
      });
      add(t[0], Object.keys(hits));
    });
    var xun = Math.floor(idx60(ds, r.day.b) / 10);
    var voids = [mod(10 - 2 * xun, 12), mod(11 - 2 * xun, 12)];
    var vw = [];
    pos.forEach(function (p) { if (p[0] !== '일지' && voids.indexOf(p[1].b) >= 0) vw.push(p[0] + ' ' + S.BRANCHES[p[1].b]); });
    add('공망', vw);
    if (GOEGANG.some(function (g) { return g[0] === ds && g[1] === r.day.b; })) {
      out.push({ name: '괴강살', where: '일주 ' + S.ganji(r.day), text: D.SINSAL_TEXT['괴강살'] });
    }
    out.voids = voids;
    return out;
  }
  function CHEONEL_FIX(ds) { return CHEONEUL[ds]; }

  // ---- strength (신강/신약) ----
  function strength(r) {
    var ds = r.day.s;
    var groups = [0, 0, 0, 0, 0];
    var els = [0, 0, 0, 0, 0];
    function addStem(stem, w) {
      groups[groupOf(ds, stem)] += w;
      els[S.STEM_EL[stem]] += w;
    }
    function addBranch(b, w) {
      D.HIDDEN[b].forEach(function (h) { addStem(h[0], w * h[1] / 30); });
    }
    addStem(ds, 1.0);
    addStem(r.year.s, 0.8); addBranch(r.year.b, 0.8);
    addStem(r.month.s, 1.0); addBranch(r.month.b, 2.2);
    addBranch(r.day.b, 1.3);
    if (r.hour) { addStem(r.hour.s, 0.9); addBranch(r.hour.b, 0.9); }
    var total = groups.reduce(function (a, b) { return a + b; }, 0);
    var pct = groups.map(function (g) { return Math.round(g / total * 100); });
    var elPct = els.map(function (g) { return Math.round(g / total * 100); });
    var ratio = (groups[0] + groups[4]) / total;
    var level = ratio >= 0.68 ? '극신강' : ratio >= 0.54 ? '신강' : ratio >= 0.42 ? '중화' : ratio >= 0.30 ? '신약' : '극신약';
    return { groups: pct, els: elPct, ratio: Math.round(ratio * 100), level: level };
  }

  // 용신 (억부 + 조후 simple reading)
  function yongsin(r, st) {
    var de = S.STEM_EL[r.day.s];
    var g = st.groups;
    function el(group) { return mod(de + group, 5); }
    var pick, help = [];
    if (st.level === '신강' || st.level === '극신강') {
      var cand = [1, 2, 3].sort(function (a, b) { return g[a] - g[b]; });
      pick = cand[0]; help = cand.slice(1);
    } else if (st.level === '신약' || st.level === '극신약') {
      pick = g[4] > 35 ? 0 : 4; help = [pick === 4 ? 0 : 4];
    } else {
      var all = [0, 1, 2, 3, 4].sort(function (a, b) { return g[a] - g[b]; });
      pick = all[0]; help = [all[1]];
    }
    var season = null;
    var mb = r.month.b;
    var fireShare = st.els[1], waterShare = st.els[4];
    if ([11, 0, 1].indexOf(mb) >= 0 && fireShare < 12) season = { el: 1, text: '한겨울에 태어나 몸과 기운이 차가워지기 쉬운 구조입니다. 화(火)의 따뜻한 기운이 조후(기후 조절)에 도움이 됩니다.' };
    if ([5, 6, 7].indexOf(mb) >= 0 && waterShare < 12) season = { el: 4, text: '한여름에 태어나 열기가 높아지기 쉬운 구조입니다. 수(水)의 시원한 기운이 조후(기후 조절)에 도움이 됩니다.' };
    return { main: pick, mainEl: el(pick), helpEls: help.map(el), season: season, weakGroup: pick };
  }

  // ---- luck cycles ----
  function luck(r, gender, now) {
    var forward = ((r.year.s % 2 === 0) === (gender === '남'));
    var target = forward ? E.nextMonthStart(r.t) : E.monthStart(r.t);
    var days = Math.abs(target - r.t) / E.DAY;
    var startAge = days / 3; // 3 days = 1 year
    var base = idx60(r.month.s, r.month.b);
    var cycles = [];
    var ageNow = (now - r.t) / (365.2425 * E.DAY);
    var current = -1;
    for (var k = 1; k <= 9; k++) {
      var p = fromIdx(base + (forward ? k : -k));
      var from = startAge + 10 * (k - 1);
      cycles.push({
        p: p, from: from, to: from + 10,
        godStem: godOf(r.day.s, p.s),
        godBranch: godOf(r.day.s, principal(p.b)),
        stage: stageOf(r.day.s, p.b)
      });
      if (ageNow >= from && ageNow < from + 10) current = k - 1;
    }
    return { forward: forward, startAge: startAge, startYears: Math.floor(startAge), startMonths: Math.floor((startAge - Math.floor(startAge)) * 12), cycles: cycles, current: current, ageNow: ageNow };
  }

  function yearPillar(y) { return fromIdx(y - 4 + 0 * 1); }
  function yearsAhead(r, startYear, count) {
    var list = [];
    for (var y = startYear; y < startYear + count; y++) {
      var p = fromIdx(y - 4);
      var rels = [];
      [['년지', r.year], ['월지', r.month], ['일지', r.day], ['시지', r.hour]].forEach(function (x) {
        if (!x[1]) return;
        branchPairRels(p.b, x[1].b).forEach(function (t) { rels.push(x[0] + ' ' + S.BRANCHES[x[1].b] + ' ' + t); });
      });
      list.push({ year: y, p: p, godStem: godOf(r.day.s, p.s), godBranch: godOf(r.day.s, principal(p.b)), stage: stageOf(r.day.s, p.b), rels: rels });
    }
    return list;
  }

  function analyze(r, o) {
    o = o || {};
    var now = o.now || Date.now();
    var ds = r.day.s;
    var pillars = [['year', r.year], ['month', r.month], ['day', r.day], ['hour', r.hour]];
    var detail = {};
    pillars.forEach(function (x) {
      var p = x[1];
      if (!p) { detail[x[0]] = null; return; }
      var hidden = D.HIDDEN[p.b].map(function (h) { return { stem: h[0], god: godOf(ds, h[0]), main: h === D.HIDDEN[p.b][D.HIDDEN[p.b].length - 1] }; });
      var nap = D.NAPEUM[Math.floor(idx60(p.s, p.b) / 2)];
      detail[x[0]] = {
        p: p,
        godStem: x[0] === 'day' ? '일간(나)' : godOf(ds, p.s),
        godBranch: godOf(ds, principal(p.b)),
        stage: stageOf(ds, p.b),
        hidden: hidden,
        napeum: nap
      };
    });
    var st = strength(r);
    var yong = yongsin(r, st);
    var monthGod = godOf(ds, principal(r.month.b));
    var gyeok = D.GYEOK[monthGod];
    var lk = o.gender ? luck(r, o.gender, now) : null;
    var thisYear = E.kstParts(now).y;
    return {
      detail: detail, strength: st, yongsin: yong, monthGod: monthGod, gyeok: gyeok,
      spouseGod: godOf(ds, principal(r.day.b)),
      sinsal: sinsal(r), rels: natalRelations(r),
      luck: lk, years: yearsAhead(r, thisYear, 5), thisYear: thisYear,
      dayIdx: idx60(r.day.s, r.day.b)
    };
  }

  S.analyze = analyze;
  S.godOf = godOf;
  S.groupOf = groupOf;
  S.principal = principal;
  S.stageOf = stageOf;
  S.idx60 = idx60;
  S.fromIdx = fromIdx;
  S.branchPairRels = branchPairRels;
  S.GOD_NAMES = GOD_NAMES;
})();
