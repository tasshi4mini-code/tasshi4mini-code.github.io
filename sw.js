// いちばん上のフォルダの Service Worker：まちがえて入った注文アプリ用を消すためのもの（自分で登録を解除します）
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.registration.unregister()));
