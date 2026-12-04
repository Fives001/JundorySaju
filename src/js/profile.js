// Remembers the user's own profile (name, birth date, gender, …) in this browser only (localStorage).
// Nothing is sent anywhere. Used to prefill the saju form and the "my info" side of the compatibility page.
(function () {
  var KEY = 'saju.profile.v1';

  function read() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return null;
      var p = JSON.parse(raw);
      return p && typeof p === 'object' ? p : null;
    } catch (e) { return null; }
  }

  function save(p) {
    try {
      var old = read() || {};
      var next = {};
      ['name', 'birth_date', 'birth_type', 'birth_time', 'gender'].forEach(function (k) {
        next[k] = p[k] !== undefined ? p[k] : old[k];
      });
      next.saved_at = Date.now();
      window.localStorage.setItem(KEY, JSON.stringify(next));
      return true;
    } catch (e) { return false; }
  }

  function clear() {
    try { window.localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  }

  // Adds a small "saved in this browser · delete" note under `anchor`.
  function note(anchor, onClear) {
    var p = read();
    var el = document.getElementById('profileNote');
    if (!p || !p.birth_date) { if (el) el.remove(); return; }
    if (!el) {
      el = document.createElement('p');
      el.id = 'profileNote';
      el.className = 'profile-note';
      anchor.parentNode.insertBefore(el, anchor.nextSibling);
    }
    el.innerHTML = '이 기기의 브라우저에 저장된 내 정보를 불러왔습니다 (서버로 전송되지 않습니다). <button type="button" class="link-btn" id="profileClear">저장된 정보 지우기</button>';
    el.querySelector('#profileClear').addEventListener('click', function () {
      clear();
      el.remove();
      if (onClear) onClear();
    });
  }

  window.Profile = { read: read, save: save, clear: clear, note: note };
})();
