(function () {
  window.SIME_VISTA_PREVIA = true;
  function aviso() {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = 'Vista previa sin envío: en esta versión los formularios no envían ni guardan datos.';
    t.hidden = false;
    setTimeout(function () { t.hidden = true; }, 4000);
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-vista-previa-envio]'), function (b) {
    b.type = 'submit';
    b.removeAttribute('data-vista-previa-envio');
  });
  document.addEventListener('submit', function (e) {
    var f = e.target;
    e.preventDefault();
    if (f && f.hasAttribute && f.hasAttribute('data-cotizacion')) return; // la valida js/cotizar.js; nunca se envía
    e.stopImmediatePropagation();
    aviso();
  }, true);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  document.addEventListener('sime:cotizacion-simulada', function (e) {
    var form = e.target;
    if (!form || !form.parentNode) return;
    var ref = 'COT-000000-EJEMPL';
    var box = el('div', 'cq-form cq-recibida');
    box.setAttribute('role', 'status');
    box.setAttribute('data-simulacion', '');
    box.appendChild(el('p', 'cq-eyebrow', 'Simulación de la vista previa'));
    box.appendChild(el('p', 'cq-note', 'Así funciona en el sitio: tus datos viajan cifrados al sistema de SIME, quedan registrados con un número de referencia y se abre WhatsApp solo con ese número. En esta vista previa no se envió ni se guardó nada.'));
    box.appendChild(el('p', 'cq-aside-k', 'Número de referencia (ejemplo)'));
    box.appendChild(el('p', 'cq-aside-plan ref-code', ref));
    var acts = el('div', 'cq-actions');
    var b = el('span', 'btn btn-primary cq-send', 'Abrir WhatsApp');
    b.setAttribute('aria-disabled', 'true');
    acts.appendChild(b);
    acts.appendChild(el('p', 'cq-note', 'Botón desactivado en la vista previa. Mensaje que se enviaría: «¡Hola! Me gustaría recibir una cotización de SIME Medicina Prepaga. Referencia: ' + ref + '»'));
    box.appendChild(acts);
    var volver = el('button', 'btn btn-ghost', 'Volver al formulario');
    volver.type = 'button';
    volver.addEventListener('click', function () { box.remove(); form.hidden = false; form.querySelector('input, button').focus(); });
    box.appendChild(volver);
    form.hidden = true;
    form.parentNode.insertBefore(box, form.nextSibling);
    box.setAttribute('tabindex', '-1');
    box.focus();
  });
})();
