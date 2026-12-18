(function () {
  'use strict';
  var root = document.documentElement;
  var themeButton = document.querySelector('.theme-btn');
  if (themeButton) {
    var updateLabel = function () {
      themeButton.setAttribute('aria-label', root.getAttribute('data-theme') === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    };
    themeButton.addEventListener('click', function () {
      var light = root.getAttribute('data-theme') !== 'light';
      if (light) root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
      try { localStorage.setItem('ontaloop-theme', light ? 'light' : 'dark'); } catch (error) { /* Storage may be unavailable. */ }
      updateLabel();
    });
    updateLabel();
  }
  var menuButton = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (menuButton && nav) {
    var closeMenu = function () { nav.classList.remove('is-open'); menuButton.setAttribute('aria-expanded', 'false'); };
    menuButton.addEventListener('click', function () {
      menuButton.setAttribute('aria-expanded', String(nav.classList.toggle('is-open')));
    });
    nav.addEventListener('click', function (event) { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
    });
  }
  var sections = Array.from(document.querySelectorAll('.doc-section'));
  var links = Array.from(document.querySelectorAll('.toc-links a'));
  if (sections.length && 'IntersectionObserver' in window) {
    var visible = new Set();
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { if (entry.isIntersecting) visible.add(entry.target.id); else visible.delete(entry.target.id); });
      var current = sections.find(function (section) { return visible.has(section.id); });
      if (!current) return;
      links.forEach(function (link) {
        if (link.getAttribute('href') === '#' + current.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-90px 0px -45% 0px', threshold: 0 });
    sections.forEach(function (section) { observer.observe(section); });
  }
})();
