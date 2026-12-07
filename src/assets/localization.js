import { translations } from '../content/translations.js?v=t6-20261207';
const locales = ['kk', 'ru', 'en'];
function flatten(value, prefix = '', result = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid locale object');
  for (const [key, child] of Object.entries(value)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (typeof child === 'string' && child.trim()) result[path] = child;
    else if (child && typeof child === 'object') flatten(child, path, result);
    else throw new Error(`Missing locale string: ${path}`);
  }
  return result;
}
export function initLocalization(navigation) {
  const buttons = [...document.querySelectorAll('[data-locale]')];
  const status = document.getElementById('language-status');
  const description = document.querySelector('meta[name="description"]');
  const textTargets = [...document.querySelectorAll('[data-i18n]')];
  const labelTargets = [...document.querySelectorAll('[data-i18n-aria]')];
  const altTargets = [...document.querySelectorAll('[data-i18n-alt]')];
  let locale = 'en';
  let current = flatten(translations.en);
  const schema = Object.keys(current).sort();
  function bundleFor(requested) {
    if (!locales.includes(requested)) throw new Error('Unsupported locale');
    const bundle = flatten(translations[requested]);
    for (const key of ['meta.page-title', 'meta.page-description', 'status.success', 'status.unavailable']) {
      if (!bundle[key]) throw new Error(`Missing metadata/status: ${key}`);
    }
    if (JSON.stringify(Object.keys(bundle).sort()) !== JSON.stringify(schema)) throw new Error('Incomplete locale');
    for (const el of textTargets) if (!bundle[el.dataset.i18n]) throw new Error('Missing visible text');
    for (const el of labelTargets) if (!bundle[el.dataset.i18nAria]) throw new Error('Missing control label');
    for (const el of altTargets) if (!bundle[el.dataset.i18nAlt]) throw new Error('Missing image alternative');
    return bundle;
  }
  function changeLocale(requested) {
    const section = navigation.captureSection();
    const focus = document.activeElement;
    const previous = { locale, current, title: document.title, description: description.content,
      texts: textTargets.map(el => el.textContent), labels: labelTargets.map(el => el.getAttribute('aria-label')), alts: altTargets.map(el => el.alt) };
    try {
      const bundle = bundleFor(requested);
      // Validate first; strings update only fixed text, accessible attributes and metadata.
      textTargets.forEach(el => { el.textContent = bundle[el.dataset.i18n]; });
      labelTargets.forEach(el => { el.setAttribute('aria-label', bundle[el.dataset.i18nAria]); });
      altTargets.forEach(el => { el.alt = bundle[el.dataset.i18nAlt]; });
      document.documentElement.lang = requested;
      document.title = bundle['meta.page-title'];
      description.content = bundle['meta.page-description'];
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.locale === requested)));
      locale = requested; current = bundle;
      navigation.restoreSection(section);
      focus.focus({ preventScroll: true });
      status.textContent = bundle['status.success'];
      return true;
    } catch {
      textTargets.forEach((el, i) => { el.textContent = previous.texts[i]; });
      labelTargets.forEach((el, i) => { el.setAttribute('aria-label', previous.labels[i]); });
      altTargets.forEach((el, i) => { el.alt = previous.alts[i]; });
      locale = previous.locale; current = previous.current;
      document.documentElement.lang = locale; document.title = previous.title; description.content = previous.description;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.locale === locale)));
      navigation.restoreSection(section); focus.focus({ preventScroll: true });
      status.textContent = current['status.unavailable'];
      return false;
    }
  }
  bundleFor('en');
  buttons.forEach(button => {
    button.disabled = false;
    button.addEventListener('click', () => changeLocale(button.dataset.locale));
  });
}
