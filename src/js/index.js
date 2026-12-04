(function () {
  var form = document.getElementById('sajuForm');
  var result = document.getElementById('result');
  var card = document.getElementById('card');
  var errBox = document.getElementById('formError');
  var f = form.elements;

  function showError(msg) {
    errBox.textContent = msg;
    errBox.classList.remove('hidden');
  }

  // Prefill from the profile remembered in this browser.
  function prefill() {
    var p = window.Profile && Profile.read();
    if (!p) return;
    if (p.name) f.name.value = p.name;
    if (p.birth_date) f.birth_date.value = p.birth_date;
    if (p.birth_type) f.birth_type.value = p.birth_type;
    if (p.birth_time !== undefined && p.birth_time !== null) f.birth_time.value = p.birth_time;
    if (p.gender) {
      var rb = form.querySelector('input[name="gender"][value="' + p.gender + '"]');
      if (rb) rb.checked = true;
    }
    Profile.note(form.querySelector('button[type="submit"]') || form.lastElementChild, function () {
      form.reset();
    });
  }
  prefill();

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errBox.classList.add('hidden');
    var name = f.name.value.trim();
    var dt = Saju.parseDate(f.birth_date.value);
    if (!name) { showError('이름을 입력해 주세요.'); f.name.focus(); return; }
    if (!dt || dt.y < 1900 || dt.y > 2100) { showError('생년월일을 올바르게 입력해 주세요.'); f.birth_date.focus(); return; }

    var hour = f.birth_time.value;
    var lunar = f.birth_type.value === 'lunar';
    var gender = form.querySelector('input[name="gender"]:checked').value;
    var r = Saju.calc(dt.y, dt.m, dt.d, hour === '' ? null : hour);
    Profile.save({ name: name, birth_date: f.birth_date.value, birth_type: f.birth_type.value, birth_time: hour, gender: gender });

    var hourText = hour === '' ? '시간 모름' : Saju.HOURS[+hour];
    result.innerHTML =
      '<div class="result-head"><h2>' + Saju.esc(name) + '님의 사주</h2>' +
      '<p>' + dt.y + '년 ' + dt.m + '월 ' + dt.d + '일 (' + (lunar ? '음력' : '양력') + ') · ' + gender + ' · ' + hourText + '</p>' +
      '<p>일주 ' + Saju.ganji(r.day) + '</p></div>' +
      Saju.tabsHtml(r, dt, { name: name, lunar: lunar, gender: gender }) +
      (lunar ? '<p class="note">※ 음력 날짜는 이 버전에서 양력으로 변환하지 않고 그대로 계산합니다. 정확한 풀이를 원하시면 양력 날짜로 입력해 주세요.</p>' : '') +
      '<div class="actions"><button type="button" class="btn-ghost" id="again">다시 보기</button>' +
      '<a class="btn-ghost" href="compatibility.html">궁합 보러 가기</a></div>';

    form.classList.add('hidden');
    result.classList.remove('hidden');
    card.classList.add('wide');
    card.scrollIntoView({ behavior: 'smooth', block: 'start' });

    document.getElementById('again').addEventListener('click', function () {
      result.classList.add('hidden');
      result.innerHTML = '';
      form.classList.remove('hidden');
      card.classList.remove('wide');
    });
  });
})();
