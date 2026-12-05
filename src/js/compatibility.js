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

  function btn_(c) {
    var b = $('celebBtn');
    b.querySelector('.cs-cur').innerHTML = '<span class="cs-av">' + Saju.avatarInner(c, 120) + '</span><span class="cs-nm">' + esc(c.name) + '</span><small>' + esc(c.date) + '</small>';
    document.querySelectorAll('#celebList .cs-opt').forEach(function (li) {
      li.setAttribute('aria-selected', li.getAttribute('data-id') === c.id ? 'true' : 'false');
    });
  }

  function pick(c) {
    picked = c;
    btn_(c);
    var box = $('picked');
    // Same card as on the 유명인 list page, shown large.
    box.innerHTML = '<div class="celeb">' +
      '<div class="pic">' + Saju.avatarInner(c, 330) + '</div>' +
      '<div class="info">' +
      '<div class="nm">' + esc(c.name) + '</div>' +
      '<div class="en">' + esc(c.en) + '</div>' +
      '<div class="tags"><span class="tag nat">' + esc(c.nat) + '</span><span class="tag cat">' + esc(c.cat) + '</span></div>' +
      '<div class="dt">' + esc(c.date) + ' · ' + esc(c.gender) + '</div>' +
      '<div class="ds">' + esc(c.desc) + '</div>' +
      '</div></div>' +
      '<p class="photo-credit">' + Saju.photoCredit(c) + '</p>';
    box.classList.remove('hidden');
  }

  // Custom dropdown (a native <select> cannot show photos): round avatar + name + birth date, grouped by gender.
  var btn = $('celebBtn'), list = $('celebList');
  var items = []; // option elements in display order
  [['남', '남자'], ['여', '여자']].forEach(function (g) {
    var group = CELEBS.filter(function (c) { return c.gender === g[0]; });
    if (!group.length) return;
    var h = document.createElement('li');
    h.className = 'cs-grp';
    h.setAttribute('role', 'presentation');
    h.textContent = g[1];
    list.appendChild(h);
    group.forEach(function (c) {
      var li = document.createElement('li');
      li.className = 'cs-opt';
      li.id = 'celeb-opt-' + c.id;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.setAttribute('data-id', c.id);
      li.innerHTML = '<span class="cs-av">' + Saju.avatarInner(c, 120) + '</span><span class="cs-nm">' + esc(c.name) + '</span><small>' + esc(c.date) + '</small>';
      list.appendChild(li);
      items.push(li);
    });
  });
  var active = -1;

  function setActive(i) {
    if (!items.length) return;
    active = Math.max(0, Math.min(items.length - 1, i));
    items.forEach(function (li, k) { li.classList.toggle('active', k === active); });
    items[active].scrollIntoView({ block: 'nearest' });
    btn.setAttribute('aria-activedescendant', items[active].id);
  }
  function openList() {
    list.classList.remove('hidden');
    btn.setAttribute('aria-expanded', 'true');
    var cur = picked ? items.findIndex(function (li) { return li.getAttribute('data-id') === picked.id; }) : -1;
    setActive(cur >= 0 ? cur : 0);
  }
  function closeList() {
    list.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
    btn.removeAttribute('aria-activedescendant');
  }
  function choose(c) { pick(c); closeList(); btn.focus(); }

  btn.addEventListener('click', function () { list.classList.contains('hidden') ? openList() : closeList(); });
  btn.addEventListener('keydown', function (e) {
    var open = !list.classList.contains('hidden');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) openList(); else setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
    } else if ((e.key === 'Enter' || e.key === ' ') && open) {
      e.preventDefault();
      var c = CELEBS.find(function (x) { return x.id === items[active].getAttribute('data-id'); });
      if (c) choose(c);
    } else if (e.key === 'Escape' && open) {
      closeList();
    }
  });
  list.addEventListener('click', function (e) {
    var li = e.target.closest('li.cs-opt');
    if (!li) return;
    var c = CELEBS.find(function (x) { return x.id === li.getAttribute('data-id'); });
    if (c) choose(c);
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('#celebSelect')) closeList();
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
      if (!picked) { err('궁합을 볼 유명인을 선택해 주세요.'); $('celebBtn').focus(); return; }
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
      '<div class="score"><div class="ring" style="background:conic-gradient(#ff7a59 0 ' + deg + 'deg, rgba(120,90,70,0.12) ' + deg + 'deg 360deg)"><span>' + r.score + '</span></div>' +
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
