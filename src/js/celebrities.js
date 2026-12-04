(function () {
  var form = document.getElementById('search');
  var grid = document.getElementById('grid');
  var count = document.getElementById('count');
  var esc = Saju.esc;

  var params = new URLSearchParams(location.search);
  form.q.value = params.get('q') || '';
  form.cat.value = params.get('cat') || '';
  form.nat.value = params.get('nat') || '';

  function card(c) {
    return '<a class="celeb" href="celebrity.html?id=' + encodeURIComponent(c.id) + '">' +
      '<div class="pic">' + Saju.avatarInner(c, 360) + '</div>' +
      '<div class="info">' +
      '<div class="nm">' + esc(c.name) + '</div>' +
      '<div class="en">' + esc(c.en) + '</div>' +
      '<div class="tags"><span class="tag nat">' + esc(c.nat) + '</span><span class="tag cat">' + esc(c.cat) + '</span></div>' +
      '<div class="dt">' + esc(c.date) + ' · ' + esc(c.gender) + '</div>' +
      '<div class="ds">' + esc(c.desc) + '</div>' +
      '</div></a>';
  }

  function render() {
    var q = form.q.value.trim().toLowerCase();
    var cat = form.cat.value;
    var nat = form.nat.value;
    var list = CELEBS.filter(function (c) {
      if (cat && c.cat !== cat) return false;
      if (nat && c.nat !== nat) return false;
      if (q && c.name.toLowerCase().indexOf(q) < 0 && c.en.toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    count.textContent = list.length;
    grid.innerHTML = list.length ? list.map(card).join('') : '<p class="empty">검색 결과가 없습니다.</p>';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = new URLSearchParams();
    if (form.q.value.trim()) p.set('q', form.q.value.trim());
    if (form.cat.value) p.set('cat', form.cat.value);
    if (form.nat.value) p.set('nat', form.nat.value);
    var qs = p.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
    render();
  });

  form.cat.addEventListener('change', render);
  form.nat.addEventListener('change', render);
  form.q.addEventListener('input', render);

  render();
})();
