/* Campaña flotante de SIME. Aparece a los 5 s; la portada se pide recién al aparecer y el video solo al reproducir.
   Cerrada, no vuelve durante la sesión (sessionStorage). Sin audio hasta que la persona reproduce. */
(function () {
  var box = document.querySelector('[data-camp]');
  if (!box) return;
  var id = box.getAttribute('data-camp');
  var KEY = 'sime-campania-cerrada:' + id;
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  var dlg = document.getElementById('camp-dlg-' + id);
  var video = dlg && dlg.querySelector('video');
  var DELAY = 5000;

  function show() {
    box.hidden = false;
    // Solo la imagen de la versión visible (tarjeta en escritorio, mini en celular).
    box.querySelectorAll('img[data-src]').forEach(function (img) {
      if (img.offsetParent === null && getComputedStyle(img).position !== 'fixed') return;
      img.src = img.getAttribute('data-src'); img.removeAttribute('data-src');
    });
    requestAnimationFrame(function () { requestAnimationFrame(function () { box.classList.add('is-in'); }); });
  }
  function close() {
    try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    box.classList.remove('is-in');
    box.classList.add('is-out');
    setTimeout(function () { box.hidden = true; }, 320);
  }
  function play() {
    if (!dlg || !video) return;
    if (video.hasAttribute('data-src')) { video.src = video.getAttribute('data-src'); video.removeAttribute('data-src'); }
    video.muted = false;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    var p = video.play(); if (p && p.catch) p.catch(function () {});
  }
  function stop() { if (video) video.pause(); }

  box.querySelectorAll('[data-camp-play]').forEach(function (b) { b.addEventListener('click', play); });
  box.querySelector('[data-camp-close]').addEventListener('click', close);
  if (dlg) {
    dlg.querySelector('[data-camp-dlg-close]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', stop);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }

  var start = function () { setTimeout(show, DELAY); };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
