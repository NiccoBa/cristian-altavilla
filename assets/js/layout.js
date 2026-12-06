const NAV = [
  ['index.html', 'Inicio', 'Home'],
  ['consultoria.html', 'Consultoría', 'Consulting'],
  ['trayectoria.html', 'Trayectoria', 'Career'],
  ['formacion.html', 'Formación', 'Education'],
  ['publicaciones.html', 'Publicaciones', 'Publications'],
  ['#contacto', 'Contacto', 'Contact'],
];

const switchIdioma = (oscuro = false) => `
  <button type="button" data-idioma role="switch" aria-checked="${T('false', 'true')}" aria-label="English / Español" class="idioma-switch${oscuro ? ' idioma-switch-oscuro' : ''}">
    <span aria-hidden="true">ES</span><span aria-hidden="true">EN</span>
  </button>`;

const motivos = [
  ['Consulta de consultoría', 'Consulting enquiry'],
  ['Invitación a congreso o curso', 'Invitation to a conference or course'],
  ['Colaboración de investigación', 'Research collaboration'],
  ['Consulta académica', 'Academic enquiry'],
  ['Prensa', 'Press'],
  ['Otro', 'Other'],
];

const enlaceWhatsapp = () => `${FICHA.whatsapp}?text=${encodeURIComponent(T(
  `Buenos días, Dr. ${FICHA.apellido}. Me comunico a través de su sitio web para realizarle una consulta.`,
  `Dear Dr. ${FICHA.apellido}, I am contacting you through your website to make an enquiry.`))}`;
alCambiarIdioma.push(() => document.querySelectorAll('[data-whatsapp]').forEach(a => a.href = enlaceWhatsapp()));

const whatsapp = classes =>
  `<a href="${esc(enlaceWhatsapp())}" data-whatsapp target="_blank" rel="noopener" class="${classes}"><i data-lucide="message-circle" class="h-5 w-5" aria-hidden="true"></i><span data-en="WhatsApp">WhatsApp</span></a>`;

