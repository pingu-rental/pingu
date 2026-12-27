// 品居:手機通知(放在 GitHub,和 index.html 同一層)
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data.json(); } catch (x) {}
  var jobs = [self.registration.showNotification(d.t || '品居', { body: d.b || '有新訊息,點開看看', icon: 'icon-192.png', badge: 'icon-192.png' })];
  if (self.navigator.setAppBadge && d.n) jobs.push(self.navigator.setAppBadge(d.n).catch(function () {}));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (l) {
    return l.length ? l[0].focus() : self.clients.openWindow('./');
  }));
});
