/* Guía Médica 2027: folleto con efecto de pasar página + búsqueda rápida. */
(function () {
  /* ---------- Folleto ---------- */
  var gb = document.querySelector('[data-gb]');
  if (gb) {
    var book = gb.querySelector('[data-gb-book]');
    var pages = [].slice.call(gb.querySelectorAll('[data-gb-page]'));
    var total = pages.length;
    var count = gb.querySelector('[data-gb-count]');
    var prog = gb.querySelector('[data-gb-progress]');
    var sel = gb.querySelector('[data-gb-index]');
    var prevB = gb.querySelector('[data-gb-prev]'), nextB = gb.querySelector('[data-gb-next]');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var mq = window.matchMedia('(min-width: 1001px)');
    var spread = mq.matches, cur = 1, busy = false;
    var page = function (n) { return pages[n - 1]; };
    // En doble página: tapa sola a la derecha, luego pares 2-3, 4-5, …
    var leftOf = function (n) { return n <= 1 ? 0 : (n % 2 ? n - 1 : n); };
    var view = function (n) { if (!spread) return [n]; var l = leftOf(n); return l === 0 ? [0, 1] : [l, Math.min(l + 1, total + 1)]; };

    function show(n) {
      cur = n;
      var v = view(n);
      pages.forEach(function (p) { p.hidden = true; p.classList.remove('is-left', 'is-right', 'is-single'); });
      if (spread) {
        if (v[0] && page(v[0])) { page(v[0]).hidden = false; page(v[0]).classList.add('is-left'); }
        if (v[1] && page(v[1])) { page(v[1]).hidden = false; page(v[1]).classList.add('is-right'); }
        book.classList.toggle('is-cover', v[0] === 0);
        book.classList.toggle('is-back', !page(v[1]));
      } else { page(n).hidden = false; page(n).classList.add('is-single'); }
      var shown = v.filter(function (x) { return x >= 1 && x <= total; });
      count.textContent = (shown.length > 1 ? shown[0] + '–' + shown[1] : shown[0]) + ' / ' + total;
      prog.style.width = (shown[shown.length - 1] / total * 100) + '%';
      prevB.disabled = shown[0] <= 1; nextB.disabled = shown[shown.length - 1] >= total;
      var best = null, last = '1';
      [].forEach.call(sel.options, function (o) {
        var v = +o.value;
        if (best === null && v >= shown[0] && v <= shown[shown.length - 1]) best = o.value;
        if (v <= shown[0]) last = o.value;
      });
      sel.value = best || last;
      // precarga de las páginas vecinas
      [shown[0] - 2, shown[0] - 1, shown[shown.length - 1] + 1, shown[shown.length - 1] + 2].forEach(function (k) { var p = page(k); if (p) p.querySelector('img').loading = 'eager'; });
    }

    function leaf(front, back, dir) {
      var el = document.createElement('div');
      el.className = 'gb-leaf ' + (dir > 0 ? 'to-left' : 'to-right');
      el.innerHTML = '<div class="gb-face is-front"></div><div class="gb-face is-back"></div>';
      if (front) el.firstChild.appendChild(front.querySelector('img').cloneNode());
      if (back) el.lastChild.appendChild(back.querySelector('img').cloneNode());
      book.appendChild(el);
      return el;
    }

    function go(n) {
      n = Math.max(1, Math.min(total, n));
      if (busy) return;
      var a = view(cur), b = view(n);
      if (a.join() === b.join()) return;
      var dir = n > cur ? 1 : -1;
      if (reduce) { show(n); return; }
      busy = true;
      if (spread) {
        // la hoja que gira: de la derecha a la izquierda (avanzar) o al revés (volver)
        var front = dir > 0 ? page(a[1]) : page(a[0]);
        var back = dir > 0 ? page(b[0]) : page(b[1]);
        var keepL = dir > 0 ? a[0] : b[0], keepR = dir > 0 ? b[1] : a[1];
        pages.forEach(function (p) { p.hidden = true; p.classList.remove('is-left', 'is-right'); });
        if (dir > 0) book.classList.remove('is-cover');
        if (page(keepL)) { page(keepL).hidden = false; page(keepL).classList.add('is-left'); }
        if (page(keepR)) { page(keepR).hidden = false; page(keepR).classList.add('is-right'); }
        var lf = leaf(front, back, dir);
        requestAnimationFrame(function () { requestAnimationFrame(function () { lf.classList.add('is-turning'); }); });
        setTimeout(function () { lf.remove(); show(n); busy = false; }, 720);
      } else {
        var old = page(cur);
        var lf1 = leaf(old, null, dir);
        lf1.classList.add('is-solo');
        show(n);
        requestAnimationFrame(function () { requestAnimationFrame(function () { lf1.classList.add('is-turning'); }); });
        setTimeout(function () { lf1.remove(); busy = false; }, 560);
      }
    }
    var step = function (d) { var v = view(cur).filter(function (x) { return x >= 1 && x <= total; }); go(d > 0 ? v[v.length - 1] + 1 : v[0] - 1); };

    prevB.addEventListener('click', function () { step(-1); });
    nextB.addEventListener('click', function () { step(1); });
    sel.addEventListener('change', function () { go(+sel.value); });
    gb.addEventListener('click', function (e) {
      var a = e.target.closest('[data-gb-go]');
      if (a) { e.preventDefault(); go(+a.dataset.gbGo); }
    });
    gb.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'SELECT') return;
      if (e.key === 'ArrowRight') { step(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); }
    });
    var x0 = null;
    book.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    book.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); x0 = null; });
    mq.addEventListener('change', function (e) { spread = e.matches; book.classList.toggle('is-spread', spread); show(cur); });
    var full = gb.querySelector('[data-gb-full]');
    if (full && gb.requestFullscreen) {
      full.hidden = false;
      full.addEventListener('click', function () { if (document.fullscreenElement) document.exitFullscreen(); else gb.requestFullscreen(); });
    }
    book.classList.toggle('is-spread', spread);
    gb.classList.add('is-ready');
    var h = /^#pagina-(\d+)$/.exec(location.hash);
    show(h ? Math.min(total, +h[1]) : 1);
  }

  /* ---------- Búsqueda rápida ---------- */
  var q = document.getElementById('gm-q');
  if (!q) return;
  var days = document.querySelectorAll('.gm-day');
  var secs = document.querySelectorAll('.gm-esp');
  var status = document.querySelector('.gm-status');
  var empty = document.querySelector('.gm-empty');
  var results = document.querySelector('[data-gm-results]');
  var dia = '';
  var norm = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); };
  function apply() {
    var t = norm(q.value), total = 0, filtering = t.length >= 2 || dia !== '';
    results.hidden = !filtering;
    secs.forEach(function (sec) {
      var n = 0;
      sec.querySelectorAll('.gm-doc').forEach(function (doc) {
        var ok = (t.length < 2 || doc.dataset.texto.indexOf(t) !== -1) && (!dia || doc.dataset.dias.split('|').indexOf(dia) !== -1);
        doc.hidden = !ok; if (ok) n++;
        doc.querySelectorAll('[data-dia]').forEach(function (r) { r.classList.toggle('is-dia', !!dia && r.dataset.dia === dia); });
      });
      sec.hidden = n === 0; total += n;
      var c = sec.querySelector('.gm-esp-head span');
      if (c) c.textContent = n + (n === 1 ? ' profesional' : ' profesionales');
    });
    empty.hidden = !filtering || total !== 0;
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
