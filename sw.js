const CACHE_NAME = 'smart-planner-elite-v5';
const ASSETS = [
    './',
    './index.html',
    './styles.css',
    './app.js',
    './manifest.json',
    'https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Tajawal:wght@400;500;700;900&display=swap'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            );
        })
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});

// Push handler (for generic Web Push)
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : { title: 'Smart Planner', body: 'You have a new reminder.' };
    const options = Object.assign({ badge: 'assets/logo-yst.svg', icon: 'assets/logo-yst.svg', vibrate: [100, 50, 100] }, data);
    event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener('notificationclick', function (event) {
    event.notification.close();
    const action = event.action;
    event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
        const client = clientList && clientList.length ? clientList[0] : null;
        if (action === 'install') {
            // send a message to the page to trigger install flow
            if (client && client.postMessage) {
                client.postMessage({ type: 'trigger-install' });
                return client.focus();
            }
            // fallback: open the app where it will show the install prompt
            if (clients.openWindow) return clients.openWindow('/?install=1');
        } else {
            // default click — focus/open the app
            if (client) return client.focus();
            if (clients.openWindow) return clients.openWindow('/');
        }
    }));
});
