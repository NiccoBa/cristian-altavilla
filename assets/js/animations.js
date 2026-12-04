(() => {
  window.lucide?.createIcons();

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const animar = gsap && ScrollTrigger && !reduceMotion;
  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const contar = (cifra, objetivo, prefijo) => {
    const actualizar = valor => { cifra.textContent = prefijo + Math.round(valor); };
    actualizar(objetivo);
    if (!animar) return;

    ScrollTrigger.create({
      trigger: cifra,
      start: 'top bottom',
      once: true,
      onEnter: () => {
        const estado = { valor: 0 };
        gsap.to(estado, {
          valor: objetivo,
          duration: 0.95,
          ease: 'power2.out',
          onUpdate: () => actualizar(estado.valor),
        });
      },
    });
  };

  const cifras = document.getElementById('cifras');
  if (cifras) {
    const valores = {
      consultorias: typeof experiencia === 'undefined' ? undefined : experiencia.length,
      libros: typeof libros === 'undefined' ? undefined : libros.length,
      anios: new Date().getFullYear() - 2007,
    };
    for (const cifra of cifras.querySelectorAll('[data-contar]')) {
      const objetivo = valores[cifra.dataset.contar] ?? Number(cifra.textContent);
      if (Number.isFinite(objetivo)) contar(cifra, objetivo, cifra.textContent.startsWith('+') ? '+' : '');
    }
  }

  if (ScrollTrigger && gsap) {
    for (const item of document.querySelectorAll('.timeline-item')) {
      ScrollTrigger.create({
        trigger: item,
        start: 'top 70%',
        onEnter: () => item.classList.add('is-active'),
        onLeaveBack: () => item.classList.remove('is-active'),
      });
    }
  }
  if (reduceMotion) return;

  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const panel = document.querySelector('.emblem-float');
    panel?.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const caja = panel.getBoundingClientRect();
      // Incluso en una esquina, la inclinación combinada queda por debajo de 6°.
      const x = Math.max(-1, Math.min(1, 2 * (event.clientX - caja.left) / caja.width - 1));
      const y = Math.max(-1, Math.min(1, 2 * (event.clientY - caja.top) / caja.height - 1));
      panel.style.setProperty('--tilt-x', (-4 * y) + 'deg');
      panel.style.setProperty('--tilt-y', (4 * x) + 'deg');
    });
    panel?.addEventListener('pointerleave', () => {
      panel.style.removeProperty('--tilt-x');
      panel.style.removeProperty('--tilt-y');
    });
    for (const card of document.querySelectorAll('.servicio')) {
      card.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        const caja = card.getBoundingClientRect();
        card.style.setProperty('--x', (event.clientX - caja.left) + 'px');
        card.style.setProperty('--y', (event.clientY - caja.top) + 'px');
      });
    }
  }
  if (!animar) return;

  const entrada = (elementos, inicio, demora = 0) => {
    if (!elementos.length) return;
    gsap.from(elementos, {
      ...inicio,
      duration: 0.75,
      stagger: 0.08,
      ease: 'power3.out',
      delay: demora,
      clearProps: 'transform,opacity',
    });
  };

  entrada(document.querySelectorAll('.hero-anim'), { y: 18, opacity: 0 }, 0.12);
  ScrollTrigger.batch('.reveal:not(.publicaciones-panel .reveal)', {
    start: 'top 98%',
    once: true,
    onEnter: batch => entrada(batch, { y: 20, opacity: 0 }),
  });

  const hitos = document.querySelectorAll('.hito-consultoria');
  if (hitos.length) {
    ScrollTrigger.batch(hitos, {
      start: 'top 98%',
      once: true,
      onEnter: batch => {
        batch.forEach(hito => hito.classList.add('hito-visible'));
        entrada(batch, { x: -16, opacity: 0.2 });
      },
    });
  }

  for (const linea of document.querySelectorAll('[data-scroll-line]')) {
    gsap.fromTo(linea, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: linea.closest('[data-scroll-timeline]'),
        start: 'top 80%',
        end: 'bottom 62%',
        scrub: 0.6,
      },
    });
  }
  addEventListener('load', () => ScrollTrigger.refresh());
})();
