"use strict";

const CACHE_NAME = "classmate-shell-v11";
const APP_PATH = "app/index.html";
const ASSETS = [
  `./${APP_PATH}`,
  "./app/manifest.webmanifest",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((key) => key.startsWith("classmate-shell-") && key !== CACHE_NAME)
        .map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== "GET" || requestUrl.origin !== self.location.origin || requestUrl.pathname.startsWith("/__/")) return;
  // Always check the network first and never cache the HTML shell. This keeps hosted
  // deployments current while preserving cached static assets for offline use.
  const isHtml = event.request.mode === "navigate" || requestUrl.pathname.endsWith(".html") || requestUrl.pathname.endsWith("/");
  event.respondWith(
    fetch(event.request).then((response) => {
      if (response.ok && !isHtml) {
        const copy = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy)));
      }
      return response;
    }).catch((error) => caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      throw error;
    }))
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const action = event.action;
  const details = event.notification.data || {};
  const target = new URL(`./${APP_PATH}`, self.registration.scope);
  if (details.date) target.searchParams.set("date", details.date);
  if (details.id) target.searchParams.set("id", details.id);
  if (Number.isInteger(details.slot)) target.searchParams.set("slot", String(details.slot));
  if (details.subject) target.searchParams.set("subject", details.subject);
  if (details.extra) target.searchParams.set("extra", "1");
  if (action) target.searchParams.set("classAction", action);

  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
    const client = clients.find((item) => item.url.startsWith(self.registration.scope));
    if (client && action) {
      client.postMessage({
        type: "class-action",
        id: details.id,
        date: details.date,
        slot: details.slot,
        subject: details.subject,
        extra: details.extra,
        action
      });
      return client.focus();
    }
    if (client) return client.navigate(target.href).then((page) => page && page.focus());
    return self.clients.openWindow(target.href);
  }));
});
