/* Cotización por WhatsApp (16/12/2026). Arma el mensaje en el navegador y abre WhatsApp hacia el número comercial.
   No se envía nada a ningún servidor ni se guarda en el navegador: la persona decide si envía el mensaje. */
(function () {
  var form = document.getElementById('cq-form');
  if (!form) return;
  var num = form.getAttribute('data-wa');
  var card = document.getElementById('cq-plan-card');
  var cardName = document.getElementById('cq-plan-name');

  // ?plan=slug también en la vista estática (la plantilla ya lo marca cuando hay servidor).
  try {
    var q = new URLSearchParams(location.search).get('plan');
    if (q) { var r = form.querySelector('input[name="plan"][data-slug="' + q.replace(/[^a-z0-9-]/g, '') + '"]'); if (r) r.checked = true; }
  } catch (e) {}

  function syncPlan() {
    var r = form.querySelector('input[name="plan"]:checked');
    var slug = r ? r.getAttribute('data-slug') : null;
    if (card) card.hidden = !slug;
    if (cardName && r) cardName.textContent = r.value;
    document.querySelectorAll('[data-plan-link]').forEach(function (a) { a.hidden = a.getAttribute('data-plan-link') !== slug; });
  }
  form.addEventListener('change', function (e) { if (e.target.name === 'plan') syncPlan(); if (e.target.name === 'acepto') check(e.target); });
  syncPlan();

  function err(input, show) {
    var box = input.closest('.field');
    var msg = box ? box.querySelector('.field-error') : form.querySelector('.cq-consent-err');
    if (box) box.classList.toggle('has-error', show);
    if (msg) msg.hidden = !show;
    input.setAttribute('aria-invalid', show ? 'true' : 'false');
    if (msg) { if (!msg.id) msg.id = input.id ? input.id + '-err' : 'cq-consent-err'; if (show) input.setAttribute('aria-describedby', msg.id); else input.removeAttribute('aria-describedby'); }
  }
  function check(input) {
    var v = (input.type === 'checkbox') ? input.checked : input.value.trim();
    var ok = input.type === 'checkbox' ? v : (v !== '' && input.checkValidity());
    if (ok && input.name === 'correo') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (ok && input.name === 'cedula') ok = v.replace(/\D/g, '').length >= 5;
    err(input, !ok);
    return ok;
  }
  form.querySelectorAll('.cq-fields input').forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value.trim() !== '' || i.getAttribute('aria-invalid') === 'true') check(i); });
  });

  function fecha(iso) { var p = iso.split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : iso; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var inputs = Array.prototype.slice.call(form.querySelectorAll('.cq-fields input, .cq-consent input'));
    var bad = inputs.filter(function (i) { return !check(i); });
    if (bad.length) { bad[0].focus(); return; }
    var plan = form.querySelector('input[name="plan"]:checked');
    var v = function (n) { return form.elements[n].value.trim().replace(/\s+/g, ' '); };
    var lines = [
      'Hola, quiero solicitar una cotización.',
      '',
      'Plan de interés: ' + (plan && plan.value ? plan.value : 'Todavía no lo sé'),
      'Nombres y apellidos: ' + v('nombre'),
      'Cédula: ' + v('cedula'),
      'Fecha de nacimiento: ' + fecha(v('nacimiento')),
      'Teléfono: ' + v('telefono'),
      'Correo: ' + v('correo'),
      'Dirección: ' + v('direccion')
    ];
    var url = 'https://wa.me/' + num + '?text=' + encodeURIComponent(lines.join('\n'));
    if (window.simeTrack) { try { window.simeTrack('form_submit', { form: 'cotizacion_whatsapp' }); } catch (x) {} }
    var w = window.open(url, '_blank');
    if (w) { try { w.opener = null; } catch (x) {} } else { location.href = url; }
  });
})();
