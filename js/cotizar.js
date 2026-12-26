(function () {
  var form = document.getElementById('cq-form');
  if (!form) return;
  var send = form.querySelector('.cq-send');
  var card = document.getElementById('cq-plan-card');
  var cardName = document.getElementById('cq-plan-name');

  try {
    var q = new URLSearchParams(location.search).get('plan');
    if (q) { var r = form.querySelector('input[type="radio"][data-slug="' + q.replace(/[^a-z0-9-]/g, '') + '"]'); if (r) r.checked = true; }
  } catch (e) {}

  function planInput() { return form.querySelector('.cq-plan input[type="radio"]:checked'); }
  function syncPlan() {
    var r = planInput();
    var slug = r ? r.getAttribute('data-slug') : null;
    if (card) card.hidden = !slug;
    if (cardName && r) cardName.textContent = r.getAttribute('data-nombre') || '';
    document.querySelectorAll('[data-plan-link]').forEach(function (a) { a.hidden = a.getAttribute('data-plan-link') !== slug; });
  }
  form.addEventListener('change', function (e) {
    if (e.target.closest('.cq-plan')) syncPlan();
    if (e.target.type === 'checkbox') check(e.target);
  });
  syncPlan();

  function err(input, show) {
    var box = input.closest('.field');
    var msg = box ? box.querySelector('.field-error') : form.querySelector('.cq-consent-err');
    if (box) box.classList.toggle('has-error', show);
    if (msg) msg.hidden = !show;
    input.setAttribute('aria-invalid', show ? 'true' : 'false');
    if (msg && msg.id) { if (show) input.setAttribute('aria-describedby', msg.id); else input.removeAttribute('aria-describedby'); }
  }
  function check(input) {
    if (input.type === 'checkbox') { err(input, !input.checked); return input.checked; }
    var v = input.value.trim();
    var n = input.getAttribute('data-campo');
    var ok = v === '' ? !input.required : input.checkValidity();
    if (ok && v !== '' && n === 'correo') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
    if (ok && v !== '' && n === 'cedula') { var d = v.replace(/\D/g, '').length; ok = d >= 5 && d <= 9; }
    if (ok && v !== '' && n === 'telefono') { var t = v.replace(/\D/g, '').length; ok = t >= 6 && t <= 15; }
    err(input, !ok);
    return ok;
  }
  form.querySelectorAll('.cq-fields input').forEach(function (i) {
    i.addEventListener('blur', function () { if (i.value.trim() !== '' || i.getAttribute('aria-invalid') === 'true') check(i); });
    i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true' && i.checkValidity() && i.value.trim() !== '') check(i); });
  });

  form.addEventListener('submit', function (e) {
    var inputs = Array.prototype.slice.call(form.querySelectorAll('.cq-fields input, .cq-consent input'));
    var bad = inputs.filter(function (i) { return !check(i); });
    if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
    if (window.simeTrack) { try { window.simeTrack('form_submit', { form: 'cotizacion' }); } catch (x) {} }
    if (window.SIME_VISTA_PREVIA) {
      e.preventDefault();
      var p = planInput();
      form.dispatchEvent(new CustomEvent('sime:cotizacion-simulada', { bubbles: true, detail: { plan: p && p.value ? p.getAttribute('data-nombre') : '' } }));
      return;
    }
    if (form.getAttribute('data-enviando') === '1') { e.preventDefault(); return; }
    form.setAttribute('data-enviando', '1');
    if (send) { send.setAttribute('aria-disabled', 'true'); send.setAttribute('aria-busy', 'true'); }
  });
  window.addEventListener('pageshow', function () {
    form.removeAttribute('data-enviando');
    if (send) { send.removeAttribute('aria-disabled'); send.removeAttribute('aria-busy'); }
  });
})();
