(() => {
  const pageUrl = window.location.href.split('#')[0];
  const shareText = 'Misa Criolla · Navidad Nuestra — Programa de mano';
  const status = document.getElementById('share-status');
  const setStatus = (message) => { if (status) status.textContent = message; };

  // Use the corrected PDF currently stored in the repository for every program link.
  const programPdf = './PROGRAMA%20DE%20MANO%20Misa%20Criolla%2011%2012%2013%20diciembre%202026.pdf';
  const programFilename = 'PROGRAMA DE MANO Misa Criolla 11 12 13 diciembre 2026.pdf';
  document.querySelectorAll('a').forEach((link) => {
    const text = link.textContent.trim();
    const href = link.getAttribute('href') || '';
    if (/descargar programa/i.test(text) || /PROGRAMA/i.test(href)) {
      link.href = programPdf;
      link.setAttribute('download', programFilename);
      link.setAttribute('type', 'application/pdf');
    }
  });

  // Firefox ignores the download attribute on cross-origin image links. Show the
  // complete Juglares portrait and remove the retired comments/guestbook area.
  const style = document.createElement('style');
  style.textContent = '.profile-card-wide img{object-fit:contain!important;object-position:center!important;background:#ece5d7}.profile-detail-photo img[src*="Juglares"]{object-fit:contain!important;object-position:center!important;background:#ece5d7}';
  document.head.appendChild(style);
  document.querySelectorAll('#comentarios, .guestbook').forEach((section) => section.remove());
  document.querySelectorAll('a[href="#comentarios"]').forEach((link) => link.remove());

  const whatsapp = document.getElementById('share-whatsapp');
  if (!whatsapp) return;
  whatsapp.href = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`;
  const facebook = document.getElementById('share-facebook');
  if (facebook) facebook.href = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`;
  const x = document.getElementById('share-x');
  if (x) x.href = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(pageUrl)}`;
  const shareButton = document.getElementById('share-button');
  if (shareButton) shareButton.addEventListener('click', async () => {
    if (navigator.share) {
      try { await navigator.share({ title: document.title, text: shareText, url: pageUrl }); }
      catch (error) { if (error.name !== 'AbortError') setStatus('No se pudo abrir el menú para compartir.'); }
    } else {
      try { await navigator.clipboard.writeText(pageUrl); setStatus('Enlace copiado. ¡Compartí el programa!'); }
      catch { setStatus('Usá los enlaces de WhatsApp, Facebook o X para compartir.'); }
    }
  });
  const copyLink = document.getElementById('copy-link');
  if (copyLink) copyLink.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(pageUrl); setStatus('Enlace copiado. ¡Compartí el programa!'); }
    catch { setStatus('No se pudo copiar automáticamente. Copiá la dirección desde tu navegador.'); }
  });
})();
