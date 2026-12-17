// Theme toggle shared with the portfolio (same 'color-scheme' key), and the
// docs sidebar toggle on small screens.
(function () {
  var root = document.documentElement;
  function current() {
    var set = root.getAttribute('data-color-scheme');
    if (set) return set;
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.theme-btn:not(.menu-btn)');
    if (btn) {
      var paint = function () { btn.setAttribute('data-mode', current()); };
      paint();
      btn.addEventListener('click', function () {
        var next = current() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-color-scheme', next);
        try { localStorage.setItem('color-scheme', next); } catch (e) {}
        paint();
      });
    }
    var menu = document.querySelector('.menu-btn');
    if (menu) {
      menu.addEventListener('click', function () {
        var open = document.body.classList.toggle('nav-open');
        menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.querySelectorAll('.sidebar a').forEach(function (a) {
        a.addEventListener('click', function () { document.body.classList.remove('nav-open'); });
      });
    }
    // Clips play only on screen, and never under Reduce Motion (the poster stays).
    var vids = document.querySelectorAll('video[autoplay]');
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    vids.forEach(function (v) { if (still) { v.removeAttribute('autoplay'); v.pause(); } });
    if (!still && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { if (e.target.preload === 'none') e.target.preload = 'auto'; e.target.play().catch(function () {}); }
          else e.target.pause();
        });
      }, { rootMargin: '200px' });
      vids.forEach(function (v) { io.observe(v); });
    }
  });
})();
