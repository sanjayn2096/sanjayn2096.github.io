// Opens one project at a time in "My Work" as the page scrolls.
// The section stays pinned at a fixed height, so nothing below it jumps.
(() => {
  const work = document.getElementById('work');
  const stage = work.querySelector('.stage');
  const items = [...work.querySelectorAll('.proj')].map(el => ({
    el, title: el.querySelector('.big'), panel: el.querySelector('.panel'), body: el.querySelector('.panel > .in')
  }));
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let live = false, active = -1, shut = false, printing = false, frame = 0;

  // Height of the screen with the phone's address bar showing. It stays the same when the bar hides.
  const probe = document.createElement('div');
  probe.style.cssText = 'position:absolute;top:0;width:0;height:100svh;visibility:hidden';
  document.body.append(probe);

  const top = () => work.getBoundingClientRect().top + scrollY;
  const goTo = i => scrollTo({ top: top() + items[i].start + 2, behavior: 'smooth' });

  // Marks the current project open, or closed if the visitor closed it by hand.
  // Scrolling on to another project opens that one as usual.
  function show(closed) {
    shut = closed;
    items.forEach((it, i) => {
      const open = i === active && !shut;
      it.el.classList.toggle('open', open);
      it.title.firstChild.setAttribute('aria-expanded', open);
    });
  }

  function setLive(on) {
    if (on === live) return;
    live = on;
    active = -1;
    work.classList.toggle('live', on);
    items.forEach((it, i) => {
      const name = it.title.textContent;
      it.title.textContent = name;
      it.el.classList.remove('open');
      it.body.style.transform = '';
      if (!on) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.onclick = () => { if (i === active) show(!shut); else goTo(i); };
      it.title.replaceChildren(button);
    });
    if (!on) work.style.height = '';
  }

  function measure() {
    setLive(!still.matches && !printing && (probe.offsetHeight || innerHeight) >= 500);
    if (!live) return;
    const view = stage.clientHeight;
    const used = 40 + stage.firstElementChild.offsetHeight +
      items.reduce((sum, it) => sum + it.title.offsetHeight + 1, 0);
    const room = Math.max(200, view - used);
    work.style.setProperty('--room', room + 'px');
    work.style.setProperty('--fit', Math.min(1, Math.max(.7, (room - 48) / 600)).toFixed(3));
    const pause = view * .6;
    let at = 0;
    for (const it of items) {
      it.extra = Math.max(0, it.body.offsetHeight - room);
      it.lead = pause * .4;
      it.start = at;
      at += pause + it.extra;
    }
    work.style.height = view + at + 'px';
    update();
  }

  function update() {
    frame = 0;
    if (!live) return;
    const y = scrollY - top();
    let now = 0;
    items.forEach((it, i) => { if (y >= it.start) now = i; });
    if (now !== active) {
      active = now;
      show(false);
    }
    // A project taller than the screen moves with the scroll until all of it has been seen.
    const it = items[now];
    it.body.style.transform = `translateY(${-Math.min(it.extra, Math.max(0, y - it.start - it.lead))}px)`;
  }

  addEventListener('scroll', () => { frame ||= requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', measure);
  still.addEventListener('change', measure);
  addEventListener('beforeprint', () => { printing = true; measure(); });
  addEventListener('afterprint', () => { printing = false; measure(); });
  // Keyboard focus inside a project opens it and brings the focused link fully into view.
  items.forEach(it => it.panel.addEventListener('focusin', e => {
    if (!live) return;
    if (it === items[active] && shut) show(false);
    const end = e.target.getBoundingClientRect().bottom - it.body.getBoundingClientRect().top + 24;
    const room = parseFloat(work.style.getPropertyValue('--room'));
    const shift = Math.min(it.extra, Math.max(0, end - room));
    scrollTo({ top: top() + it.start + (shift ? it.lead + shift : 2), behavior: 'smooth' });
  }));
  measure();
  document.fonts?.ready.then(measure);
  addEventListener('load', () => {
    measure();
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  });
})();
