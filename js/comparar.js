/* Comparador de planes oficiales (16/12/2026): cambia el par sin recargar, filtra «solo diferencias» y mantiene la URL. */
(function () {
  var root = document.getElementById('cmp');
  if (!root) return;
  var selA = document.querySelector('[data-cx-sel="a"]'), selB = document.querySelector('[data-cx-sel="b"]');
  var dif = document.getElementById('cx-dif');
  var empty = document.getElementById('cx-empty');
  var order = Array.prototype.map.call(selA.options, function (o) { return o.value; });

  function apply(push) {
    var a = selA.value, b = selB.value;
    if (a === b) { b = order.filter(function (s) { return s !== a; })[0]; selB.value = b; }
    var sel = [a, b], only = dif && dif.checked, any = false;
    root.querySelectorAll('[data-plan]').forEach(function (el) { el.hidden = sel.indexOf(el.getAttribute('data-plan')) === -1; });
    root.querySelectorAll('tr[data-has]').forEach(function (tr) {
      var has = tr.getAttribute('data-has').split(' ');
      var inA = has.indexOf(a) !== -1, inB = has.indexOf(b) !== -1;
      var show = inA || inB;
      if (show && only && inA && inB) {
        var fa = tr.querySelector('td[data-plan="' + a + '"]').getAttribute('data-f');
        var fb = tr.querySelector('td[data-plan="' + b + '"]').getAttribute('data-f');
        show = fa !== fb;
      }
      tr.hidden = !show;
    });
    // Filas que solo tiene uno de los dos planes: se muestran aparte, en dos columnas, tal como las detalla cada plan.
    root.querySelectorAll('.cx-cat').forEach(function (c) {
      var solo = c.querySelector('.cx-solo'), cols = solo && solo.querySelector('.cx-solo-cols'), n = 0;
      if (cols) {
        cols.innerHTML = '';
        var ordered = sel.slice().sort(function (x, y) { return order.indexOf(x) - order.indexOf(y); });
        var boxes = {};
        ordered.forEach(function (s) { var d = document.createElement('div'); d.className = 'cx-solo-col'; cols.appendChild(d); boxes[s] = d; });
        c.querySelectorAll('tr[data-has]').forEach(function (tr) {
          if (tr.hidden) return;
          var has = tr.getAttribute('data-has').split(' ');
          var inA = has.indexOf(a) !== -1, inB = has.indexOf(b) !== -1;
          if (inA && inB) return;
          var who = inA ? a : b, td = tr.querySelector('td[data-plan="' + who + '"]');
          var item = document.createElement('div'); item.className = 'cx-solo-item';
          var h = document.createElement('p'); h.className = 'cx-solo-k'; h.textContent = tr.querySelector('th').textContent;
          item.appendChild(h); item.insertAdjacentHTML('beforeend', td.innerHTML);
          boxes[who].appendChild(item); tr.hidden = true; n++;
        });
        ordered.forEach(function (s) {
          if (!boxes[s].childNodes.length) boxes[s].innerHTML = '<p class="cx-none">Sin filas propias en esta categoría.</p>';
        });
        solo.hidden = n === 0;
      }
      var vis = c.querySelector('tr[data-has]:not([hidden])') || (solo && !solo.hidden);
      c.hidden = !vis; if (vis) any = true;
      var tb = c.querySelector('.cx-table'); if (tb) tb.hidden = !c.querySelector('tr[data-has]:not([hidden])');
    });
    if (empty) empty.hidden = any;
    var pair = sel.slice().sort(function (x, y) { return order.indexOf(x) - order.indexOf(y); }).join('|');
    document.querySelectorAll('[data-only-pair]').forEach(function (el) { el.hidden = el.getAttribute('data-only-pair') !== pair; });
    document.querySelectorAll('.cx-pair').forEach(function (p) {
      var on = p.getAttribute('data-pair') === a + '|' + b;
      if (on) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current');
    });
    if (push && window.history && history.replaceState) {
      try { var u = new URL(location.href); u.searchParams.set('a', a); u.searchParams.set('b', b); history.replaceState(null, '', u); } catch (e) {}
    }
    if (window.simeTrack && push) window.simeTrack('compare_add', { plans_count: 2 });
  }

  try {
    var q = new URLSearchParams(location.search);
    if (q.get('a') && order.indexOf(q.get('a')) !== -1) selA.value = q.get('a');
    if (q.get('b') && order.indexOf(q.get('b')) !== -1) selB.value = q.get('b');
  } catch (e) {}

  selA.addEventListener('change', function () { apply(true); });
  selB.addEventListener('change', function () { apply(true); });
  if (dif) dif.addEventListener('change', function () { apply(false); });
  document.querySelectorAll('.cx-pair').forEach(function (p) {
    p.addEventListener('click', function (e) {
      e.preventDefault();
      var x = p.getAttribute('data-pair').split('|'); selA.value = x[0]; selB.value = x[1]; apply(true);
    });
  });
  apply(false);
})();
