// Four-pillars (사주팔자) calculator and shared result rendering.
(function () {
  var E = window.Ephem;
  var STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var STEMS_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var BRANCHES_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var ANIMALS = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  // 0 wood, 1 fire, 2 earth, 3 metal, 4 water
  var STEM_EL = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];
  var BRANCH_EL = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var EL_KO = ['목(木)', '화(火)', '토(土)', '금(金)', '수(水)'];
  var EL_SHORT = ['목', '화', '토', '금', '수'];
  // Korean particles after 목/금 (final consonant) vs 화/토/수 (no final consonant).
  var WA = ['과', '와', '와', '과', '와'];
  var EUN = ['은', '는', '는', '은', '는'];
  var EL_CLASS = ['el-wood', 'el-fire', 'el-earth', 'el-metal', 'el-water'];
  var EL_COLOR = ['#4aa55a', '#e8553a', '#c9922e', '#9a958c', '#3f7fd0'];
  var HOURS = ['자시', '축시', '인시', '묘시', '진시', '사시', '오시', '미시', '신시', '유시', '술시', '해시'];

  var DAY_MASTER = [
    '곧게 뻗은 큰 나무처럼 뜻이 곧고 추진력이 강합니다. 앞장서서 길을 여는 리더형이며, 한번 정한 목표는 끝까지 밀고 나갑니다.',
    '덩굴과 화초처럼 부드럽지만 질긴 생명력을 지녔습니다. 사람 사이를 잇는 친화력과 적응력이 뛰어납니다.',
    '하늘의 태양처럼 밝고 열정적입니다. 주변을 환하게 비추는 존재감과 표현력이 강점입니다.',
    '등불과 촛불처럼 은은하게 빛나는 섬세함이 있습니다. 집중력과 따뜻한 배려로 사람을 끌어당깁니다.',
    '큰 산처럼 묵직하고 믿음직합니다. 쉽게 흔들리지 않는 중심과 포용력으로 신뢰를 얻습니다.',
    '기름진 논밭처럼 품이 넓고 실속이 있습니다. 사람과 재능을 길러내는 현실 감각이 뛰어납니다.',
    '단단한 바위와 무쇠처럼 결단력이 있습니다. 의리를 중시하고 옳다고 믿는 일에 과감합니다.',
    '잘 다듬어진 보석처럼 예리하고 세련되었습니다. 완벽을 추구하는 감각과 날카로운 판단력이 돋보입니다.',
    '큰 강과 바다처럼 깊고 넓은 지혜를 지녔습니다. 생각의 폭이 넓고 흐름을 읽는 통찰력이 있습니다.',
    '이슬과 빗물처럼 조용히 스며드는 지혜가 있습니다. 직관이 뛰어나고 차분하게 상황을 살핍니다.'
  ];

  var EL_ADVICE = [
    '목(木)이 부족하면 새로운 시작과 성장의 기운을 보충하세요. 초록색, 동쪽 방향, 꾸준한 배움이 도움이 됩니다.',
    '화(火)가 부족하면 열정과 표현의 기운을 보충하세요. 붉은색, 남쪽 방향, 적극적인 소통이 도움이 됩니다.',
    '토(土)가 부족하면 안정과 중심의 기운을 보충하세요. 노란색, 규칙적인 생활, 신뢰 관계가 도움이 됩니다.',
    '금(金)이 부족하면 결단과 정리의 기운을 보충하세요. 흰색, 서쪽 방향, 원칙 세우기가 도움이 됩니다.',
    '수(水)가 부족하면 지혜와 유연함의 기운을 보충하세요. 검은색·남색, 북쪽 방향, 충분한 휴식이 도움이 됩니다.'
  ];

  function mod(n, m) { return ((n % m) + m) % m; }

  // Julian Day Number of a Gregorian date.
  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12);
    var yy = y + 4800 - a;
    var mm = m + 12 * a - 3;
    return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045;
  }

  function pillar(stem, branch) {
    return { s: stem, b: branch };
  }

  // Clock hour (KST) used as the representative instant of a 시진 (자시 = 00:00, 축시 = 02:00 …).
  function hourClock(hourIdx) {
    if (hourIdx === null || hourIdx === undefined || hourIdx === '') return null;
    return Number(hourIdx) * 2;
  }

  // Exact four pillars. Month and year boundaries use the real instant of the solar terms (절기, KST).
  function calc(y, m, d, hourIdx) {
    var hc = hourClock(hourIdx);
    var t = E.kstMs(y, m, d, hc === null ? 12 : hc, 0);
    var lon = E.sunLon(t);
    var sy = (lon >= 270 && lon < 315 && m <= 2) ? y - 1 : y;
    var yIdx = mod(sy - 4, 60);
    var year = pillar(yIdx % 10, yIdx % 12);

    var mi = Math.floor(E.mod360(lon - 315) / 30); // 0 = 인월 … 11 = 축월
    var mBranch = (mi + 2) % 12;
    var tigerStem = mod((year.s % 5) * 2 + 2, 10);
    var month = pillar(mod(tigerStem + mi, 10), mBranch);

    var dIdx = mod(jdn(y, m, d) + 49, 60);
    var day = pillar(dIdx % 10, dIdx % 12);

    var hour = null;
    if (hc !== null) {
      var h = Number(hourIdx);
      hour = pillar(mod((day.s % 5) * 2 + h, 10), h);
    }

    // Is the answer ambiguous because a solar term falls inside the unknown/known time window?
    var from = hc === null ? E.kstMs(y, m, d, 0, 0) : E.kstMs(y, m, d, hc, 0) - 3600000;
    var to = hc === null ? E.kstMs(y, m, d, 23, 59) : E.kstMs(y, m, d, hc, 0) + 3600000;
    var ambiguous = null;
    if (E.monthIndex(from) !== E.monthIndex(to)) {
      var tm = E.monthStart(to);
      var tp = E.kstParts(tm);
      var termNo = mod(E.monthIndex(to) * 2 + 2, 24);
      ambiguous = { ms: tm, hh: tp.hh, mm: tp.mm, name: E.TERM_NAMES[termNo], known: hc !== null };
    }

    var counts = [0, 0, 0, 0, 0];
    [year, month, day, hour].forEach(function (p) {
      if (!p) return;
      counts[STEM_EL[p.s]]++;
      counts[BRANCH_EL[p.b]]++;
    });

    return { year: year, month: month, day: day, hour: hour, counts: counts, t: t, lon: lon, ambiguous: ambiguous };
  }

  function parseDate(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str || '');
    if (!m) return null;
    return { y: +m[1], m: +m[2], d: +m[3] };
  }

  var SIGN_NAMES = ['양자리', '황소자리', '쌍둥이자리', '게자리', '사자자리', '처녀자리', '천칭자리', '전갈자리', '사수자리', '염소자리', '물병자리', '물고기자리'];

  // Real sun sign from the Sun's ecliptic longitude. Also reports whether the birth day is a cusp day.
  function sunSign(y, m, d, hourIdx) {
    var hc = hourClock(hourIdx);
    var t = E.kstMs(y, m, d, hc === null ? 12 : hc, 0);
    var lon = E.sunLon(t);
    var idx = Math.floor(lon / 30);
    var a = E.kstMs(y, m, d, 0, 0), b = E.kstMs(y, m, d, 23, 59);
    var cusp = null;
    if (Math.floor(E.sunLon(a) / 30) !== Math.floor(E.sunLon(b) / 30)) {
      var boundary = (Math.floor(E.sunLon(b) / 30)) * 30;
      var tm = E.findLon(boundary, a, 1);
      var tp = E.kstParts(tm);
      cusp = { from: Math.floor(E.sunLon(a) / 30), to: Math.floor(E.sunLon(b) / 30), hh: tp.hh, mm: tp.mm, ms: tm, known: hc !== null };
    }
    return { index: idx, name: SIGN_NAMES[idx], deg: lon - idx * 30, lon: lon, cusp: cusp };
  }

  // Sign name only (compat. helper). Pass the year for the exact astronomical boundary.
  function zodiac(m, d, y) {
    return sunSign(y || 2000, m, d, null).name;
  }

  function lifePath(y, m, d) {
    var n = String(y) + String(m) + String(d);
    var sum = 0;
    for (var i = 0; i < n.length; i++) sum += +n[i];
    while (sum > 9 && sum !== 11 && sum !== 22 && sum !== 33) {
      sum = String(sum).split('').reduce(function (a, c) { return a + +c; }, 0);
    }
    return sum;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Avatar markup for a celebrity: Wikimedia Commons thumbnail if known, otherwise the first letter.
  // Commons serves pre-rendered thumbnails only at standard widths; other widths are generated on demand and load slowly.
  function stdWidth(w) {
    var steps = [120, 250, 330, 500, 960], best = steps[0];
    for (var i = 0; i < steps.length; i++) if (Math.abs(steps[i] - w) < Math.abs(best - w)) best = steps[i];
    return best;
  }
  function photoUrl(c, w) {
    var ph = window.CELEB_PHOTOS && window.CELEB_PHOTOS[c.id];
    return ph ? 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(ph.file) + '?width=' + stdWidth(w || 240) : null;
  }
  function avatarInner(c, w) {
    var letter = esc(c.name.charAt(0));
    var url = photoUrl(c, w);
    if (!url) return letter;
    return '<img src="' + url + '" alt="' + esc(c.name) + '" loading="lazy" referrerpolicy="no-referrer" data-letter="' + letter + '" onerror="this.replaceWith(this.dataset.letter)">';
  }
  function photoCredit(c) {
    var ph = window.CELEB_PHOTOS && window.CELEB_PHOTOS[c.id];
    if (!ph) return '';
    return '사진: ' + esc(ph.artist) + ' · ' + esc(ph.license) + ' · <a href="https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(ph.file.replace(/ /g, '_')) + '" target="_blank" rel="noopener">Wikimedia Commons</a>';
  }

  function pillarHtml(label, p) {
    if (!p) {
      return '<div class="pillar unknown"><div class="pl">' + label + '</div>' +
        '<div class="hj">?</div><div class="hg">모름</div>' +
        '<div class="hj">?</div><div class="hg">모름</div></div>';
    }
    return '<div class="pillar"><div class="pl">' + label + '</div>' +
      '<div class="hj ' + EL_CLASS[STEM_EL[p.s]] + '">' + STEMS[p.s] + '</div>' +
      '<div class="hg">' + STEMS_KO[p.s] + ' · ' + EL_SHORT[STEM_EL[p.s]] + '</div>' +
      '<div class="hj ' + EL_CLASS[BRANCH_EL[p.b]] + '">' + BRANCHES[p.b] + '</div>' +
      '<div class="hg">' + BRANCHES_KO[p.b] + ' · ' + EL_SHORT[BRANCH_EL[p.b]] + '</div></div>';
  }

  function barsHtml(counts) {
    var total = counts.reduce(function (a, b) { return a + b; }, 0) || 1;
    return '<div class="bars">' + counts.map(function (c, i) {
      return '<div class="bar"><span>' + EL_KO[i] + '</span>' +
        '<div class="track"><div class="fill" style="width:' + Math.round((c / total) * 100) + '%;background:' + EL_COLOR[i] + '"></div></div>' +
        '<span class="n">' + c + '</span></div>';
    }).join('') + '</div>';
  }

  function ganji(p) {
    return STEMS_KO[p.s] + BRANCHES_KO[p.b] + '(' + STEMS[p.s] + BRANCHES[p.b] + ')';
  }

  // Full reading block (used on the home page and the celebrity profile).
  function readingHtml(r, dt) {
    var c = r.counts;
    var max = Math.max.apply(null, c);
    var min = Math.min.apply(null, c);
    var strong = c.indexOf(max);
    var weak = c.indexOf(min);
    return '' +
      '<div class="pillars">' +
      pillarHtml('시주', r.hour) + pillarHtml('일주', r.day) + pillarHtml('월주', r.month) + pillarHtml('년주', r.year) +
      '</div>' +
      '<div class="block"><h4>오행 분포</h4>' + barsHtml(c) + '</div>' +
      '<div class="block"><h4>일간 · ' + STEMS_KO[r.day.s] + STEMS[r.day.s] + ' ' + EL_KO[STEM_EL[r.day.s]] + '</h4><p>' + DAY_MASTER[r.day.s] + '</p></div>' +
      '<div class="block"><h4>기운의 균형</h4><p>가장 강한 기운은 <b class="' + EL_CLASS[strong] + '">' + EL_KO[strong] + '</b>, 가장 약한 기운은 <b class="' + EL_CLASS[weak] + '">' + EL_KO[weak] + '</b>입니다. ' + EL_ADVICE[weak] + '</p></div>' +
      '<div class="block"><div class="chips">' +
      '<div class="chip"><div class="k">띠</div><div class="v">' + ANIMALS[r.year.b] + '띠</div></div>' +
      '<div class="chip"><div class="k">별자리</div><div class="v">' + zodiac(dt.m, dt.d, dt.y) + '</div></div>' +
      '<div class="chip"><div class="k">수비학</div><div class="v">' + lifePath(dt.y, dt.m, dt.d) + '번</div></div>' +
      '</div></div>' + SOURCE_HTML;
  }

  // Where the numbers come from (shown under every reading).
  var SOURCE_HTML =
    '<details class="source"><summary>계산 기준 · 풀이 출처 (사주명리 · 별자리 · 수비학 · 종합분석)</summary><ul>' +
    '<li><b>외부 데이터베이스를 쓰지 않습니다.</b> 모든 값은 브라우저 안에서 전통 명리학의 60갑자 공식으로 직접 계산합니다.</li>' +
    '<li><b>년주</b>: 태양 황경이 315°가 되는 입춘의 실제 시각(한국 표준시)을 한 해의 시작으로 보고, (년 − 4) ÷ 60의 나머지로 정합니다.</li>' +
    '<li><b>월주</b>: 태양의 실제 황경(Meeus 근사식)으로 12절기(소한·입춘·경칩…대설)의 입기 시각을 계산해 월지를 정하고, 월간은 년간에 따른 연두법(年頭法)으로 정합니다. 절기 시각의 오차는 수 분 이내이며, 절기와 출생 시각이 거의 겹치는 날은 별도로 안내합니다. 1954~61년 한국 표준시 변경과 서머타임은 반영하지 않습니다.</li>' +
    '<li><b>일주</b>: 율리우스 적일(Julian Day Number)로 날짜를 이어 세어, 2000년 1월 1일 = 무오(戊午)일을 기준으로 60일 주기를 맞춥니다.</li>' +
    '<li><b>시주</b>: 일간에 따른 시두법(時頭法, 갑기일 갑자시…)으로 정합니다. 자시는 23시부터로 보며, 야자시는 구분하지 않습니다.</li>' +
    '<li><b>음력</b>: 이 버전은 음력을 양력으로 바꾸지 않습니다. 정확한 결과를 원하시면 양력으로 입력해 주세요.</li>' +
    '<li><b>시주 경계</b>: 자시는 23시~01시로 보고 같은 날의 일주를 씁니다(야자시·조자시는 구분하지 않음).</li>' +
    '<li><b>풀이 문장 (4개 탭 공통)</b>: 특정 책, 웹사이트, 데이터베이스나 AI 서비스에서 가져온 글이 아닙니다. 아래의 널리 알려진 일반 규칙을 바탕으로 이 사이트가 직접 쓴 참고용 글이며, 같은 생년월일에는 항상 같은 글이 나옵니다.</li>' +
    '<li><b>☯ 사주명리 탭</b>: 전통 명리학의 표준 표를 씁니다. 지장간(여기·중기·정기), 12운성(장생~양), 납음오행 30종, 신살(천을귀인·문창귀인·도화·역마·화개·공망·양인·괴강), 합·충·형·해·파, 십신, 신강·신약(월령과 지장간의 가중치 계산), 격국(월지 정기), 억부·조후에 따른 용신 후보, 대운(양남음녀 순행·음남양녀 역행, 절기까지 일수 ÷ 3), 세운을 계산합니다. 학파에 따라 해석이 다를 수 있는 항목은 가장 널리 쓰이는 방식을 택했습니다.</li>' +
    '<li><b>✦ 별자리 탭</b>: 서양 점성술의 태양 별자리 기준이며, 태양의 실제 황경으로 판정하므로 경계일(별자리가 바뀌는 날)도 해마다 정확히 구분합니다. 원소(불·흙·공기·물), 성질(활동·고정·변통), 수호성, 데칸(10° 단위), 별자리 간 각도(합·육분·사각·삼각·대립)에 따른 궁합 점수는 전통적인 분류를 따릅니다. 문장은 일반적인 해석을 바탕으로 직접 쓴 글입니다.</li>' +
    '<li><b>∞ 수비학 탭</b>: 피타고라스식 수비학 방식으로 생년월일의 숫자를 모두 더해 한 자리로 줄입니다(11·22·33은 마스터 넘버로 남김). 생명수·생일수 외에 인생의 4단계(피너클과 도전수), 부족한 숫자, 카르마 수(13·14·16·19), 개인년수·개인월수를 계산합니다. 문장은 일반적인 해석을 바탕으로 직접 쓴 글입니다.</li>' +
    '<li><b>◈ 종합분석 탭</b>: 위 세 탭의 결과(일간 오행, 신강·신약, 격국, 별자리, 생명수, 올해 운)를 정해진 규칙으로 조합합니다. 행운의 색·방향·숫자는 용신 오행에 오행 배속(예: 목 = 초록색·동쪽·3, 8)을 맞춘 것입니다.</li>' +
    '<li><b>참고 사항</b>: 모든 풀이는 재미와 참고용이며 전문 상담을 대신하지 않습니다.</li>' +
    '<li><b>유명인 생년월일</b>: 공개된 프로필 정보이며, 출생 시간은 공개되지 않아 시주를 비워 둡니다.</li>' +
    '</ul></details>';

  // Compatibility between two readings: 0..100 score and notes.
  var STEM_HAP = [[0, 5], [1, 6], [2, 7], [3, 8], [4, 9]];
  var BRANCH_HAP = [[0, 1], [2, 11], [3, 10], [4, 9], [5, 8], [6, 7]];
  var SAMHAP = [[8, 0, 4], [2, 6, 10], [5, 9, 1], [11, 3, 7]];

  function pairIn(list, a, b) {
    return list.some(function (p) { return (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a); });
  }

  function compat(a, b) {
    var score = 62;
    var notes = [];
    var ea = STEM_EL[a.day.s], eb = STEM_EL[b.day.s];
    if (pairIn(STEM_HAP, a.day.s, b.day.s)) {
      score += 16; notes.push('두 사람의 일간이 천간합(' + STEMS_KO[a.day.s] + STEMS_KO[b.day.s] + '합)을 이루어 서로에게 자연스럽게 끌립니다.');
    }
    if (mod(ea + 1, 5) === eb || mod(eb + 1, 5) === ea) {
      score += 12; notes.push(EL_KO[ea] + WA[ea] + ' ' + EL_KO[eb] + EUN[eb] + ' 서로를 살리는 상생 관계로, 함께 있을수록 힘이 됩니다.');
    } else if (ea === eb) {
      score += 6; notes.push('같은 ' + EL_KO[ea] + ' 기운이라 가치관이 비슷하고 말이 잘 통합니다.');
    } else {
      score -= 8; notes.push(EL_KO[ea] + WA[ea] + ' ' + EL_KO[eb] + EUN[eb] + ' 서로를 견제하는 상극 관계라, 차이를 인정하는 대화가 중요합니다.');
    }
    var ya = a.year.b, yb = b.year.b;
    if (pairIn(BRANCH_HAP, ya, yb)) {
      score += 10; notes.push(ANIMALS[ya] + '띠와 ' + ANIMALS[yb] + '띠는 육합으로 손발이 잘 맞습니다.');
    } else if (SAMHAP.some(function (g) { return g.indexOf(ya) >= 0 && g.indexOf(yb) >= 0 && ya !== yb; })) {
      score += 8; notes.push(ANIMALS[ya] + '띠와 ' + ANIMALS[yb] + '띠는 삼합으로 같은 목표를 향해 협력합니다.');
    } else if (mod(ya - yb, 12) === 6) {
      score -= 12; notes.push(ANIMALS[ya] + '띠와 ' + ANIMALS[yb] + '띠는 충(沖) 관계라 부딪힘이 있을 수 있지만, 서로에게 강한 자극이 됩니다.');
    }
    // Complementary elements: one's weakest is the other's strongest.
    var wa = a.counts.indexOf(Math.min.apply(null, a.counts));
    var sb = b.counts.indexOf(Math.max.apply(null, b.counts));
    var wb = b.counts.indexOf(Math.min.apply(null, b.counts));
    var sa = a.counts.indexOf(Math.max.apply(null, a.counts));
    if (wa === sb || wb === sa) {
      score += 6; notes.push('한 사람에게 부족한 기운을 다른 사람이 채워주는 보완 관계입니다.');
    }
    score = Math.max(28, Math.min(99, score));
    var grade = score >= 90 ? '천생연분' : score >= 78 ? '아주 좋은 궁합' : score >= 64 ? '좋은 궁합' : score >= 50 ? '노력하면 좋은 궁합' : '서로 배워가는 궁합';
    return { score: score, grade: grade, notes: notes };
  }

  window.Saju = {
    calc: calc,
    sunSign: sunSign,
    SIGN_NAMES: SIGN_NAMES,
    jdn: jdn,
    parseDate: parseDate,
    readingHtml: readingHtml,
    compat: compat,
    ganji: ganji,
    esc: esc,
    avatarInner: avatarInner,
    photoCredit: photoCredit,
    zodiac: zodiac,
    lifePath: lifePath,
    HOURS: HOURS,
    ANIMALS: ANIMALS,
    STEM_EL: STEM_EL,
    EL_KO: EL_KO,
    STEMS: STEMS,
    STEMS_KO: STEMS_KO,
    BRANCHES: BRANCHES,
    BRANCHES_KO: BRANCHES_KO,
    BRANCH_EL: BRANCH_EL,
    EL_SHORT: EL_SHORT,
    EL_CLASS: EL_CLASS,
    EL_COLOR: EL_COLOR,
    WA: WA,
    EUN: EUN,
    DAY_MASTER: DAY_MASTER,
    EL_ADVICE: EL_ADVICE,
    pillarHtml: pillarHtml,
    barsHtml: barsHtml,
    SOURCE_HTML: SOURCE_HTML,
    mod: mod
  };
})();
