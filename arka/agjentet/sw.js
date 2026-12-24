/* Dioren Agjentët – service worker i faqes së agjentëve (2026-12-23; kopje e ../sw.js me ikonat nga dosja prind).
   Vetëm për njoftimet: merr njoftimin nga Firebase edhe kur aplikacioni është i mbyllur dhe e tregon;
   kur klikohet, e sjell aplikacionin para syve dhe hap kërkesën e agjentit ose detyrën.
   Nuk ruan asgjë dhe nuk ndryshon ngarkimin e faqeve. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener('push', function (e) {
  var d = {};
  try { var j = e.data ? e.data.json() : {}; d = j.data || j || {}; } catch (x) { d = { teksti: e.data ? e.data.text() : '' }; }
  var opt = { body: d.teksti || '', icon: '../icon-192.png?v=2', badge: '../favicon-32.png?v=2', tag: d.tag || 'dioren', renotify: true, data: d };
  e.waitUntil(self.registration.showNotification(d.titulli || 'Dioren Agjentët', opt));
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var d = e.notification.data || {};
  // Njoftimet e vjetra (nga aplikacioni i hapur) kishin vetëm { id }: ato janë kërkesa, ose detyra kur id fillon me "DET:".
  var id = String(d.id || ''), ku = d.ku || (id.indexOf('DET:') === 0 ? 'detyra' : 'kerkesa');
  if (id.indexOf('DET:') === 0) id = id.slice(4);
  var msg = { dioren: 'hap', ku: ku, id: id };
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      list[i].postMessage(msg);
      if ('focus' in list[i]) return list[i].focus();
    }
    // Aplikacioni ishte i mbyllur: hapet faqja hyrëse, që pastaj ia jep aplikacionit kërkesën/detyrën që duhet hapur.
    return self.clients.openWindow ? self.clients.openWindow('./?hap=' + encodeURIComponent(JSON.stringify(msg))) : null;
  }));
});
