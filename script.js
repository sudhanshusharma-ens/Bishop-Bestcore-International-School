(function () {
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('nav-links');
  var items = menu.querySelectorAll(':scope > li');
  var isMobile = function () { return window.innerWidth <= 768; };

  function closeMenu() {
    menu.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    items.forEach(function (li) { li.classList.remove('open'); });
  }

  // Hamburger toggle
  toggle.addEventListener('click', function () {
    var open = menu.classList.toggle('active');
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Mobile dropdown
  items.forEach(function (li) {
    var link = li.querySelector(':scope > a');
    if (!li.querySelector('.dropdown')) return;
    link.addEventListener('click', function (e) {
      if (!isMobile()) return;
      e.preventDefault();
      var wasOpen = li.classList.contains('open');
      items.forEach(function (other) { other.classList.remove('open'); });
      if (!wasOpen) li.classList.add('open');
    });
  });

  // Close on outside click / Escape / resize
  document.addEventListener('click', function (e) {
    if (isMobile() && !e.target.closest('.main-nav')) closeMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', function () {
    if (!isMobile()) closeMenu();
  });
})();