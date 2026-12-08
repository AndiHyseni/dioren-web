/* Dioren Arka – service worker i faqes hyrëse (2026-12-08).
   Vetëm për njoftimet: tregon njoftimin e sistemit dhe, kur klikohet, e sjell aplikacionin para syve
   dhe e hap kërkesën e agjentit. Nuk ruan asgjë dhe nuk ndryshon ngarkimin e faqeve. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var id = (e.notification.data || {}).id || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      list[i].postMessage({ dioren: 'hap', ku: 'kerkesa', id: id });
      if ('focus' in list[i]) return list[i].focus();
    }
    return self.clients.openWindow ? self.clients.openWindow('./') : null;
  }));
});
