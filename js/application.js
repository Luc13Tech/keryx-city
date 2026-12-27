/* KERYX CITY H₂ : écrans, vidéo d'accueil et installation */
{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* ---------- Apparitions au défilement ----------
     Seuls les blocs placés sous la première vue attendent leur tour. */
  const blocs = '.intro, .essentiel > div, .tuiles a, .etapes li, .modules li, .protections li, .preuves li, .phases li, .durees, .cockpit, .resultats > div, .atelier > *, .vue-avant > *, .cote > *, .station, .contact, .verite, .video > *';
  const guetteur = 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches
    ? new IntersectionObserver(l => l.forEach(({ target: e, isIntersecting }) => {
      if (!isIntersecting) return;
      guetteur.unobserve(e);
      e.classList.remove('attente');
      e.querySelectorAll('.compteurs [data-c]').forEach(compter);
      setTimeout(() => e.classList.remove('arrive'), 2000);
    }), { rootMargin: '0px 0px -8% 0px' }) : null;
  const compter = e => {
    const texte = e.textContent, fin = window.CHIFFRES && Number(texte.replace(/\s/g, ''));
    if (!fin) return;
    const t0 = performance.now(), pas = t => {
      const x = Math.min(1, (t - t0) / 1100);
      e.textContent = x < 1 ? Math.round(fin * (1 - (1 - x) ** 3)).toLocaleString('fr-FR') : texte;
      if (x < 1) requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  };
  const preparer = ecran => {
    if (!guetteur || ecran.dataset.anime) return;
    ecran.dataset.anime = '1';
    const attendre = [...ecran.querySelectorAll(blocs)].filter(e => e.getBoundingClientRect().top > innerHeight * .92);
    attendre.forEach(e => {
      e.style.setProperty('--n', Math.min(4, [...e.parentNode.children].indexOf(e) % 4));
      e.classList.add('attente');
    });
    requestAnimationFrame(() => attendre.forEach(e => { e.classList.add('arrive'); guetteur.observe(e); }));
  };

  /* ---------- Écrans ---------- */
  const ecrans = $$('.ecran');
  /* Anciennes adresses et parties d'écran */
  const parties = { energie: 'technologie', systeme: 'technologie', pile: 'technologie', simulateur: 'technologie', recharge: 'technologie', securite: 'technologie', kii: 'usine', calendrier: 'projet', risques: 'projet', contact: 'projet', essentiel: 'accueil', film: 'accueil' };
  const fond = $('#fond'), pause = $('#pause-fond');
  const reduit = matchMedia('(prefers-reduced-motion: reduce)');
  let voulue = !reduit.matches, enVue = true;
  const portieres = $('#portieres');

  const jouer = () => {
    const visible = enVue && $('#e-accueil').classList.contains('actif') && !document.hidden;
    if (voulue && visible) fond.play().catch(() => {});
    else fond.pause();
  };
  const montrer = premiere => {
    const cle = location.hash.slice(1);
    const nom = parties[cle] || (document.getElementById('e-' + cle) ? cle : 'accueil');
    if (cle === 'contenu') return;
    const change = !$('#e-' + nom).classList.contains('actif');
    const maj = () => afficher(cle, nom, premiere, change);
    if (premiere || !change || reduit.matches || !document.startViewTransition) return maj();
    const t = document.startViewTransition(maj);
    t.ready.catch(() => {}); t.finished.catch(() => {});
  };
  const afficher = (cle, nom, premiere, change) => {
    ecrans.forEach(e => e.classList.toggle('actif', e.id === 'e-' + nom));
    $$('.menu a, .onglets-bas a').forEach(a => {
      if (a.hash === '#' + nom) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const titre = $('#e-' + nom).dataset.titre;
    document.title = nom === 'accueil' ? 'KERYX CITY H₂' : `${titre} | KERYX CITY H₂`;
    $$('#lecteur video').forEach(v => nom !== 'accueil' && v.pause());
    const partie = parties[cle] && document.getElementById(cle);
    if (nom === 'voiture' && portieres.preload !== 'auto') portieres.preload = 'auto';
    if (partie) partie.scrollIntoView({ behavior: change || reduit.matches ? 'instant' : 'smooth' });
    else if (!premiere) {
      scrollTo({ top: 0, behavior: 'instant' });
      $('#contenu').focus({ preventScroll: true });
    }
    if (change) preparer($('#e-' + nom));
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

  /* La vidéo s'arrête quand on ne la voit plus : le défilement reste fluide */
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { enVue = e.isIntersecting; jouer(); }, { threshold: .05 }).observe($('.hero'));

  /* Sous-menu : la partie visible est signalée */
  if ('IntersectionObserver' in window) {
    const liens = $$('.sous-menu a');
    const suivi = new IntersectionObserver(l => l.forEach(e => {
      if (e.isIntersecting) liens.forEach(a => {
        if (a.hash === '#' + e.target.id) {
          a.setAttribute('aria-current', 'true');
          a.parentNode.scrollTo({ left: a.offsetLeft - 60, behavior: 'smooth' });
        } else a.removeAttribute('aria-current');
      });
    }), { rootMargin: '-35% 0px -60% 0px' });
    liens.forEach(a => suivi.observe($(a.hash)));
  }

  document.documentElement.classList.add('pret');
  if (document.startViewTransition) document.documentElement.classList.add('vt');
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
