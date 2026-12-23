/* Optional page chapters. Scrolling updates the marker; only the reader navigates. */
(() => {
  'use strict';
  const nav = document.querySelector('[data-reading-nav]');
  if (!nav || nav.dataset.readingReady === 'true') return;
  const sections = Array.from(document.querySelectorAll('[data-reading-label][id]'))
    .filter((section, index, all) => section.id && section.dataset.readingLabel.trim()
      && all.findIndex(other => other.id === section.id) === index);
  if (sections.length < 2) return;

  let frame = 0;
  let current = -1;
  let stopped = false;
  let headerObserver;
  const removers = [];
  const root = document.documentElement;
  const header = document.querySelector('.ol-header');
  const headerRow = header?.querySelector('.ol-nav-shell');
  const labels = sections.map(section => section.dataset.readingLabel.trim());
  const make = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };
  const listen = (element, name, handler, options) => {
    element.addEventListener(name, handler, options);
    removers.push(() => element.removeEventListener(name, handler, options));
  };
  const hrefFor = index => '#' + encodeURIComponent(sections[index].id);

  try {
    const inner = make('div', 'reading-nav-inner');
    const links = make('div', 'reading-nav-links');
    const anchors = sections.map((section, index) => {
      const link = make('a', 'reading-nav-link', labels[index]);
      link.setAttribute('href', hrefFor(index));
      links.append(link);
      return link;
    });
    const label = make('label', 'reading-nav-choice');
    const labelText = make('span', 'reading-nav-sr', 'Choose a section');
    const select = make('select', 'reading-nav-select');
    sections.forEach((section, index) => {
      const option = make('option', '', labels[index]);
      option.value = String(index);
      select.append(option);
    });
    label.append(labelText, select);
    const next = make('a', 'reading-nav-next');
    const nextPrefix = make('span', 'reading-nav-next-prefix', 'Next: ');
    const nextLabel = make('span', 'reading-nav-next-label');
    const nextArrow = make('span', 'reading-nav-next-arrow', '↓');
    nextArrow.setAttribute('aria-hidden', 'true');
    next.append(nextPrefix, nextLabel, nextArrow);
    inner.append(links, label, next);
    nav.replaceChildren(inner);

    const measure = () => {
      // The mobile menu expands inside the header. Its height must not become
      // anchor clearance: a link closes it before the next resize callback.
      const headerBorders = header ? Math.max(0, header.offsetHeight - header.clientHeight) : 0;
      const headerHeight = Math.max(0, Math.ceil(headerRow
        ? headerRow.getBoundingClientRect().height + headerBorders
        : header?.getBoundingClientRect().height || 0));
      const navHeight = Math.max(0, Math.ceil(nav.getBoundingClientRect().height));
      root.style.setProperty('--reading-nav-header-height', `${headerHeight}px`);
      root.style.setProperty('--reading-nav-height', `${navHeight}px`);
      return headerHeight + navHeight;
    };
    const setCurrent = index => {
      if (index === current) return;
      current = index;
      nav.dataset.readingCurrent = sections[index].id;
      anchors.forEach((anchor, i) => {
        if (i === index) anchor.setAttribute('aria-current', 'location');
        else anchor.removeAttribute('aria-current');
      });
      select.value = String(index);
      const following = index + 1;
      next.hidden = following === sections.length;
      if (!next.hidden) {
        next.setAttribute('href', hrefFor(following));
        next.setAttribute('aria-label', `Next section: ${labels[following]}`);
        nextLabel.textContent = labels[following];
      } else {
        next.removeAttribute('href');
        next.removeAttribute('aria-label');
        nextLabel.textContent = '';
      }
    };
    const update = () => {
      frame = 0;
      if (stopped) return;
      const cutoff = measure() + 36;
      let index = 0;
      sections.forEach((section, i) => {
        if (section.getClientRects().length && section.getBoundingClientRect().top <= cutoff) index = i;
      });
      setCurrent(index);
    };
    const schedule = () => {
      if (!stopped && !frame) frame = requestAnimationFrame(update);
    };
    listen(select, 'change', () => {
      const index = Number(select.value);
      if (!Number.isInteger(index) || index < 0 || index >= sections.length) return;
      // A fragment change retains normal browser history, anchor scrolling and Back.
      window.location.hash = hrefFor(index);
      schedule();
    });
    listen(window, 'scroll', schedule, {passive: true});
    listen(window, 'resize', schedule, {passive: true});
    listen(window, 'hashchange', schedule);
    listen(window, 'pageshow', schedule);
    listen(document, 'toggle', schedule, true);
    listen(window, 'pagehide', event => {
      if (event.persisted) return;
      stopped = true;
      if (frame) cancelAnimationFrame(frame);
      headerObserver?.disconnect();
      removers.forEach(remove => remove());
    });
    if (typeof ResizeObserver === 'function') {
      headerObserver = new ResizeObserver(schedule);
      if (header) headerObserver.observe(header);
      if (headerRow) headerObserver.observe(headerRow);
      headerObserver.observe(nav);
    }
    nav.dataset.readingReady = 'true';
    root.classList.add('has-reading-nav');
    update();
  } catch {
    // Navigation is optional. Leave every section and its existing links usable.
    stopped = true;
    if (frame) cancelAnimationFrame(frame);
    headerObserver?.disconnect();
    removers.forEach(remove => remove());
    nav.replaceChildren();
    delete nav.dataset.readingReady;
    root.classList.remove('has-reading-nav');
  }
})();
