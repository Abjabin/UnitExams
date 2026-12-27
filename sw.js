/* UnitExams Service Worker — Complete Master Build (Prayer + 26 Unified Notebooks + 20 Exams) */
const SHELL_CACHE = 'unitexams-v-complete-shell';
const EXAMS_CACHE = 'unitexams-v-complete-exams';

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];

const NOTE_FILES = [
  './notes/agriculture-complete-notebook.html',
  './notes/english-complete-notebook.html',
  './notes/grade-10-biology.html',
  './notes/grade-10-chemistry.html',
  './notes/grade-10-mathematics.html',
  './notes/grade-10-physics.html',
  './notes/grade-11-biology.html',
  './notes/grade-11-chemistry.html',
  './notes/grade-11-mathematics.html',
  './notes/grade-11-physics.html',
  './notes/grade-12-biology.html',
  './notes/grade-12-chemistry.html',
  './notes/grade-12-mathematics.html',
  './notes/grade-12-physics.html',
  './notes/grade-9-biology.html',
  './notes/grade-9-chemistry.html',
  './notes/grade-9-mathematics.html',
  './notes/grade-9-physics.html',
  './notes/it-complete-notebook.html',
  './notes/sat-complete-notebook.html',
  './notes/webdesign-module-1.html',
  './notes/webdesign-module-2.html',
  './notes/webdesign-module-3.html',
  './notes/webdesign-module-4.html',
  './notes/webdesign-module-5.html',
  './notes/webdesign-module-6.html'
];

const EXAM_FILES = [
  './exams/biology/grade-10-biology.html',
  './exams/biology/grade-11-biology.html',
  './exams/biology/grade-12-biology.html',
  './exams/biology/grade-9-biology.html',
  './exams/chemistry/grade-10-chemistry.html',
  './exams/chemistry/grade-11-chemistry.html',
  './exams/chemistry/grade-12-chemistry.html',
  './exams/chemistry/grade-9-chemistry.html',
  './exams/english/english-grammar-and-vocabulary.html',
  './exams/english/english-reading-dialogue-and-writing.html',
  './exams/mathematics/grade-10-mathematics.html',
  './exams/mathematics/grade-11-mathematics.html',
  './exams/mathematics/grade-12-mathematics.html',
  './exams/mathematics/grade-9-mathematics.html',
  './exams/physics/grade-10-physics.html',
  './exams/physics/grade-11-physics.html',
  './exams/physics/grade-12-physics.html',
  './exams/physics/grade-9-physics.html',
  './exams/sat/sat-quantitative-reasoning.html',
  './exams/sat/sat-verbal-reasoning.html'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== EXAMS_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const scopePath = new URL('./', self.registration.scope).pathname;
  const relPath = url.pathname.startsWith(scopePath)
    ? './' + url.pathname.slice(scopePath.length)
    : null;

  const isExam = relPath !== null && relPath.startsWith('./exams/');
  const targetCache = isExam ? EXAMS_CACHE : SHELL_CACHE;

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;

      return fetch(req).then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(targetCache).then((cache) => cache.put(req, copy));
        }
        return response;
      }).catch(() => {
        if (req.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('Offline — reconnect once to cache this page for offline study.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      });
    })
  );
});
