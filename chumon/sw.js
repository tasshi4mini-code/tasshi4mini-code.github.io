// 注文アプリ Service Worker（入口だけ。中身はいつも最新の /kanri/ を読みます）
const VERSION = "chumon-v1";
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", e => { if (e.request.mode === "navigate") e.respondWith(fetch(e.request).catch(() => new Response("<meta charset=utf-8><p style='font:18px sans-serif;padding:20px'>インターネットにつながっていません</p>", { headers: { "Content-Type": "text/html; charset=utf-8" } }))); });
