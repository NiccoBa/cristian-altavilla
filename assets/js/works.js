(() => {
  const lista = document.getElementById('trabajos-lista');
  if (!lista) return;
  lista.innerHTML = trabajos.map(({ anio, titulo, con, revista, institucion, url }) => {
    const nombre = `<span class="font-serif text-[15.5px] leading-[1.6] text-navy">${esc(titulo)}</span>`;
    return `<li class="grid gap-1 py-5 sm:grid-cols-[4rem_1fr] sm:gap-6">
      <span class="pt-[3px] text-sm font-semibold text-celeste-deep">${esc(anio)}</span>
      <div>
        ${url ? `<a class="inline-flex items-start gap-2 underline-offset-4 hover:underline focus-visible:underline" href="${esc(url)}" target="_blank" rel="noopener">
          ${nombre}<i data-lucide="arrow-up-right" class="mt-1 h-4 w-4 shrink-0 text-celeste-deep" aria-hidden="true"></i>
        </a>` : nombre}
        ${con ? texto([`Junto con ${con}`, `With ${con.replace(/ y /g, ' and ')}`], 'p', 'mt-1 text-sm text-ink-soft') : ''}
        <p class="mt-1 text-sm italic text-ink-soft">${esc(revista)}</p>
        <p class="text-xs text-ink-soft">${esc(institucion)}</p>
      </div>
    </li>`;
  }).join('');
})();
