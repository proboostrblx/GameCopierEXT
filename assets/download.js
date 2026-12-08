const download = document.querySelector('#download');
const status = document.querySelector('#download-status');

function showStatus(message) {
  status.textContent = message;
  status.hidden = !message;
}

if (location.protocol !== 'file:') {
  download.removeAttribute('href');
  download.setAttribute('aria-disabled', 'true');

  fetch('./assets/download.json', { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error('Índice no disponible');
      return response.json();
    })
    .then(name => {
      if (typeof name !== 'string' || /[/\\]/.test(name) || !/\.zip$/i.test(name)) {
        showStatus('Todavía no hay un ZIP disponible.');
        return;
      }

      download.href = './downloads/' + encodeURIComponent(name);
      download.removeAttribute('aria-disabled');
    })
    .catch(() => {
      showStatus('La descarga estará disponible cuando GitHub Pages termine de publicar la web.');
    });
}
