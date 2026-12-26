(function () {
  var links = [].slice.call(document.querySelectorAll('.lg-toc a'));
  var mob = document.querySelector('.lg-toc-m');
  if (mob) mob.addEventListener('click', function (e) { if (e.target.closest('a')) mob.open = false; });
  if (!links.length || !('IntersectionObserver' in window)) return;
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var id = (en.target.querySelector('h2') || {}).id;
      if (!map[id]) return;
      links.forEach(function (a) { a.removeAttribute('aria-current'); });
      map[id].setAttribute("aria-current", "location");
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('.lg-body section').forEach(function (s) { io.observe(s); });
})();
