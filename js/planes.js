/* Explorador de coberturas de la página del plan (12/12/2026).
   Sin JavaScript se ven todas las prestaciones agrupadas por categoría (HTML indexable).
   Con JavaScript: buscador con sugerencias (sin tildes, coincidencia parcial y sinónimos), filtros por categoría
   y listas resumidas con «Ver las N prestaciones». No hay IA: busca sobre los datos cargados en la página. */
(function () {
  var root = document.querySelector('[data-explorer]');
  if (!root) return;

  var input = root.querySelector('#cq');
  var form = root.querySelector('[data-search]');
  var sug = root.querySelector('#cq-sug');
  var status = root.querySelector('#cq-status');
  var filters = root.querySelector('[data-filters]');
  var chips = [].slice.call(filters.querySelectorAll('button[data-cat]'));
  var groups = [].slice.call(root.querySelectorAll('[data-group]'));
  var items = [].slice.call(root.querySelectorAll('.pp-item'));
  var empty = root.querySelector('[data-empty]');
  var clears = [].slice.call(root.querySelectorAll('[data-clear]'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LIMIT_ALL = 4, LIMIT_CAT = 12;
  var STOP = ' de la el los las y o en por para con del al un una mi me que se cubre cubren cubierto cobertura plan sime tiene hay quiero saber necesito ';

  var data = items.map(function (li) {
    return { li: li, cat: li.dataset.cat, q: li.dataset.q, name: li.dataset.name, n: norm(li.dataset.name) };
  });
  var names = {};
  chips.forEach(function (b) { names[b.dataset.cat] = b.querySelector('.pp-fl').textContent.trim(); });
  var state = { q: '', cat: groups.length ? groups[0].dataset.group : '', open: {} };

  function norm(s) {
    return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ.\s-]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function tokens(q) {
    return norm(q).split(' ').filter(function (t) { return t && STOP.indexOf(' ' + t + ' ') < 0; });
  }
  // Coincidencia al comienzo de cada palabra, sin tildes, con variantes habituales:
  // «cardiologo» encuentra «cardiología», «pediatra» encuentra «pediatría»; «eco» no encuentra «ginecología».
  function hit(t, hay) {
    hay = ' ' + hay;
    if (hay.indexOf(' ' + t) >= 0) return true;
    if (t.length >= 6 && hay.indexOf(' ' + t.slice(0, -1)) >= 0) return true;
    if (t.length >= 8 && hay.indexOf(' ' + t.slice(0, -2)) >= 0) return true;
    return false;
  }
  function score(d, toks, full) {
    for (var i = 0; i < toks.length; i++) if (!hit(toks[i], d.q)) return -1;
    if (d.n.indexOf(full) === 0) return 3;
    if ((' ' + d.n).indexOf(' ' + full) >= 0) return 2;
    var inName = toks.every(function (t) { return hit(t, d.n); });
    return inName ? 1 : 0;
  }

  function render() {
    var toks = tokens(state.q), full = norm(state.q), searching = toks.length > 0;
    var shown = 0, perCat = {};
    data.forEach(function (d) {
      var ok = searching ? score(d, toks, full) >= 0 : true;
      d.match = ok;
      if (ok) perCat[d.cat] = (perCat[d.cat] || 0) + 1;
    });
    groups.forEach(function (g) {
      var id = g.dataset.group, n = 0, total = perCat[id] || 0;
      var inCat = !state.cat || state.cat === id;
      var limit = searching || state.open[id] ? Infinity : (state.cat ? LIMIT_CAT : LIMIT_ALL);
      data.forEach(function (d) {
        if (d.cat !== id) return;
        var vis = inCat && d.match && n < limit;
        if (inCat && d.match) n++;
        d.li.hidden = !vis;
      });
      var visible = inCat && total > 0;
      g.hidden = !visible;
      if (visible) shown += total;
      var gn = g.querySelector('.pp-group-n');
      if (!gn.dataset.all) gn.dataset.all = gn.textContent;
      gn.textContent = searching ? total + (total === 1 ? ' resultado' : ' resultados') : gn.dataset.all;
      var more = g.querySelector('[data-showall]');
      more.hidden = !(visible && total > limit);
    });
    chips.forEach(function (b) {
      var c = b.dataset.cat;
      b.setAttribute('aria-pressed', String(c === state.cat));
      var n = c ? (perCat[c] || 0) : data.filter(function (d) { return d.match; }).length;
      b.querySelector('.pp-n').textContent = n;
      b.classList.toggle('is-zero', searching && n === 0);
    });
    var act = filters.querySelector('[aria-pressed="true"]');
    if (act) { root.querySelector('[data-cat-label]').textContent = act.querySelector('.pp-fl').textContent; root.querySelector('[data-cat-n]').textContent = act.querySelector('.pp-n').textContent; }
    empty.hidden = !(searching && shown === 0);
    if (!empty.hidden) empty.querySelector('[data-empty-q]').textContent = state.q.trim();
    clears[0].hidden = !state.q;
    var msg;
    if (searching) msg = shown === 0 ? 'Sin resultados en el documento.' : shown + (shown === 1 ? ' resultado' : ' resultados') + ' para «' + state.q.trim() + '»' + (state.cat ? ' en ' + names[state.cat] : '') + '.';
    else msg = state.cat ? shown + (shown === 1 ? ' prestación' : ' prestaciones') + ' en ' + names[state.cat] + '.' : shown + ' prestaciones del plan.';
    status.textContent = msg;
    syncPanel();
  }

  // ---------- Sugerencias (combobox con lista)
  var active = -1, options = [];
  function closeSug() {
    sug.hidden = true; sug.innerHTML = ''; options = []; active = -1;
    input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant');
  }
  function openSug() {
    var toks = tokens(input.value), full = norm(input.value);
    if (!toks.length) return closeSug();
    var list = data.map(function (d) { return { d: d, s: score(d, toks, full) }; })
      .filter(function (x) { return x.s >= 0; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 6);
    if (!list.length) return closeSug();
    sug.innerHTML = '';
    options = list.map(function (x, i) {
      var li = document.createElement('li');
      li.id = 'cq-opt-' + i;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', 'false');
      li.dataset.id = x.d.li.id;
      var t = document.createElement('span'); t.textContent = x.d.name;
      var c = document.createElement('small'); c.textContent = names[x.d.cat] || '';
      li.appendChild(t); li.appendChild(c);
      li.addEventListener('mousedown', function (e) { e.preventDefault(); choose(li); });
      sug.appendChild(li);
      return li;
    });
    sug.hidden = false; input.setAttribute('aria-expanded', 'true');
  }
  function move(step) {
    if (!options.length) return;
    if (active >= 0) options[active].setAttribute('aria-selected', 'false');
    active = (active + step + options.length) % options.length;
    options[active].setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', options[active].id);
  }
  function choose(opt) {
    var li = document.getElementById(opt.dataset.id);
    closeSug();
    input.value = li.dataset.name;
    state.q = input.value; state.cat = '';
    render();
    focusItem(li, false);
  }
  function focusItem(li, openIt) {
    items.forEach(function (x) { x.classList.remove('is-target'); });
    li.classList.add('is-target');
    pick(li, openIt && !wide());
    if (openIt) { var pm = panel.querySelector('[data-p-more]'); if (pm) pm.open = true; }
    li.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }

  input.addEventListener('input', function () {
    state.q = input.value; state.cat = ''; state.open = {};
    render(); openSug();
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (sug.hidden) openSug(); else move(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (active >= 0) choose(options[active]); else closeSug(); }
    else if (e.key === 'Escape') { if (!sug.hidden) { e.preventDefault(); closeSug(); } else if (input.value) { e.preventDefault(); reset(); } }
  });
  input.addEventListener('blur', function () { setTimeout(closeSug, 120); });
  form.addEventListener('submit', function (e) { e.preventDefault(); closeSug(); });

  function reset() {
    input.value = ''; state.q = ''; state.open = {};
    if (!state.cat) state.cat = '';
    closeSug(); render(); input.focus();
  }
  clears.forEach(function (b) { b.addEventListener('click', function () { state.cat = ''; reset(); }); });

  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      state.cat = b.dataset.cat; state.open = {};
      render();
    });
  });
  groups.forEach(function (g) {
    g.querySelector('[data-showall]').addEventListener('click', function () {
      var id = g.dataset.group;
      if (state.cat === id) state.open[id] = true; else { state.cat = id; state.open = {}; }
      render();
      if (state.open[id]) {
        var first = [].slice.call(g.querySelectorAll('.pp-item')).filter(function (li) { return !li.hidden; })[LIMIT_CAT];
        if (first) { var s = first.querySelector('[data-pick]'); if (s) s.focus(); }
      } else {
        g.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  });

  // Enlaces directos: #<prestación> abre su ficha; #cat-<categoría> filtra; ?q= precarga la búsqueda.
  function fromHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (!h) return;
    var li = document.getElementById(h);
    if (li && li.classList.contains('pp-item')) {
      state.cat = li.dataset.cat; state.open[li.dataset.cat] = true; render(); focusItem(li, true);
    } else if (h.indexOf('cat-') === 0 && names[h.slice(4)] !== undefined) {
      goCat(h.slice(4), false);
    }
  }
  // «Lo que ofrece el plan» → la categoría correspondiente del explorador (sin búsqueda activa).
  function goCat(cat, push) {
    state.q = ''; input.value = ''; state.cat = cat; render();
    var g = document.getElementById('cat-' + cat);
    if (push && history.replaceState) history.replaceState(null, '', '#cat-' + cat);
    if (g) g.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-goto-cat]'), function (a) {
    a.addEventListener('click', function (ev) {
      if (names[a.dataset.gotoCat] === undefined) return;
      ev.preventDefault(); goCat(a.dataset.gotoCat, true);
    });
  });

  // ---------- Detalle de la prestación (panel a la derecha; en celular, panel inferior)
  var panel = root.querySelector('[data-panel]');
  var mqWide = window.matchMedia('(min-width: 1024px)');
  var current = null, lastFocus = null;
  function wide() { return mqWide.matches; }
  function txt(el, sel) { var x = el.querySelector(sel); return x ? x.textContent.trim() : ''; }
  function setRow(sel, rowSel, val) {
    panel.querySelector(sel).textContent = val;
    panel.querySelector(rowSel).hidden = !val;
  }
  function fill(li) {
    var facts = li.querySelector('[data-facts]');
    var get = function (k) { var d = facts.querySelector('[data-k="' + k + '"] dd'); return d ? d.textContent.trim() : ''; };
    panel.querySelector('[data-p-ic]').innerHTML = li.querySelector('.pp-row-ic').innerHTML;
    panel.querySelector('[data-p-name]').textContent = li.dataset.name;
    var sub = txt(li, '.pp-row-sub');
    var ps = panel.querySelector('[data-p-sub]'); ps.textContent = names[li.dataset.cat] || ''; 
    panel.querySelector('[data-p-cob]').textContent = txt(facts, 'div:first-child dd');
    var car = get('carencia');
    panel.querySelector('[data-p-car]').textContent = car;
    panel.querySelector('[data-p-carbox]').hidden = !car;
    setRow('[data-p-per]', '[data-p-perrow]', get('periodo'));
    setRow('[data-p-lug]', '[data-p-lugrow]', get('lugar'));
    var imp = li.querySelector('[data-imp]'), cond = li.querySelector('[data-cond] li');
    panel.querySelector('[data-p-imp]').textContent = imp ? imp.textContent.trim()
      : (cond ? cond.textContent.trim() : 'La cobertura de esta prestación se rige por las condiciones generales y particulares del ' + root.dataset.plan + '.');
    panel.classList.toggle('is-no', li.classList.contains('is-no_cubierto'));
    panel.classList.toggle('is-pend', li.classList.contains('is-pendiente'));
    var body = li.querySelector('.pp-more-body').cloneNode(true);
    var f = body.querySelector('[data-facts]'); if (f) f.remove();
    var pm = body.querySelector('[data-imp]'); if (pm) pm.remove();
    [].slice.call(body.querySelectorAll('h5')).forEach(function (h) { var n = document.createElement('h4'); n.className = 'pp-h5'; n.textContent = h.textContent; h.replaceWith(n); });
    var pb = panel.querySelector('[data-p-body]'); pb.innerHTML = ''; while (body.firstChild) pb.appendChild(body.firstChild);
    panel.querySelector('[data-p-more]').open = false;
  }
  function pick(li, sheet) {
    items.forEach(function (x) { x.classList.toggle('is-sel', x === li); var b = x.querySelector('[data-pick]'); if (b) b.setAttribute('aria-expanded', String(x === li)); });
    current = li; fill(li);
    if (sheet) openSheet(); else panel.hidden = false;
  }
  function openSheet() {
    lastFocus = document.activeElement;
    panel.hidden = false; panel.classList.add('is-sheet'); document.documentElement.classList.add('pp-lock');
    requestAnimationFrame(function () { panel.classList.add('is-in'); panel.querySelector('[data-panel-close]').focus(); });
  }
  function closeSheet() {
    if (!panel.classList.contains('is-sheet')) return;
    panel.classList.remove('is-in', 'is-sheet'); document.documentElement.classList.remove('pp-lock');
    if (!wide()) panel.hidden = true;
    if (lastFocus) lastFocus.focus();
  }
  function syncPanel() {
    if (!panel) return;
    if (!wide()) { if (!panel.classList.contains('is-sheet')) panel.hidden = true; return; }
    var vis = items.filter(function (x) { return !x.hidden && !x.closest('[data-group]').hidden; });
    if (!vis.length) { panel.hidden = true; return; }
    if (!current || vis.indexOf(current) < 0) pick(vis[0], false); else panel.hidden = false;
  }
  items.forEach(function (li) {
    li.querySelector('.pp-row').addEventListener('click', function (e) {
      if (e.target.closest('details')) return;
      pick(li, !wide());
    });
  });
  panel.querySelector('[data-panel-close]').addEventListener('click', closeSheet);
  panel.addEventListener('click', function (e) { if (e.target === panel) closeSheet(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && panel.classList.contains('is-sheet')) closeSheet(); });
  mqWide.addEventListener('change', function () { closeSheet(); syncPanel(); });

  // ---------- Ordenar cada lista: como en el documento o A–Z
  groups.forEach(function (g) {
    var w = g.querySelector('[data-sort-wrap]'), sel = g.querySelector('[data-sort]'), ul = g.querySelector('.pp-list');
    w.hidden = false;
    sel.addEventListener('change', function () {
      var lis = [].slice.call(ul.children);
      lis.sort(sel.value === 'az' ? function (a, b) { return a.dataset.name.localeCompare(b.dataset.name, 'es'); } : function (a, b) { return a.dataset.i - b.dataset.i; });
      lis.forEach(function (li) { ul.appendChild(li); });
      data.sort(function (a, b) { return lis.indexOf(a.li) - lis.indexOf(b.li); });
      render();
    });
  });

  var q0 = new URLSearchParams(location.search).get('q');
  root.classList.add('x-on');
  // Categorías dentro de un selector desplegable (pedido de Alan 14/12: no ocupar varias filas con botones).
  var toggle = root.querySelector('[data-cat-toggle]');
  function menu(open) {
    filters.hidden = !open; toggle.setAttribute('aria-expanded', String(open));
    if (open) { var on = filters.querySelector('[aria-pressed="true"]') || chips[0]; on.focus(); }
  }
  toggle.addEventListener('click', function () { menu(filters.hidden); });
  filters.addEventListener('keydown', function (e) {
    var i = chips.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); menu(false); toggle.focus(); }
    else if (e.key === 'ArrowDown' && i >= 0) { e.preventDefault(); chips[(i + 1) % chips.length].focus(); }
    else if (e.key === 'ArrowUp' && i >= 0) { e.preventDefault(); chips[(i - 1 + chips.length) % chips.length].focus(); }
  });
  document.addEventListener('click', function (e) { if (!filters.hidden && !e.target.closest('[data-catpick]')) menu(false); });
  chips.forEach(function (b) { b.addEventListener('click', function () { menu(false); toggle.focus(); }); });
  toggle.hidden = false;
  document.documentElement.classList.remove('x-pre');
  if (q0) { input.value = q0; state.q = q0; state.cat = ''; }
  render();
  fromHash();
  window.addEventListener('hashchange', fromHash);
})();

