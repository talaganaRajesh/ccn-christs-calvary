// Minimal service worker: required for browsers to offer "Install app".
// Passes every request straight to the network; no offline caching.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
