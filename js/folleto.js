/* Folleto digital del plan (14/12/2026): visor con efecto de pasar página.
   Escritorio: doble página (1-2, 3-4…). Celular (< 760 px): una página a la vez.
   Teclado: ← → (páginas), Inicio/Fin, Esc (cerrar). Con «reducir movimiento» cambia de página sin animación. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var narrow = window.matchMedia('(max-width: 759px)');

  function Folleto(dlg) {
    var book = dlg.querySelector('[data-fb-book]');
    var pages = [].slice.call(dlg.querySelectorAll('[data-fb-page]'));
    var total = pages.length;
    var prev = dlg.querySelector('[data-fb-prev]'), next = dlg.querySelector('[data-fb-next]');
    var count = dlg.querySelector('[data-fb-count]'), live = dlg.querySelector('[data-fb-live]');
    var dotsBox = dlg.querySelector('[data-fb-dots]');
    var idxBtn = dlg.querySelector('[data-fb-index]'), idx = dlg.querySelector('.fb-index');
    var full = dlg.querySelector('[data-fb-full]');
    var cur = 1, busy = false, opener = null;

    function single() { return narrow.matches; }
    function step() { return single() ? 1 : 2; }
    function first(n) { return single() ? n : (n % 2 ? n : n - 1); } // primera página de la vista que contiene n
    function visible(n) { return single() ? [n] : [n, n + 1].filter(function (x) { return x <= total; }); }

    function paint() {
      var vis = visible(cur);
      pages.forEach(function (pg, i) {
        var n = i + 1, on = vis.indexOf(n) >= 0;
        pg.hidden = !on;
        pg.classList.toggle('is-left', on && !single() && n === vis[0]);
        pg.classList.toggle('is-right', on && !single() && n === vis[1]);
        pg.classList.toggle('is-single', on && single());
      });
      book.classList.toggle('is-single', single());
      prev.disabled = cur <= 1;
      next.disabled = cur + step() > total;
      var label = vis.length > 1 ? vis[0] + '–' + vis[1] : String(vis[0]);
      count.textContent = label + ' / ' + total;
      live.textContent = 'Página ' + label + ' de ' + total + ': ' + vis.map(function (n) { return pages[n - 1].dataset.title; }).join(' y ');
      dots();
    }
    function dots() {
      var n = Math.ceil(total / step()), html = '';
      for (var i = 0; i < n; i++) {
        var p = i * step() + 1, on = p === cur;
        html += '<button type="button" data-fb-dot="' + p + '" aria-label="Ir a la página ' + p + '"' + (on ? ' aria-current="true"' : '') + '></button>';
      }
      dotsBox.innerHTML = html;
    }

    // Hoja que gira: frente = página que se va; dorso = página que llega.
    function leaf(frontN, backN, dir) {
      var l = document.createElement('div');
      l.className = 'fb-leaf ' + (dir > 0 ? 'is-fwd' : 'is-back') + (single() ? ' is-solo' : '');
      l.setAttribute('aria-hidden', 'true');
      var f = document.createElement('div'); f.className = 'fb-face is-front';
      var b = document.createElement('div'); b.className = 'fb-face is-backface';
      [[f, frontN], [b, backN]].forEach(function (x) {
        if (!x[1]) return;
        var c = pages[x[1] - 1].cloneNode(true);
        c.hidden = false; c.removeAttribute('role'); c.removeAttribute('aria-label'); c.removeAttribute('aria-roledescription');
        c.classList.remove('is-left', 'is-right', 'is-single');
        c.querySelectorAll('a, button').forEach(function (a) { a.setAttribute('tabindex', '-1'); });
        x[0].appendChild(c);
      });
      l.appendChild(f); l.appendChild(b);
      return l;
    }

    function go(n, focusAfter) {
      n = Math.max(1, Math.min(total, first(n)));
      if (n === cur || busy) return;
      var dir = n > cur ? 1 : -1, old = visible(cur), neu = visible(n);
      if (reduce.matches) { cur = n; paint(); return; }
      busy = true;
      var l;
      if (single()) {
        l = leaf(old[0], null, dir);
        cur = n; paint();
        if (dir < 0) { l = leaf(neu[0], null, -1); l.classList.add('is-in'); }
      } else if (dir > 0) {
        // Gira la página derecha actual; debajo ya está la derecha nueva; el dorso muestra la izquierda nueva.
        l = leaf(old[1] || old[0], neu[0], 1);
        pages.forEach(function (pg) { pg.hidden = true; pg.classList.remove('is-left', 'is-right'); });
        show(old[0], 'is-left'); if (neu[1]) show(neu[1], 'is-right');
      } else {
        l = leaf(old[0], neu[1], -1);
        pages.forEach(function (pg) { pg.hidden = true; pg.classList.remove('is-left', 'is-right'); });
        show(neu[0], 'is-left'); if (old[1]) show(old[1], 'is-right');
      }
      book.appendChild(l);
      l.getBoundingClientRect();
      l.classList.add('is-turning');
      var done = function () {
        if (!busy) return;
        busy = false; l.remove(); cur = n; paint();
        if (focusAfter) focusAfter.focus();
      };
      l.addEventListener('animationend', done);
      setTimeout(done, 900);
    }
    function show(n, cls) { var pg = pages[n - 1]; pg.hidden = false; pg.classList.add(cls); }

    function open(from) {
      opener = from || null;
      cur = 1; paint();
      if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
      document.documentElement.classList.add('fb-open');
      next.focus();
    }
    function close() {
      if (document.fullscreenElement === dlg && document.exitFullscreen) document.exitFullscreen();
      if (dlg.open) dlg.close();
    }
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('fb-open');
      idx.hidden = true; idxBtn.setAttribute('aria-expanded', 'false');
      if (location.hash === '#folleto') history.replaceState(null, '', location.pathname + location.search);
      if (opener && document.contains(opener)) opener.focus();
    });

    prev.addEventListener('click', function () { go(cur - step()); });
    next.addEventListener('click', function () { go(cur + step()); });
    dotsBox.addEventListener('click', function (e) { var b = e.target.closest('[data-fb-dot]'); if (b) go(+b.dataset.fbDot); });
    dlg.querySelector('[data-fb-close]').addEventListener('click', close);
    // Clic fuera del libro (en el fondo) cierra.
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.target.closest('input, textarea')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + step()); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - step()); }
      else if (e.key === 'Home') { e.preventDefault(); go(1); }
      else if (e.key === 'End') { e.preventDefault(); go(total); }
      else if (e.key === 'Escape' && !idx.hidden) { e.preventDefault(); toggleIdx(false); idxBtn.focus(); }
    });
    function toggleIdx(on) {
      idx.hidden = !on; idxBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
      if (on) { var b = idx.querySelector('button'); if (b) b.focus(); }
    }
    idxBtn.addEventListener('click', function () { toggleIdx(idx.hidden); });
    idx.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fb-go]'); if (!b) return;
      toggleIdx(false); go(+b.dataset.fbGo, idxBtn);
    });
    // Enlaces al explorador: en la misma página se cierra el folleto y se va a la categoría.
    dlg.addEventListener('click', function (e) {
      var a = e.target.closest('a[href]'); if (!a) return;
      var u = new URL(a.href, location.href);
      if (u.pathname === location.pathname) { e.preventDefault(); close(); location.hash = u.hash; var t = document.getElementById(u.hash.slice(1)); if (t) t.scrollIntoView(); }
    });
    if (full && dlg.requestFullscreen && document.fullscreenEnabled) {
      full.hidden = false;
      full.addEventListener('click', function () {
        if (document.fullscreenElement) document.exitFullscreen(); else dlg.requestFullscreen().catch(function () {});
      });
      document.addEventListener('fullscreenchange', function () {
        var on = document.fullscreenElement === dlg;
        full.setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Pantalla completa');
        dlg.classList.toggle('is-full', on);
      });
    }
    narrow.addEventListener('change', function () { if (dlg.open) { cur = first(cur); paint(); } });
    // Deslizar en celular.
    var x0 = null;
    book.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    book.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 48) go(cur + (dx < 0 ? step() : -step()));
    });
    return { open: open };
  }

  var all = {};
  [].forEach.call(document.querySelectorAll('[data-folleto]'), function (d) { all[d.id] = Folleto(d); });
  [].forEach.call(document.querySelectorAll('[data-folleto-open]'), function (b) {
    var f = all[b.getAttribute('data-folleto-open')]; if (!f) return;
    b.hidden = false;
    b.addEventListener('click', function (e) { e.preventDefault(); f.open(b); });
  });
  if (location.hash === '#folleto') {
    var d = document.querySelector('[data-folleto]'); if (d) all[d.id].open(null);
  }
})();
