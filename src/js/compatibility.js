(function () {
  var esc = Saju.esc;
  var $ = function (id) { return document.getElementById(id); };
  var mode = 'famous';
  var picked = null;

  function setMode(m) {
    mode = m;
    $('btnFamous').classList.toggle('on', m === 'famous');
    $('btnManual').classList.toggle('on', m === 'manual');
    $('btnFamous').setAttribute('aria-selected', m === 'famous');
    $('btnManual').setAttribute('aria-selected', m === 'manual');
    $('famousBox').classList.toggle('hidden', m !== 'famous');
    $('manualBox').classList.toggle('hidden', m !== 'manual');
  }

  $('btnFamous').addEventListener('click', function () { setMode('famous'); });
  $('btnManual').addEventListener('click', function () { setMode('manual'); });

  function pick(c) {
    picked = c;
    $('suggest').classList.add('hidden');
    $('celebSearch').value = c.name;
    var box = $('picked');
    box.innerHTML = '<div class="av">' + Saju.avatarInner(c, 120) + '</div>' +
      '<div><div class="who">' + esc(c.name) + '</div><div class="when">' + esc(c.date) + ' · ' + esc(c.gender) + ' · ' + esc(c.cat) + '</div></div>';
    box.classList.remove('hidden');
  }

  function showSuggest() {
    var q = $('celebSearch').value.trim().toLowerCase();
    var list = CELEBS.filter(function (c) {
      return !q || c.name.toLowerCase().indexOf(q) >= 0 || c.en.toLowerCase().indexOf(q) >= 0;
    });
    var ul = $('suggest');
    ul.innerHTML = list.length
      ? list.map(function (c) {
          return '<li><button type="button" data-id="' + esc(c.id) + '">' + esc(c.name) + ' <small>' + esc(c.date) + '</small></button></li>';
        }).join('')
      : '<li><button type="button" disabled>검색 결과가 없습니다</button></li>';
    ul.classList.remove('hidden');
  }

  $('celebSearch').addEventListener('input', function () {
    picked = null;
    $('picked').classList.add('hidden');
    showSuggest();
  });
  $('celebSearch').addEventListener('focus', showSuggest);
  $('suggest').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-id]');
    if (!b) return;
    var c = CELEBS.find(function (x) { return x.id === b.getAttribute('data-id'); });
    if (c) pick(c);
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#famousBox')) $('suggest').classList.add('hidden');
  });

  // Preselect a celebrity from ?celeb=<id>
  var pre = new URLSearchParams(location.search).get('celeb');
  if (pre) {
    var c0 = CELEBS.find(function (x) { return x.id === pre; });
    if (c0) pick(c0);
  }

  // "나의 정보" is prefilled from the profile saved on the main page (and saved back when you run a match).
  function loadProfile() {
    var p = Profile.read();
    if (!p) return;
    if (p.name) $('p1Name').value = p.name;
    if (p.birth_date) $('p1Birth').value = p.birth_date;
    if (p.gender) {
      var rb = document.querySelector('input[name="p1Gender"][value="' + p.gender + '"]');
      if (rb) rb.checked = true;
    }
    Profile.note($('p1Birth').closest('.panel').querySelector('.radios').parentNode, function () {
      $('p1Name').value = '';
      $('p1Birth').value = '';
    });
  }
  loadProfile();

  function err(msg) {
    $('compatError').textContent = msg;
    $('compatError').classList.remove('hidden');
  }

  $('btnCompat').addEventListener('click', function () {
    $('compatError').classList.add('hidden');
    var n1 = $('p1Name').value.trim() || '나';
    var d1 = Saju.parseDate($('p1Birth').value);
    if (!d1) { err('나의 생년월일을 입력해 주세요.'); $('p1Birth').focus(); return; }

    var n2, d2;
    if (mode === 'famous') {
      if (!picked) { err('궁합을 볼 유명인을 선택해 주세요.'); $('celebSearch').focus(); return; }
      n2 = picked.name; d2 = Saju.parseDate(picked.date);
    } else {
      n2 = $('p2Name').value.trim() || '상대방';
      d2 = Saju.parseDate($('p2Birth').value);
      if (!d2) { err('상대방의 생년월일을 입력해 주세요.'); $('p2Birth').focus(); return; }
    }

    var g1 = document.querySelector('input[name="p1Gender"]:checked').value;
    Profile.save({ name: $('p1Name').value.trim(), birth_date: $('p1Birth').value, gender: g1 });
    Profile.note($('p1Birth').closest('.panel').querySelector('.radios').parentNode);
    var g2 = mode === 'famous' ? picked.gender : document.querySelector('input[name="p2Gender"]:checked').value;
    var a = Saju.calc(d1.y, d1.m, d1.d, null);
    var b = Saju.calc(d2.y, d2.m, d2.d, null);
    var r = Saju.compatDetail(a, b, { n1: n1, n2: n2, d1: d1, d2: d2, g1: g1, g2: g2 });
    var deg = Math.round(r.score * 3.6);

    var out = $('compatResult');
    out.innerHTML =
      '<div class="result-head"><h2>' + esc(n1) + ' ♡ ' + esc(n2) + '</h2><p>사주·별자리·수비학으로 본 두 사람의 궁합</p></div>' +
      '<div class="score"><div class="ring" style="background:conic-gradient(#d4af37 0 ' + deg + 'deg, rgba(255,255,255,0.06) ' + deg + 'deg 360deg)"><span>' + r.score + '</span></div>' +
      '<div class="grade">' + r.grade + '</div></div>' +
      '<div class="duo">' +
      '<div class="chip"><div class="k">' + esc(n1) + '</div><div class="v">일주 ' + Saju.ganji(a.day) + '<br>' + Saju.ANIMALS[a.year.b] + '띠 · ' + Saju.zodiac(d1.m, d1.d, d1.y) + '</div></div>' +
      '<div class="chip"><div class="k">' + esc(n2) + '</div><div class="v">일주 ' + Saju.ganji(b.day) + '<br>' + Saju.ANIMALS[b.year.b] + '띠 · ' + Saju.zodiac(d2.m, d2.d, d2.y) + '</div></div>' +
      '</div>' +
      '<article class="prose compat-prose">' + r.html + '</article>' +
      '<p class="note">※ 태어난 시간 없이 년·월·일 기준으로 본 궁합이며, 재미와 참고용입니다. 이름이 입력되지 않은 경우 "나"와 "상대방"으로 표시합니다.</p>';
    out.classList.remove('hidden');
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
})();
