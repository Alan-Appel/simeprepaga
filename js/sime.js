/* SIME web · comportamiento progresivo. Todo funciona sin JavaScript; esto solo mejora la experiencia.
   No usa cookies, almacenamiento ni servicios externos. */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function announce(msg) { var l = $('#live'); if (!l) return; l.textContent = ''; setTimeout(function () { l.textContent = msg; }, 30); }
  var toastTimer;
  function toast(msg) { var t = $('#toast'); if (!t) return; t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.hidden = true; }, 3200); }

  /* Aviso de vista previa: altura para el encabezado fijo + botón "Ver IDs SIME" */
  var strip = $('#demo-strip');
  function measureStrip() { var fixed = strip && getComputedStyle(strip).position === 'sticky'; doc.style.setProperty('--strip-h', (fixed ? strip.offsetHeight : 0) + 'px'); }
  window.addEventListener('resize', measureStrip); measureStrip();
  var ids = $('#toggle-ids');
  if (ids) ids.addEventListener('click', function () {
    var on = document.body.classList.toggle('show-ids');
    ids.setAttribute('aria-pressed', String(on));
    ids.textContent = on ? 'Ocultar IDs SIME' : 'Ver IDs SIME';
  });

  /* Buscador */
  var sBtn = $('[data-js="toggle-search"]'), sPanel = $('#search-panel');
  if (sBtn && sPanel) sBtn.addEventListener('click', function () {
    var open = sPanel.hidden; sPanel.hidden = !open; sBtn.setAttribute('aria-expanded', String(open));
    if (open) $('#q').focus();
  });

  /* Menú móvil (SIME-03) con foco atrapado y Escape */
  var menu = $('#mobile-menu'), openBtn = $('[data-js="open-menu"]'), lastFocus = null;
  function openMenu() { lastFocus = document.activeElement; menu.hidden = false; document.body.style.overflow = 'hidden'; openBtn.setAttribute('aria-expanded', 'true'); $('[data-js="close-menu"]').focus(); }
  function closeMenu() { if (menu.hidden) return; menu.hidden = true; document.body.style.overflow = ''; openBtn.setAttribute('aria-expanded', 'false'); if (lastFocus) lastFocus.focus(); }
  if (menu && openBtn) {
    openBtn.addEventListener('click', openMenu);
    $('[data-js="close-menu"]').addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (ev) {
      if (menu.hidden) return;
      if (ev.key === 'Escape') { closeMenu(); return; }
      if (ev.key === 'Tab') {
        var f = $all('a, button', menu), first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    });
  }

  /* Botones desactivados por datos pendientes (WhatsApp) */
  document.addEventListener('click', function (ev) {
    var el = ev.target.closest('[aria-disabled="true"]');
    if (el && el.tagName === 'BUTTON') { ev.preventDefault(); toast('El WhatsApp de ventas se habilita cuando SIME apruebe el número.'); }
  });

  /* Comparador: interruptor "solo diferencias" se aplica al cambiar */
  $all('[data-autosubmit]').forEach(function (el) { el.addEventListener('change', function () { el.form.submit(); }); });

  /* Catálogo: barra inferior con planes marcados (máximo configurable) */
  var form = $('#compare-form');
  if (form) {
    var max = Number(form.getAttribute('data-max')) || 3;
    var bar = $('.compare-bar'), count = $('[data-cb-count]'), items = $('[data-cb-items]');
    var boxes = $all('input[data-compare]', form);
    var refresh = function () {
      var on = boxes.filter(function (b) { return b.checked; });
      boxes.forEach(function (b) { b.closest('.plan-card').classList.toggle('is-selected', b.checked); });
      bar.hidden = on.length === 0;
      document.body.classList.toggle('has-bottom-bar', on.length > 0);
      count.textContent = on.length;
      items.innerHTML = '';
      on.forEach(function (b) {
        var name = b.getAttribute('data-name');
        var chip = document.createElement('span'); chip.className = 'cb-item'; chip.textContent = name;
        var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Quitar ' + name + ' de la comparación');
        x.innerHTML = '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg>';
        x.addEventListener('click', function () { b.checked = false; refresh(); announce(name + ' se quitó de la comparación.'); b.focus(); });
        chip.appendChild(x); items.appendChild(chip);
      });
    };
    boxes.forEach(function (b) {
      b.addEventListener('change', function () {
        var n = boxes.filter(function (x) { return x.checked; }).length;
        if (b.checked && n > max) { b.checked = false; toast('Puedes comparar hasta ' + max + ' planes. Quita uno para agregar otro.'); announce('Límite de ' + max + ' planes alcanzado.'); return; }
        refresh();
        announce(b.getAttribute('data-name') + (b.checked ? ' se agregó' : ' se quitó') + ' de la comparación. ' + Math.min(n, max) + ' de ' + max + '.');
      });
    });
    form.addEventListener('submit', function (ev) {
      var on = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
      ev.preventDefault();
      location.href = form.action + (on.length ? '?planes=' + encodeURIComponent(on.join(',')) : '');
    });
    refresh();
  }

  /* SIME-27: atribución de campaña. Los UTM de la página de entrada se conservan solo durante la visita
     (sessionStorage, sin cookies) y viajan en campos ocultos del formulario. */
  try {
    var qs = new URLSearchParams(location.search), keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    var stored = JSON.parse(sessionStorage.getItem('sime_attr') || 'null');
    if (!stored) { stored = { landing: location.pathname }; keys.forEach(function (k) { if (qs.get(k)) stored[k] = qs.get(k).slice(0, 100); }); sessionStorage.setItem('sime_attr', JSON.stringify(stored)); }
    $all('input[data-attr]').forEach(function (i) { var k = i.getAttribute('data-attr'); if (!i.value && stored[k]) i.value = stored[k]; });
  } catch (e) { /* sin almacenamiento: se envía "sin atribución" */ }

  /* Foco en el resumen de errores tras un envío con errores */
  var summary = $('#error-summary');
  if (summary) summary.focus();

  /* Cotización en 3 pasos (SIME-10). Sin JavaScript se ve todo en una página y el servidor valida igual. */
  var wiz = $('form[data-wizard]');
  if (wiz) {
    var steps = $all('fieldset[data-step]', wiz), stepper = $('[data-stepper]'), current = 1;
    var LABELS = { plan: 'Plan de interés', tipo: 'Tipo de cobertura', integrantes: 'Personas a cubrir', zona: 'Zona', nombre: 'Nombre', telefono: 'Teléfono', correo: 'Correo', contacto_preferido: 'Contacto preferido' };
    var MSG = { tipo: 'Elige el tipo de cobertura.', zona: 'Selecciona una zona.', integrantes: 'Indica entre 1 y 20 personas.', nombre: 'Escribe un nombre y apellido.', telefono: 'El teléfono debe tener entre 6 y 15 dígitos.', correo: 'Escribe un correo con el formato nombre@dominio.com.', contacto_preferido: 'Elige cómo prefieres que te contacten.', consentimiento: 'Debes aceptar el texto de privacidad para enviar la solicitud.' };
    function val(n) { var el = wiz.elements[n]; if (!el) return ''; if (el.type === 'checkbox') return el.checked; if (el.length && el[0] && el[0].type === 'radio') { var c = wiz.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ''; } return (el.value || '').trim(); }
    function check(step) {
      var e = {};
      if (step === 1) {
        if (!val('tipo')) e.tipo = MSG.tipo;
        var n = Number(val('integrantes')); if (!(n >= 1 && n <= 20)) e.integrantes = MSG.integrantes;
        if (!val('zona')) e.zona = MSG.zona;
      }
      if (step === 2) {
        if (val('nombre').length < 2) e.nombre = MSG.nombre;
        var t = val('telefono'), d = t.replace(/\D/g, '');
        if (d.length < 6 || d.length > 15 || /[^\d\s+()-]/.test(t)) e.telefono = MSG.telefono;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('correo'))) e.correo = MSG.correo;
        if (!val('contacto_preferido')) e.contacto_preferido = MSG.contacto_preferido;
        if (!val('consentimiento')) e.consentimiento = MSG.consentimiento;
      }
      return e;
    }
    function fieldId(k) { return k === 'tipo' ? 'f-tipo-first' : 'f-' + k; }
    function showErrors(step, e) {
      var fs = steps[step - 1], old = $('.js-summary', fs); if (old) old.remove();
      $all('[aria-invalid="true"]', fs).forEach(function (x) { x.removeAttribute('aria-invalid'); });
      $all('.js-err', fs).forEach(function (x) { x.remove(); });
      $all('.has-error', fs).forEach(function (x) { x.classList.remove('has-error'); });
      var ks = Object.keys(e); if (!ks.length) return true;
      var box = document.createElement('div'); box.className = 'error-summary js-summary'; box.setAttribute('role', 'alert'); box.tabIndex = -1;
      box.innerHTML = '<h3>Revisa ' + (ks.length === 1 ? 'este dato' : 'estos ' + ks.length + ' datos') + ' para continuar</h3><ul></ul>';
      ks.forEach(function (k) {
        var li = document.createElement('li'), a = document.createElement('a'); a.href = '#' + fieldId(k); a.textContent = e[k];
        a.addEventListener('click', function (ev) { ev.preventDefault(); var f = document.getElementById(fieldId(k)); if (f) f.focus(); });
        li.appendChild(a); $('ul', box).appendChild(li);
        var input = document.getElementById(fieldId(k)), wrap = input && (input.closest('.field') || input.closest('fieldset'));
        if (input) input.setAttribute('aria-invalid', 'true');
        if (wrap) { wrap.classList.add('has-error'); var p = document.createElement('p'); p.className = 'field-error js-err'; p.id = 'jerr-' + k; p.textContent = e[k]; wrap.appendChild(p); if (input) input.setAttribute('aria-describedby', ((input.getAttribute('aria-describedby') || '') + ' jerr-' + k).trim()); }
      });
      fs.insertBefore(box, fs.children[1]); box.focus();
      return false;
    }
    function review() {
      var dl = $('[data-review]', wiz); dl.innerHTML = '';
      Object.keys(LABELS).forEach(function (k) {
        var v = val(k), el = wiz.elements[k];
        if (el && el.tagName === 'SELECT' && el.selectedIndex >= 0) v = el.options[el.selectedIndex].text;
        if (k === 'tipo') { var c = wiz.querySelector('input[name="tipo"]:checked'); v = c ? c.closest('label').querySelector('.rc-title').textContent : ''; }
        var dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = LABELS[k]; dd.textContent = v || '—'; dl.appendChild(dt); dl.appendChild(dd);
      });
      var dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = 'Consentimiento'; dd.textContent = 'Aceptado'; dl.appendChild(dt); dl.appendChild(dd);
      dl.hidden = false;
    }
    function go(n, focus) {
      current = n;
      steps.forEach(function (fs, i) { fs.classList.toggle('is-current', i === n - 1); });
      $all('[data-step-label]', stepper).forEach(function (li) { var s = Number(li.getAttribute('data-step-label')); if (s === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); li.classList.toggle('done', s < n); });
      if (n === 3) review();
      if (focus) { var h = $('.step-title', steps[n - 1]); h.tabIndex = -1; h.focus(); }
    }
    stepper.hidden = false;
    $all('[data-prev]', wiz).forEach(function (b) { b.hidden = false; b.addEventListener('click', function () { go(current - 1, true); }); });
    $all('[data-next]', wiz).forEach(function (b) { b.addEventListener('click', function () { if (showErrors(current, check(current))) go(current + 1, true); }); });
    wiz.addEventListener('submit', function (ev) {
      for (var s = 1; s <= 2; s++) { if (Object.keys(check(s)).length) { ev.preventDefault(); go(s, false); showErrors(s, check(s)); return; } }
      var btn = $('button[type=submit]', wiz); btn.setAttribute('aria-disabled', 'true'); btn.textContent = 'Enviando…';
    });
    // Tras un error del servidor, abrir el primer paso con errores (o el 1).
    var firstErr = wiz.querySelector('[aria-invalid="true"]'), start = firstErr ? Number(firstErr.closest('fieldset[data-step]').getAttribute('data-step')) : 1;
    go(start, false);
    if (summary && start) { var fsS = steps[start - 1]; fsS.insertBefore(summary, fsS.children[1]); summary.focus(); }
  }

  /* Evita doble envío en el resto de formularios */
  $all('form.form-card:not([data-wizard])').forEach(function (f) { f.addEventListener('submit', function () { var b = $('button[type=submit]', f); if (b) { b.setAttribute('aria-disabled', 'true'); } }); });

  /* Planes destacados en celular: desplazamiento lateral con botones, contador y teclado */
  var fpList = $('#fp-list'), fpNav = $('[data-js="fp-nav"]');
  if (fpList && fpNav) {
    var fpItems = $all('.fp', fpList), fpPrev = $('[data-js="fp-prev"]', fpNav), fpNext = $('[data-js="fp-next"]', fpNav), fpCount = $('[data-js="fp-count"]', fpNav);
    var fpMq = window.matchMedia('(max-width: 599px)');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    function fpIndex() {
      var left = fpList.scrollLeft, best = 0, d = Infinity;
      fpItems.forEach(function (it, i) { var x = Math.abs(it.offsetLeft - fpList.firstElementChild.offsetLeft - left); if (x < d) { d = x; best = i; } });
      return best;
    }
    function fpUpdate() {
      var i = fpIndex(), max = fpList.scrollWidth - fpList.clientWidth - 2;
      fpPrev.disabled = fpList.scrollLeft <= 2; fpNext.disabled = fpList.scrollLeft >= max;
      fpCount.textContent = (i + 1) + ' de ' + fpItems.length;
      fpList.classList.toggle('at-end', fpNext.disabled);
    }
    function fpGo(i) {
      i = Math.max(0, Math.min(fpItems.length - 1, i));
      fpList.scrollTo({ left: fpItems[i].offsetLeft - fpList.firstElementChild.offsetLeft, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    function fpSetup() { fpNav.hidden = !fpMq.matches || fpList.scrollWidth <= fpList.clientWidth + 2; fpUpdate(); }
    fpPrev.addEventListener('click', function () { fpGo(fpIndex() - 1); });
    fpNext.addEventListener('click', function () { fpGo(fpIndex() + 1); });
    var fpT; fpList.addEventListener('scroll', function () { clearTimeout(fpT); fpT = setTimeout(fpUpdate, 60); }, { passive: true });
    /* Al llegar con Tab a una tarjeta, se la muestra entera */
    fpList.addEventListener('focusin', function (e) { var it = e.target.closest('.fp'); if (it && fpMq.matches) fpGo(fpItems.indexOf(it)); });
    if (fpMq.addEventListener) fpMq.addEventListener('change', fpSetup);
    window.addEventListener('resize', fpSetup); fpSetup();
  }

  /* SIME-09 · Orientador: hasta 3 prioridades; al llegar el resultado, el foco va al título */
  var needs = $('[data-js="adv-needs"]');
  if (needs) {
    var max = parseInt(needs.getAttribute('data-max'), 10) || 3, boxes = $all('input[type="checkbox"]', needs), note = $('[data-js="adv-limit"]', needs);
    function limitNeeds() {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      boxes.forEach(function (b) { b.disabled = !b.checked && n >= max; });
      note.textContent = n >= max ? 'Elegiste ' + max + '. Para cambiar, desmarca una.' : '';
    }
    boxes.forEach(function (b) { b.addEventListener('change', limitNeeds); }); limitNeeds();
  }
  var advRes = $('#resultado');
  if (advRes && location.hash === '#resultado') { advRes.focus({ preventScroll: true }); }

  /* SIME-37 · Medición sin datos personales. Los eventos van a window.dataLayer (no sale del navegador);
     solo si la analítica está autorizada y la persona aceptó, GA4 / Tag Manager los leen.
     Lista cerrada de campos; se descarta cualquier valor que parezca correo, teléfono o documento. */
  var AN = window.SIME_ANALYTICS || {}, ALLOWED = ['plan', 'plans_count', 'form', 'cta', 'location', 'step', 'document', 'category', 'para', 'needs_count', 'offer', 'result_count', 'page_type', 'link_type'];
  function clean(v) {
    if (typeof v === 'number') return isFinite(v) ? v : undefined;
    v = String(v == null ? '' : v).trim().slice(0, 60);
    if (!v || /@/.test(v) || /\d[\d\s.\-]{5,}\d/.test(v)) return undefined;
    return v;
  }
  function track(event, params) {
    if (!/^[a-z_]{3,40}$/.test(event)) return;
    var out = { event: 'sime_' + event };
    Object.keys(params || {}).forEach(function (k) { if (ALLOWED.indexOf(k) !== -1) { var c = clean(params[k]); if (c !== undefined) out[k] = c; } });
    window.dataLayer.push(out);
    if (AN.loaded && AN.ga4 && !AN.gtm && window.gtag) { var p = {}; Object.keys(out).forEach(function (k) { if (k !== 'event') p[k] = out[k]; }); window.gtag('event', event, p); }
  }
  window.simeTrack = track;
  function zone(el) { var z = el.closest('[data-sime], header, footer, nav'); if (!z) return 'contenido'; return z.getAttribute('data-sime') || z.tagName.toLowerCase(); }
  $all('[data-track-view]').forEach(function (el) { var p = {}; Object.keys(el.dataset).forEach(function (k) { if (k.indexOf('track') === 0 && k !== 'trackView') p[k.slice(5).replace(/^./, function (c) { return c.toLowerCase(); }).replace(/[A-Z]/g, function (c) { return '_' + c.toLowerCase(); })] = el.dataset[k]; }); track(el.getAttribute('data-track-view'), p); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a, button'); if (!a) return;
    var href = a.getAttribute('href') || '', loc = zone(a);
    if (/wa\.me\/|api\.whatsapp\.com/.test(href)) return track('whatsapp_click', { location: loc });
    var dl = href.match(/\/documentos\/([a-z0-9\-]+)\/descargar/); if (dl) return track('file_download', { document: dl[1], location: loc });
    var cta = href.match(/\/(cotizar|afiliacion|empresas|contacto)(\?|$)/);
    if (cta) { var plan = (href.match(/[?&]plan=([a-z0-9\-]+)/) || [])[1]; return track('cta_click', { cta: cta[1], plan: plan, location: loc }); }
    if (/\/comparar\?/.test(href)) return track('compare_open', { location: loc, plans_count: (href.match(/planes/g) || []).length });
    if (/\/orientador(\?|$|#)/.test(href)) return track('cta_click', { cta: 'orientador', location: loc });
  });
  document.addEventListener('change', function (e) {
    var c = e.target.closest('[data-compare]'); if (c) track(c.checked ? 'compare_add' : 'compare_remove', { plan: c.getAttribute('data-compare') });
  });
  $all('form.form-card').forEach(function (f) {
    var started = false, type = (f.getAttribute('action') || '').split('/').pop();
    f.addEventListener('focusin', function () { if (!started) { started = true; track('form_start', { form: type }); } });
    f.addEventListener('submit', function () { track('form_submit_attempt', { form: type }); });
  });

  /* Preferencias de cookies (solo existe si la analítica está autorizada y configurada) */
  var cb = $('#cookie-banner');
  if (cb && AN.enabled) {
    function setConsent(v) {
      var d = new Date(); d.setTime(d.getTime() + AN.days * 864e5);
      document.cookie = AN.cookie + '=' + v + '|' + AN.policy + '; expires=' + d.toUTCString() + '; path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
      AN.consent = v; cb.hidden = true;
      if (v === 'granted' && AN.load) AN.load();
      if (v === 'denied' && AN.loaded) { announce('Preferencia guardada. La medición se detiene al recargar la página.'); }
      else announce(v === 'granted' ? 'Aceptaste las cookies de medición.' : 'Rechazaste las cookies de medición.');
    }
    $('[data-js="cookies-accept"]', cb).addEventListener('click', function () { setConsent('granted'); });
    $('[data-js="cookies-deny"]', cb).addEventListener('click', function () { setConsent('denied'); });
    $all('[data-js="cookies-open"]').forEach(function (b) { b.addEventListener('click', function () { cb.hidden = false; $('[data-js="cookies-deny"]', cb).focus(); }); });
  }

  /* Catálogo (SIME-06): cambiar de categoría, de plan o la selección para comparar sin recargar
     toda la página. Sin JavaScript (o si algo falla) los enlaces navegan de forma normal. */
  var cat = $('#catalogo');
  var stickyIO = null;
  function watchCta() {
    var cta = $('#cat-cta'), bar = $('#cat-sticky'), foot = $('.site-footer');
    if (stickyIO) { stickyIO.disconnect(); stickyIO = null; }
    if (!cta || !bar || !('IntersectionObserver' in window)) return;
    var past = false, footer = false;
    stickyIO = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.target === cta) past = !e.isIntersecting && e.boundingClientRect.top < 0;
        else footer = e.isIntersecting;
      });
      /* Solo en celular, cuando el botón principal ya no se ve y sin tapar el pie */
      bar.hidden = !window.matchMedia('(max-width: 760px)').matches || !past || footer;
    });
    stickyIO.observe(cta); if (foot) stickyIO.observe(foot);
  }
  if (cat) watchCta();
  if (cat && window.fetch && window.DOMParser && history.pushState) {
    var busy = false;
    var swap = function (url, push, from) {
      if (busy) return; busy = true; cat.setAttribute('aria-busy', 'true');
      fetch(url, { headers: { Accept: 'text/html' }, credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); })
        .then(function (html) {
          var d = new DOMParser().parseFromString(html, 'text/html');
          var next = d.getElementById('catalogo'); if (!next) throw new Error('sin catálogo');
          cat.replaceWith(next); cat = next;
          var s = d.getElementById('cat-sticky'), old = $('#cat-sticky'); if (s && old) old.replaceWith(s);
          if (push) history.pushState({ catalogo: true }, '', url);
          watchCta();
          var title = $('#plan-title'), name = title ? title.textContent.replace(/\s+/g, ' ').trim() : '';
          var target = null;
          if (from && from.zone) target = $('.' + from.zone + ' [data-cat-link][href="' + from.href + '"]') || $('.' + from.zone + ' [aria-current]');
          if (from && from.zone === 'cat-actions') target = $('.cat-actions [data-cmp]') || title;
          if (!target || (from && from.zone === 'cat-compare')) target = title;
          if (target) target.focus({ preventScroll: from && from.zone !== 'cat-picker' ? true : false });
          var msg = name + ' seleccionado.';
          if (from && (from.zone === 'cat-actions' || from.zone === 'cat-compare')) { var c = $('.cat-compare strong'); msg = c ? c.textContent.replace(':', '') + '.' : 'Comparación vacía.'; }
          announce(msg);
          if (from && from.zone === 'cat-picker' && window.matchMedia('(max-width: 760px)').matches) { var art = $('.cat-plan'); if (art && art.getBoundingClientRect().top < 0) art.scrollIntoView({ block: 'start' }); }
          if (window.simeTrack) window.simeTrack('plan_view', { plan: cat.getAttribute('data-plan'), location: 'catalogo' });
        })
        ['catch'](function () { location.href = url; })
        .then(function () { busy = false; if (cat) cat.removeAttribute('aria-busy'); });
    };
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest('#catalogo a[data-cat-link]');
      if (!a || ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      if (a.hasAttribute('data-cmp') && window.simeTrack) window.simeTrack(a.getAttribute('data-cmp') === 'quitar' ? 'compare_remove' : 'compare_add', { plan: cat.getAttribute('data-plan') });
      var z = a.closest('.cat-nav, .cat-picker, .cat-actions, .cat-compare');
      swap(a.href, true, { zone: z ? z.className.split(' ')[0] : '', href: a.getAttribute('href') });
    });
    window.addEventListener('popstate', function () { if (location.pathname === '/planes') swap(location.href, false, null); });
  }
})();

