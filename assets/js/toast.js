let toastTimer;
const showToast = message => {
  const toast = document.getElementById('toast');
  document.getElementById('toast-text').textContent = message;
  toast.dataset.visible = 'true';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.dataset.visible = 'false'; }, 2600);
};

const copiar = async (valor, exito) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(valor);
    } else {
      const auxiliar = document.createElement('textarea');
      const foco = document.activeElement;
      auxiliar.value = valor;
      auxiliar.style.cssText = 'position:fixed;opacity:0';
      const dialogo = foco?.closest('dialog[open]');
      (dialogo || document.body).append(auxiliar);
      try {
        auxiliar.select();
        if (!document.execCommand('copy')) throw new Error('No se pudo copiar.');
      } finally {
        auxiliar.remove();
        foco?.focus();
      }
    }
    showToast(exito);
  } catch {
    showToast(valor);
  }
};
