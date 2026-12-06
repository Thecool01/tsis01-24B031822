import { initNavigation } from './navigation.js?v=t5-20261207';
const navigation = initNavigation();
// A failed locale module must not remove the complete static English page or anchor navigation.
import('./localization.js?v=t5-20261207').then(module => module.initLocalization(navigation)).catch(() => {
  const status = document.getElementById('language-status');
  status.classList.remove('sr-only');
  status.classList.add('noscript-note');
  status.textContent = 'Language switching is unavailable. The complete English portfolio and section links remain available.';
});

// Progressive motion never hides content and never changes native disclosure semantics.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const activeReveals = new Set();
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motionPreference.matches || !entry.target.animate) continue;
      const animation = entry.target.animate(
        [{ opacity: .7, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 360, easing: 'ease-out' }
      );
      activeReveals.add(animation);
      animation.finished.catch(() => {}).finally(() => activeReveals.delete(animation));
    }
  }, { threshold: .08 });
  document.querySelectorAll('.card').forEach(card => observer.observe(card));
  motionPreference.addEventListener('change', event => {
    if (event.matches) { activeReveals.forEach(animation => animation.cancel()); activeReveals.clear(); }
  });
}
