(() => {
  const lista = document.querySelector('.publicaciones-switch');
  const pestanas = [...lista.querySelectorAll('[role="tab"]')];
  const paneles = pestanas.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  const seleccionar = (indice, actualizarUrl = false) => {
    pestanas.forEach((tab, i) => {
      const activa = i === indice;
      tab.setAttribute('aria-selected', String(activa));
      tab.tabIndex = activa ? 0 : -1;
      paneles[i].hidden = !activa;
    });
    const id = paneles[indice].id;
    lista.dataset.activa = id;
    if (actualizarUrl) history.replaceState(history.state, '', '#' + id);
    window.ScrollTrigger?.refresh();
  };

  const alias = { prensa: 'notas', publicaciones: 'articulos' };
  const leerHash = () => {
    const id = location.hash.slice(1);
    return paneles.findIndex(panel => panel.id === (alias[id] ?? id));
  };

  seleccionar(Math.max(0, leerHash()));
  addEventListener('hashchange', () => {
    const indice = leerHash();
    if (indice !== -1) seleccionar(indice);
  });

  pestanas.forEach((tab, i) => {
    tab.addEventListener('click', () => seleccionar(i, true));
    tab.addEventListener('keydown', event => {
      const indices = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: pestanas.length - 1 };
      if (!Object.hasOwn(indices, event.key)) return;
      event.preventDefault();
      const siguiente = (indices[event.key] + pestanas.length) % pestanas.length;
      seleccionar(siguiente, true);
      pestanas[siguiente].focus();
    });
  });
})();
