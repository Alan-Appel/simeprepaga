/* Guía médica: búsqueda por texto y filtro por día, sin recargar. Sin JS se ve la guía completa. */
(function () {
  var q = document.getElementById('gm-q');
  if (!q) return;
  var days = document.querySelectorAll('.gm-day');
  var secs = document.querySelectorAll('.gm-esp');
  var links = document.querySelectorAll('.gm-index a');
  var status = document.querySelector('.gm-status');
  var empty = document.querySelector('.gm-empty');
  var dia = '';
  var norm = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); };
  function apply() {
    var t = norm(q.value), total = 0, filtering = t !== '' || dia !== '';
    secs.forEach(function (sec) {
      var n = 0;
      sec.querySelectorAll('.gm-doc').forEach(function (doc) {
        var ok = (!t || doc.dataset.texto.indexOf(t) !== -1) && (!dia || doc.dataset.dias.split('|').indexOf(dia) !== -1);
        doc.hidden = !ok; if (ok) n++;
        doc.querySelectorAll('[data-dia]').forEach(function (r) { r.classList.toggle('is-dia', !!dia && r.dataset.dia === dia); });
      });
      sec.hidden = n === 0; total += n;
      var c = sec.querySelector('.gm-esp-head span');
      if (c) c.textContent = n + (n === 1 ? ' profesional' : ' profesionales');
      var a = document.querySelector('.gm-index a[data-esp="' + sec.id + '"]');
      if (a) a.classList.toggle('is-off', n === 0);
    });
    empty.hidden = total !== 0;
    status.textContent = filtering ? (total === 1 ? '1 profesional encontrado.' : total + ' profesionales encontrados.') : '';
  }
  q.addEventListener('input', apply);
  days.forEach(function (b) {
    b.addEventListener('click', function () {
      dia = b.dataset.dia;
      days.forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      apply();
    });
  });
})();
