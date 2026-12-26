(function () {
  var a = document.querySelector('[data-wa-referencia][data-abrir]');
  var t = document.getElementById('result-title');
  if (t) t.focus();
  if (!a) return;
  setTimeout(function () { location.href = a.href; }, 1200);
})();
