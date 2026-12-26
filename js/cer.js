(function () {
  var v = document.querySelector('[data-cer-video]');
  if (!v) return;
  var btn = document.querySelector('[data-cer-pause]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var paused = reduce.matches, visible = true;
  function sync() {
    if (!paused && visible) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    if (btn) {
      btn.setAttribute('aria-pressed', paused ? 'true' : 'false');
      btn.classList.toggle('is-paused', paused);
      btn.querySelector('.sr-only').textContent = paused ? 'Reproducir el video de fondo' : 'Pausar el video de fondo';
    }
  }
  if (btn) { btn.hidden = false; btn.addEventListener('click', function () { paused = !paused; sync(); }); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; sync(); }).observe(v);
  reduce.addEventListener('change', function (e) { paused = e.matches; sync(); });
  sync();
})();
