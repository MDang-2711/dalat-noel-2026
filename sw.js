const CACHE='dalat-2026-v5';
const ASSETS=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icon.svg','./assets/dalat-blue-hour.png','./assets/dalat-mist-forest.jpg','./assets/dalat-pine-hills.jpg','./assets/dalat-forest-light.jpg','./assets/portrait-him.png','./assets/portrait-us.png','./assets/portrait-her.png','./assets/memory-hike.png','./assets/memory-mirror.png','./assets/mood-red-illustration.png','./assets/mood-smoking-portrait.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
