(() => {
  const pageUrl = window.location.href.split('#')[0];
  const shareText = 'Misa Criolla · Navidad Nuestra — Programa de mano';
  const status = document.getElementById('share-status');
  const setStatus = (message) => { status.textContent = message; };

  document.getElementById('share-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`;
  document.getElementById('share-facebook').href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
  document.getElementById('share-x').href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(pageUrl)}`;

  document.getElementById('share-button').addEventListener('click', async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text: shareText, url: pageUrl });
      } catch (error) {
        if (error.name !== 'AbortError') setStatus('No se pudo abrir el menú para compartir.');
      }
    } else {
      try {
        await navigator.clipboard.writeText(pageUrl);
        setStatus('Enlace copiado. ¡Compartí el programa!');
      } catch {
        setStatus('Usá los enlaces de WhatsApp, Facebook o X para compartir.');
      }
    }
  });

  document.getElementById('copy-link').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setStatus('Enlace copiado. ¡Compartí el programa!');
    } catch {
      setStatus('No se pudo copiar automáticamente. Copiá la dirección desde tu navegador.');
    }
  });
})();
