(() => {
  const people = {
    'daniel-espoz': { name: 'Daniel Espoz', role: 'Dirección general · Ballet Folklórico de la Provincia de Salta', photo: 'Daniel Espoz.png', doc: 'DANIEL ESPOZ.docx' },
    'patricia-padilla': { name: 'Patricia Padilla', role: 'Subdirección artística · Ballet Folklórico de la Provincia de Salta', photo: 'Patricia Padilla.png', doc: 'PATRICIA PADILLA.docx' },
    'marlene-ferlaza': { name: 'Marlene Ferlaza', role: 'Coreografía', photo: 'Marlene Ferlaza.png', doc: 'MARLENE FERLAZA.docx' },
    'german-bonetto': { name: 'Germán Bonetto', role: 'Guion y puesta en escena', photo: 'German Bonetto.png', doc: 'GERMÁN BONETTO.docx' },
    'martin-delia': { name: 'Martín D’Elía', role: 'Director invitado · Orquesta Sinfónica de Salta', photo: "Martin D'Elía.png", doc: 'MARTIN DꞌELÍA.docx' },
    'laura-fiorucci': { name: 'Laura Fiorucci', role: 'Dirección · Ballet de la Provincia de Salta', photo: 'Laura Fiorucci.png', doc: 'LAURA FIORUCCI.docx' },
    'juglares': { name: 'Juglares', role: 'Voces invitadas', photo: 'Juglares.png', doc: 'Juglares.docx', members: 'Javier Yáñez · Marcos Saavedra · Marcos Moreno · David Salas' }
  };
  const repoRaw = 'https://raw.githubusercontent.com/balletfolkloricodesalta-ai/MisaCriollaNavidadNuestra/main/';
  const profile = people[new URLSearchParams(location.search).get('persona')];
  const root = document.getElementById('profile-detail');
  if (!profile) {
    document.title = 'Perfil no encontrado | Misa Criolla';
    root.innerHTML = '<div class="profile-error"><p class="section-label">SEMBLANZA ARTÍSTICA</p><h1>Perfil no encontrado</h1><p>Volvé al programa para elegir otro integrante del equipo.</p><a class="button button-gold" href="index.html#equipo">Volver al equipo ↗</a></div>';
    return;
  }
  const photoUrl = repoRaw + encodeURIComponent(profile.photo).replaceAll("'", '%27');
  const docUrl = repoRaw + encodeURIComponent(profile.doc).replaceAll("'", '%27');
  const viewerUrl = 'https://docs.google.com/gview?embedded=1&url=' + encodeURIComponent(docUrl);
  document.title = `${profile.name} | Misa Criolla · Navidad Nuestra`;
  root.innerHTML = `<div class="profile-detail-photo"><img src="${photoUrl}" alt="${profile.name}" onerror="this.hidden=true;this.parentElement.classList.add('photo-unavailable')"><span class="profile-photo-mark">✳</span></div><div class="profile-detail-copy"><p class="section-label">SEMBLANZA ARTÍSTICA</p><p class="profile-detail-role">${profile.role}</p><h1>${profile.name}</h1>${profile.members ? `<p class="profile-members">${profile.members}</p>` : ''}<p class="profile-intro">Trayectoria y presentación artística.</p><div class="bio-document"><div class="bio-document-heading"><span>TRAYECTORIA</span><span>LECTURA EN LÍNEA</span></div><iframe title="Semblanza de ${profile.name}" src="${viewerUrl}" loading="lazy" referrerpolicy="no-referrer"></iframe><p class="bio-fallback">¿No se muestra el documento? <a href="${viewerUrl}" target="_blank" rel="noopener">Abrir semblanza en línea ↗</a></p></div></div>`;
})();
