// =====================================================
// 서비스 워커: 페이지와 따로 돌며 요청을 가로채는 JS
// 전략: 네트워크 우선 (인터넷이 되면 최신 파일, 끊기면 저장해 둔 파일)
// =====================================================

// 캐시 이름: 파일 구성을 크게 바꾸면 v2, v3로 올려서 옛 저장분 정리
const CACHE_NAME = 'modugachi-portfolio-v1';

// 설치될 때 미리 저장할 핵심 파일 (하나라도 경로가 틀리면 설치 실패)
const PRECACHE_URLS = [
  './',
  './index.html',
  './css/style.css',
  './js/main.js',
  './js/theme-init.js',
  './manifest.json',
  './images/profile.jpg',
  './images/icons/icon-192.png',
  './images/icons/icon-512.png',
  './images/icons/favicon-32.png',
];

// ----- install: 설치될 때 핵심 파일을 미리 저장 -----
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(PRECACHE_URLS);
  })());
  self.skipWaiting();   // 새 버전을 바로 활성화
});

// ----- activate: 이름이 다른 옛 캐시 삭제 -----
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key !== CACHE_NAME)
        .map((key) => caches.delete(key))
    );
  })());
  self.clients.claim();   // 이미 열린 페이지도 바로 맡음
});

// ----- fetch: 요청 가로채기 (네트워크 우선) -----
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // GET이 아니거나(폼 전송) 다른 사이트(GitHub API, 글꼴)면 건드리지 않음
  if (request.method !== 'GET') return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      // 1) 인터넷에서 최신 파일 받기
      const response = await fetch(request);
      // 2) 복사본을 캐시에 저장 (응답은 한 번만 읽을 수 있어 clone)
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
      return response;
    } catch {
      // 3) 인터넷이 끊기면 저장해 둔 파일, 그것도 없으면 첫 페이지
      return (await caches.match(request)) || caches.match('./index.html');
    }
  })());
});