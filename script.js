const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function syncMenu() { navigation.inert = window.innerWidth <= 900 && !navigation.classList.contains('open'); }
function closeMenu() { navigation.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); syncMenu(); }
toggle.addEventListener('click', () => { const open = navigation.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); syncMenu(); });
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) { closeMenu(); toggle.focus(); } });
window.matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
syncMenu();
const copy = {
  "en": {
    "skip": "Skip to main content",
    "menu": "Menu",
    "home": "Home",
    "retreats": "Retreats & Events",
    "private": "Private Experiences",
    "about": "About",
    "contact": "Let's connect",
    "footer": "Wellness with purpose. Community, education and nature in Puerto Rico.",
    "terms": "Terms & Conditions",
    "privacy": "Privacy Policy",
    "accessibility": "Accessibility Statement"
  },
  "es": {
    "skip": "Saltar al contenido principal",
    "menu": "Menú",
    "home": "Inicio",
    "retreats": "Retiros y eventos",
    "private": "Experiencias privadas",
    "about": "Nosotros",
    "contact": "Conversemos",
    "footer": "Bienestar con propósito. Comunidad, educación y naturaleza en Puerto Rico.",
    "terms": "Términos y condiciones",
    "privacy": "Política de privacidad",
    "accessibility": "Declaración de accesibilidad"
  }
};
function setLanguage(next) {
  if (!copy[next]) return;
  document.documentElement.lang = next;
  document.querySelectorAll('[data-formats-anchor]').forEach(el => { if (el.dataset.formatsAnchor !== next) el.removeAttribute('id'); });
  document.querySelectorAll('[data-formats-anchor]').forEach(el => { if (el.dataset.formatsAnchor === next) el.id = 'formatos'; });
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = copy[next][element.dataset.i18n]; });
  document.querySelectorAll('[data-content-language]').forEach(element => { element.hidden = element.dataset.contentLanguage !== next; });
  document.querySelectorAll('img[data-alt-en]').forEach(img => { if (!img.hasAttribute('data-alt-es')) img.dataset.altEs = img.alt; img.alt = next === 'en' ? img.dataset.altEn : img.dataset.altEs; });
  document.querySelectorAll('[data-language]').forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.language === next)); });
  navigation.setAttribute('aria-label', next === 'es' ? 'Navegación principal' : 'Main navigation');
  const pageTitle = next === 'es' ? document.body.dataset.titleEs : document.body.dataset.titleEn;
  document.title = `${pageTitle || 'Respiro y Renuevo'} | Respiro y Renuevo`;
  try { localStorage.setItem('respiro-language-v2', next); } catch { /* Switching works without storage. */ }
}
document.querySelectorAll('[data-language]').forEach(button => { button.addEventListener('click', () => setLanguage(button.dataset.language)); });
try { const saved = localStorage.getItem('respiro-language-v2'); setLanguage(copy[saved] ? saved : 'es'); } catch { setLanguage('es'); }
// Animate on entry without hiding content if JavaScript or observation is unavailable.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const entered = new WeakSet();
const activeEntrances = new Set();
if ('IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const entrances = new IntersectionObserver(entries => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting || entered.has(target)) return;
      entered.add(target);
      entrances.unobserve(target);
      if (reducedMotion.matches) return;
      const siblings = Array.from(target.parentElement.children);
      const delay = target.classList.contains('detail-panel') ? (siblings.indexOf(target) % 2) * 70 : 0;
      const animation = target.animate(
        [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 550, delay, easing: 'cubic-bezier(.22,1,.36,1)' }
      );
      activeEntrances.add(animation);
      animation.finished.catch(() => {}).finally(() => activeEntrances.delete(animation));
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.section-intro, .detail-panel, .story-section, .section-cta, .contact-intro, .footer-brand').forEach(element => entrances.observe(element));
}
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) activeEntrances.forEach(animation => animation.cancel());
});
document.addEventListener('focusin', event => {
  activeEntrances.forEach(animation => { if (animation.effect.target.contains(event.target)) animation.finish(); });
});
const header = document.querySelector('.site-header');
let scrollFramePending = false;
function updateHeader() { header.classList.toggle('is-scrolled', window.scrollY > 16); scrollFramePending = false; }
window.addEventListener('scroll', () => {
  if (!scrollFramePending) { scrollFramePending = true; requestAnimationFrame(updateHeader); }
}, { passive: true });
updateHeader();
