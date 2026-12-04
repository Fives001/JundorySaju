// Adds a typed-date field (예: 19900515) under every date picker, kept in sync both ways.
(function () {
  function valid(y, m, d) {
    var t = new Date(Date.UTC(y, m - 1, d));
    return y >= 1900 && y <= 2100 && t.getUTCFullYear() === y && t.getUTCMonth() === m - 1 && t.getUTCDate() === d;
  }

  function enhance(date) {
    var text = document.createElement('input');
    text.type = 'text';
    text.className = 'ctl date-text';
    text.inputMode = 'numeric';
    text.autocomplete = 'off';
    text.maxLength = 10;
    text.placeholder = '직접 입력: 19900515';
    text.setAttribute('aria-label', '생년월일 직접 입력 (숫자 8자리)');
    var host = date.closest('.row') || date;
    host.insertAdjacentElement('afterend', text);

    // keep the picker -> text direction working for programmatic value changes (prefill)
    var desc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    Object.defineProperty(date, 'value', {
      get: function () { return desc.get.call(date); },
      set: function (v) { desc.set.call(date, v); text.value = v || ''; }
    });

    function fromText() {
      var digits = text.value.replace(/\D/g, '').slice(0, 8);
      var out = digits;
      if (digits.length > 6) out = digits.slice(0, 4) + '-' + digits.slice(4, 6) + '-' + digits.slice(6);
      else if (digits.length > 4) out = digits.slice(0, 4) + '-' + digits.slice(4);
      text.value = out;
      var ok = digits.length === 8 && valid(+digits.slice(0, 4), +digits.slice(4, 6), +digits.slice(6));
      desc.set.call(date, ok ? out : '');
      text.setCustomValidity(digits.length === 0 || ok ? '' : '날짜를 YYYYMMDD 형식으로 입력해 주세요.');
      text.classList.toggle('bad', digits.length === 8 && !ok);
      if (ok) date.dispatchEvent(new Event('change', { bubbles: true }));
    }
    text.addEventListener('input', fromText);
    date.addEventListener('change', function () { text.value = date.value; text.setCustomValidity(''); text.classList.remove('bad'); });
    text.value = date.value || '';
  }

  Array.prototype.forEach.call(document.querySelectorAll('input[type="date"].ctl'), enhance);
})();
