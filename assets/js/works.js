(() => {
  const lista = document.getElementById('trabajos-lista');
  if (!lista) return;
  lista.innerHTML = trabajos.map(({ titulo, url }) => {
    const nombre = texto(titulo, 'span', 'font-serif text-[15.5px] leading-[1.6] text-navy');
    return `<li class="flex gap-4 py-4">
      <span class="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-bronze" aria-hidden="true"></span>
      ${url ? `<a class="inline-flex items-start gap-2 underline-offset-4 hover:underline focus-visible:underline" href="${esc(url)}" target="_blank" rel="noopener">
        ${nombre}<i data-lucide="arrow-up-right" class="mt-1 h-4 w-4 shrink-0 text-celeste-deep" aria-hidden="true"></i>
      </a>` : nombre}
    </li>`;
  }).join('');
})();
