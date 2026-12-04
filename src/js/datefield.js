// Single typed birthdate field: digits only (예: 19900515), auto-formatted to YYYY-MM-DD.
(function () {
  function valid(y, m, d) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return y >= 1900 && y <= 2100 && t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }
  Array.prototype.forEach.call(document.querySelectorAll('input.date-input'), function (el) {
    el.addEventListener('input', function () {
      var dg = el.value.replace(/\D/g, '').slice(0, 8);
      el.value = dg.length > 6 ? dg.slice(0, 4) + '-' + dg.slice(4, 6) + '-' + dg.slice(6)
        : dg.length > 4 ? dg.slice(0, 4) + '-' + dg.slice(4) : dg;
      var bad = dg.length === 8 && !valid(+dg.slice(0, 4), +dg.slice(4, 6), +dg.slice(6));
      el.classList.toggle('bad', bad);
      el.setCustomValidity(bad ? '존재하지 않는 날짜입니다.' : '');
    });
  });
})();
