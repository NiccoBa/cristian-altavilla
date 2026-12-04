const alCambiarIdioma = [];
const T = (es, en) => document.documentElement.lang === 'en' ? en : es;

(() => {
  let idioma = navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
  try {
    const guardado = localStorage.getItem('idioma');
    if (guardado === 'en' || guardado === 'es') idioma = guardado;
  } catch {}
  document.documentElement.lang = idioma;

  document.addEventListener('DOMContentLoaded', () => {
    const botones = [...document.querySelectorAll('[data-idioma]')];
    const titulo = document.querySelector('title');
    const tituloEs = titulo.textContent;
    const aplicarIdioma = () => {
      document.documentElement.lang = idioma;
      for (const el of document.querySelectorAll('[data-en]')) {
        el.dataset.es ??= el.textContent;
        el.textContent = T(el.dataset.es, el.dataset.en);
      }
      for (const [attr, key] of [['aria-label', 'Label'], ['alt', 'Alt']]) {
        for (const el of document.querySelectorAll('[data-en-' + key.toLowerCase() + ']')) {
          el.dataset['es' + key] ??= el.getAttribute(attr);
          el.setAttribute(attr, T(el.dataset['es' + key], el.dataset['en' + key]));
        }
      }
      for (const boton of botones) {
        boton.setAttribute('aria-checked', String(idioma === 'en'));
      }
      document.title = T(tituloEs, titulo.dataset.titleEn);
      alCambiarIdioma.forEach(fn => fn());
      window.ScrollTrigger?.refresh();
    };

    for (const boton of botones) {
      boton.addEventListener('click', () => {
        idioma = T('en', 'es');
        try { localStorage.setItem('idioma', idioma); } catch {}
        aplicarIdioma();
      });
    }
    aplicarIdioma();
  });
})();
