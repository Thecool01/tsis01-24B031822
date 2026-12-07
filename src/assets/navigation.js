// Native fragment URLs remain the no-script fallback. No persistent UI state.
export function initNavigation() {
  initSubjectControls();
  const header = document.querySelector('.site-header');
  const menu = document.querySelector('[data-testid="menu"]');
  const nav = document.querySelector('#primary-navigation');
  const sections = [...document.querySelectorAll('main > section')];
  const mobile = matchMedia('(max-width: 1199px)');
  let open = false;
  let lastDestination = null;
  function measureHeader() {
    document.documentElement.style.setProperty('--header-offset', `${Math.ceil(header.getBoundingClientRect().height) + 24}px`);
  }
  function setOpen(value, returnFocus = false) {
    open = value && mobile.matches;
    menu.setAttribute('aria-expanded', String(open));
    menu.hidden = !mobile.matches;
    nav.hidden = mobile.matches && !open;
    measureHeader();
    if (returnFocus && !menu.hidden) menu.focus({ preventScroll: true });
  }
  menu.addEventListener('click', () => setOpen(!open));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) { setOpen(false, true); event.preventDefault(); }
  });
  mobile.addEventListener('change', () => setOpen(false));
  new ResizeObserver(measureHeader).observe(header);
  for (const anchor of document.querySelectorAll('a[href^="#"]')) {
    anchor.addEventListener('click', event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(anchor.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      setOpen(false);
      history.pushState(null, '', anchor.hash);
      if (sections.includes(target)) lastDestination = target.id;
      requestAnimationFrame(() => {
        const focus = target.querySelector('h1, h2') || target;
        focus.focus({ preventScroll: true });
        target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
      });
    });
  }
  function captureSection() {
    scrollTo({ top: scrollY, left: scrollX, behavior: 'instant' });
    const line = header.getBoundingClientRect().bottom + 28;
    const visible = sections.filter(s => { const r = s.getBoundingClientRect(); return r.bottom > line && r.top < innerHeight; });
    const focused = document.activeElement.closest('main > section');
    const preferred = visible.find(s => s.id === lastDestination && s.getBoundingClientRect().top <= line);
    const section = visible.includes(focused) ? focused : preferred || visible.find(s => s.getBoundingClientRect().top <= line) || visible[0] || sections[0];
    return { id: section.id, offset: -section.getBoundingClientRect().top };
  }
  function restoreSection(state) {
    const section = document.getElementById(state.id);
    if (!section) return;
    const offset = Math.min(state.offset, Math.max(0, section.offsetHeight - 80));
    scrollTo({ top: Math.max(0, scrollY + section.getBoundingClientRect().top + offset), behavior: 'instant' });
  }
  header.setAttribute('data-sticky', '');
  setOpen(false);
  return { captureSection, restoreSection };
}

// Native details retain their state across safe locale text updates; no storage.
function initSubjectControls() {
  const categories = [...document.querySelectorAll('details[data-category]')];
  const actions = document.querySelector('.subject-actions');
  const expand = document.querySelector('[data-subject-action="expand"]');
  const collapse = document.querySelector('[data-subject-action="collapse"]');
  function sync() {
    expand.disabled = categories.every(category => category.open);
    collapse.disabled = categories.every(category => !category.open);
  }
  expand.addEventListener('click', () => { categories.forEach(category => { category.open = true; }); sync(); });
  collapse.addEventListener('click', () => { categories.forEach(category => { category.open = false; }); sync(); });
  categories.forEach(category => category.addEventListener('toggle', sync));
  sync();
  actions.hidden = false;
}
