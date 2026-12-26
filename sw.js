/* UnitExams Service Worker v12 (Clean Minimal + 9 Deep Short Notes Precached) */
const SHELL_CACHE = 'unitexams-shell-v12';
const EXAMS_CACHE = 'unitexams-exams-v3';

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png',
  './notes/english.html',
  './notes/mathematics.html',
  './notes/physics.html',
  './notes/chemistry.html',
  './notes/biology.html',
  './notes/sat.html',
  './notes/it.html',
  './notes/web-design.html',
  './notes/agriculture.html'
];

const EXAM_FILES = [
  './exams/mathematics/grade-9-mathematics.html',
  './exams/mathematics/grade-10-mathematics.html',
  './exams/mathematics/grade-11-mathematics.html',
  './exams/mathematics/grade-12-mathematics.html',
  './exams/physics/grade-9-physics.html',
  './exams/physics/grade-10-physics.html',
  './exams/physics/grade-11-physics.html',
  './exams/physics/grade-12-physics.html',
  './exams/chemistry/grade-9-chemistry.html',
  './exams/chemistry/grade-10-chemistry.html',
  './exams/chemistry/grade-11-chemistry.html',
  './exams/chemistry/grade-12-chemistry.html',
  './exams/biology/grade-9-biology.html',
  './exams/biology/grade-10-biology.html',
  './exams/biology/grade-11-biology.html',
  './exams/biology/grade-12-biology.html',
  './exams/sat/sat-quantitative-reasoning.html',
  './exams/sat/sat-verbal-reasoning.html',
  './exams/english/english-grammar-and-vocabulary.html',
  './exams/english/english-reading-dialogue-and-writing.html'
];

// Updated exam HTMLs to selectively evict from EXAMS_CACHE so phones re-download fresh copies
const UPDATED_EXAM_SUFFIXES = [
  '/exams/physics/grade-9-physics.html',
  '/exams/physics/grade-10-physics.html',
  '/exams/physics/grade-11-physics.html',
  '/exams/physics/grade-12-physics.html',
  '/exams/english/english-grammar-and-vocabulary.html',
  '/exams/english/english-reading-dialogue-and-writing.html'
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
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k !== SHELL_CACHE && k !== EXAMS_CACHE)
          .map((k) => caches.delete(k))
      );

      if (keys.includes(EXAMS_CACHE)) {
        const examCache = await caches.open(EXAMS_CACHE);
        const requests = await examCache.keys();
        await Promise.all(
          requests
            .filter((req) => {
              const pathname = new URL(req.url).pathname;
              return UPDATED_EXAM_SUFFIXES.some((suffix) => pathname.endsWith(suffix) || req.url.endsWith(suffix));
            })
            .map((req) => examCache.delete(req))
        );
      }

      await self.clients.claim();
    })()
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
        return new Response('Offline — open UnitExams and tap "Save All for Offline" when online.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      });
    })
  );
});
