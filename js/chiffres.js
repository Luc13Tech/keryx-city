/* ============================================================
   KERYX CITY H₂ : tous les chiffres modifiables de l'application
   Changez une valeur ici, elle change partout dans l'application.
   Gardez les guillemets quand il y en a, et la virgule en fin de ligne.
   ============================================================ */
window.CHIFFRES = {
  /* L'usine */
  vehiculesParAn: 1000,        // capacité visée
  joursParAn: 250,             // jours de production (la cadence par jour est calculée)
  placesParc: 200,             // parc à étages

  /* La voiture (objectifs et hypothèses) */
  autonomie: 400,              // km visés au total
  batterieKwh: 40,
  batterieKm: 220,
  hydrogeneComplementKg: 1.6,  // pour atteindre 400 km avec la batterie pleine

  /* Hydrogène : plein complet */
  hydrogeneKg: 4.14,
  eauKg: 37,
  electriciteKwh: 228,

  /* La station domestique */
  stationKwh: 48,
  stationM2: 5
};

/* Vidéo : collez l'identifiant YouTube entre les guillemets.
   Exemple : pour youtube.com/watch?v=AbCdEf12345, écrivez "AbCdEf12345".
   Vide = l'application utilise le fichier ci-dessous, ou affiche « Vidéo en préparation ». */
window.VIDEO_YOUTUBE = "";

/* En attendant YouTube : le film déposé avec l'application.
   Dès que VIDEO_YOUTUBE est rempli, YouTube prend la place. */
window.VIDEO_FICHIER = "";

/* Contact : tant qu'une ligne est vide, son bouton n'apparaît pas.
   WhatsApp : indicatif du pays puis numéro, chiffres seulement. */
window.CONTACT = {
  email: "infos@luckilycity.com",
  telephone: "+221 78 485 56 99",
  whatsapp: "221784855699",
  ville: ""
};
