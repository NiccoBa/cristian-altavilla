const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const texto = ([es, en], tag = 'span', classes = '') =>
  `<${tag} class="${classes}" data-en="${esc(en)}">${esc(es)}</${tag}>`;

const bandera = (codigo, alto = 12) =>
  `<img src="https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/${esc(codigo)}.svg" alt="" width="${Math.round(alto * 4 / 3)}" height="${alto}" class="inline-block shrink-0 rounded-[2px] ring-1 ring-black/10" loading="lazy">`;
