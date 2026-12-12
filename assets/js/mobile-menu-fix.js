/* Keeps the mobile menu panel directly under the navbar (below the announcement bar too),
   so it never covers the logo / close button. */
(function () {
  var ham = document.getElementById('ham');
  var mob = document.getElementById('mobMenu');
  var nav = document.getElementById('navbar') || document.querySelector('nav');
  if (!ham || !mob || !nav) return;
  function place() {
    if (!mob.classList.contains('open')) return;
    mob.style.top = Math.max(0, Math.round(nav.getBoundingClientRect().bottom)) + 'px';
  }
  ham.addEventListener('click', function () { setTimeout(place, 0); });
  window.addEventListener('resize', place);
  window.addEventListener('orientationchange', place);
  // close menu automatically if the viewport grows to desktop width
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && mob.classList.contains('open')) {
      mob.classList.remove('open'); ham.classList.remove('open'); document.body.style.overflow = '';
    }
  });
})();