/* Navegación por secciones de la página del plan: marca la sección visible (aria-current) con un indicador. */
(function () {
  var nav = document.querySelector('[data-secnav]');
  if (!nav || !('IntersectionObserver' in window)) return;
  var links = [].slice.call(nav.querySelectorAll('[data-spy]'));
  var secs = links.map(function (a) { return document.getElementById(a.dataset.spy); }).filter(Boolean);
  function set(id) { links.forEach(function (a) { if (a.dataset.spy === id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
  var io = new IntersectionObserver(function () {
    var y = window.innerHeight * 0.35, cur = null;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= y) cur = s.id; });
    set(cur);
  }, { threshold: [0, .25, .5, .75, 1], rootMargin: '-30% 0px -60% 0px' });
  secs.forEach(function (s) { io.observe(s); });
  window.addEventListener('scroll', function () {
    var y = window.innerHeight * 0.35, cur = null;
    secs.forEach(function (s) { if (s.getBoundingClientRect().top <= y) cur = s.id; });
    set(cur);
  }, { passive: true });
})();

/* «Lo que ofrece»: bolsas que se despliegan de a una (botón con aria-expanded). Sin JavaScript se ve todo. */
(function () {
  var box = document.querySelector('[data-offer]');
  if (!box) return;
  var bags = [].slice.call(box.querySelectorAll('[data-bag]'));
  var panels = bags.map(function (b) { return document.getElementById(b.getAttribute('aria-controls')); });
  box.classList.add('is-js');
  box.style.setProperty('--of-n', Math.min(bags.length, 5));
  function open(i) {
    bags.forEach(function (b, j) { var on = j === i; b.setAttribute('aria-expanded', String(on)); panels[j].hidden = !on; });
  }
  bags.forEach(function (b, i) {
    b.hidden = false; panels[i].hidden = true;
    b.addEventListener('click', function () { open(b.getAttribute('aria-expanded') === 'true' ? -1 : i); });
  });
  // Un enlace a una categoría del explorador desde una bolsa abierta sigue funcionando (data-goto-cat en planes.js).
})();