const sello = (id, tam) => `<svg viewBox="0 0 240 240" width="${tam}" height="${tam}" class="sello" aria-hidden="true">
  <defs><path id="sello-${esc(id)}" d="M 120,120 m -88,0 a 88,88 0 1,1 176,0 a 88,88 0 1,1 -176,0" /></defs>
  <polygon points="237.5,120.0 232.9,123.9 237.2,128.2 232.4,131.8 236.4,136.4 231.3,139.6 234.9,144.4 229.6,147.3 232.9,152.4 227.5,154.9 230.4,160.2 224.8,162.3 227.3,167.8 221.6,169.5 223.7,175.2 217.9,176.5 219.6,182.3 213.7,183.2 215.1,189.1 209.0,189.6 210.0,195.5 204.0,195.6 204.5,201.6 198.5,201.3 198.6,207.3 192.6,206.6 192.3,212.6 186.4,211.4 185.7,217.4 179.9,215.8 178.7,221.8 173.1,219.8 171.5,225.6 166.0,223.2 164.0,228.9 158.6,226.2 156.3,231.7 151.1,228.6 148.4,234.0 143.5,230.5 140.4,235.7 135.7,231.9 132.3,236.9 127.9,232.7 124.1,237.4 120.0,233.0 115.9,237.4 112.1,232.7 107.7,236.9 104.3,231.9 99.6,235.7 96.5,230.5 91.6,234.0 88.9,228.6 83.7,231.7 81.4,226.2 76.0,228.9 74.0,223.2 68.5,225.6 66.9,219.8 61.2,221.8 60.1,215.8 54.3,217.4 53.6,211.4 47.7,212.6 47.4,206.6 41.4,207.3 41.5,201.3 35.5,201.6 36.0,195.6 30.0,195.5 31.0,189.6 24.9,189.1 26.3,183.2 20.4,182.3 22.1,176.5 16.3,175.2 18.4,169.5 12.7,167.8 15.2,162.3 9.6,160.2 12.5,154.9 7.1,152.4 10.4,147.3 5.1,144.4 8.7,139.6 3.6,136.4 7.6,131.8 2.8,128.2 7.1,123.9 2.5,120.0 7.1,116.1 2.8,111.8 7.6,108.2 3.6,103.6 8.7,100.4 5.1,95.6 10.4,92.7 7.1,87.6 12.5,85.1 9.6,79.8 15.2,77.7 12.7,72.2 18.4,70.5 16.3,64.8 22.1,63.5 20.4,57.7 26.3,56.8 24.9,50.9 31.0,50.4 30.0,44.5 36.0,44.4 35.5,38.4 41.5,38.7 41.4,32.7 47.4,33.4 47.7,27.4 53.6,28.6 54.3,22.6 60.1,24.2 61.3,18.2 67.0,20.2 68.5,14.4 74.0,16.8 76.0,11.1 81.4,13.8 83.7,8.3 88.9,11.4 91.6,6.0 96.5,9.5 99.6,4.3 104.3,8.1 107.7,3.1 112.1,7.3 115.9,2.6 120.0,7.0 124.1,2.6 127.9,7.3 132.3,3.1 135.7,8.1 140.4,4.3 143.5,9.5 148.4,6.0 151.1,11.4 156.3,8.3 158.6,13.8 164.0,11.1 166.0,16.8 171.5,14.4 173.1,20.2 178.8,18.2 179.9,24.2 185.7,22.6 186.4,28.6 192.3,27.4 192.6,33.4 198.6,32.7 198.5,38.7 204.5,38.4 204.0,44.4 210.0,44.5 209.0,50.4 215.1,50.9 213.7,56.8 219.6,57.7 217.9,63.5 223.7,64.8 221.6,70.5 227.3,72.2 224.8,77.7 230.4,79.8 227.5,85.1 232.9,87.6 229.6,92.7 234.9,95.6 231.3,100.4 236.4,103.6 232.4,108.2 237.2,111.8 232.9,116.1" fill="none" stroke="#B48A4E" stroke-width="0.9" opacity="0.85" />
  <circle cx="120" cy="120" r="106" fill="none" stroke="#B48A4E" stroke-width="1.4" />
  <circle cx="120" cy="120" r="102" fill="none" stroke="#B48A4E" stroke-width="0.6" />
  <g class="sello-leyenda"><text fill="#B48A4E" style="font-family:'Plus Jakarta Sans',sans-serif;font-size:10.5px;font-weight:600;letter-spacing:0.14em;text-transform:uppercase">
    <textPath href="#sello-${esc(id)}" textLength="549" lengthAdjust="spacing">Cristian Altavilla  ✦  Abogado  ✦  Doctor en Derecho  ✦  </textPath></text></g>
  <circle cx="120" cy="120" r="72" fill="none" stroke="#B48A4E" stroke-width="0.6" />
  <circle cx="120" cy="120" r="68" fill="none" stroke="#B48A4E" stroke-width="1.4" />
  <text x="120" y="138" text-anchor="middle" fill="#B48A4E" style="font-family:'Libre Baskerville',Georgia,serif;font-size:50px">CA</text>
</svg>`;

