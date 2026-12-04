(() => {
  const items = areas.map(area => `<li>${texto(area)}</li>`).join('');
  document.getElementById('areas-pista').innerHTML =
    `<ul class="areas-lista">${items}</ul><ul class="areas-lista areas-copia" aria-hidden="true">${items}</ul>`;
})();
