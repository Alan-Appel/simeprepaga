/* Maqueta Inicio v2: portada con imagen por línea (el texto no cambia) y riel de líneas. */
(function () {
  var KV = {
    azul: { foto: 'azul.webp', logo: 'azul-logo.png', n: 'Azul', alt: 'Un hombre de barba canosa y camisa azul mira hacia adelante.' },
    vida: { foto: 'vida.webp', logo: 'vida-logo.png', n: 'Vida', alt: 'Una pareja abraza a su bebé.' },
    dorado: { foto: 'dorado.webp', logo: 'dorado-logo.png', n: 'Dorado', alt: 'Una pareja de adultos mayores, abrazados, sonríe.' },
    maternidad: { foto: 'maternidad.webp', logo: 'maternidad-logo.png', n: 'Maternidad', alt: 'Una mujer embarazada sonríe sentada.' },
    elite: { foto: 'elite.webp', logo: 'elite-logo.png', n: 'Elite', alt: 'Una pareja adulta sonríe abrazada.' }
  };
  var ORDER = ['azul', 'vida', 'dorado', 'maternidad', 'elite'];
  var kv = document.getElementById('kv'), pe = document.getElementById('kv-person'), bd = document.getElementById('kv-badge'), wd = document.getElementById('kv-word');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, timer = null, DUR = 6000;
  ORDER.forEach(function (k) { var im = new Image(); im.src = 'img/kv/' + KV[k].foto; });
  function tabs(k) { kv.querySelectorAll('.kv-tabs button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.go === k ? 'true' : 'false'); var i = b.querySelector('i'); i.style.animation = 'none'; i.offsetWidth; i.style.animation = ''; }); }
  function show(k, instant) {
    if (!KV[k]) return;
    var set = function () { kv.dataset.plan = k; pe.src = 'img/kv/' + KV[k].foto; pe.alt = KV[k].alt; bd.src = 'img/planes/' + KV[k].logo; bd.alt = 'Plan ' + KV[k].n; wd.textContent = KV[k].n; tabs(k); };
    if (instant) { set(); return; }
    kv.classList.add('is-out'); setTimeout(function () { set(); requestAnimationFrame(function () { kv.classList.remove('is-out'); }); }, 320);
  }
  function next() { var i = ORDER.indexOf(kv.dataset.plan); show(ORDER[(i + 1) % ORDER.length]); }
  function play() { if (reduce || location.search.indexOf('quieto') > -1) return; clearInterval(timer); timer = setInterval(function () { if (!kv.classList.contains('is-paused')) next(); }, DUR); }
  kv.style.setProperty('--kv-dur', DUR / 1000 + 's');
  kv.querySelectorAll('.kv-tabs button').forEach(function (b) { b.addEventListener('click', function () { show(b.dataset.go); play(); }); });
  kv.addEventListener('mouseenter', function () { kv.classList.add('is-paused'); });
  kv.addEventListener('mouseleave', function () { kv.classList.remove('is-paused'); });
  kv.addEventListener('pointermove', function (e) { var r = kv.getBoundingClientRect(); kv.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%'); kv.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%'); });
  var h0 = (location.hash || '').slice(1); show(KV[h0] ? h0 : 'azul', true); play();

  var L = [
    { n: 'Vida', v: 'Vida · Vida Plus', c: '#5B9BBD', s: '#EAF3F8', w: ['#2F6F92', '#A9D3E6'], foto: 'vida-foto.webp', logo: 'vida-logo.png' },
    { n: 'Dorado', v: 'Dorado · Dorado Plus', c: '#C4A867', s: '#FAF5EA', w: ['#8A6D2E', '#EBDDB9'], foto: 'dorado-foto.webp', logo: 'dorado-logo.png' },
    { n: 'Maternidad', v: 'Maternidad', c: '#A988DA', s: '#F6F0FD', w: ['#6E4BA6', '#DCC8F8'], foto: 'maternidad-foto.webp', logo: 'maternidad-logo.png' },
    { n: 'Azul', v: 'Plan Azul', c: '#223A79', s: '#E9EDF6', w: ['#223A79', '#57BC9F'], foto: 'azul-foto.webp', logo: 'azul-logo.png' },
    { n: 'Elite', v: 'Elite', c: '#798D5E', s: '#EFF2EA', w: ['#56683F', '#B9C8A2'], foto: 'elite-foto.webp', logo: 'elite-logo.png' },
    { n: 'Standard', v: 'Standard', c: '#8A93A6', s: '#F1F2F5', w: ['#4B5675', '#C9CED9'] }
  ];
  var rail = document.getElementById('i2-rail');
  if (rail) rail.innerHTML = L.map(function (l, i) {
    var wave = '<svg class="w" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="lw' + i + '" x1="0" x2="1"><stop offset="0" stop-color="' + l.w[0] + '"/><stop offset="1" stop-color="' + l.w[1] + '"/></linearGradient></defs><path d="M0 40V30C190 40 400 30 600 6V40Z" fill="url(#lw' + i + ')"/></svg>';
    var name = l.logo ? '<img class="l" src="img/planes/' + l.logo + '" alt="Plan ' + l.n + '">' : '<span class="t"><i>Plan</i>' + l.n + '</span>';
    return '<a class="i2-line" href="#" style="--c:' + l.c + ';--s:' + l.s + '"><span class="i2-line-art">' + (l.foto ? '<img class="p" src="img/planes/' + l.foto + '" alt="" loading="lazy">' : '') + wave + '</span><span class="i2-line-body">' + name + '<small>' + l.v + '</small><span class="more">Ver la línea →</span></span></a>';
  }).join('');
})();
document.querySelectorAll('[data-rail]').forEach(function (b) { b.addEventListener('click', function () { var r = document.getElementById('i2-rail'); r.scrollBy({ left: Number(b.dataset.rail) * r.clientWidth * 0.75, behavior: 'smooth' }); }); });
(function () {
  var D = { vida: ['Vida', 'Vida y Vida Plus: conocé los planes de la línea.'], elite: ['Elite', 'Conocé el plan y sus coberturas.'], azul: ['Azul', 'Conocé el plan y sus coberturas.'], dorado: ['Dorado', 'Dorado y Dorado Plus: conocé los planes de la línea.'], maternidad: ['Maternidad', 'Conocé el plan y sus coberturas.'] };
  var card = document.getElementById('i2-pick-card'), nm = document.getElementById('i2-pick-name'), sb = document.getElementById('i2-pick-sub');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.i2-tabs button'));
  function pick(k, focus) {
    tabs.forEach(function (b) { var on = b.dataset.line === k; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    card.classList.add('is-swap');
    setTimeout(function () { nm.innerHTML = '<span>Plan</span> ' + D[k][0]; sb.textContent = D[k][1]; card.href = 'planes--' + k + '.html'; card.classList.remove('is-swap'); }, 160);
  }
  tabs.forEach(function (b, i) {
    b.tabIndex = b.getAttribute('aria-selected') === 'true' ? 0 : -1;
    b.addEventListener('click', function () { pick(b.dataset.line); });
    b.addEventListener('keydown', function (e) { var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return; e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length].dataset.line, true); });
  });
})();

/* Contacto bajo la portada: la tarjeta baja al entrar en pantalla (sin animación con «reducir movimiento»). */
(function () {
  var c = document.querySelector('.i2-contact.is-top');
  if (!c || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  c.classList.add('will-drop');
  var io = new IntersectionObserver(function (es) {
    if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); setTimeout(function () { c.classList.add('is-in'); }, 350); }
  }, { threshold: 0.2 });
  io.observe(c);
})();
