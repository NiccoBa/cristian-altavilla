
(() => {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;
  const items = [...timeline.querySelectorAll('.timeline-item')];
  const filtros = [...document.querySelectorAll('[data-filtro]')];
  const todo = document.getElementById('toggle-all');
  const etiqueta = todo.querySelector('[data-toggle-all-label]');

  const actualizarEtiqueta = () => {
    etiqueta.textContent = items.every(item => item.querySelector('.accordion-item').dataset.open === 'true')
      ? T('Contraer todo', 'Collapse all') : T('Expandir todo', 'Expand all');
  };

  const abrir = (item, abierto) => {
    const acordeon = item.querySelector('.accordion-item');
    acordeon.dataset.open = String(abierto);
    acordeon.querySelector('[data-accordion-trigger]').setAttribute('aria-expanded', String(abierto));
    acordeon.querySelector('.accordion-panel').setAttribute('aria-hidden', String(!abierto));
  };

  const actualizarAcordeon = () => {
    actualizarEtiqueta();
    setTimeout(() => window.ScrollTrigger?.refresh(), 520);
  };

  for (const item of items) {
    item.querySelector('[data-accordion-trigger]').addEventListener('click', event => {
      abrir(item, event.currentTarget.getAttribute('aria-expanded') !== 'true');
      actualizarAcordeon();
    });
  }
  todo.addEventListener('click', () => {
    const abrirTodo = items.some(item => item.querySelector('.accordion-item').dataset.open !== 'true');
    items.forEach(item => abrir(item, abrirTodo));
    actualizarAcordeon();
  });

  const coincide = (item, filtro) => filtro === 'todo' || item.dataset.cat.split(' ').includes(filtro);
  const filtrar = filtro => {
    filtros.forEach(boton => boton.setAttribute('aria-pressed', String(boton.dataset.filtro === filtro)));
    const visibles = items.filter(item => {
      const visible = coincide(item, filtro);
      item.hidden = !visible;
      return visible;
    });
    if (window.gsap && !reduceMotion && visibles.length) {
      const tarjetas = visibles.map(item => item.querySelector('.accordion-item'));
      window.gsap.fromTo(tarjetas, { opacity: 0.45, scale: 0.97 }, {
        opacity: 1,
        scale: 1,
        duration: 0.34,
        stagger: 0.035,
        ease: 'power2.out',
        overwrite: 'auto',
        clearProps: 'transform,opacity',
      });
    }
    window.ScrollTrigger?.refresh();
  };
  for (const boton of filtros) {
    boton.querySelector('.filtro-n').textContent = items.filter(item => coincide(item, boton.dataset.filtro)).length;
    boton.addEventListener('click', () => filtrar(boton.dataset.filtro));
  }

  alCambiarIdioma.push(actualizarEtiqueta);
  document.querySelector('[data-print]').addEventListener('click', () => window.print());
})();
