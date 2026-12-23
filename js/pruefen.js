/* BuddelKING - pruefen.js: level checker (developer page pruefen.html, not part of the game).
   For every level: static checks, then a search that plays the level with the real rules (js/spiel.js):
     'noetig' - collect gems until the exit opens, then walk out          -> the level can be finished
     'alle'   - collect every gem and the treasure it can reach, then out  -> stars 2 and 3 can be earned
   The search goes from goal to goal (nearest gem first, breadth-first over the full game state). */
(function () {
    var T = BK.T;
    var MAX_KNOTEN = +(BK.url.knoten || 80000);

    // Earth only matters where something can move into it or rest on it. Far from every boulder, gem, balloon,
    // crate and enemy, dug and undug earth behave the same for the player, so the hash treats them alike - this
    // keeps the search from counting every dug cell as a new state (2026-12-23: without it, goals more than
    // ~10 moves away through earth were not found). Paths are still played with the real rules.
    var relevant = null;
    function hash(s) {
        var h1 = 2166136261 >>> 0, h2 = 5381, i, v, n = s.g.length, w = s.w, x, y, dx, dy;
        if (!relevant || relevant.length !== n) { relevant = new Uint8Array(n); }
        relevant.fill(0);
        for (i = 0; i < n; i++) {
            var c = s.g[i];
            if (c === T.STEIN || c === T.KRISTALL || c === T.BALLON || c === T.TNT || c === T.KAEFER || c === T.FLITZER) {
                var r = (c === T.KAEFER || c === T.FLITZER) ? 3 : 2;
                x = i % w; y = (i - x) / w;
                for (dy = -r; dy <= r; dy++) {
                    for (dx = -r; dx <= r; dx++) {
                        var xx = x + dx, yy = y + dy;
                        if (xx >= 0 && yy >= 0 && xx < w && yy < s.h) { relevant[yy * w + xx] = 1; }
                    }
                }
            }
        }
        for (i = 0; i < s.bomben.length; i++) { for (dy = -1; dy <= 1; dy++) { for (dx = -1; dx <= 1; dx++) { var bx = s.bomben[i].x + dx, by = s.bomben[i].y + dy; if (bx >= 0 && by >= 0 && bx < w && by < s.h) { relevant[by * w + bx] = 1; } } } }
        for (i = 0; i < n; i++) {
            var g = s.g[i];
            if (g === T.ERDE && !relevant[i]) { g = T.LEER; }
            v = g | ((s.f[i] & 15) << 5) | (BK.istGegner(s.g[i]) ? s.a[i] << 9 : 0);
            h1 = Math.imul(h1 ^ v, 16777619) >>> 0;
            h2 = (Math.imul(h2, 33) + v) >>> 0;
        }
        var p = s.p;
        var extra = [p.x, p.y, p.bomben, p.bohrer, p.stopp, p.magnet, p.turbo, p.rutsch, p.schild ? 1 : 0, p.unverw,
            p.schluessel.r ? 1 : 0, p.schluessel.u ? 1 : 0, p.schluessel.y ? 1 : 0, s.tick % 2, s.bomben.length];
        for (i = 0; i < s.bomben.length; i++) { extra.push(s.bomben[i].x, s.bomben[i].y, s.bomben[i].zeit); }
        for (i = 0; i < extra.length; i++) { h1 = Math.imul(h1 ^ extra[i], 16777619) >>> 0; h2 = (Math.imul(h2, 33) + extra[i]) >>> 0; }
        return h1 * 4096 + (h2 & 4095);
    }
    var ZUG = ['.', 'U', 'R', 'D', 'L', 'B'];

    // breadth-first search from the current state of s to a state where ziel(s) is true; returns the moves or null
    function suche(s, ziel, info) {
        var start = s.kopie(), gesehen = new Set(), knoten = [{ k: start, vor: -1, zug: -1 }], kopf = 0;
        gesehen.add(hash(s));
        while (kopf < knoten.length) {
            if (knoten.length > MAX_KNOTEN) { info.voll = true; break; }
            var kn = knoten[kopf];
            var zuege = kn.k.p.bomben > 0 ? 6 : 5;
            for (var z = 0; z < zuege; z++) {
                s.zurueck(kn.k);
                s.schritt({ r: z === 5 ? 0 : z, bombe: z === 5 });
                if (s.aua) { continue; }
                if (z === 0 && s.ende) { continue; }
                var h = hash(s);
                if (gesehen.has(h)) { continue; }
                gesehen.add(h);
                var neu = { k: s.kopie(), vor: kopf, zug: z };
                knoten.push(neu);
                if (ziel(s)) {
                    info.knoten += knoten.length;
                    var weg = [], i = knoten.length - 1;
                    while (knoten[i].vor >= 0) { weg.push(knoten[i].zug); i = knoten[i].vor; }
                    weg.reverse();
                    return weg;
                }
            }
            kopf++;
        }
        info.knoten += knoten.length;
        s.zurueck(start);
        return null;
    }

    function loese(level, modus) {
        var s = BK.Spiel(level), weg = [], info = { knoten: 0, voll: false };
        var ziele = 0;
        while (ziele < 200) {
            if (modus === 'noetig' && s.offen) { break; }
            var g0 = s.gesammelt, sch0 = s.schatz;
            var w = suche(s, function (q) { return q.gesammelt > g0 || (modus === 'alle' && q.schatz && !sch0); }, info);
            if (!w) { break; }
            weg = weg.concat(w);
            ziele++;
        }
        var ergebnis = { geloest: false, gesammelt: s.gesammelt, gesamt: s.gesamt, brauche: s.brauche, schatz: s.schatz, schatzDa: s.schatzDa };
        if (s.offen) {
            var w2 = suche(s, function (q) { return q.ende === 'sieg'; }, info);
            if (w2) { weg = weg.concat(w2); ergebnis.geloest = true; }
        }
        ergebnis.zuege = weg.length; ergebnis.knoten = info.knoten; ergebnis.voll = info.voll;
        ergebnis.weg = weg.map(function (z) { return ZUG[z]; }).join('');
        return ergebnis;
    }

    // replays a move string and says whether it ends in a win (checks that the rules are deterministic)
    BK.nachspielen = function (level, folge) {
        var s = BK.Spiel(level), map = { '.': 0, U: 1, R: 2, D: 3, L: 4, B: 0 };
        for (var i = 0; i < folge.length; i++) {
            s.schritt({ r: map[folge[i]], bombe: folge[i] === 'B' });
            if (s.aua) { return { ok: false, warum: 'autsch bei Zug ' + i }; }
            if (s.ende) { return { ok: true, zuege: i + 1 }; }
        }
        return { ok: false, warum: 'nicht am Ziel' };
    };

    function statisch(level) {
        var f = [], k = level.karte, w = k[0].length, h = k.length, zahl = {}, x, y;
        for (y = 0; y < h; y++) {
            if (k[y].length !== w) { f.push('Zeile ' + y + ' hat ' + k[y].length + ' statt ' + w + ' Zeichen'); }
            for (x = 0; x < k[y].length; x++) {
                var ch = k[y].charAt(x);
                zahl[ch] = (zahl[ch] || 0) + 1;
                if ((y === 0 || y === h - 1 || x === 0 || x === w - 1) && ch !== '#') { f.push('Rand bei ' + x + ',' + y + ' ist "' + ch + '" statt #'); }
                if (BK.ZEICHEN[ch] === undefined && !(ch >= '1' && ch <= '9')) { f.push('unbekanntes Zeichen "' + ch + '" bei ' + x + ',' + y); }
            }
        }
        if (zahl.P !== 1) { f.push(zahl.P ? 'mehr als ein P' : 'kein P'); }
        if (zahl.E !== 1) { f.push(zahl.E ? 'mehr als ein E' : 'kein E'); }
        if (zahl.T !== 1) { f.push(zahl.T ? 'mehr als ein Schatz' : 'kein Schatz (T)'); }
        for (var d = 1; d <= 9; d++) { if (zahl[d] && zahl[d] !== 2) { f.push('Teleporter ' + d + ' kommt ' + zahl[d] + '-mal vor (genau 2)'); } }
        [['R', 'r'], ['U', 'u'], ['Y', 'y']].forEach(function (p) { if (zahl[p[0]] && !zahl[p[1]]) { f.push('Tür ' + p[0] + ' ohne Schlüssel ' + p[1]); } });
        var gems = zahl['*'] || 0;
        if (level.brauche > gems + 9 * ((zahl.k || 0) + (zahl.f || 0))) { f.push('brauche ' + level.brauche + ' > Kristalle ' + gems); }
        if (!level.name) { f.push('kein Name'); }
        if (w > 60 || h > 40) { f.push('zu groß: ' + w + 'x' + h); }
        return { fehler: f, w: w, h: h, kristalle: gems, gegner: (zahl.k || 0) + (zahl.f || 0) };
    }

    function start() {
        var aus = [], liste = [];
        BK.welten.forEach(function (w) {
            if (BK.url.welt && BK.url.welt !== w.id) { return; }
            w.level.forEach(function (lv, i) {
                var id = w.id + '-' + (i + 1);
                if (BK.url.level && BK.url.level !== id) { return; }
                liste.push({ id: id, welt: w, lv: lv });
            });
        });
        var box = document.getElementById('aus');
        var i = 0;
        function naechstes() {
            if (i >= liste.length) { fertig(); return; }
            var e = liste[i++], t0 = Date.now();
            var st = statisch(e.lv), r = { id: e.id, name: e.lv.name, groesse: st.w + 'x' + st.h, kristalle: st.kristalle, brauche: e.lv.brauche, gegner: st.gegner, fehler: st.fehler };
            if (!st.fehler.length || BK.url.trotzdem) {
                var n = loese(e.lv, 'noetig');
                r.geloest = n.geloest; r.zuegeNoetig = n.zuege; r.wegNoetig = n.weg; r.vollNoetig = n.voll;
                if (n.geloest) { var nach = BK.nachspielen(e.lv, n.weg); if (!nach.ok) { r.fehler.push('Nachspielen klappt nicht: ' + nach.warum); } }
                if (!BK.url.schnell) {
                    var a = loese(e.lv, 'alle');
                    r.alleKristalle = a.gesammelt >= a.gesamt; r.gesammeltAlle = a.gesammelt; r.schatz = a.schatz; r.zuegeAlle = a.zuege; r.alleGeloest = a.geloest; r.wegAlle = a.weg;
                }
                if (!n.geloest) { r.fehler.push('NICHT LÖSBAR gefunden (' + (n.voll ? 'Suche zu groß' : 'kein Weg') + ', ' + n.gesammelt + '/' + n.brauche + ' Kristalle)'); }
            }
            r.ms = Date.now() - t0;
            aus.push(r);
            var zeile = document.createElement('div');
            zeile.className = r.fehler.length ? 'rot' : 'ok';
            zeile.textContent = r.id + ' "' + r.name + '" ' + r.groesse + ' brauche ' + r.brauche + '/' + r.kristalle + ' | lösbar: ' + r.geloest + ' (' + r.zuegeNoetig + ' Züge) | alle: ' + r.alleKristalle + ' (' + r.gesammeltAlle + ') schatz: ' + r.schatz + ' | ' + r.ms + ' ms ' + (r.fehler.length ? ' FEHLER: ' + r.fehler.join('; ') : '');
            box.appendChild(zeile);
            setTimeout(naechstes, 0);
        }
        function fertig() {
            var bericht = { fertig: true, zahl: aus.length, fehlerhaft: aus.filter(function (r) { return r.fehler.length; }).map(function (r) { return r.id; }), level: aus };
            if (!BK.url.wege) { aus.forEach(function (r) { delete r.wegAlle; if (!BK.url.wegNoetig) { delete r.wegNoetig; } }); }
            window.BERICHT = bericht;
            if (BK.url.bericht) {
                var x = new XMLHttpRequest(); x.open('POST', '/_bericht'); x.setRequestHeader('Content-Type', 'application/json'); x.send(JSON.stringify(bericht));
            }
            var d = document.createElement('div'); d.textContent = 'FERTIG: ' + aus.length + ' Level, fehlerhaft: ' + bericht.fehlerhaft.join(', '); d.className = 'ende'; box.appendChild(d);
        }
        naechstes();
    }
    BK.loese = loese;
    if (BK.nurLoeser) { return; }
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { setTimeout(start, 0); }
})();
