"use strict";
/* Service worker: cache-first app shell so the PWA opens offline/fast.
   Cross-origin requests (stop catalogue, ETA APIs, OSRM) are network-only
   here — the catalogue is cached separately in IndexedDB by app.js and
   ETA responses must never be served stale. */
var CACHE = "hk-transport-v20270101a";
var SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/style.css?v=20270101a",
  "./assets/app.js?v=20270101a",
  "./assets/favicon.svg",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./assets/icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key.indexOf("hk-transport-") === 0 && key !== CACHE
          ? caches.delete(key) : null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return; /* network-only */
  event.respondWith(
    caches.match(request, { ignoreSearch: false }).then(function (cached) {
      var network = fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE).then(function (cache) {
            cache.put(request, copy);
          });
        }
        return response;
      }).catch(function () {
        return cached || caches.match("./index.html");
      });
      /* Shell assets: serve cache immediately, refresh in background.
         Navigations: network-first so a new deploy shows up at once. */
      return request.mode === "navigate" ? network : (cached || network);
    })
  );
});
