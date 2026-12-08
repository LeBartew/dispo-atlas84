// Service worker minimal : permet l'installation de l'application sur le téléphone.
// Il ne met rien en cache : les données viennent toujours du serveur.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;padding:24px"><h2>Hors connexion</h2><p>Vérifiez votre réseau, puis rouvrez l\'application.</p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
