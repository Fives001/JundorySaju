// One birthdate field that accepts typing (digits only, 예: 19900515 → 1990-05-15) AND a calendar picker button.
(function () {
  function valid(y, m, d) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return y >= 1900 && y <= 2100 && t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }
  function format(el) {
    var dg = el.value.replace(/\D/g, '').slice(0, 8);
    var out = dg.length > 6 ? dg.slice(0, 4) + '-' + dg.slice(4, 6) + '-' + dg.slice(6)
      : dg.length > 4 ? dg.slice(0, 4) + '-' + dg.slice(4) : dg;
    if (el.value !== out) el.value = out;
    var bad = dg.length === 8 && !valid(+dg.slice(0, 4), +dg.slice(4, 6), +dg.slice(6));
    el.classList.toggle('bad', bad);
    el.setCustomValidity(bad ? '존재하지 않는 날짜입니다.' : '');
  }
  Array.prototype.forEach.call(document.querySelectorAll('input.date-input'), function (el) {
    ['input', 'keyup', 'change', 'blur', 'paste'].forEach(function (ev) {
      el.addEventListener(ev, function () { setTimeout(function () { format(el); }, 0); });
    });
    el.addEventListener('input', function () { format(el); });

    var wrap = document.createElement('div');
    wrap.className = 'date-wrap';
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(el);

    var pick = document.createElement('input');
    pick.type = 'date';
    pick.className = 'date-pick';
    pick.min = '1900-01-01';
    pick.max = '2100-12-31';
    pick.tabIndex = -1;
    pick.setAttribute('aria-label', '달력에서 선택');
    var icon = document.createElement('span');
    icon.className = 'date-icon';
    icon.textContent = '📅';
    icon.setAttribute('aria-hidden', 'true');
    wrap.appendChild(icon);
    wrap.appendChild(pick);
    pick.addEventListener('change', function () {
      if (!pick.value) return;
      el.value = pick.value;
      format(el);
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    // open the calendar at the typed date, if there is one
    pick.addEventListener('focus', function () { if (/^\d{4}-\d{2}-\d{2}$/.test(el.value)) pick.value = el.value; });
    pick.addEventListener('click', function () { if (/^\d{4}-\d{2}-\d{2}$/.test(el.value)) pick.value = el.value; });
  });
})();
