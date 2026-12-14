/* Maqueta del catálogo por líneas comerciales (propuesta, sin implementar en la aplicación).
   Nombres e identidad: tomados del material de SIME. Coberturas: de los documentos de SIME (js/planes-datos.js) cuando existen; si no, pendientes. Vigencia comercial: pendiente de SIME. */
(function () {
  var LINEAS = [
    { id: 'vida', nombre: 'Vida', planes: ['vida', 'vida-plus'] },
    { id: 'dorado', nombre: 'Dorado', planes: ['dorado', 'dorado-plus'] },
    { id: 'maternidad', nombre: 'Maternidad', planes: ['maternidad'] },
    { id: 'azul', nombre: 'Azul', planes: ['azul'] },
    { id: 'elite', nombre: 'Elite', planes: ['elite'] },
    { id: 'standard', nombre: 'Standard', planes: ['standard'] }
  ];
  var COLOR = { vida: '#5B9BBD', dorado: '#D9C296', maternidad: '#C9B0EC', azul: '#223A79', elite: '#798D5E', standard: '#8A93A6' };
  // modo: foto (persona recortada sin fondo sobre la tarjeta, onda de la línea; aprobado con Plan Azul) | tipo (sin material)
  var PLANES = {
    'vida': { linea: 'vida', nombre: 'Vida', modo: 'foto', foto: 'vida-foto.webp', logo: 'vida-logo.png', alt: 'Una pareja abraza a su bebé.' },
    'vida-plus': { linea: 'vida', nombre: 'Vida Plus', modo: 'foto', foto: 'vida-plus-foto.webp', logo: 'vida-plus-logo.png', alt: 'Una pareja sonríe junto a su hija.' },
    'dorado': { linea: 'dorado', nombre: 'Dorado', modo: 'foto', foto: 'dorado-foto.webp', logo: 'dorado-logo.png', wide: true, alt: 'Una pareja de adultos mayores sonríe abrazada.' },
    'dorado-plus': { linea: 'dorado', nombre: 'Dorado Plus', modo: 'foto', foto: 'dorado-plus-foto.webp', logo: 'dorado-plus-logo.png', wide: true, alt: 'Un matrimonio de adultos mayores, abrazados.' },
    'maternidad': { linea: 'maternidad', nombre: 'Maternidad', modo: 'foto', foto: 'maternidad-foto.webp', logo: 'maternidad-logo.png', wide: true, alt: 'Una mujer embarazada sonríe.' },
    'azul': { linea: 'azul', nombre: 'Azul', modo: 'foto', foto: 'azul-foto.webp', logo: 'azul-logo.png', alt: 'Un hombre de barba canosa y camisa azul mira hacia adelante.' },
    'elite': { linea: 'elite', nombre: 'Elite', modo: 'foto', foto: 'elite-foto.webp', logo: 'elite-logo.png', alt: 'Una pareja adulta sonríe abrazada.' },
    'standard': { linea: 'standard', nombre: 'Standard', modo: 'tipo' }
  };
  var CATS = ['Consultas médicas', 'Estudios y análisis', 'Urgencias', 'Internación', 'Maternidad', 'Odontología'];
  var I = {
    arrow: '<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 3.5h7l4 4V20a.5.5 0 01-.5.5h-10.5A.5.5 0 016.5 20V4a.5.5 0 01.5-.5z"/><path d="M14 3.5V8h4M9.5 12.5h5M9.5 16h5"/></svg>',
    list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M9 6h10M9 12h10M9 18h10"/><circle cx="5" cy="6" r="1"/><circle cx="5" cy="12" r="1"/><circle cx="5" cy="18" r="1"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg>'
  };
  var WAVE = '<svg class="lx-wave" viewBox="0 0 600 80" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lxw" x1="0" x2="1"><stop offset="0" style="stop-color:var(--w1)"/><stop offset=".55" style="stop-color:var(--w2)"/><stop offset="1" style="stop-color:var(--w3)"/></linearGradient></defs><path d="M0 80V50C170 74 380 52 600 2V80Z" style="fill:var(--w3)" opacity=".22"/><path d="M0 80V64C190 80 400 60 600 20V80Z" fill="url(#lxw)"/></svg>';
  var root = document.getElementById('catalogo');

  function linea(id) { for (var i = 0; i < LINEAS.length; i++) if (LINEAS[i].id === id) return LINEAS[i]; }
  function nav(sel) {
    var p = PLANES[sel], h = '<nav class="cat-nav lx-nav" aria-label="Líneas de planes"><h2>Líneas de planes</h2><ul class="lx-fam">';
    LINEAS.forEach(function (l) {
      var open = l.id === p.linea, first = l.planes[0];
      h += '<li class="' + (open ? 'is-open' : '') + '"><a href="#' + (open ? sel : first) + '" data-plan="' + first + '"' + (open ? ' aria-expanded="true"' : ' aria-expanded="false"') + '><span class="lx-dot" style="--c:' + COLOR[l.id] + '"></span>' + l.nombre + '<span class="lx-count">' + (l.planes.length > 1 ? l.planes.length + ' planes' : '') + '</span></a>';
      if (open) {
        h += '<ul class="lx-var">' + l.planes.map(function (k) { return '<li><a href="#' + k + '" data-plan="' + k + '"' + (k === sel ? ' aria-current="true"' : '') + '>Plan ' + PLANES[k].nombre + '</a></li>'; }).join('') + '</ul>';
      }
      h += '</li>';
    });
    return h + '</ul><p class="lx-navnote">La categoría (Individual, Familiar o Empresas) de cada plan se asigna con la información oficial de SIME.</p></nav>';
  }
  function picker(sel) {
    var p = PLANES[sel], l = linea(p.linea);
    var h = '<div class="lx-picker"><nav class="lx-lines" aria-label="Líneas de planes">' + LINEAS.map(function (x) {
      return '<a href="#' + (x.id === p.linea ? sel : x.planes[0]) + '" data-plan="' + (x.id === p.linea ? sel : x.planes[0]) + '"' + (x.id === p.linea ? ' aria-current="true"' : '') + '><span class="lx-dot" style="--c:' + COLOR[x.id] + '"></span>' + x.nombre + '</a>';
    }).join('') + '</nav>';
    h += '<nav class="lx-seg' + (l.planes.length === 1 ? ' is-one' : '') + '" aria-label="Variantes de ' + l.nombre + '">' + l.planes.map(function (k) { return '<a href="#' + k + '" data-plan="' + k + '"' + (k === sel ? ' aria-current="true"' : '') + '>' + (l.planes.length === 1 ? 'Plan ' : '') + PLANES[k].nombre + '</a>'; }).join('') + '</nav>';
    return h + '</div>';
  }
  function stage(p) {
    if (p.modo === 'tipo') {
      return '<div class="lx-stage is-tipo"><div class="lx-brand"><div class="lx-type" aria-hidden="true"><span class="lx-pill">Plan</span><span class="lx-word">' + p.nombre + '</span></div><p class="lx-provisional">Composición tipográfica provisional: no hay logotipo ni fotografía de esta línea en el material recibido.</p></div>' + WAVE + '</div>';
    }
    return '<div class="lx-stage ' + (p.modo === 'foto' ? 'is-foto' : '') + '"><img class="lx-photo" src="img/planes/' + p.foto + '" alt="' + p.alt + '"><div class="lx-brand"><img class="lx-logo' + (p.wide ? ' is-wide' : '') + '" src="img/planes/' + p.logo + '" alt="Plan ' + p.nombre + ', SIME Medicina Prepaga"></div>' + (p.modo === 'foto' ? WAVE : '') + '</div>';
  }
  var CATK = [['consultas', 'Consultas médicas'], ['estudios', 'Estudios y análisis'], ['urgencias', 'Urgencias'], ['internacion', 'Internación'], ['maternidad', 'Maternidad'], ['odontologia', 'Odontología']];
  var EST = { inc: ['cov-inc', 'Incluido'], no: ['cov-no', 'No incluido'], ni: ['cov-ni', 'No informado'] };
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function ul(a) { return '<ul class="lx-ul">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function covReal(d) {
    return '<p class="lx-src">' + I.doc + '<span>Según el documento de SIME: <b>' + esc(d.fuente) + '</b>. Vigencia comercial por confirmar.</span></p>' +
      '<details class="lx-cov-det"' + (matchMedia('(min-width: 761px)').matches ? ' open' : '') + '><summary>Categorías de cobertura (' + CATK.length + ')</summary><ul class="lx-cov-list is-real">' +
      CATK.map(function (c) {
        var v = d.cov[c[0]] || ['ni', 'El documento no la menciona.'], e = EST[v[0]];
        return '<li><details><summary><span class="lx-cn">' + c[1] + '</span><span class="cov ' + e[0] + '">' + e[1] + '</span></summary><p>' + esc(v[1]) + '</p></details></li>';
      }).join('') + '</ul></details>' +
      '<p class="lx-legend">Tocá una categoría para ver el resumen. Topes y carencias, en el detalle más abajo.</p>';
  }
  function moreReal(d) {
    var h = '<section class="lx-more is-real" aria-labelledby="det-title"><div class="lx-det"><h2 id="det-title"><span>' + I.list + '</span>Detalle por categoría</h2>' +
      '<p class="lx-det-sub">Prestación, tope y carencia (tiempo de espera desde el ingreso al plan), tal como figuran en el documento.</p>' +
      d.grupos.map(function (g, i) {
        return '<details class="lx-grp"' + (i === 0 ? ' open' : '') + '><summary>' + esc(g.t) + '<span class="lx-n">' + g.filas.length + '</span></summary>' +
          '<table class="lx-tab"><thead><tr><th scope="col">Prestación</th><th scope="col">Tope</th><th scope="col">Carencia</th></tr></thead><tbody>' +
          g.filas.map(function (f) { return '<tr><th scope="row">' + esc(f[0]) + '</th><td data-l="Tope">' + esc(f[1]) + '</td><td data-l="Carencia">' + esc(f[2]) + '</td></tr>'; }).join('') +
          '</tbody></table>' + (g.nota ? '<p class="lx-nota">' + esc(g.nota) + '</p>' : '') + '</details>';
      }).join('') + '</div>' +
      '<div class="lx-trio">' +
      box(I.doc, 'Requisitos', ul(d.req)) + box(I.shield, 'Condiciones', ul(d.cond)) + box(I.clock, 'Exclusiones', ul(d.excl)) + '</div>' +
      (d.dudas && d.dudas.length ? '<div class="lx-dudas">' + I.info + '<div><strong>A confirmar con SIME.</strong> Hay datos del documento que SIME tiene que aclarar; no los mostramos como firmes:' + ul(d.dudas) + '</div></div>' : '') +
      '</section>';
    return h;
  }
  function box(icon, t, body) { return '<details class="lx-card lx-box"' + (matchMedia('(min-width: 761px)').matches ? ' open' : '') + '><summary><h3><span>' + icon + '</span>' + t + '<i class="lx-chev" aria-hidden="true"></i></h3></summary>' + body + '</details>'; }
  function render(sel, swap) {
    if (!PLANES[sel]) sel = 'vida';
    var p = PLANES[sel], D = (window.SIME_PLANES_DATOS || {})[sel];
    root.dataset.linea = p.linea;
    var html = picker(sel) + nav(sel) +
      '<article class="cat-plan lx-plan" aria-labelledby="plan-title">' + stage(p) +
      '<div class="lx-body"><div class="lx-status"><span class="lx-chip ok">' + (D ? 'Cobertura: documento oficial de SIME' : 'Nombre e identidad: material de SIME') + '</span><span class="lx-chip pend">Vigencia comercial por confirmar</span></div>' +
      '<h2 class="lx-name' + ' sr-only' + '" id="plan-title" tabindex="-1"><span class="pt-light">Plan</span> ' + p.nombre + '</h2>' +
      '<dl class="lx-facts"><div><dt>Para quién</dt><dd>' + (D && D.para ? esc(D.para) : 'Por confirmar con SIME') + '</dd></div><div><dt>Descripción</dt><dd>' + (D ? esc(D.desc) : 'Se publica cuando SIME la valide') + '</dd></div></dl>' +
      '<div class="lx-actions"><a class="btn btn-primary" href="cotizar.html">Cotizar este plan ' + I.arrow + '</a><a class="lx-sec" href="comparar.html">Comparar ' + I.arrow + '</a><a class="lx-sec" href="' + (D ? '#det-title' : '#') + '"' + (D ? ' data-jump="1"' : '') + '>Ver detalles ' + I.arrow + '</a></div></div></article>' +
      '<section class="cat-cov lx-cov" aria-labelledby="cov-title"><h2 id="cov-title">Cobertura <span>del plan</span></h2>' +
      (D ? covReal(D) :
      '<div class="lx-pending">' + I.info + '<p><strong>Coberturas pendientes de confirmación.</strong> Todavía no tenemos la ficha oficial de este plan, así que no marcamos ninguna prestación como incluida.</p></div>' +
      '<details class="lx-cov-det"' + (matchMedia('(min-width: 761px)').matches ? ' open' : '') + '><summary>Categorías de cobertura (' + CATS.length + ')</summary><ul class="lx-cov-list">' + CATS.map(function (c) { return '<li>' + c + '<span class="lx-tbd">Por confirmar</span></li>'; }).join('') + '</ul></details>' +
      '<p class="lx-legend">Con la ficha oficial, cada categoría se mostrará como <b>Incluido</b>, <b>No incluido</b> o <b>No informado</b>.</p>') + '</section>' +
      (D ? moreReal(D) :
      '<section class="lx-more" aria-label="Requisitos y condiciones">' +
      card(I.list, 'Detalle por categoría', 'Alcance y topes de cada prestación, desplegables por categoría.') +
      card(I.doc, 'Requisitos', 'Pendiente de documentación de SIME.') +
      card(I.shield, 'Condiciones', 'Pendiente de documentación de SIME.') +
      card(I.clock, 'Límites y carencias', 'Pendiente de documentación de SIME.') + '</section>');
    if (swap) { root.classList.add('lx-swap'); setTimeout(function () { root.innerHTML = html; requestAnimationFrame(function () { root.classList.remove('lx-swap'); }); }, 120); }
    else root.innerHTML = html;
    setTimeout(function () { var c = root.querySelector('.lx-lines [aria-current]'); if (c) c.parentNode.scrollLeft = c.offsetLeft - 16; }, swap ? 140 : 0);
    document.getElementById('lx-foot').textContent = p.modo === 'tipo' ? '' : 'Fotografía y logotipo recortados de piezas de SIME: candidatos, con autorización de uso web pendiente.';
  }
  function card(icon, t, d) { return '<a class="lx-card" href="#"><h3><span>' + icon + '</span>' + t + '<i class="lx-chev" aria-hidden="true"></i></h3><p>' + d + '</p></a>'; }
  function go() { render((location.hash || '#vida').slice(1), true); }
  root.addEventListener('click', function (e) {
    var j = e.target.closest('a[data-jump]');
    if (j) { e.preventDefault(); var t = document.getElementById('det-title'); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
    var a = e.target.closest('a[data-plan]'); if (!a) return;
    e.preventDefault(); history.pushState(null, '', '#' + a.dataset.plan); go();
  });
  window.addEventListener('popstate', go);
  render((location.hash || '#vida').slice(1), false);
})();
