(() => {
  const lista = document.getElementById('servicios-lista');
  if (!lista) return;
  const timeline = document.getElementById('experiencia-lista');
  lista.innerHTML = servicios.map(({ icono, titulo, resumen, detalle }) => `
    <article class="card card-hover card-accent servicio reveal p-6">
      <span class="icon-tile inline-flex h-11 w-11 items-center justify-center rounded-xl">
        <i data-lucide="${esc(icono)}" class="h-5 w-5" aria-hidden="true"></i>
      </span>
      ${texto(titulo, 'h3', 'mt-4 font-serif text-xl text-navy')}
      ${texto(timeline ? detalle : resumen, 'p', 'mt-3 text-sm leading-relaxed text-ink-soft')}
    </article>
  `).join('');

  if (!timeline) {
    document.getElementById('experiencia-destacada').innerHTML = experiencia.filter(item => item.resumen).map(item => `
      <li><a class="card card-hover reveal block h-full p-5" href="consultoria.html#${esc(item.id)}">
        ${texto(item.lugar, 'span', 'block font-semibold text-navy')}
        ${texto(item.resumen, 'span', 'mt-1 block text-sm text-ink-soft')}
      </a></li>
    `).join('');
    return;
  }

  timeline.innerHTML = experiencia.map(({ id, fecha, lugar, organismo, reforma, detalle }) => `
    <li id="${esc(id)}" class="card hito-consultoria p-6 sm:p-7${reforma ? ' border-l-4 border-l-bronze' : ''}">
      <span class="hito-punto" aria-hidden="true"></span>
      <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-celeste-deep">
        ${texto(fecha)} <span aria-hidden="true">·</span> ${texto(lugar)}
      </p>
      ${reforma ? texto(['Reforma constitucional', 'Constitutional reform'], 'p', 'reforma-badge mt-3 inline-block rounded-full border border-bronze/30 bg-bronze-soft/40 px-3 py-1 text-xs font-semibold text-navy') : ''}
      ${texto(organismo, 'h3', 'mt-2 font-serif text-xl leading-snug text-navy')}
      ${texto(detalle, 'p', 'mt-2 text-[15px] leading-relaxed text-ink-soft')}
    </li>
  `).join('');
})();
