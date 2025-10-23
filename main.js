if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/FirstCache_LSC/sw.js')
      .then(reg => console.log('[SW] Registrado', reg.scope))
      .catch(err => console.error('[SW] Falló registro', err));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('Main loaded');
});
