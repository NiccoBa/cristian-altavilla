(() => {
  const lista = document.getElementById('libros-lista');
  if (!lista) return;
  const dialogo = document.getElementById('dialogo-libro');
  const titulo = document.getElementById('libro-titulo');
  const contenido = document.getElementById('libro-detalle');
  const roles = {
    director: ['Director', 'Editor'],
    coordinador: ['Coordinador', 'Coordinator'],
    codirector: ['Codirector', 'Co-editor'],
  };
  const ruta = (numero, carpeta = 'contratapas') =>
    `assets/img/libros/${carpeta}/${carpeta === 'tapas' ? 'tapa' : 'contratapa'}-${numero}.jpg`;
  const icono = nombre => `<i data-lucide="${nombre}" class="h-3.5 w-3.5" aria-hidden="true"></i>`;
  const insignia = libro => libro.gratis
    ? `<span class="libro-rol libro-gratis libro-insignia inline-flex items-center gap-1">${icono("circle-check")}${texto(["Acceso libre", "Free access"], "span", "")}</span>` : "";
  const ficha = libro => `${esc(libro.anio)} · ${esc(libro.editorial)}`;
  const portada = (libro, miniatura = false) => {
    const nombre = miniatura ? libro.titulo[0] : T(...libro.titulo);
    if (libro.tapa) {
      const src = ruta(libro.tapa, libro.carpetaTapa ?? 'tapas');
      return `<img src="${esc(src)}" alt="${esc(nombre)}" data-en-alt="${esc(libro.titulo[1])}"${miniatura ? ' loading="lazy"' : ''} class="libro-tapa libro-imagen relative">`;
    }
    const textoTapa = miniatura ? texto(libro.titulo, 'span', 'libro-tipografia-titulo')
      : `<span class="libro-tipografia-titulo">${esc(nombre)}</span>`;
    return `<span class="libro-tapa libro-tipografia relative">
      <span>${esc(libro.anio)}</span>
      ${textoTapa}
      <span>${esc(libro.editorial)}</span>
    </span>`;
  };

  const tarjeta = ({ libro, indice }) => `
    <li>
      <button type="button" data-libro="${indice}" aria-haspopup="dialog" class="card card-hover flex h-full w-full flex-col overflow-hidden text-left">
        <span class="libro-escena relative grid aspect-[4/5] w-full place-items-center bg-white p-3">${insignia(libro)}${portada(libro, true)}</span>
        <span class="flex w-full flex-1 flex-col items-start gap-2 border-t border-line px-4 py-4">
          ${texto(libro.titulo, 'span', 'font-serif text-sm leading-snug text-navy sm:text-base')}
          <span class="mt-auto text-xs leading-relaxed text-ink-muted">${ficha(libro)}</span>
          ${roles[libro.rol] ? texto(roles[libro.rol], 'span', 'libro-rol') : ''}
        </span>
      </button>
    </li>
  `;

  const catalogo = libros.map((libro, indice) => ({ libro, indice }))
    .sort((a, b) => b.libro.anio - a.libro.anio);
  for (const [id, deAutor] of [['libros-autor', true], ['libros-colectivos', false]]) {
    document.getElementById(id).innerHTML = catalogo
      .filter(({ libro }) => (libro.rol === 'autor') === deAutor)
      .map(tarjeta).join('');
  }

  globalThis.lucide?.createIcons();

  let seleccionado;
  const mostrarDetalle = () => {
    if (!seleccionado) return;
    const libro = seleccionado;
    const nombre = T(...libro.titulo);
    const chip = roles[libro.rol] ? `<span class="libro-rol">${esc(T(...roles[libro.rol]))}</span>` : '';
    const coedicion = libro.codirectores ? `<p class="mt-2 text-sm text-ink-soft">${T('Con', 'With')} ${esc(libro.codirectores.join(', '))}</p>` : '';
    const consulta = T(`Hola ${FICHA.pila}, me interesa el libro «${nombre}».`, `Hi ${FICHA.pila}, I'm interested in the book «${nombre}».`);
    const enlace = libro.url ?? `${FICHA.whatsapp}?text=${encodeURIComponent(consulta)}`;
    const etiqueta = libro.url
      ? (libro.gratis ? `${icono('book-open')}${T('Leer gratis', 'Read for free')}` : T('Ver libro', 'View book'))
      : `${icono('message-circle')}${T('Consultar por este libro', 'Ask about this book')}`;
    const verLibro = `<a href="${esc(enlace)}" target="_blank" rel="noopener" class="btn-primary mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold">${etiqueta}</a>`;
    const contratapa = libro.contratapa ? `
      <figure class="libro-vista${libro.giro ? ' contratapa-girada' : ''}">
        <img src="${esc(ruta(libro.contratapa))}" alt="${esc(T('Contratapa de ', 'Back cover of ') + nombre)}" class="libro-imagen rounded-lg">
      </figure>` : '';
    titulo.textContent = nombre;
    contenido.innerHTML = `
      <p class="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink-soft"><span>${ficha(libro)}</span>${chip}</p>
      ${coedicion}
      ${verLibro}
      <div class="mt-5 grid items-start gap-4${contratapa ? ' sm:grid-cols-2' : ''}">
        <figure class="libro-vista">${portada(libro)}</figure>
        ${contratapa}
      </div>`;
    globalThis.lucide?.createIcons();
  };
  alCambiarIdioma.push(mostrarDetalle);

  lista.addEventListener('click', event => {
    const boton = event.target.closest('[data-libro]');
    if (!boton) return;
    seleccionado = libros[Number(boton.dataset.libro)];
    if (!seleccionado) return;
    mostrarDetalle();
    dialogo.showModal();
  });
  dialogo.addEventListener('click', event => { if (event.target === dialogo) dialogo.close(); });
})();
