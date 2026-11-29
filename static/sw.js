// 客戶管理 APP service worker
// 只暫存圖示；所有頁面與資料一律即時向伺服器取得，手機上不留客戶資料。
const CACHE = 'fcn-app-v1';
const ASSETS = [
  '/static/icons/icon-192.png',
  '/static/icons/icon-512.png',
  '/static/icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method === 'GET' && url.origin === location.origin && url.pathname.startsWith('/static/icons/')) {
    e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
  }
  // 其他請求不攔截，走正常網路
});
