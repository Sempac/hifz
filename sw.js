// Cache de l'application pour qu'elle s'ouvre sans internet.
// Changer VERSION quand la liste SHELL change (et le numéro affiché dans ⚙ : #app-version de index.html).
const VERSION = 'hifz-2.7';
// Cache durable : polices et données des pages du mushaf. Il n'est PAS vidé à chaque nouvelle version
// (« Télécharger le Coran » dans ⚙ le remplit pour lire hors ligne).
const PERSIST = 'hifz-persist';
const SHELL = [
  './',
  'index.html',
  'style.css',
  'app.js',
  'labo.js',
  'mushaf.js',
  'remote.js',
  'drill.js',
  'pron.js',
  'i18n.js',
  'manifest.webmanifest',
  'data/quran.json',
  'data/wbw.json',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== PERSIST).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // L'audio est lu en direct, pas mis en cache.
  if (url.hostname === 'everyayah.com') return;
  const saveIn = (name) => (res) => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(name).then((c) => c.put(e.request, copy));
    }
    return res;
  };
  const save = saveIn(VERSION);
  if (url.origin === location.origin && url.pathname.includes('/data/pages/')) {
    // pages du mushaf : réseau d'abord, copie durable (hors ligne même après une mise à jour)
    e.respondWith(fetch(e.request).then(saveIn(PERSIST)).catch(() => caches.match(e.request)));
  } else if (url.origin === location.origin) {
    // Fichiers de l'application : toujours la dernière version si le réseau répond,
    // sinon la copie en cache (utilisation hors ligne).
    // (no-cache : revérifie auprès du serveur au lieu d'utiliser le cache HTTP de 10 min)
    e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(save).catch(() => caches.match(e.request, { ignoreSearch: true })));
  } else if (url.hostname.endsWith('gstatic.com') || url.hostname === 'fonts.googleapis.com'
    || url.hostname === 'static.qurancdn.com' || url.hostname === 'verses.quran.com' || url.hostname === 'cdn.jsdelivr.net') {
    // Polices (Google, mushaf) et bibliothèques : mises en cache au premier chargement.
    e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then(saveIn(PERSIST))));
  }
});
