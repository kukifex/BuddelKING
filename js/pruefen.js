/* BuddelKING - pruefen.js: level checker (developer page pruefen.html, not part of the game).
   For every level: static checks, then js/loeser.js plays it with the real rules:
     'noetig' - collect gems until the exit opens, then walk out          -> the level can be finished
     'alle'   - collect every gem and the treasure, then out              -> stars 2 and 3 can be earned
   plus measurements for a child (BK.messen): graben, erde, stehen, zoegern (all in percent, see loeser.js). */
(function () {
    var grenze = +(BK.url.knoten || 60000);
    function loese(lv, modus) { return BK.loese(lv, modus, grenze); }

    function statisch(level) {
        var r = 0, f = [], k = level.karte, w = k[0].length, h = k.length, zahl = {}, x, y;
        for (y = 0; y < h; y++) {
            if (k[y].length !== w) { f.push('Zeile ' + y + ' hat ' + k[y].length + ' statt ' + w + ' Zeichen'); }
            for (x = 0; x < k[y].length; x++) {
                var ch = k[y].charAt(x);
                zahl[ch] = (zahl[ch] || 0) + 1;
                if (ch === '*' && y < h - 1 && k[y + 1].charAt(x) === '%' && k.join('').indexOf('Z') < 0) { f.push('Kristall direkt auf Lava bei ' + x + ',' + y + ' (geht sofort verloren)'); }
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
        r = zahl.F || 0;
        if (level.brauche > gems + 9 * ((zahl.k || 0) + (zahl.f || 0))) { f.push('brauche ' + level.brauche + ' > Kristalle ' + gems); }
        if (!level.name) { f.push('kein Name'); }
        if (w > 60 || h > 40) { f.push('zu groß: ' + w + 'x' + h); }
        return { freunde: r, fehler: f, w: w, h: h, kristalle: gems, gegner: (zahl.k || 0) + (zahl.f || 0) };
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
                r.mess = BK.messen(e.lv, n.weg);
                r.sack = BK.url.schnell ? 0 : BK.sackgassen(e.lv, 6);
                if (r.sack) { r.fehler.push('SACKGASSE in ' + r.sack + ' von 6 Läufen'); }
                if (!n.geloest) { r.fehler.push('NICHT LÖSBAR gefunden (' + (n.voll ? 'Suche zu groß' : 'kein Weg') + ', ' + n.gesammelt + '/' + n.brauche + ' Kristalle)'); }
            }
            r.ms = Date.now() - t0;
            aus.push(r);
            var zeile = document.createElement('div');
            zeile.className = r.fehler.length ? 'rot' : 'ok';
            zeile.textContent = r.id + ' "' + r.name + '" ' + r.groesse + ' brauche ' + r.brauche + '/' + r.kristalle + ' | lösbar: ' + r.geloest + ' (' + r.zuegeNoetig + ' Züge) | alle: ' + r.alleKristalle + ' (' + r.gesammeltAlle + ') schatz: ' + r.schatz + ' | ' + r.ms + ' ms | ' + JSON.stringify(r.mess || {}) + (r.fehler.length ? ' FEHLER: ' + r.fehler.join('; ') : '');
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


    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { setTimeout(start, 0); }
})();
