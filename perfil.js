(() => {
  const people = {
    'daniel-espoz': { name: 'Daniel Espoz', role: 'Dirección general · Ballet Folklórico de la Provincia de Salta', photo: 'Daniel Espoz.png', doc: 'DANIEL ESPOZ.docx' },
    'patricia-padilla': { name: 'Patricia Padilla', role: 'Subdirección artística · Ballet Folklórico de la Provincia de Salta', photo: 'Patricia Padilla.png', doc: 'PATRICIA PADILLA.docx' },
    'marlene-ferlaza': { name: 'Marlene Ferlaza', role: 'Coreografía', photo: 'Marlene Ferlaza.png', doc: 'MARLENE FERLAZA.docx' },
    'german-bonetto': { name: 'Germán Bonetto', role: 'Guion y puesta en escena', photo: 'German Bonetto.png', doc: 'GERMÁN BONETTO.docx' },
    'martin-delia': { name: 'Martín D’Elía', role: 'Director invitado · Orquesta Sinfónica de Salta', photo: "Martin D'Elía.png", doc: 'MARTIN DꞌELÍA.docx' },
    'laura-fiorucci': { name: 'Laura Fiorucci', role: 'Dirección · Ballet de la Provincia de Salta', photo: 'Laura Fiorucci.png', doc: 'LAURA FIORUCCI.docx' },
    juglares: { name: 'Juglares', role: 'Voces invitadas', photo: 'Juglares.png', doc: 'Juglares.docx', members: 'Javier Yáñez · Marcos Saavedra · Marcos Moreno · David Salas' }
  };

  const repository = 'https://github.com/balletfolkloricodesalta-ai/MisaCriollaNavidadNuestra';
  const repoRaw = 'https://raw.githubusercontent.com/balletfolkloricodesalta-ai/MisaCriollaNavidadNuestra/main/';
  const encodePath = (filename) => encodeURIComponent(filename).replaceAll("'", '%27');
  const profile = people[new URLSearchParams(location.search).get('persona')];
  const root = document.getElementById('profile-detail');
  if (!root) return;

  if (!profile) {
    document.title = 'Perfil no encontrado | Misa Criolla';
    root.innerHTML = '<div class="profile-error"><p class="section-label">SEMBLANZA ARTÍSTICA</p><h1>Perfil no encontrado</h1><p>Volvé al programa para elegir otro integrante del equipo.</p><a class="back-link" href="index.html#equipo">Volver al equipo artístico</a></div>';
    return;
  }

  const photoUrl = repoRaw + encodePath(profile.photo);
  const docUrl = repoRaw + encodePath(profile.doc);
  const githubFileUrl = `${repository}/raw/refs/heads/main/${encodePath(profile.doc)}`;
  const viewerUrl = `https://docs.google.com/gview?embedded=1&url=${encodeURIComponent(docUrl)}`;
  const members = profile.members ? `<p class="profile-members">${profile.members}</p>` : '';

  document.title = `${profile.name} | Misa Criolla · Navidad Nuestra`;
  root.innerHTML = `
    <div class="profile-detail-photo${profile.name === 'Juglares' ? ' profile-juglares' : ''}">
      <img src="${photoUrl}" alt="${profile.name}" onerror="this.hidden=true;this.parentElement.classList.add('photo-unavailable')">
      <span class="profile-photo-mark" aria-hidden="true">✳</span>
    </div>
    <div class="profile-detail-copy">
      <p class="profile-detail-role">${profile.role}</p>
      <h1>${profile.name}</h1>
      ${members}
      <p class="profile-intro">Semblanza artística de ${profile.name}.</p>
      <section class="bio-document" aria-label="Biografía de ${profile.name}">
        <div class="bio-document-heading"><span>SEMBLANZA ARTÍSTICA</span><a href="${githubFileUrl}" target="_blank" rel="noopener">Descargar biografía ↓</a></div>
        <iframe title="Biografía de ${profile.name}" src="${viewerUrl}" loading="lazy"></iframe>
        <p class="bio-fallback">¿No se visualiza el documento? <a href="${githubFileUrl}" target="_blank" rel="noopener">Abrí o descargá la biografía</a>.</p>
      </section>
    </div>`;
})();
