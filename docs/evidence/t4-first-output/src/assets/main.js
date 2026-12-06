import { initNavigation } from './navigation.js';
const navigation = initNavigation();
// A failed locale module must not remove the complete static English page or anchor navigation.
import('./localization.js').then(module => module.initLocalization(navigation)).catch(() => {
  const status = document.getElementById('language-status');
  status.classList.remove('sr-only');
  status.classList.add('noscript-note');
  status.textContent = 'Language switching is unavailable. The complete English portfolio and section links remain available.';
});
