(() => {
  const lista = document.getElementById('puestos');
  const premios = document.getElementById('premios');

  const sigla = (badge, org, size) =>
    `<span class="sigla h-12 w-12 ${size}" data-sigla="${esc(badge)}" title="${esc(org)}" aria-hidden="true">${esc(badge)}</span>`;

  if (lista) lista.innerHTML = puestos.map(({ id, category, badge, org, flag, period, title, city, details, tags }) => `
    <div class="timeline-item reveal relative" data-cat="${esc(category)}" id="${esc(id)}">
      <span class="timeline-dot absolute -left-[30px] top-8 h-[11px] w-[11px] rounded-full border-2 border-line bg-white sm:-left-[38px]" aria-hidden="true"></span>
      <article class="card card-hover accordion-item overflow-hidden" data-open="false">
        <h2>
          <button type="button" class="flex w-full items-start justify-between gap-4 p-6 text-left sm:p-7" data-accordion-trigger aria-expanded="false" aria-controls="${esc(id)}-detalle">
            <span class="flex min-w-0 gap-4">
              ${sigla(badge, org, 'text-[11px]')}
              <span class="min-w-0">
                <span class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11.5px] font-semibold ${category.includes('actual') ? 'bg-celeste-mist text-celeste-deep' : 'bg-alabaster text-ink-muted'}">
                  <i data-lucide="calendar" class="h-3.5 w-3.5" stroke-width="1.8" aria-hidden="true"></i> ${texto(period)}
                </span>
                ${texto(title, 'span', 'mt-3 block font-serif text-xl text-navy sm:text-[1.35rem]')}
                <span class="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px] font-medium text-ink-soft">
                  <span>${esc(org)}</span>
                  <span class="inline-flex items-center gap-1.5 text-ink-muted">${bandera(flag, 11)} ${texto(city)}</span>
                </span>
              </span>
            </span>
            <span class="accordion-toggle-icon mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-navy" aria-hidden="true">
              <i data-lucide="chevron-down" class="accordion-chevron h-4 w-4" stroke-width="1.8"></i>
            </span>
          </button>
        </h2>
        <div class="accordion-panel" id="${esc(id)}-detalle" aria-hidden="true">
          <div class="accordion-inner">
            <div class="border-t border-line px-6 pb-7 pt-5 sm:px-7">
              <ul class="space-y-3 text-[14.5px] leading-[1.75] text-ink-soft">
                ${details.map(detail => `<li class="flex gap-3"><span class="mt-[11px] h-1.5 w-1.5 shrink-0 rotate-45 bg-bronze" aria-hidden="true"></span>${texto(detail)}</li>`).join('')}
              </ul>
              <div class="mt-5 flex flex-wrap gap-2">
                ${tags.map(tag => texto(tag, 'span', 'rounded-full border border-line bg-alabaster px-3 py-1 text-[12px] font-medium text-ink-soft')).join('')}
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  `).join('');

  if (premios) premios.innerHTML = distinciones.map(({ id, badge, org, flag, year, title, country, institution }) => `
    <article class="card card-hover card-accent reveal flex flex-col p-7" id="${esc(id)}">
      <div class="flex items-start justify-between gap-4">
        ${sigla(badge, org, 'text-[10px]')}
        <span class="rounded-full bg-celeste-mist px-3 py-1 text-[11.5px] font-semibold text-celeste-deep">${esc(year)}</span>
      </div>
      ${texto(title, 'h3', 'mt-6 font-serif text-lg leading-snug text-navy')}
      <p class="mt-auto flex items-start gap-2 pt-4 text-[13.5px] leading-relaxed text-ink-muted">
        <span class="mt-[3px] flex shrink-0">${bandera(flag, 11)}</span>
        <span>${esc(institution)}, ${texto(country)}</span>
      </p>
    </article>
  `).join('');

  document.querySelectorAll('.sigla').forEach(el => {
    const url = LOGOS[el.dataset.sigla];
    if (!url) return;
    el.classList.add('con-logo');
    el.innerHTML = `<img src="${esc(url)}" alt="${esc(el.title)}" loading="lazy">`;
  });
})();
