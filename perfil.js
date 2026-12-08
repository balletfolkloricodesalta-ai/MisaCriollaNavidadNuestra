(() => {
  const people = {
    'daniel-espoz': { name: 'Daniel Espoz', role: 'Dirección general · Ballet Folklórico de la Provincia de Salta', photo: 'Daniel Espoz.png', doc: 'DANIEL ESPOZ.docx' },
    'patricia-padilla': { name: 'Patricia Padilla', role: 'Subdirección artística · Ballet Folklórico de la Provincia de Salta', photo: 'Patricia Padilla.png', doc: 'PATRICIA PADILLA.docx' },
    'marlene-ferlaza': { name: 'Marlene Ferlaza', role: 'Coreografía', photo: 'Marlene Ferlaza.png', doc: 'MARLENE FERLAZA.docx' },
    'german-bonetto': { name: 'Germán Bonetto', role: 'Guion y puesta en escena', photo: 'German Bonetto.png', doc: 'GERMÁN BONETTO.docx' },
    'martin-delia': { name: 'Martín D’Elía', role: 'Director invitado · Orquesta Sinfónica de Salta', photo: "Martin D'Elía.png", doc: 'MARTIN DꞌELÍA.docx' },
    'laura-fiorucci': { name: 'Laura Fiorucci', role: 'Dirección · Ballet de la Provincia de Salta', photo: 'Laura Fiorucci.png', doc: 'LAURA FIORUCCI.docx' },
    juglares: { name: 'Juglares', role: 'Voces invitadas', photo: 'Juglares.png', doc: 'Juglares.docx', members: 'Javier Yáñez · Marcos Saavedra · Marcos Moreno · David Salas' },
    'sabrina-wehner': { name: 'Sabrina Wehner', role: 'Artista invitada', photo: 'Sabrina W.png', doc: 'SABRINA WEHNER.docx' }
  };

  const repoRaw = 'https://raw.githubusercontent.com/balletfolkloricodesalta-ai/MisaCriollaNavidadNuestra/main/';
  const encodePath = (filename) => encodeURIComponent(filename).replaceAll("'", '%27');
  const profile = people[new URLSearchParams(location.search).get('persona')];
  const root = document.getElementById('profile-detail');
  if (!root) return;

  const style = document.createElement('style');
  style.textContent = `
    .profile-juglares img{object-fit:contain!important;object-position:center;background:#e8dfce}
    .bio-text{white-space:pre-wrap;overflow-wrap:anywhere;color:#39362f;font:16px/1.8 var(--sans,Arial,sans-serif);padding:20px;background:#fff;border:1px solid #ded6c7;min-height:180px}
    .bio-status{font-size:14px;line-height:1.6;color:#696456}
    .bio-links{display:flex;flex-wrap:wrap;gap:14px;margin:12px 0}
  `;
  document.head.appendChild(style);

  if (!profile) {
    document.title = 'Perfil no encontrado | Misa Criolla';
    root.innerHTML = '<div class="profile-error"><p class="section-label">SEMBLANZA ARTÍSTICA</p><h1>Perfil no encontrado</h1><p>Volvé al programa para elegir otro integrante del equipo.</p><a class="back-link" href="index.html#equipo">Volver al equipo artístico</a></div>';
    return;
  }

  const photoUrl = repoRaw + encodePath(profile.photo);
  const docUrl = repoRaw + encodePath(profile.doc);
  const membersMarkup = profile.members ? `<p class="profile-members">${profile.members}</p>` : '';

  document.title = `${profile.name} | Misa Criolla · Navidad Nuestra`;
  root.innerHTML = `
    <div class="profile-detail-photo${profile.name === 'Juglares' ? ' profile-juglares' : ''}">
      <img src="${photoUrl}" alt="${profile.name}" onerror="this.hidden=true;this.parentElement.classList.add('photo-unavailable')">
      <span class="profile-photo-mark" aria-hidden="true">✳</span>
    </div>
    <div class="profile-detail-copy">
      <p class="profile-detail-role">${profile.role}</p>
      <h1>${profile.name}</h1>
      ${membersMarkup}
      <p class="profile-intro">Semblanza artística de ${profile.name}.</p>
      <section class="bio-document" aria-label="Biografía de ${profile.name}">
        <div class="bio-document-heading"><span>SEMBLANZA ARTÍSTICA</span></div>
        <p class="bio-status" id="bio-status" role="status" aria-live="polite">Cargando biografía…</p>
        <div class="bio-links"><a href="${docUrl}" target="_blank" rel="noopener">Abrir o descargar el archivo original ↓</a></div>
        <div class="bio-text" id="bio-text" hidden></div>
      </section>
    </div>`;

  // Render the DOCX as readable text in the page instead of relying on the
  // Google Docs iframe, which can fail to load in Firefox or with privacy tools.
  const status = document.getElementById('bio-status');
  const textBox = document.getElementById('bio-text');
  const loadMammoth = () => new Promise((resolve, reject) => {
    if (window.mammoth) return resolve(window.mammoth);
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js';
    script.onload = () => window.mammoth ? resolve(window.mammoth) : reject(new Error('No se pudo cargar el lector de documentos.'));
    script.onerror = () => reject(new Error('No se pudo cargar el lector de documentos.'));
    document.head.appendChild(script);
  });

  fetch(docUrl)
    .then((response) => {
      if (!response.ok) throw new Error(`No se pudo obtener el documento (${response.status}).`);
      return response.arrayBuffer();
    })
    .then((arrayBuffer) => loadMammoth().then((mammoth) => mammoth.extractRawText({ arrayBuffer })))
    .then((result) => {
      const biography = result.value.trim();
      if (!biography) throw new Error('El documento no contiene texto legible.');
      textBox.textContent = biography;
      textBox.hidden = false;
      status.hidden = true;
    })
    .catch((error) => {
      status.textContent = `No se pudo mostrar la biografía automáticamente. ${error.message} Usá el enlace para abrir o descargar el archivo original.`;
    });
})();
