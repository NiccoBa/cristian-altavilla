(() => {
  const nav = document.getElementById('site-nav');
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const progreso = document.getElementById('progreso');
  let cuadro = 0;

  const actualizar = () => {
    cuadro = 0;
    nav.classList.toggle('is-scrolled', scrollY > 12);
    const max = document.documentElement.scrollHeight - innerHeight;
    progreso.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')';
  };
  addEventListener('scroll', () => { if (!cuadro) cuadro = requestAnimationFrame(actualizar); }, { passive: true });
  addEventListener('resize', actualizar);
  actualizar();

  const etiquetaMenu = () => toggle.setAttribute('aria-label', menu.hidden
    ? T('Abrir menú', 'Open menu')
    : T('Cerrar menú', 'Close menu'));
  const abrirMenu = abierto => {
    menu.hidden = !abierto;
    toggle.setAttribute('aria-expanded', String(abierto));
    etiquetaMenu();
    mostrarBarra();
  };
  toggle.addEventListener('click', () => abrirMenu(menu.hidden));
  menu.addEventListener('click', ev => {
    if (ev.target.closest('a')) abrirMenu(false);
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && !menu.hidden) {
      abrirMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(min-width: 1280px)').addEventListener('change', () => abrirMenu(false));
  alCambiarIdioma.push(etiquetaMenu, actualizar);

  const barra = document.getElementById('barra-movil');
  const portada = document.querySelector('#perfil, main h1');
  const pie = document.getElementById('contacto');
  let enPortada = Boolean(portada);
  let enPie = false;
  const mostrarBarra = () => {
    const visible = menu.hidden && !enPortada && !enPie;
    barra.dataset.visible = String(visible);
    barra.inert = !visible;
  };
  if (portada) new IntersectionObserver(([entrada]) => {
    enPortada = entrada.isIntersecting;
    mostrarBarra();
  }, { rootMargin: '0px 0px -40% 0px' }).observe(portada);
  new IntersectionObserver(([entrada]) => {
    enPie = entrada.isIntersecting;
    mostrarBarra();
  }, { threshold: 0.05 }).observe(pie);

  // Las anclas de consultoría se generan con los datos después de parsear el HTML.
  document.addEventListener('DOMContentLoaded', () => {
    const hash = location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView();
  });
})();
