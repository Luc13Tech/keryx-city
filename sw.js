/* KERYX CITY H₂ : consultation hors connexion.
   La version augmente à chaque livraison. */
const VERSION = 'keryx-city-v5';
const BASE = ['./', 'css/style.css', 'js/chiffres.js', 'js/site.js', 'js/application.js', 'js/animations.js', 'js/simulateur.js',
  'polices/tinos-400.woff2', 'polices/tinos-700.woff2', 'images/accueil.webp', 'images/accueil-telephone.webp',
  'images/usine-parc.webp', 'images/usine-soudage.webp', 'images/voiture-avant.webp', 'images/voiture-face.webp', 'images/icone-192.png',
  'images/logo-keryx.png', 'images/portieres-fermees.webp', 'images/transparence.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(k => Promise.all(k.filter(n => n.startsWith('keryx-city-') && n !== VERSION).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
/* Réseau d'abord : un chiffre modifié apparaît tout de suite. Sans réseau : copie gardée. */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.mp4')) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put(e.request, copie))); }
    return r;
  }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
