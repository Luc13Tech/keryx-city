/* KERYX CITY H₂ : portières et schéma de l'énergie */
{
  /* ---------- Portières ----------
     La vidéo contient l'ouverture (première moitié) puis la fermeture (seconde). */
  const v = document.querySelector('#portieres'), b = document.querySelector('#bouton-portieres');
  if (v && b) {
    let etat = 'fermee';
    const texte = b.querySelector('span');
    const dire = (t, actif) => { texte.textContent = t; b.disabled = !actif; };
    const milieu = () => v.duration / 2;
    const arret = () => {
      if (etat === 'ouverture' && v.currentTime >= milieu() - .06) {
        v.pause(); etat = 'ouverte'; dire('Fermer les portières', true);
      }
      if (etat === 'ouverture') requestAnimationFrame(arret);
    };
    const echec = () => { etat = 'fermee'; v.pause(); dire('Ouvrir les portières', true); };
    b.addEventListener('click', () => {
      if (etat === 'fermee') {
        etat = 'ouverture'; dire('Ouverture', false);
        v.currentTime = 0;
        v.play().then(() => requestAnimationFrame(arret)).catch(echec);
      } else if (etat === 'ouverte') {
        etat = 'fermeture'; dire('Fermeture', false);
        v.play().catch(echec);
      }
    });
    v.addEventListener('ended', () => { etat = 'fermee'; dire('Ouvrir les portières', true); });
    v.addEventListener('error', echec);
  }

  /* ---------- Schéma : composants, branchée, en route, au freinage ---------- */
  const s = document.querySelector('#schema');
  if (s) {
    const onglets = [...s.querySelectorAll('[role=tab]')];
    const choisir = (o, focus) => {
      s.dataset.mode = o.dataset.mode;
      onglets.forEach(x => {
        const oui = x === o;
        x.setAttribute('aria-selected', oui);
        x.tabIndex = oui ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !oui;
      });
      if (focus) o.focus();
    };
    onglets.forEach((o, i) => {
      o.addEventListener('click', () => choisir(o));
      o.addEventListener('keydown', e => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); choisir(onglets[(i + d + onglets.length) % onglets.length], true); }
      });
    });
    choisir(onglets[0]);

    /* Composants : un point touché, ou les flèches */
    const points = [...s.querySelectorAll('.point')], plan = s.querySelector('.plan');
    let rang = 0;
    const piece = i => {
      rang = (i + points.length) % points.length;
      const p = points[rang];
      points.forEach(x => x.setAttribute('aria-pressed', x === p));
      plan.style.setProperty('--x', p.dataset.x);
      document.querySelector('#piece-nom').textContent = p.dataset.nom;
      document.querySelector('#piece-role').textContent = p.dataset.role;
    };
    points.forEach((p, i) => p.addEventListener('click', () => piece(i)));
    document.querySelector('#piece-avant').addEventListener('click', () => piece(rang - 1));
    document.querySelector('#piece-apres').addEventListener('click', () => piece(rang + 1));
    piece(0);
  }
}
