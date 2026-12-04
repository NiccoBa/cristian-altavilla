(() => {
  const lista = document.getElementById('prensa-lista');
  if (!lista) return;
  const notas = document.body.dataset.page === 'index' ? prensa.slice(0, 3) : prensa;
  lista.innerHTML = notas.map(({ medio, titulo, url, imagen, video }) => `
    <li><a class="card card-hover prensa-tarjeta reveal flex h-full flex-col overflow-hidden" href="${esc(url)}" target="_blank" rel="noopener">
      <div class="relative aspect-video overflow-hidden bg-alabaster">
        <img src="${esc(imagen)}" alt="${esc(titulo[0])}" data-en-alt="${esc(titulo[1])}" loading="lazy" class="h-full w-full object-cover">
        ${video ? '<span class="absolute inset-0 grid place-items-center" aria-hidden="true"><span class="grid h-12 w-12 place-items-center rounded-full bg-navy/90 text-white"><i data-lucide="play" class="h-5 w-5"></i></span></span>' : ''}
      </div>
      <div class="flex items-start justify-between gap-4 p-5">
        <div>
          <p class="text-xs font-bold uppercase tracking-wide text-celeste-deep">${esc(medio)}</p>
          ${texto(titulo, 'h3', 'mt-2 font-serif text-base leading-snug text-navy')}
        </div>
        <i data-lucide="arrow-up-right" class="h-4 w-4 shrink-0 text-celeste-deep" aria-hidden="true"></i>
      </div>
    </a></li>
  `).join('');
})();
