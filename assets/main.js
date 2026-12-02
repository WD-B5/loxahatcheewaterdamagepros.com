(function () {
  var b = document.querySelector('.burger');
  var m = document.getElementById('mobilemenu');
  if (!b || !m) return;
  function setOpen(open) {
    m.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
    b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  b.addEventListener('click', function () { setOpen(!m.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1020) setOpen(false); });
})();
