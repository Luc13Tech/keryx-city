/* KERYX CITY H₂ : fonctionnement commun du site */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const nombre = n => n.toLocaleString('fr-FR', { maximumFractionDigits: 2 });

  /* Chiffres : remplit chaque <span data-c="..."> depuis chiffres.js */
  const C = { ...window.CHIFFRES };
  C.vehiculesParJour = C.vehiculesParAn / C.joursParAn;
  $$('[data-c]').forEach(e => {
    const v = C[e.dataset.c];
    if (Number.isFinite(v)) e.textContent = nombre(v);
  });

  /* Menu sur téléphone */
  const menu = $('#menu'), bMenu = $('#ouvrir-menu');
  if (menu && bMenu) {
    const basculer = o => {
      menu.classList.toggle('ouvert', o);
      bMenu.setAttribute('aria-expanded', o);
      bMenu.textContent = o ? 'Fermer' : 'Menu';
    };
    bMenu.addEventListener('click', () => basculer(!menu.classList.contains('ouvert')));
    menu.addEventListener('click', e => e.target.closest('a') && basculer(false));
    addEventListener('keydown', e => e.key === 'Escape' && basculer(false));
  }

  /* Vidéo : YouTube n'est chargé qu'au clic */
  const video = $('#lecteur');
  if (video && /^[\w-]{11}$/.test(window.VIDEO_YOUTUBE || '')) {
    const b = document.createElement('button');
    b.className = 'bouton';
    b.type = 'button';
    b.textContent = 'Lire la vidéo';
    b.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${window.VIDEO_YOUTUBE}?autoplay=1&rel=0`;
      f.title = 'Vidéo de présentation de CITY H₂';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      video.replaceChildren(f);
    });
    $('.etat-video', video).replaceChildren(b);
  }

  /* Contact */
  const zone = $('#coordonnees'), K = window.CONTACT || {};
  if (zone) {
    const liens = [];
    const sujet = encodeURIComponent('CITY H₂ : demande du dossier complet');
    if (K.email) liens.push(['Écrire un e-mail', `mailto:${K.email}?subject=${sujet}`]);
    if (K.whatsapp) liens.push(['Écrire sur WhatsApp', `https://wa.me/${K.whatsapp.replace(/\D/g, '')}`]);
    if (liens.length) {
      zone.replaceChildren(...liens.map(([t, h]) => {
        const a = document.createElement('a');
        a.className = 'bouton';
        a.href = h;
        a.textContent = t;
        return a;
      }));
      if (K.ville) {
        const p = document.createElement('p');
        p.textContent = K.ville;
        zone.append(p);
      }
    }
  }

  /* Consultation hors connexion */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
