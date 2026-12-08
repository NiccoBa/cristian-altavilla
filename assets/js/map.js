(() => {
  if (!document.getElementById('mapa')) return;
  const gsap = window.gsap;
  const L = () => document.documentElement.lang === 'en';
  const NS = 'http://www.w3.org/2000/svg';
  const ESC = 10;
  const svg = document.getElementById('mapa');
  const gPuntos = document.getElementById('mapa-puntos');
  const gArcos = document.getElementById('mapa-arcos');
  const gMarcas = document.getElementById('mapa-marcadores');
  const proyectar = (lat, lon) => [((lon - MAPA.lonMin) / MAPA.paso) * ESC, ((MAPA.latMax - lat) / MAPA.paso) * ESC];
  const tx = (par) => (L() ? par[1] : par[0]);

  const frag = document.createDocumentFragment();
  MAPA.puntos.split(';').forEach((p) => {
    const [c, f, k] = p.split(',').map(Number);
    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', c * ESC + ESC / 2);
    dot.setAttribute('cy', f * ESC + ESC / 2);
    dot.setAttribute('r', k ? 3.3 : 2.4);
    let clase = 'punto';
    if (k === 1) clase += ' base';
    else if (k && PAISES_ESTANCIA.includes(k)) clase += ' estancia';
    else if (k) clase += ' expuso';
    dot.setAttribute('class', clase);
    if (k) dot.dataset.pais = k;
    dot.style.setProperty('--d', `${(c / 95) * 1.4}s`);
    frag.appendChild(dot);
  });
  gPuntos.appendChild(frag);

  const chips = document.getElementById('lugar-chips');
  // Dos listas sobre el mismo mapa: estancias (LUGARES) y congresos (CONGRESOS). El primer lugar es el origen de los arcos.
  let LUG = LUGARES;
  let arcos = {};
  let marcas = {};
  const construir = () => {
  gArcos.replaceChildren();
  gMarcas.replaceChildren();
  chips.replaceChildren();
  arcos = {};
  marcas = {};
  const [x0, y0] = proyectar(LUG[0].lat, LUG[0].lon);
  LUG.forEach((l, i) => {
    const [x, y] = proyectar(l.lat, l.lon);
    if (i > 0) {
      const d = Math.hypot(x - x0, y - y0);
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', `M${x0},${y0} Q${(x0 + x) / 2},${(y0 + y) / 2 - d * 0.28} ${x},${y}`);
      path.setAttribute('class', 'arco');
      gArcos.appendChild(path);
      const largo = path.getTotalLength();
      path.style.strokeDasharray = largo;
      path.style.strokeDashoffset = largo;
      arcos[l.id] = path;
    }
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'marcador');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    const derecha = x < 800;
    g.innerHTML = `<circle class="halo" cx="${x}" cy="${y}" r="10"></circle><circle class="nucleo" cx="${x}" cy="${y}" r="6"></circle><text x="${derecha ? x + 13 : x - 13}" y="${y + 4}" text-anchor="${derecha ? 'start' : 'end'}"></text>`;
    g.addEventListener('click', () => elegir(i, true));
    g.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        elegir(i, true);
      }
    });
    gMarcas.appendChild(g);
    marcas[l.id] = g;
  });

  LUG.forEach((l, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'lugar-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] font-medium';
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => elegir(i, true));
    chips.appendChild(b);
  });
  };
  construir();
  const paisesChips = document.getElementById('paises-chips');
  PAISES_EXPUSO.forEach(([k, es, en_, a2]) => {
    const s = document.createElement('button');
    s.type = 'button';
    s.className = 'lugar-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] font-medium';
    s.innerHTML = `${bandera(a2, 11)} <span data-en="${esc(en_)}">${esc(es)}</span>`;
    const marcar = (on) => {
      svg.classList.toggle('pais-activo', on);
      gPuntos.querySelectorAll(`[data-pais="${k}"]`).forEach((d) => d.classList.toggle('resaltado', on));
    };
    s.addEventListener('mouseenter', () => marcar(true));
    s.addEventListener('mouseleave', () => marcar(false));
    s.addEventListener('focus', () => marcar(true));
    s.addEventListener('blur', () => marcar(false));
    paisesChips.appendChild(s);
  });

  const textosMapa = () => {
    LUG.forEach((l, i) => {
      marcas[l.id].querySelector('text').textContent = tx(l.ciudad);
      marcas[l.id].setAttribute('aria-label', `${tx(l.ciudad)}, ${tx(l.pais)}`);
      chips.children[i].innerHTML = `${bandera(l.bandera, 11)} ${esc(tx(l.ciudad))}`;
    });
    document.getElementById('leyenda-marcador').textContent = LUG === CONGRESOS
      ? T('Países donde participó en congresos', 'Countries where he spoke at conferences')
      : T('Donde se formó, enseñó o investigó', 'Where he studied, taught or did research');
    document.getElementById('lugar-anterior').setAttribute('aria-label', T('Lugar anterior', 'Previous place'));
    document.getElementById('lugar-siguiente').setAttribute('aria-label', T('Lugar siguiente', 'Next place'));
  };

  const detalle = document.getElementById('lugar-detalle');
  const tipo = document.getElementById('lugar-tipo');
  let actual = -1;
  const marcarMas = () => detalle.classList.toggle('hay-mas', detalle.scrollHeight - detalle.scrollTop - detalle.clientHeight > 4);
  detalle.addEventListener('scroll', marcarMas, { passive: true });
  window.addEventListener('resize', marcarMas);
  const pintar = (l, animar) => {
    tipo.textContent = tx(l.tipo);
    const en = L();
    detalle.innerHTML = `
      <h3 class="flex items-center gap-2.5 font-serif text-[1.55rem] leading-tight text-white">${bandera(l.bandera, 16)} <span>${esc(tx(l.ciudad))}</span></h3>
      <p class="mt-1 text-[13px] text-celeste-soft/70">${esc(tx(l.pais))}</p>
      <ul class="mt-5 space-y-4">
        ${l.items.map((it) => `
          <li class="flex gap-3">
            <span class="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-bronze"></span>
            <span>
              ${it[en ? 1 : 0] ? `<span class="block text-[11.5px] font-semibold tracking-wide text-celeste">${esc(it[en ? 1 : 0])}</span>` : ''}
              <span class="block text-[14.5px] font-semibold leading-snug text-white">${esc(it[en ? 3 : 2])}</span>
              <span class="mt-0.5 block text-[13.5px] leading-relaxed text-celeste-soft/75">${esc(it[en ? 5 : 4])}</span>
            </span>
          </li>`).join('')}
      </ul>`;
    detalle.scrollTop = 0;
    marcarMas();
    if (animar && gsap && !reduceMotion) gsap.fromTo(detalle.children, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: 'power2.out' });
  };

  function elegir(i, porUsuario) {
    i = (i + LUG.length) % LUG.length;
    if (porUsuario) pausar();
    if (i === actual) return;
    actual = i;
    const l = LUG[i];
    Object.values(marcas).forEach((m) => m.classList.remove('activo'));
    Object.values(arcos).forEach((a) => a.classList.remove('activo'));
    marcas[l.id].classList.add('activo');
    if (arcos[l.id]) arcos[l.id].classList.add('activo');
    [...chips.children].forEach((c, k) => c.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
    pintar(l, true);
    reiniciarBarra();
  }

  const DURACION = 6000;
  const barra = document.getElementById('barra-recorrido');
  const btnRecorrido = document.getElementById('lugar-recorrido');
  barra.style.setProperty('--t', `${DURACION}ms`);
  let corriendo = !reduceMotion;
  let enVista = false;
  let temporizador = null;
  function reiniciarBarra() {
    barra.classList.remove('corriendo');
    void barra.offsetWidth;
    if (corriendo && enVista) barra.classList.add('corriendo');
  }
  const programar = () => {
    clearInterval(temporizador);
    if (corriendo && enVista) temporizador = setInterval(() => elegir(actual + 1, false), DURACION);
    reiniciarBarra();
  };
  const actualizarBoton = () => {
    btnRecorrido.setAttribute('aria-pressed', corriendo ? 'true' : 'false');
    btnRecorrido.setAttribute('aria-label', corriendo ? T('Pausar el recorrido automático', 'Pause the automatic tour') : T('Reanudar el recorrido automático', 'Resume the automatic tour'));
    btnRecorrido.querySelector('.icono-pausa')?.classList.toggle('hidden', !corriendo);
    btnRecorrido.querySelector('.icono-play')?.classList.toggle('hidden', corriendo);
  };
  function pausar() {
    corriendo = false;
    actualizarBoton();
    programar();
  }
  btnRecorrido.addEventListener('click', () => {
    corriendo = !corriendo;
    actualizarBoton();
    programar();
  });
  document.getElementById('lugar-anterior').addEventListener('click', () => elegir(actual - 1, true));
  document.getElementById('lugar-siguiente').addEventListener('click', () => elegir(actual + 1, true));

  let animado = false;
  const entrar = () => {
    if (animado) return;
    animado = true;
    if (!enVista) return void (animado = false);
    svg.classList.add('visible');
    const lista = Object.values(arcos);
    const mk = Object.values(marcas);
    if (gsap && !reduceMotion) {
      const tl = gsap.timeline({ delay: 0.6 });
      tl.to(mk[0], { opacity: 1, duration: 0.5 }, 0);
      lista.forEach((a, k) => {
        tl.to(a, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 0.3 + k * 0.22);
        tl.fromTo(mk[k + 1], { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(2.5)' }, 1.15 + k * 0.22);
      });
    } else {
      lista.forEach((a) => (a.style.strokeDashoffset = 0));
      mk.forEach((m) => (m.style.opacity = 1));
    }
  };
  new IntersectionObserver(([e]) => {
    enVista = e.isIntersecting;
    if (enVista) entrar();
    programar();
  }, { threshold: 0.25 }).observe(svg);

  alCambiarIdioma.push(() => {
    textosMapa();
    actualizarBoton();
    if (actual >= 0) pintar(LUG[actual], false);
  });
  const modo = document.getElementById('mapa-modo');
  modo?.addEventListener('click', () => {
    const congresos = modo.getAttribute('aria-checked') !== 'true';
    modo.setAttribute('aria-checked', String(congresos));
    LUG = congresos ? CONGRESOS : LUGARES;
    construir();
    textosMapa();
    actual = -1;
    animado = false;
    entrar();
    elegir(0, false);
  });

  actualizarBoton();
  elegir(0, false);
})();
