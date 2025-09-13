const CACHE_NAME = 'pwa-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.css', // exemplo, inclua os arquivos importantes
  '/main.js'   // exemplo, inclua os arquivos js do seu app
];

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Cache pre-populado');
        return cache.addAll(urlsToCache);
      })
  );
});

// Intercepta as requisições para servir a partir do cache
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

// ... (código anterior)

// Intercepta requisições de rede
// ... (código anterior)

// Intercepta requisições de rede
self.addEventListener('fetch', (event) => {
  // Se a requisição for para o manifest.json, a gente passa direto pra rede
  if (event.request.url.includes('manifest.json')) {
    event.respondWith(fetch(event.request));
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Retorna a versão em cache se ela existir
        if (response) {
          return response;
        }
        // Se não, busca o recurso na rede
        return fetch(event.request);
      })
  );
});