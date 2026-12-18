// Replaces the service worker of the old Gatsby site (gatsby-plugin-offline), which
// keeps serving its cached pages to returning visitors until it is unregistered.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", event => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister();
      const keys = await caches.keys();
      await Promise.all(keys.map(key => caches.delete(key)));
      const clients = await self.clients.matchAll({ type: "window" });
      clients.forEach(client => client.navigate(client.url));
    })()
  );
});
