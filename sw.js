// 오프라인 일꾼 (docs/systems/23-mobile.md 1장 "폰에 깔기"): 한 번 연 뒤에는 인터넷 없이도 열리게.
// 빌드한 게임에서만 등록한다 (src/main.ts. 개발 서버에서는 고친 것이 바로 보이도록 쓰지 않는다).
// 무엇이든 새것을 먼저 받고(새로 올린 게임이 바로, 그림과 코드가 한 판으로 맞게), 인터넷이 없을 때만 저장해 둔 것을 쓴다.
// (전에는 그림을 저장해 둔 것부터 써서, 새로 올린 직후 한 번은 새 코드와 옛 그림이 섞일 수 있었다. 2026-12-02 공개 주소)
// 게임의 저장(localStorage)은 건드리지 않는다.
const CACHE = 'somssak-v2';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

function remember(request, response) {
  // 영상은 담아 두지 않는다: 크고, 브라우저가 조각(206)으로 받는다 (docs/systems/31-cinema.md. 오프라인이면 자막만 흐른다)
  if (response && response.status === 200 && !request.url.includes('/video/')) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then((response) => remember(request, response))
      .catch(() =>
        caches.match(request).then((hit) => hit || (request.mode === 'navigate' ? caches.match('./') : Response.error())),
      ),
  );
});
