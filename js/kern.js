/* BuddelKING - kern.js: namespace, small helpers, colours, save game.
   Classic script, ES5 (var/function) so that old iPads run it. */
var BK = {
    VERSION: '2.0.2',
    welten: [],          // filled by js/welten/*.js through BK.welt()
    themen: {},          // filled by js/themen/*.js through BK.thema()
    teile: {},           // character parts by slot, filled by js/figur/*.js through BK.teil()
    url: {}
};

(function () {
    // ---- URL switches (?test=1&level=w1-3 ...)
    var q = location.search.replace(/^\?/, '').split('&');
    for (var i = 0; i < q.length; i++) {
        if (!q[i]) { continue; }
        var p = q[i].split('=');
        BK.url[decodeURIComponent(p[0])] = p.length > 1 ? decodeURIComponent(p[1]) : '1';
    }

    // ---- maths
    BK.klemme = function (v, a, b) { return v < a ? a : (v > b ? b : v); };
    BK.mix = function (a, b, t) { return a + (b - a) * t; };
    BK.weich = function (t) { t = BK.klemme(t, 0, 1); return t * t * (3 - 2 * t); };
    BK.raus = function (t) { t = BK.klemme(t, 0, 1); return 1 - (1 - t) * (1 - t); };
    BK.huepf = function (t) {          // elastic-ish overshoot 0..1
        t = BK.klemme(t, 0, 1);
        return t <= 0 ? 0 : 1 + Math.pow(2, -10 * t) * Math.sin((t - 0.075) * (2 * Math.PI) / 0.3);
    };
    BK.zufall = Math.random;
    BK.zz = function (a, b) { return a + Math.random() * (b - a); };
    BK.wahl = function (liste) { return liste[Math.floor(Math.random() * liste.length)]; };
    // seeded random (mulberry32) - for stable decoration
    BK.saat = function (s) {
        s = s >>> 0;
        return function () {
            s = (s + 0x6D2B79F5) >>> 0;
            var t = s;
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    };
    if (!Math.imul) {
        Math.imul = function (a, b) {
            var ah = (a >>> 16) & 0xffff, al = a & 0xffff, bh = (b >>> 16) & 0xffff, bl = b & 0xffff;
            return ((al * bl) + (((ah * bl + al * bh) << 16) >>> 0) | 0);
        };
    }

    BK.muster = function (x, y, n) { return ((Math.imul(x + 11, 73856093) ^ Math.imul(y + 7, 19349663)) >>> 5) % n; };      // which variant of a tile: no visible repeat

    // ---- colours: '#rrggbb' helpers
    function hex2rgb(h) {
        h = h.replace('#', '');
        if (h.length === 3) { h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; }
        var n = parseInt(h, 16);
        return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    function rgb2hex(r, g, b) {
        function z(v) { v = Math.round(BK.klemme(v, 0, 255)).toString(16); return v.length < 2 ? '0' + v : v; }
        return '#' + z(r) + z(g) + z(b);
    }
    BK.hex2rgb = hex2rgb;
    // t > 0 lighter (towards white), t < 0 darker (towards black)
    BK.ton = function (h, t) {
        var c = hex2rgb(h);
        if (t >= 0) { return rgb2hex(c[0] + (255 - c[0]) * t, c[1] + (255 - c[1]) * t, c[2] + (255 - c[2]) * t); }
        return rgb2hex(c[0] * (1 + t), c[1] * (1 + t), c[2] * (1 + t));
    };
    BK.mische = function (a, b, t) {
        var x = hex2rgb(a), y = hex2rgb(b);
        return rgb2hex(BK.mix(x[0], y[0], t), BK.mix(x[1], y[1], t), BK.mix(x[2], y[2], t));
    };
    BK.rgba = function (h, a) { var c = hex2rgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
    BK.hsl = function (h, s, l, a) {
        return 'hsla(' + Math.round(h) + ',' + Math.round(s) + '%,' + Math.round(l) + '%,' + (a === undefined ? 1 : a) + ')';
    };

    // ---- registration (called by the content files)
    BK.welt = function (w) { BK.welten.push(w); BK.welten.sort(function (a, b) { return a.nr - b.nr; }); };
    BK.thema = function (t) { BK.themen[t.id] = t; };
    BK.teil = function (slot, liste) {
        if (!BK.teile[slot]) { BK.teile[slot] = []; }
        for (var i = 0; i < liste.length; i++) { liste[i].slot = slot; BK.teile[slot].push(liste[i]); }
    };
    BK.findeTeil = function (slot, id) {
        var l = BK.teile[slot] || [];
        for (var i = 0; i < l.length; i++) { if (l[i].id === id) { return l[i]; } }
        return null;
    };
    BK.levelById = function (id) {
        for (var w = 0; w < BK.welten.length; w++) {
            var lv = BK.welten[w].level;
            for (var i = 0; i < lv.length; i++) { if (BK.welten[w].id + '-' + (i + 1) === id) { return { welt: BK.welten[w], nr: i, level: lv[i] }; } }
        }
        return null;
    };

    // ---- tiny event bus
    var hoerer = {};
    BK.an = function (name, f) { (hoerer[name] = hoerer[name] || []).push(f); };
    BK.melde = function (name, d) { var l = hoerer[name] || []; for (var i = 0; i < l.length; i++) { l[i](d); } };

    // ---- save game (localStorage)
    var SCHLUESSEL = 'buddelking-1';
    function leer() {
        return {
            muenzen: 0,
            level: {},          // 'garten-1': { fertig: true, sterne: [true, false, true], beste: 123 }
            besitz: {},         // 'hut:krone': true
            neu: {},            // items not looked at yet
            figur: { koerper: 'maulwurf', farbe: 'braun', augen: 'gross', hut: 'helm', outfit: 'latzhose', werkzeug: 'schaufel', spur: 'keine', begleiter: 'keiner', jubel: 'huepfer' },
            ausruestung: 'nichts',
            pokale: {},         // id: true
            zahl: { kristalle: 0, schaetze: 0, gegner: 0, erde: 0, steine: 0, autsch: 0, level: 0, geschenke: 0, kraefte: {}, gekauft: 0, sterne3: 0, freunde: 0, gebaut: 0 },
            ton: true,
            musik: true,
            erstesMal: true,
            geschenke: [],      // gifts won but not opened yet: ['hut:helm', ...]
            kreuz: true,        // on-screen cross visible (hides itself for children who use the finger)
            eigene: [],         // levels built in the workshop
            tag: { datum: '', fertig: false, serie: 0 }
        };
    }
    BK.stand = leer();
    BK.laden = function () {
        try {
            var t = localStorage.getItem(SCHLUESSEL);
            if (t) {
                var d = JSON.parse(t), l = leer(), k;
                for (k in l) { if (d[k] === undefined) { d[k] = l[k]; } }
                for (k in l.zahl) { if (d.zahl[k] === undefined) { d.zahl[k] = l.zahl[k]; } }
                for (k in l.figur) { if (d.figur[k] === undefined) { d.figur[k] = l.figur[k]; } }
                BK.stand = d;
            }
        } catch (e) { BK.stand = leer(); }
        if (BK.url.frisch) { BK.stand = leer(); }
        if (BK.url.alles) {         // test switch: everything unlocked
            BK.stand.muenzen = 99999;
            BK.welten.forEach(function (w) { w.level.forEach(function (l, i) { BK.stand.level[w.id + '-' + (i + 1)] = { fertig: true, sterne: [true, true, true] }; }); });
        }
    };
    BK.speichern = function () {
        if (BK.url.test || BK.url.alles) { return; }
        try { localStorage.setItem(SCHLUESSEL, JSON.stringify(BK.stand)); } catch (e) { }
    };
    BK.besitzt = function (slot, id) {
        var t = BK.findeTeil(slot, id);
        if (!t) { return false; }
        if (t.start || BK.url.alles) { return true; }
        return !!BK.stand.besitz[slot + ':' + id];
    };
    BK.gib = function (slot, id) {
        var k = slot + ':' + id;
        if (BK.stand.besitz[k]) { return false; }
        BK.stand.besitz[k] = true;
        BK.stand.neu[k] = true;
        BK.speichern();
        BK.melde('neuesTeil', { slot: slot, id: id });
        return true;
    };

    BK.$ = function (id) { return document.getElementById(id); };
    BK.el = function (tag, klasse, text) {
        var e = document.createElement(tag);
        if (klasse) { e.className = klasse; }
        if (text !== undefined) { e.textContent = text; }
        return e;
    };
})();

// ---- ?zeig=1 shows script errors on the page (developer switch)
if (BK.url.zeig) {
    window.addEventListener('error', function (e) {
        var d = document.getElementById('fehlerzeige');
        if (!d) { d = document.createElement('pre'); d.id = 'fehlerzeige'; d.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99;background:#300;color:#fbb;font:12px monospace;margin:0;padding:6px;max-height:40%;overflow:auto;white-space:pre-wrap'; (document.body || document.documentElement).appendChild(d); }
        d.textContent += (e.message + ' @ ' + (e.filename || '').split('/').pop() + ':' + e.lineno + '\n' + (e.error && e.error.stack ? e.error.stack.split('\n').slice(1, 4).join('\n') : '') + '\n');
    });
}
