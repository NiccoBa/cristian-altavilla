(() => {
  const perfil = new URL('index.html', location.href).href;
  const dialogo = document.getElementById('dialogo-qr');
  const caja = document.getElementById('qr-codigo');
  document.getElementById('year').textContent = new Date().getFullYear();

  const vcard = () => {
    const escaparValor = value => String(value).replace(/([,;\\])/g, '\\$1').replace(/\r?\n/g, '\\n');
    const ficha = [
      'BEGIN:VCARD', 'VERSION:3.0',
      `N:${escaparValor(FICHA.apellido)};${escaparValor(FICHA.pila)};;;`,
      `FN:${escaparValor(FICHA.nombre)}`,
      `TITLE:${escaparValor(T(...FICHA.titulo))}`,
      `ORG:${escaparValor(FICHA.org)}`,
      `NOTE:${escaparValor(T(...FICHA.cargo))}`,
      `EMAIL;TYPE=INTERNET:${FICHA.email}`,
      `TEL;TYPE=CELL:${FICHA.telefono}`,
      `URL:${escaparValor(perfil)}`,
      `X-SOCIALPROFILE;TYPE=linkedin:${FICHA.linkedin}`,
      'END:VCARD',
    ];
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(new Blob([ficha.join('\r\n') + '\r\n'], { type: 'text/vcard;charset=utf-8' }));
    enlace.download = 'cristian-altavilla.vcf';
    document.body.append(enlace);
    enlace.click();
    setTimeout(() => {
      URL.revokeObjectURL(enlace.href);
      enlace.remove();
    }, 500);
    showToast(T('Ficha de contacto descargada', 'Contact card downloaded'));
  };
  for (const boton of document.querySelectorAll('[data-vcard]')) boton.addEventListener('click', vcard);
  for (const boton of document.querySelectorAll('[data-copy-email]')) {
    boton.addEventListener('click', () => copiar(FICHA.email, T('Correo copiado al portapapeles', 'Email copied to clipboard')));
  }
  for (const boton of document.querySelectorAll('[data-compartir]')) {
    boton.addEventListener('click', async () => {
      if (navigator.share && matchMedia('(pointer: coarse)').matches) {
        try {
          await navigator.share({ title: FICHA.nombre, url: perfil });
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      if (!caja.hasChildNodes()) {
        caja.textContent = perfil;
        if (window.qrcode) {
          const qr = window.qrcode(0, 'M');
          qr.addData(perfil);
          qr.make();
          caja.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
        }
      }
      dialogo.showModal();
    });
  }
  document.getElementById('qr-copiar').addEventListener('click', () => copiar(perfil, T('Enlace copiado', 'Link copied')));
  document.getElementById('qr-cerrar').addEventListener('click', () => dialogo.close());
  dialogo.addEventListener('click', ev => { if (ev.target === dialogo) dialogo.close(); });

  const form = document.getElementById('form-contacto');
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const datos = new FormData(form);
    const nombre = String(datos.get('nombre') || '').trim();
    const mensaje = String(datos.get('mensaje') || '').trim();
    if (!nombre || !mensaje) {
      showToast(T('Completá tu nombre y el mensaje.', 'Please enter your name and message.'));
      form.elements.namedItem(nombre ? 'mensaje' : 'nombre').focus();
      return;
    }
    const marcado = form.querySelector('[name="motivo"]:checked');
    const motivo = marcado?.labels[0]?.textContent.trim() || datos.get('motivo');
    const asunto = motivo ? motivo + ' — ' + nombre : nombre;
    location.href = `mailto:${FICHA.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje + '\n\n' + nombre)}`;
  });
})();
