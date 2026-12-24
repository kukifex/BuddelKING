/* BuddelKING - sw.js: offline. All app files are stored at installation.
   VERSION, STAND and the list are written by tools\Update-Dateilisten.ps1 - do not edit by hand. */
var VERSION = '2.0.2';
var STAND = 'ab1671bfc4';
var KERN = 'buddelking-' + VERSION + '-' + STAND;
var LISTE = [
    /* LISTE-ANFANG */
    './',
    'css/app.css',
    'img/app-120.png',
    'img/app-152.png',
    'img/app-167.png',
    'img/app-180.png',
    'img/app-192.png',
    'img/app-512.png',
    'img/app-maske-512.png',
    'js/app.js',
    'js/baukasten.js',
    'js/effekte.js',
    'js/figur.js',
    'js/figur/basis.js',
    'js/figur/extras.js',
    'js/figur/kleidung.js',
    'js/figur/koerper.js',
    'js/figur/kopf.js',
    'js/finale.js',
    'js/fortschritt.js',
    'js/frisch.js',
    'js/grafik.js',
    'js/hilfe.js',
    'js/karte.js',
    'js/kern.js',
    'js/loeser.js',
    'js/menue.js',
    'js/nutzung.js',
    'js/spiel.js',
    'js/steuerung.js',
    'js/themen.js',
    'js/themen/dschungel.js',
    'js/themen/eis.js',
    'js/themen/garten.js',
    'js/themen/meer.js',
    'js/themen/schloss.js',
    'js/themen/strand.js',
    'js/themen/vulkan.js',
    'js/themen/weltall.js',
    'js/themen/wueste.js',
    'js/themen/zucker.js',
    'js/ton.js',
    'js/ui.js',
    'js/welten/w01-garten.js',
    'js/welten/w02-strand.js',
    'js/welten/w03-eis.js',
    'js/welten/w04-dschungel.js',
    'js/welten/w05-wueste.js',
    'js/welten/w06-meer.js',
    'js/welten/w07-zucker.js',
    'js/welten/w08-vulkan.js',
    'js/welten/w09-weltall.js',
    'js/welten/w10-schloss.js',
    'js/werkstatt.js',
    'js/zufall.js',
    'kukifex.json',
    'manifest.webmanifest'
    /* LISTE-ENDE */
];

self.addEventListener('install', function (ev) {
    ev.waitUntil(caches.open(KERN).then(function (c) { return c.addAll(LISTE.map(function (d) { return new Request(d, { cache: 'reload' }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (ev) {
    var gabAlte = false;
    ev.waitUntil(caches.keys().then(function (namen) {
        return Promise.all(namen.map(function (n) { if (n !== KERN && n.indexOf('buddelking-') === 0) { gabAlte = true; return caches.delete(n); } }));
    }).then(function () { return self.clients.claim(); }).then(function () { return gabAlte ? alteSeiten() : null; }));
});
// Pages of versions before frisch.js do not know how to renew themselves: whoever does not answer is loaded again, once.
function alteSeiten() {
    return self.clients.matchAll({ type: 'window' }).then(function (l) {
        return Promise.all(l.map(function (s) {
            return new Promise(function (ok) {
                var k = new MessageChannel(), uhr = setTimeout(function () { try { if (s.navigate) { s.navigate(s.url).catch(function () { /* next start */ }); } } catch (e) { /* next start */ } ok(); }, 1500);
                k.port1.onmessage = function () { clearTimeout(uhr); ok(); };
                s.postMessage({ frisch: 'neu' }, [k.port2]);
            });
        }));
    });
}
self.addEventListener('fetch', function (ev) {
    var anfrage = ev.request;
    if (anfrage.method !== 'GET') { return; }
    var url = new URL(anfrage.url);
    if (url.origin !== self.location.origin || /\/sw\.js$/.test(url.pathname)) { return; }      // sw.js = the question for a new version
    ev.respondWith(caches.match(anfrage, { ignoreSearch: true }).then(function (treffer) {
        return treffer || fetch(anfrage).then(function (antwort) {
            if (antwort && antwort.status === 200 && antwort.type === 'basic') {
                var kopie = antwort.clone();
                caches.open(KERN).then(function (c) { c.put(anfrage, kopie); });
            }
            return antwort;
        });
    }));
});
