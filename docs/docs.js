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
  if (sections.length && links.length) {
    var header = document.querySelector('.ol-header') || document.querySelector('.top');
    var headerRow = header && header.querySelector('.ol-nav-shell');
    var readingNav = document.querySelector('[data-reading-nav]');
    var frame = 0;
    var stopped = false;
    var currentId = '';
    var observer;
    var removers = [];
    var listen = function (target, name, handler, options) {
      target.addEventListener(name, handler, options);
      removers.push(function () { target.removeEventListener(name, handler, options); });
    };
    var update = function () {
      frame = 0;
      if (stopped) return;
      // Match the shared chapter strip: a heading becomes current just below
      // the stable header row and any visible mobile reading bar. Two chapters
      // can intersect the viewport; the first visible chapter need not be current.
      var borders = header ? Math.max(0, header.offsetHeight - header.clientHeight) : 0;
      var headerHeight = headerRow ? headerRow.getBoundingClientRect().height + borders
        : header ? header.getBoundingClientRect().height : 0;
      var navHeight = readingNav ? readingNav.getBoundingClientRect().height : 0;
      var cutoff = Math.ceil(headerHeight) + Math.ceil(navHeight) + 36;
      var current = sections[0];
      sections.forEach(function (section) {
        if (section.getClientRects().length && section.getBoundingClientRect().top <= cutoff) current = section;
      });
      if (current.id === currentId) return;
      currentId = current.id;
      links.forEach(function (link) {
        if (link.getAttribute('href') === '#' + currentId) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    var schedule = function () {
      if (!stopped && !frame) frame = requestAnimationFrame(update);
    };
    listen(window, 'scroll', schedule, {passive: true});
    listen(window, 'resize', schedule, {passive: true});
    listen(window, 'hashchange', schedule);
    listen(window, 'pageshow', schedule);
    listen(document, 'focusin', schedule);
    listen(document, 'toggle', schedule, true);
    listen(document, 'load', schedule, true);
    listen(window, 'pagehide', function (event) {
      if (event.persisted) return;
      stopped = true;
      if (frame) cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
      removers.forEach(function (remove) { remove(); });
    });
    if (typeof ResizeObserver === 'function') {
      observer = new ResizeObserver(schedule);
      if (header) observer.observe(header);
      if (headerRow) observer.observe(headerRow);
      if (readingNav) observer.observe(readingNav);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule, function () {});
    update();
  }
})();
