/* © 2026 Abebe Endalamaw (Joab). All Rights Reserved. */
/* UnitExams Service Worker v23 (Tasks on Home + Copyright & Anti-Copy) (Install Guard + Student Tasks Planner) (One-Question Exam Mode + Daily Exam 10 Qs) (Restored Original Hub + 26 Unified Notebooks) */
const SHELL_CACHE = 'unitexams-shell-v23';
const EXAMS_CACHE = 'unitexams-exams-v5';

const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './LICENSE',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png',
  './icons/apple-touch-icon.png'
];

const NOTE_FILES = [
  './notes/grade-9-biology.html',
  './notes/grade-10-biology.html',
  './notes/grade-11-biology.html',
  './notes/grade-12-biology.html',
  './notes/grade-9-chemistry.html',
  './notes/grade-10-chemistry.html',
  './notes/grade-11-chemistry.html',
  './notes/grade-12-chemistry.html',
  './notes/grade-9-mathematics.html',
  './notes/grade-10-mathematics.html',
  './notes/grade-11-mathematics.html',
  './notes/grade-12-mathematics.html',
  './notes/grade-9-physics.html',
  './notes/grade-10-physics.html',
  './notes/grade-11-physics.html',
  './notes/grade-12-physics.html',
  './notes/english-complete-notebook.html',
  './notes/sat-complete-notebook.html',
  './notes/agriculture-complete-notebook.html',
  './notes/it-complete-notebook.html',
  './notes/webdesign-module-1.html',
  './notes/webdesign-module-2.html',
  './notes/webdesign-module-3.html',
  './notes/webdesign-module-4.html',
  './notes/webdesign-module-5.html',
  './notes/webdesign-module-6.html'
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
  if (req.headers.get('range')) return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const scopePath = new URL('./', self.registration.scope).pathname;
  const relPath = url.pathname.startsWith(scopePath)
    ? './' + url.pathname.slice(scopePath.length)
    : null;

  const isExam = relPath !== null && relPath.startsWith('./exams/');
  const targetCache = isExam ? EXAMS_CACHE : SHELL_CACHE;
  const cacheKey = (isExam && url.search) ? (url.origin + url.pathname) : req;

  // Always network-first for navigations so Hub & exam/note updates land immediately,
  // while storing exams in EXAMS_CACHE so shell cache bumps never wipe cached exams.
  if (req.mode === 'navigate' || relPath === './' || relPath === './index.html') {
    event.respondWith(
      fetch(req).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(targetCache).then((cache) => cache.put(cacheKey, copy));
        }
        return response;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const fetchPromise = fetch(req).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(targetCache).then((cache) => cache.put(cacheKey, copy));
        }
        return response;
      }).catch(() => cached);

      return cached || fetchPromise.then((res) => res || new Response('Offline — reconnect once to cache this file.', {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      }));
    })
  );
});
