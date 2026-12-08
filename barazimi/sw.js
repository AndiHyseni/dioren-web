/* La Tarte – service worker i faqes hyrëse (2026-12-08, version 47).
   Vetëm për njoftimet: merr njoftimin nga Firebase edhe kur aplikacioni është i mbyllur dhe e tregon;
   kur klikohet, e sjell aplikacionin para syve dhe hap barazimin. Nuk ruan asgjë dhe nuk ndryshon ngarkimin e faqeve. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var d = {};
  try { var j = e.data ? e.data.json() : {}; d = j.data || j || {}; } catch (x) { d = { teksti: e.data ? e.data.text() : '' }; }
  var opt = { body: d.teksti || '', icon: 'icon-192.png', badge: 'favicon-32.png', tag: d.tag || 'latarte', renotify: true, data: d };
  e.waitUntil(self.registration.showNotification(d.titulli || 'La Tarte', opt));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var d = e.notification.data || {};
  var msg = { laTarte: 'hap', ku: d.ku || '', lokali: d.lokali || '', data: d.data || '' };
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      list[i].postMessage(msg);
      if ('focus' in list[i]) return list[i].focus();
    }
    // Aplikacioni ishte i mbyllur: hapet faqja hyrëse, që pastaj ia jep aplikacionit barazimin që duhet hapur.
    return self.clients.openWindow ? self.clients.openWindow('./?hap=' + encodeURIComponent(JSON.stringify(msg))) : null;
  }));
});
