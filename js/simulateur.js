/* KERYX CITY H₂ : simulateur de trajet, calculé depuis chiffres.js
   La batterie sert d'abord, l'hydrogène prend le relais. */
{
  const $ = s => document.querySelector(s), C = window.CHIFFRES;
  const curseur = $('#s-curseur');
  const n = (v, d = 1) => v.toLocaleString('fr-FR', { maximumFractionDigits: d });
  const kgParKm = C.hydrogeneComplementKg / (C.autonomie - C.batterieKm);
  const kwhParKg = C.electriciteKwh / C.hydrogeneKg;
  /* À la demi-heure près sous 3 h, à l'heure près au-delà */
  const duree = h => {
    if (h < 1) return "moins d'1\u00a0h";
    const d = h < 3 ? Math.round(h * 2) / 2 : Math.round(h);
    return `environ ${Math.floor(d)}\u00a0h${d % 1 ? '\u00a030' : ''}`;
  };
  const arc = (e, part) => { e.style.strokeDasharray = `${part} 200`; e.style.opacity = part > 0 ? 1 : 0; };

  const calculer = () => {
    const km = +curseur.value;
    const surBatterie = Math.min(km, C.batterieKm);
    const kwh = C.batterieKwh * surBatterie / C.batterieKm;
    const kg = (km - surBatterie) * kgParKm;
    const total = kwh + kg * kwhParKg;
    const reste = 100 - 100 * surBatterie / C.batterieKm;
    $('#s-km').textContent = `${km}\u00a0km`;
    curseur.setAttribute('aria-valuetext', `${km} kilomètres`);
    $('#s-bat').textContent = `${n(reste, 0)}\u00a0%`;
    $('#s-hyd').textContent = `${n(kg)}\u00a0kg`;
    arc($('#arc-bat'), reste);
    arc($('#arc-hyd'), 100 * kg / C.hydrogeneComplementKg);
    $('#s-kwh').textContent = `environ ${n(total, 0)}\u00a0kWh`;
    $('#s-3').textContent = duree(total / 3);
    $('#s-7').textContent = duree(total / 7);
  };
  curseur.max = C.autonomie;
  curseur.addEventListener('input', calculer);
  document.querySelectorAll('[data-km]').forEach(b => b.addEventListener('click', () => { curseur.value = b.dataset.km; calculer(); }));
  calculer();
}
