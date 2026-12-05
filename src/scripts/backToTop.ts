const SHOW_AFTER_PX = 300;

export function initBackToTop() {
  const button = document.getElementById('backToTop');
  if (!button) return;

  const update = () => {
    const show = window.scrollY > SHOW_AFTER_PX;
    button.classList.toggle('opacity-0', !show);
    button.classList.toggle('pointer-events-none', !show);
    button.classList.toggle('opacity-100', show);
    // Oculto = fuera del orden de tabulación y de los lectores de pantalla.
    button.tabIndex = show ? 0 : -1;
    button.setAttribute('aria-hidden', String(!show));
  };

  window.addEventListener('scroll', update, { passive: true });
  button.addEventListener('click', () => {
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });
  update();
}
