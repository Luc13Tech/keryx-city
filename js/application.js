/* KERYX CITY H₂ : écrans, vidéo d'accueil et installation */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* ---------- Écrans ---------- */
  const ecrans = $$('.ecran');
  /* Anciennes adresses et parties d'écran */
  const parties = { energie: 'technologie', systeme: 'technologie', pile: 'technologie', simulateur: 'technologie', recharge: 'technologie', securite: 'technologie', kii: 'usine', calendrier: 'projet', risques: 'projet', contact: 'projet', essentiel: 'accueil', film: 'accueil' };
  const fond = $('#fond'), pause = $('#pause-fond');
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  let voulue = !reduit.matches;

  const jouer = () => {
    const visible = $('#e-accueil').classList.contains('actif') && !document.hidden;
    if (voulue && visible) fond.play().catch(() => {});
    else fond.pause();
  };
  const montrer = premiere => {
    const cle = location.hash.slice(1);
    const nom = parties[cle] || (document.getElementById('e-' + cle) ? cle : 'accueil');
    if (cle === 'contenu') return;
    ecrans.forEach(e => e.classList.toggle('actif', e.id === 'e-' + nom));
    $$('.menu a, .onglets-bas a').forEach(a => {
      if (a.hash === '#' + nom) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const titre = $('#e-' + nom).dataset.titre;
    document.title = nom === 'accueil' ? 'KERYX CITY H₂' : `${titre} | KERYX CITY H₂`;
    $$('#lecteur video').forEach(v => nom !== 'accueil' && v.pause());
    const partie = parties[cle] && document.getElementById(cle);
    if (partie) partie.scrollIntoView({ behavior: 'instant' });
    else if (!premiere) {
      scrollTo({ top: 0, behavior: 'instant' });
      $('#contenu').focus({ preventScroll: true });
    }
    jouer();
  };

  /* ---------- Vidéo d'accueil : seule, sans son, en boucle ---------- */
  const portrait = matchMedia('(orientation: portrait) and (max-width: 940px)');
  const source = () => {
    fond.src = portrait.matches ? fond.dataset.telephone : fond.dataset.ordinateur;
    jouer();
  };
  const etiquette = () => {
    pause.textContent = voulue ? 'Pause' : 'Lecture';
    pause.setAttribute('aria-label', voulue ? "Mettre la vidéo d'accueil en pause" : "Lire la vidéo d'accueil");
  };
  fond.muted = true;
  pause.addEventListener('click', () => { voulue = !voulue; etiquette(); jouer(); });
  portrait.addEventListener('change', source);
  document.addEventListener('visibilitychange', jouer);

  document.documentElement.classList.add('pret');
  addEventListener('hashchange', () => montrer(false));
  montrer(true);
  etiquette();
  source();

  /* ---------- Installation ---------- */
  const bouton = $('#installer'), aide = $('#aide-installation');
  let invitation = null;
  const installee = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  bouton.hidden = installee;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); invitation = e; });
  addEventListener('appinstalled', () => { bouton.hidden = true; });
  bouton.addEventListener('click', async () => {
    if (invitation) {
      invitation.prompt();
      await invitation.userChoice;
      invitation = null;
      return;
    }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    $('#texte-aide').textContent = ios
      ? "Dans Safari, touchez « Partager », puis « Sur l'écran d'accueil »."
      : "Ouvrez le menu de votre navigateur, puis choisissez « Installer l'application » ou « Ajouter à l'écran d'accueil ».";
    aide.showModal();
  });
}
