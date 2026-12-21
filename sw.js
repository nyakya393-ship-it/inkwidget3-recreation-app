/* イカウィジェット3再現アプリ - Service Worker
 * 役割: アプリシェル（HTML / manifest / アイコン）をキャッシュし、オフラインでも起動できるようにする。
 * ゲームデータ本体はアプリ側の IndexedDB に保存する（この SW は API データや認証情報をキャッシュしない）。
 */
const VERSION = '0.3.1';
const CACHE_NAME = 'inkwidget3-shell-' + VERSION;
const APP_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png',
  './assets/icons/favicon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => {
        // 新しい世代は準備完了にするが、自動では切り替えない（画面側でユーザーが「更新」を押したときのみ）
      })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith('inkwidget3-shell-') && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== self.location.origin) return;
  // API や認証系のパスはキャッシュしない（この版には存在しないが、将来の追加に備える）
  if (url.pathname.startsWith('/api/')) return;

  // 画面遷移: ネットワーク優先、だめならキャッシュしたアプリシェル
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          if (res.ok) {
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('./index.html').then((cached) => cached || caches.match('./')))
    );
    return;
  }

  // 同一オリジンの静的ファイル: キャッシュ優先、なければ取得してキャッシュ
  if (url.pathname.startsWith('/assets/') || url.pathname.endsWith('.webmanifest') ||
      url.pathname.endsWith('.png') || url.pathname.endsWith('.svg') ||
      url.pathname.endsWith('.css') || url.pathname.endsWith('.js')) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res && res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
    return;
  }

  // その他（index.html 等の直接取得）: ネットワーク優先、キャッシュにフォールバック
  event.respondWith(
    fetch(req).catch(() => caches.match(req))
  );
});