(() => {
  const pagina = document.body.dataset.page + '.html';
  const enlace = ([url, es, en], modo) => {
    const activo = url === pagina;
    const consulta = url === 'consultoria.html';
    const clases = modo === 'compacto' ? 'nav-consultoria btn-primary inline-flex h-10 items-center rounded-full px-3 text-xs font-semibold xl:hidden' : consulta ? 'nav-consultoria btn-primary inline-flex w-fit rounded-full px-4 py-2.5 font-semibold'
      : modo === 'movil' ? 'nav-link block border-b border-line/70 py-3' : 'nav-link';
    return `<a href="${esc(url)}" class="${clases}${activo ? ' is-active' : ''}"${activo ? ' aria-current="page"' : ''} data-en="${esc(en)}">${esc(es)}</a>`;
  };
  const enlaces = modo => NAV.map(item => enlace(item, modo)).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <a href="#contenido" class="no-print sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3" data-en="Skip to content">Ir al contenido</a>
    <div class="fondo" aria-hidden="true">
      <span class="luz luz-1"></span><span class="luz luz-2"></span><span class="luz luz-3"></span>
      <div class="trama"></div>
    </div>
    <header id="site-nav" class="nav-glass no-print fixed inset-x-0 top-0 z-50">
      <nav class="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-5 sm:px-8" aria-label="Navegación principal" data-en-label="Main navigation">
        <a href="index.html" class="group flex min-w-0 items-center gap-3">
          <span class="nav-seal block aspect-square w-11 shrink-0 sm:w-12">${sello('nav', 44)}</span>
          <span class="min-w-0 leading-tight">
            <span class="block truncate font-serif text-[15px] text-navy">Cristian Altavilla</span>
            <span class="block truncate text-[11px] font-medium tracking-wide text-ink-muted" data-en="Lawyer · Consultant">Abogado · Consultor</span>
          </span>
        </a>
        <div class="hidden items-center gap-5 text-[13.5px] font-medium xl:flex">${enlaces('escritorio')}</div>
        <div class="flex shrink-0 items-center gap-2">
          ${enlace(NAV.find(([url]) => url === 'consultoria.html'), 'compacto')}
          <div class="hidden xl:block">${switchIdioma()}</div>
          <button type="button" id="menu-toggle" class="flex h-10 w-10 items-center justify-center rounded-full border-2 border-navy bg-white text-navy shadow-[0_0_0_4px_rgba(111,168,214,0.22)] xl:hidden" aria-label="Abrir menú" aria-expanded="false" aria-controls="mobile-menu">
            <i data-lucide="menu" class="h-[18px] w-[18px]" stroke-width="2" aria-hidden="true"></i>
          </button>
        </div>
      </nav>
      <div id="progreso" class="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-celeste via-celeste-deep to-bronze" aria-hidden="true"></div>
      <nav id="mobile-menu" hidden class="max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-line bg-white/95 px-5 pb-5 pt-3 backdrop-blur-xl xl:hidden" aria-label="Menú móvil" data-en-label="Mobile menu">
        <div class="flex flex-col items-start gap-1 text-[15px] font-medium text-ink-soft">
          ${enlaces('movil')}
          <div class="mt-2">${switchIdioma()}</div>
        </div>
      </nav>
    </header>
  `);

  document.body.insertAdjacentHTML('beforeend', `
  <footer id="contacto" class="footer-atmosphere relative overflow-hidden text-white">
    <div class="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <!-- Epígrafe: art. 1 de la Constitución Nacional (su tema: el federalismo) -->
      <figure class="reveal grid gap-x-8 gap-y-4 border-b border-celeste-soft/15 pb-14 sm:grid-cols-[1fr_auto] sm:items-center">
        <blockquote class="max-w-2xl">
          <p class="font-serif text-[1.45rem] italic leading-[1.45] text-white sm:text-[1.8rem]" data-en="«The Argentine Nation adopts the federal republican representative form of government, as established by this Constitution.»">«La Nación Argentina adopta para su gobierno la forma representativa republicana federal, según la establece la presente Constitución.»</p>
        </blockquote>
        <div class="row-start-3 opacity-90 sm:col-start-2 sm:row-span-2 sm:row-start-1">${sello('pie', 140)}</div>
        <figcaption class="text-[13.5px] text-celeste-soft/80" data-en="Argentine National Constitution, sec. 1">Constitución Nacional, art. 1</figcaption>
      </figure>

      <div class="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <p class="eyebrow" data-en="Contact">Contacto</p>
          <h2 class="mt-5 font-serif text-3xl leading-tight text-white sm:text-[2.6rem]"><span data-en="Write to">Escribir a</span> <span class="italic text-celeste-soft" data-en="Cristian Altavilla">Cristian Altavilla</span></h2>
          <p class="mt-4 max-w-lg text-[15px] leading-relaxed text-celeste-soft/75" data-en="Consulting enquiries, invitations to conferences and courses, research collaborations, and press enquiries.">Consultas de asesoramiento, invitaciones a congresos y cursos, colaboraciones de investigación y prensa.</p>

          <!-- El formulario prepara el correo en su programa de correo (la página no necesita servidor) -->
          <form id="form-contacto" class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2" novalidate>
            <label class="block">
              <span class="mb-1.5 block text-[13px] font-medium text-celeste-soft" data-en="Name">Nombre</span>
              <input name="nombre" required class="campo" autocomplete="name" />
            </label>
            <fieldset class="min-w-0 sm:col-span-2">
              <legend class="mb-1.5 text-[13px] font-medium text-celeste-soft" data-en="Reason">Motivo</legend>
              <div class="flex flex-wrap gap-2">
                ${motivos.map(([es, en], i) => `
                  <label class="relative">
                    <input type="radio" name="motivo" value="${esc(es)}" class="peer sr-only"${i === 0 ? ' checked' : ''}>
                    ${texto([es, en], 'span', 'motivo-chip')}
                  </label>
                `).join('')}
              </div>
            </fieldset>
            <label class="block sm:col-span-2">
              <span class="mb-1.5 block text-[13px] font-medium text-celeste-soft" data-en="Message">Mensaje</span>
              <textarea name="mensaje" rows="4" required class="campo resize-y"></textarea>
            </label>
            <div class="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button type="submit" class="inline-flex items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy shadow-[0_14px_30px_-12px_rgba(111,168,214,0.6)] transition-transform duration-300 hover:-translate-y-0.5">
                <i data-lucide="send" class="h-4 w-4" stroke-width="1.8"></i> <span data-en="Prepare email">Preparar correo</span>
              </button>
              <p class="text-[12.5px] text-celeste-soft/60" id="form-ayuda" data-en="Your email app will open with the message ready to send.">Se abrirá su programa de correo con el mensaje listo para enviar.</p>
            </div>
          </form>
        </div>

        <div class="flex flex-col gap-4 lg:col-span-5">
          <a href="mailto:${esc(FICHA.email)}" class="footer-card reveal group rounded-2xl p-6">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-celeste/15 text-celeste-soft"><i data-lucide="mail" class="h-5 w-5" stroke-width="1.5"></i></span>
            <p class="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze" data-en="Email">Correo</p>
            <p class="mt-1.5 break-all text-[15px] font-medium text-white">${esc(FICHA.email)}</p>
          </a>
          ${whatsapp("footer-card reveal inline-flex items-center gap-3 rounded-2xl px-6 py-4 font-semibold text-white")}
          <a href="${esc(FICHA.linkedin)}" target="_blank" rel="noopener noreferrer" class="footer-card reveal group rounded-2xl p-6">
            <span class="flex h-11 w-11 items-center justify-center rounded-xl bg-celeste/15 text-celeste-soft"><i data-lucide="linkedin" class="h-5 w-5" stroke-width="1.5"></i></span>
            <p class="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">LinkedIn</p>
            <p class="mt-1.5 flex items-center gap-1.5 text-[15px] font-medium text-white">${esc(FICHA.linkedin.replace("https://www.", ""))} <i data-lucide="arrow-up-right" class="h-4 w-4 text-celeste-soft" stroke-width="1.8"></i></p>
          </a>
          <div class="grid grid-cols-2 gap-4">
            <div class="footer-card reveal rounded-2xl p-6">
              <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze" data-en="Location">Ubicación</p>
              <p class="mt-1.5 flex items-center gap-2 text-[15px] font-medium text-white"><img src="https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/4x3/ar.svg" alt="Argentina" width="15" height="11" class="bandera inline-block shrink-0 rounded-[2px] ring-1 ring-black/10" loading="lazy" /> Córdoba</p>
            </div>
            <button type="button" data-vcard class="footer-card reveal rounded-2xl p-6 text-left">
              <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze" data-en="Contact card">Ficha</p>
              <p class="mt-1.5 flex items-center gap-2 text-[15px] font-medium text-white"><i data-lucide="contact" class="h-4 w-4 text-celeste-soft" stroke-width="1.8"></i> <span data-en="Save contact">Guardar contacto</span></p>
            </button>
          </div>
        </div>
      </div>

      <div class="mt-16 flex flex-col gap-4 border-t border-celeste-soft/15 pt-8 text-[13px] text-celeste-soft/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© <span id="year"></span> Cristian Altavilla</p>
        <button type="button" data-compartir class="no-print inline-flex items-center gap-2 self-start hover:text-white"><i data-lucide="share-2" class="h-4 w-4" aria-hidden="true"></i><span data-en="Share profile">Compartir perfil</span></button>
        <a href="#contenido" class="no-print inline-flex items-center gap-2 transition-colors hover:text-white"><span data-en="Back to top">Volver al inicio</span> <i data-lucide="arrow-up" class="h-4 w-4" stroke-width="1.8"></i></a>
      </div>
    </div>
  </footer>

  <!-- Barra de acciones en el celular (aparece después de la portada) -->
  <div id="barra-movil" data-visible="false" inert class="no-print fixed inset-x-3 bottom-3 z-40 grid grid-cols-[1fr_1fr_auto] overflow-hidden rounded-2xl border border-white/10 bg-navy/95 text-white shadow-[0_18px_40px_-14px_rgba(15,37,55,0.6)] backdrop-blur xl:hidden">
    <button type="button" data-vcard class="flex h-14 items-center justify-center gap-2 text-[13.5px] font-semibold"><i data-lucide="contact" class="h-4 w-4" stroke-width="1.8"></i> <span data-en="Save contact">Guardar contacto</span></button>
    <a href="#contacto" class="flex h-14 items-center justify-center gap-2 border-l border-white/10 text-[13.5px] font-semibold"><i data-lucide="mail" class="h-4 w-4" stroke-width="1.8"></i> <span data-en="Write">Escribir</span></a>
    <div class="flex items-center border-l border-white/10 px-2">${switchIdioma(true)}</div>
  </div>

  <!-- QR para abrir el perfil en el celular -->
  <dialog id="dialogo-qr" aria-labelledby="titulo-qr" class="m-auto w-[min(22rem,92vw)] rounded-3xl border border-line bg-white p-7 text-navy shadow-2xl">
    <p id="titulo-qr" class="font-serif text-xl" data-en="Open on your phone">Abrir en el celular</p>
    <div id="qr-codigo" class="mt-4 rounded-2xl border border-line p-4"></div>
    <p class="mt-3 text-[13.5px] leading-snug text-ink-soft" data-en="Scan the code with your phone camera.">Escanee el código con la cámara del celular.</p>
    <div class="mt-5 flex gap-2">
      <button type="button" id="qr-copiar" class="btn-ghost flex-1 rounded-full px-4 py-2.5 text-[13px] font-semibold" data-en="Copy link">Copiar enlace</button>
      <button type="button" id="qr-cerrar" class="btn-primary flex-1 rounded-full px-4 py-2.5 text-[13px] font-semibold" data-en="Close">Cerrar</button>
    </div>
  </dialog>

  <!-- Aviso breve -->
  <div id="toast" role="status" aria-live="polite" data-visible="false"
    class="fixed bottom-24 left-1/2 z-[60] flex items-center gap-3 rounded-full border border-line bg-white/95 py-2.5 pl-2.5 pr-5 text-[13.5px] font-medium text-navy shadow-[0_20px_40px_-16px_rgba(15,37,55,0.35)] backdrop-blur-xl lg:bottom-6">
    <span class="flex h-7 w-7 items-center justify-center rounded-full bg-celeste-mist text-celeste-deep"><i data-lucide="check" class="h-4 w-4" stroke-width="2"></i></span>
    <span id="toast-text"></span>
  </div>

  `);
  document.getElementById('sello-portada')?.insertAdjacentHTML('afterend', sello('panel', 72));
  const escribime = document.querySelector('[data-consultoria-whatsapp]');
  if (escribime) {
    escribime.href = 'mailto:' + FICHA.email;
    escribime.insertAdjacentHTML('afterend', whatsapp('btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold'));
  }
})();
