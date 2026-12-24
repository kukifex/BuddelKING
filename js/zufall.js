/* BuddelKING - zufall.js: makes levels by itself. Every candidate is played by the solver before a child sees it:
   finishable, all gems and the treasure reachable, no dead end when gems are taken in another order, not too dangerous.
   Same seed = same level (daily level).  BK.wuerfeln(seed, stufe 1-5, fertig(level, thema), schritt()) works in slices. */
(function () {
    var NAMEN = ['Krümel', 'Knuddel', 'Maulwurf', 'Wackel', 'Glitzer', 'Purzel', 'Murmel', 'Funkel', 'Zappel', 'Kuller', 'Schlummer', 'Quatsch'], ORTE = ['höhle', 'berg', 'gang', 'garten', 'nest', 'grube', 'loch', 'insel', 'keller', 'schacht'];
    BK.wuerfeln = function (saat, stufe, fertig, themen) {
        var z = BK.saat(saat), versuch = 0, lv = null, arbeit = null, phase = 0;
        var thema = (themen && themen.length ? themen : ['garten'])[Math.floor(z() * (themen && themen.length ? themen.length : 1))];
        var name = NAMEN[Math.floor(z() * NAMEN.length)] + ORTE[Math.floor(z() * ORTE.length)], stop = false;
        function takt() {
            if (stop) { return; }
            var bis = performance.now() + 9;
            while (performance.now() < bis) {
                if (!lv) { lv = entwurf(z, stufe, name); phase = 0; arbeit = BK.Loeser(lv, 'noetig', 5000); versuch++; }
                if (!arbeit.weiter(6)) { break; }
                var e = arbeit.erg, gut = e.geloest;
                if (gut && phase === 0) {
                    var m = BK.messen(lv, e.weg);
                    gut = e.zuege >= 24 + stufe * 4 && m.stehen <= 4 + stufe * 4 && m.graben >= 35;
                    if (gut) { phase = 1; arbeit = BK.Loeser(lv, 'alle', 5000); continue; }
                } else if (gut && phase === 1) {
                    if (e.gesammelt >= e.gesamt && e.schatz && !BK.sackgassen(lv, 3, 1500)) { fertig(lv, thema, versuch); return; }
                }
                lv = null;
            }
            setTimeout(takt, 0);
        }
        setTimeout(takt, 0);
        return { stopp: function () { stop = true; } };
    };

    function entwurf(z, stufe, name) {
        var w = 20, h = 11, g = [], x, y, i, k;
        function r(a, b) { return a + Math.floor(z() * (b - a + 1)); }
        for (y = 0; y < h; y++) { g[y] = []; for (x = 0; x < w; x++) { g[y][x] = x === 0 || y === 0 || x === w - 1 || y === h - 1 ? '#' : '.'; } }
        function frei(x, y) { return g[y][x] === '.' && !(x < 4 && y > h - 5) && !(x < 4 && y < 3); }
        function setz(ch, xa, xb, ya, yb) { for (var n = 0; n < 60; n++) { var x = r(xa, xb), y = r(ya, yb); if (frei(x, y)) { g[y][x] = ch; return { x: x, y: y }; } } return null; }
        // 1. one big idea per level
        var idee = r(0, 4);
        if (idee === 0) { for (i = 0; i < r(2, 3); i++) { y = 3 + i * 3 - (i ? 0 : 0); if (y > h - 3) { break; } var xa = r(3, 8), xb = xa + r(4, 8); for (x = xa; x <= Math.min(w - 3, xb); x++) { g[y][x] = '#'; } } }                       // ledges
        if (idee === 1) { var cx = r(8, 13), cy = r(4, 6); for (y = cy - 1; y <= cy + 1; y++) { for (x = cx - 2; x <= cx + 2; x++) { g[y][x] = (y === cy && x > cx - 2 && x < cx + 2) ? '*' : '='; } } g[cy - 1][cx] = '.'; g[cy + 1][cx + 1] = '.'; }   // brick vault
        if (idee === 2) { y = r(4, 6); for (x = r(4, 6); x < w - r(3, 5); x++) { g[y][x] = ' '; if (z() < 0.3) { y = BK.klemme(y + (z() < 0.5 ? 1 : -1), 3, h - 4); g[y][x] = ' '; } } }                                      // old tunnel
        if (idee === 3) { for (i = 0; i < 2; i++) { x = i ? r(13, 15) : r(5, 7); var ly = r(2, 3); for (y = ly; y < ly + 6; y++) { g[y][x] = '#'; } g[r(ly + 1, ly + 4)][x] = '.'; } }                                     // walls with a gap
        if (idee === 4) { for (i = 0; i < r(3, 4); i++) { x = 4 + i * 4 + r(0, 1); y = r(4, 6); if (x + 1 < w - 1) { g[y][x] = '#'; g[y][x + 1] = '#'; g[y - 1][x] = 'O'; g[y - 1][x + 1] = '*'; } } }                       // boulder shelves
        // 2. a creature in its cave with a boulder above
        if (stufe >= 2 && z() < 0.35 + stufe * 0.1) {
            var gx = r(6, 14), gy = r(5, 7), bw = r(3, 4), ok = true;
            for (y = gy - 2; y <= gy + 1; y++) { for (x = gx - 1; x <= gx + bw; x++) { if (x > w - 2 || y > h - 2 || g[y][x] !== '.') { ok = false; } } }
            if (ok) { for (y = gy; y <= gy + 1; y++) { for (x = gx; x < gx + bw; x++) { g[y][x] = ' '; } } g[gy][gx + 1] = z() < 0.5 ? 'k' : 'f'; g[gy - 2][gx + r(0, bw - 1)] = 'O'; }
        }
        // 3. gems, half of them under a boulder
        var gems = 0, ziel = r(9, 12);
        for (y = 0; y < h; y++) { for (x = 0; x < w; x++) { if (g[y][x] === '*') { gems++; } } }
        for (k = 0; k < 40 && gems < ziel; k++) {
            var p = setz('*', 2, w - 2, 2, h - 2); if (!p) { break; } gems++;
            if (z() < 0.2 + stufe * 0.07 && frei(p.x, p.y - 1)) { g[p.y - 1][p.x] = 'O'; }
        }
        for (i = 0; i < 2 + stufe; i++) { setz('O', 3, w - 2, 2, h - 3); }
        // 4. extras
        if (stufe >= 3 && z() < 0.4) { setz('^', 4, w - 3, 5, h - 2); }
        if (z() < 0.45) { setz(['H', 'S', 'N', 'V'][r(0, 3)], 4, w - 3, 2, h - 2); }
        if (z() < 0.45) { setz('F', 8, w - 2, 3, h - 2); if (stufe >= 3) { setz('F', 5, w - 2, 3, h - 2); } }
        var t = setz('T', 6, w - 2, 3, h - 2); if (t && z() < 0.6 && frei(t.x, t.y - 1)) { g[t.y - 1][t.x] = 'O'; }
        setz('E', 11, w - 2, 4, h - 2);
        g[1][1] = 'P';
        var karte = g.map(function (z) { return z.join(''); }), voll = karte.join('');
        return { name: name, brauche: Math.max(3, Math.round((voll.split('*').length - 1) * 0.7)), karte: karte, tipp: '' };
    }

    // ---------------------------------------------------------------- daily level: the same for everybody on that day
    BK.heuteText = function () { var d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
    BK.tagFertig = function () { return BK.stand.tag.datum === BK.heuteText() && BK.stand.tag.fertig; };
    function freieThemen() { return BK.welten.filter(function (w, i) { return i < 10 && BK.weltFrei(i); }).map(function (w) { return w.thema; }); }
    function stufe() { var n = BK.stand.zahl.level || 0; return n < 8 ? 1 : n < 20 ? 2 : n < 40 ? 3 : n < 70 ? 4 : 5; }
    function warteFenster(text) {
        var f = BK.el('div', 'wuerfel-warte'); f.appendChild(BK.el('h2', '', text));
        f.appendChild(BK.ui.figurBild(BK.stand.figur, 150, { t: 0.4, blick: 1, grab: 0.3 })).className = 'graebt';
        BK.ui.fenster(f);
    }
    BK.tagesLevel = function () {
        var d = new Date(), saat = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(), schon = BK.tagFertig();
        warteFenster('Das Tages-Level wird gegraben …');
        BK.wuerfeln(saat, 2, function (lv, th) {
            BK.ui.zu();
            BK.spielFrei(lv, th, {
                art: 'tageslevel', titel: 'Tages-Level', zurueck: function () { BK.menue.titel(); },
                muenzen: function (s) { return s.gesammelt + (schon ? 0 : 25); },
                fertig: function () { schon = true; BK.stand.tag = { datum: BK.heuteText(), fertig: true }; BK.speichern(); }
            });
        }, ['garten', 'strand', 'dschungel', 'wueste', 'meer', 'zucker']);
    };
    BK.wuerfelLevel = function () {
        warteFenster('Ein neues Level wird gegraben …');
        BK.wuerfeln(Math.floor(Math.random() * 1e9), stufe(), function (lv, th) {
            BK.ui.zu();
            BK.spielFrei(lv, th, {
                art: 'wuerfellevel', titel: 'Würfel-Level', zurueck: function () { BK.menue.titel(); }, muenzen: function (s) { return s.gesammelt; },
                fertig: function (f, reihe) { reihe.appendChild(BK.ui.knopf('🎲 Noch eins', 'gruen', function () { BK.ui.zu(); BK.wuerfelLevel(); }, 'mittel')); }
            });
        }, freieThemen());
    };
})();
