// Take01 Studio: la app se ha mudado a /app/. Este service worker antiguo se retira solo.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(self.registration.unregister());
});