/* Pie (12/12/2026): en celular los grupos de enlaces son acordeones; en escritorio quedan abiertos y fijos. Sin JS, abiertos. */
(function () {
  var acc = [].slice.call(document.querySelectorAll('.ft-acc'));
  if (!acc.length || !window.matchMedia) return;
  var mq = window.matchMedia('(max-width: 719px)');
  function sync() {
    acc.forEach(function (d) {
      var s = d.querySelector('summary');
      d.open = !mq.matches;
      if (mq.matches) s.removeAttribute('tabindex'); else s.setAttribute('tabindex', '-1');
    });
  }
  acc.forEach(function (d) {
    d.querySelector('summary').addEventListener('click', function (ev) { if (!mq.matches) ev.preventDefault(); });
  });
  sync();
  if (mq.addEventListener) mq.addEventListener('change', sync); else if (mq.addListener) mq.addListener(sync);
})();

/* v0.9.33 · Menú «Planes» desplegable: botón con aria-expanded; se cierra con Escape, al hacer clic afuera o al salir con el foco. */
(function () {
  document.querySelectorAll('[data-js="nav-dd"]').forEach(function (dd) {
    var btn = dd.querySelector('.nav-dd-btn');
    if (!btn) return;
    function set(open) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
    dd.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); btn.focus(); } });
    dd.addEventListener('focusout', function (e) { if (!dd.contains(e.relatedTarget)) set(false); });
    document.addEventListener('click', function (e) { if (!dd.contains(e.target)) set(false); });
  });
})();
