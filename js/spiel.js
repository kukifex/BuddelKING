/* BuddelKING - spiel.js: the rules. No drawing here, so that the level checker (pruefen.html) can run it.
   One call of schritt() = one game tick (about 150 ms). Deterministic: no random numbers. */
(function () {
    var T = BK.T = {
        LEER: 0, ERDE: 1, FELS: 2, MAUER: 3, STEIN: 4, KRISTALL: 5, AUSGANG: 6, SCHATZ: 7,
        KAEFER: 8, FLITZER: 9, BALLON: 10, TNT: 11, LAVA: 12, ZAUBER: 13, TELE: 14,
        SCHL_R: 15, SCHL_B: 16, SCHL_G: 17, TUER_R: 18, TUER_B: 19, TUER_G: 20,
        HERZ: 21, SCHILD: 22, BOMBE: 23, BOHRER: 24, UHR: 25, MAGNET: 26, TURBO: 27, LATERNE: 28, FREUND: 29
    };
    // level legend (see README "Level contract")
    var ZEICHEN = BK.ZEICHEN = {
        ' ': T.LEER, '.': T.ERDE, '#': T.FELS, '=': T.MAUER, 'O': T.STEIN, '*': T.KRISTALL, 'E': T.AUSGANG,
        'T': T.SCHATZ, 'k': T.KAEFER, 'f': T.FLITZER, '^': T.BALLON, 'X': T.TNT, '%': T.LAVA, 'M': T.ZAUBER,
        'r': T.SCHL_R, 'u': T.SCHL_B, 'y': T.SCHL_G, 'R': T.TUER_R, 'U': T.TUER_B, 'Y': T.TUER_G,
        'H': T.HERZ, 'S': T.SCHILD, 'B': T.BOMBE, 'D': T.BOHRER, 'Z': T.UHR, 'N': T.MAGNET, 'V': T.TURBO, 'L': T.LATERNE,
        'P': T.LEER, 'i': T.LEER, 'F': T.FREUND
    };
    var KRAFT = BK.KRAFT = {};
    KRAFT[T.HERZ] = 'herz'; KRAFT[T.SCHILD] = 'schild'; KRAFT[T.BOMBE] = 'bombe'; KRAFT[T.BOHRER] = 'bohrer';
    KRAFT[T.UHR] = 'uhr'; KRAFT[T.MAGNET] = 'magnet'; KRAFT[T.TURBO] = 'turbo'; KRAFT[T.LATERNE] = 'laterne';
    BK.KRAFT_DAUER = { uhr: 60, magnet: 70, turbo: 80 };   // in ticks

    var DX = [0, 0, 1, 0, -1], DY = [0, -1, 0, 1, 0];     // 0 none, 1 up, 2 right, 3 down, 4 left
    BK.DX = DX; BK.DY = DY;
    var FALL = 1, RUTSCH_R = 2, RUTSCH_L = 4, STEIGT = 8, STIRBT = 16, GESCHOBEN = 32;

    function linksVon(d) { return d === 1 ? 4 : d - 1; }
    function rechtsVon(d) { return d === 4 ? 1 : d + 1; }
    function rund(c) { return c === T.STEIN || c === T.KRISTALL || c === T.MAUER || c === T.BALLON; }
    function gegner(c) { return c === T.KAEFER || c === T.FLITZER; }
    function geschuetzt(c) {      // explosions leave these alone
        return c === T.FELS || c === T.AUSGANG || c === T.TELE || c === T.ZAUBER || c === T.SCHATZ || c === T.KRISTALL || c === T.FREUND ||
            (c >= T.SCHL_R && c <= T.TUER_G) || (c >= T.HERZ && c <= T.LATERNE);
    }
    BK.istGegner = gegner;

    BK.Spiel = function (level) {
        var karte = level.karte;
        var h = karte.length, w = 0, x, y, i;
        for (y = 0; y < h; y++) { if (karte[y].length > w) { w = karte[y].length; } }
        var n = w * h;
        var s = {
            w: w, h: h, level: level,
            g: new Uint8Array(n), a: new Uint8Array(n), f: new Uint8Array(n), boden: new Uint8Array(n),
            bew: new Int32Array(n), von: new Int32Array(n),
            p: null, tick: 0, gesammelt: 0, brauche: level.brauche || 0, gesamt: 0, schatz: false, schatzDa: false, freunde: 0, freundeGesamt: 0,
            offen: false, ende: null, aua: null, bomben: [], spaeter: [], ereignisse: [], gegnerZahl: 0
        };
        var start = { x: 1, y: 1 }, tele = {};
        for (y = 0; y < h; y++) {
            for (x = 0; x < w; x++) {
                var ch = karte[y].charAt(x) || '#';
                i = y * w + x;
                if (ch >= '1' && ch <= '9') { s.g[i] = T.TELE; s.a[i] = +ch; (tele[ch] = tele[ch] || []).push(i); continue; }
                var c = ZEICHEN[ch];
                if (c === undefined) { c = T.FELS; }
                s.g[i] = c;
                if (ch === 'P') { start = { x: x, y: y }; }
                if (ch === 'i') { s.boden[i] = 1; }
                if (c === T.KRISTALL) { s.gesamt++; }
                if (c === T.SCHATZ) { s.schatzDa = true; }
                if (c === T.FREUND) { s.freundeGesamt++; }
                if (c === T.KAEFER) { s.a[i] = 4; s.gegnerZahl++; }
                if (c === T.FLITZER) { s.a[i] = 2; s.gegnerZahl++; }
            }
        }
        if (!s.brauche) { s.brauche = s.gesamt; }
        s.tele = tele;
        s.p = {
            x: start.x, y: start.y, px: start.x, py: start.y, blick: 1, richtung: 0, zug: false, sprung: false,
            herzen: 3, schild: false, bomben: 0, bohrer: 0, stopp: 0, magnet: 0, turbo: 0, licht: 3, unverw: 0,
            schluessel: { r: false, u: false, y: false }, rutsch: 0, grab: 0
        };
        for (i = 0; i < n; i++) { s.von[i] = -1; }

        function idx(x, y) { return y * w + x; }
        function drin(x, y) { return x >= 0 && y >= 0 && x < w && y < h; }
        function zelle(x, y) { return drin(x, y) ? s.g[y * w + x] : T.FELS; }
        function spielerAuf(x, y) { return s.p.x === x && s.p.y === y; }
        function melde(e) { s.ereignisse.push(e); }
        function bewege(i, j) {
            s.g[j] = s.g[i]; s.a[j] = s.a[i]; s.f[j] = s.f[i];
            s.g[i] = T.LEER; s.a[i] = 0; s.f[i] = 0;
            s.bew[j] = s.tick; s.von[j] = s.von[i] >= 0 && s.bew[i] === s.tick ? s.von[i] : i;
            s.von[i] = -1;
        }
        function pruefeOffen() {
            if (!s.offen && s.gesammelt >= s.brauche && s.freunde >= s.freundeGesamt) { s.offen = true; melde({ t: 'offen' }); }
        }
        function sammleKristall(x, y, wie) {
            s.gesammelt++;
            melde({ t: 'kristall', x: x, y: y, wie: wie || 'grab', n: s.gesammelt });
            pruefeOffen();
        }
        function autsch(warum, x, y) {
            var p = s.p;
            if (p.unverw > 0 || s.aua || s.ende) { return; }
            if (p.schild) { p.schild = false; p.unverw = 14; melde({ t: 'schild', x: p.x, y: p.y }); return; }
            s.aua = { warum: warum, x: x, y: y };
            melde({ t: 'autsch', warum: warum, x: p.x, y: p.y });
        }
        s.autsch = autsch;

        function kraft(c, x, y) {
            var p = s.p, art = KRAFT[c];
            if (art === 'herz') { p.herzen = Math.min(5, p.herzen + 1); }
            else if (art === 'schild') { p.schild = true; }
            else if (art === 'bombe') { p.bomben++; }
            else if (art === 'bohrer') { p.bohrer += 3; }
            else if (art === 'uhr') { p.stopp = BK.KRAFT_DAUER.uhr; }
            else if (art === 'magnet') { p.magnet = BK.KRAFT_DAUER.magnet; }
            else if (art === 'turbo') { p.turbo = BK.KRAFT_DAUER.turbo; }
            else if (art === 'laterne') { p.licht = 7; }
            melde({ t: 'kraft', art: art, x: x, y: y });
        }
        s.gibKraft = function (art) {       // start equipment
            for (var k in KRAFT) { if (KRAFT[k] === art) { kraft(+k, s.p.x, s.p.y); s.ereignisse = []; return; } }
        };

        // player tries to enter (x, y) coming in direction r; returns true when he moved there
        function betrete(x, y, r, schieben) {
            var p = s.p, i = idx(x, y), c = zelle(x, y);
            if (!drin(x, y)) { return false; }
            if (c === T.LEER) { p.x = x; p.y = y; return true; }
            if (c === T.ERDE) { s.g[i] = T.LEER; p.x = x; p.y = y; p.grab = 1; melde({ t: 'grab', x: x, y: y }); return true; }
            if (c === T.KRISTALL) { s.g[i] = T.LEER; s.f[i] = 0; p.x = x; p.y = y; sammleKristall(x, y); return true; }
            if (c === T.FREUND) { s.g[i] = T.LEER; s.freunde++; p.x = x; p.y = y; melde({ t: 'freund', x: x, y: y, n: s.freunde }); pruefeOffen(); return true; }
            if (c === T.SCHATZ) { s.g[i] = T.LEER; s.schatz = true; p.x = x; p.y = y; melde({ t: 'schatz', x: x, y: y }); return true; }
            if (c >= T.HERZ && c <= T.LATERNE) { s.g[i] = T.LEER; p.x = x; p.y = y; kraft(c, x, y); return true; }
            if (c >= T.SCHL_R && c <= T.SCHL_G) {
                var fs = ['r', 'u', 'y'][c - T.SCHL_R];
                p.schluessel[fs] = true; s.g[i] = T.LEER; p.x = x; p.y = y; melde({ t: 'schluessel', farbe: fs, x: x, y: y }); return true;
            }
            if (c >= T.TUER_R && c <= T.TUER_G) {
                var ft = ['r', 'u', 'y'][c - T.TUER_R];
                if (p.schluessel[ft]) { s.g[i] = T.LEER; p.x = x; p.y = y; melde({ t: 'tuer', farbe: ft, x: x, y: y }); return true; }
                melde({ t: 'zu', was: 'tuer', farbe: ft, x: x, y: y }); return false;
            }
            if (c === T.AUSGANG) {
                if (s.offen) { p.x = x; p.y = y; s.ende = 'sieg'; melde({ t: 'sieg', x: x, y: y }); return true; }
                melde({ t: 'zu', was: 'ausgang', fehlt: Math.max(0, s.brauche - s.gesammelt), freunde: s.freundeGesamt - s.freunde, x: x, y: y }); return false;
            }
            if (gegner(c)) { autsch('gegner', x, y); return false; }
            if (c === T.LAVA) { melde({ t: 'heiss', x: x, y: y }); return false; }
            if (c === T.MAUER) {
                if (p.bohrer > 0) { p.bohrer--; s.g[i] = T.LEER; p.x = x; p.y = y; melde({ t: 'bohr', x: x, y: y }); return true; }
                return false;
            }
            if (!schieben) { return false; }
            var bx = x + DX[r], by = y + DY[r], b = idx(bx, by);
            if ((c === T.STEIN || c === T.TNT) && (r === 2 || r === 4) && !(s.f[i] & FALL)) {
                if (zelle(bx, by) === T.LEER) {
                    bewege(i, b);
                    if (s.boden[b]) { s.f[b] |= (r === 2 ? RUTSCH_R : RUTSCH_L); }
                    s.f[b] |= GESCHOBEN;      // may still fall in this tick (else holding the key pushes it over a hole)
                    p.x = x; p.y = y; melde({ t: 'schieb', x: bx, y: by }); return true;
                }
                return false;
            }
            if (c === T.BALLON && zelle(bx, by) === T.LEER) {
                bewege(i, b); p.x = x; p.y = y; melde({ t: 'schieb', x: bx, y: by, was: 'ballon' }); return true;
            }
            if (c === T.TELE) {
                var paar = s.tele[s.a[i]] || [], ziel = -1;
                for (var k = 0; k < paar.length; k++) { if (paar[k] !== i) { ziel = paar[k]; } }
                if (ziel < 0) { return false; }
                var tx = ziel % w + DX[r], ty = Math.floor(ziel / w) + DY[r];
                var ct = zelle(tx, ty);
                if (ct === T.TELE || ct === T.FELS || ct === T.MAUER || ct === T.STEIN || ct === T.TNT || ct === T.BALLON || ct === T.LAVA || ct === T.ZAUBER || gegner(ct)) { melde({ t: 'zu', was: 'tele', x: x, y: y }); return false; }
                var vx = p.x, vy = p.y;
                if (betrete(tx, ty, r, false)) { p.sprung = true; melde({ t: 'tele', vx: vx, vy: vy, x: tx, y: ty, ein: i, aus: ziel }); return true; }
                return false;
            }
            return false;
        }

        function spielerZug(r) {
            var p = s.p;
            if (p.rutsch) { r = p.rutsch; }
            if (!r) { return; }
            p.richtung = r;
            if (r === 2) { p.blick = 1; } else if (r === 4) { p.blick = -1; }
            var ok = betrete(p.x + DX[r], p.y + DY[r], r, true);
            if (ok) {
                p.zug = true;
                var weiter = zelle(p.x + DX[r], p.y + DY[r]);
                var geht = weiter === T.LEER || weiter === T.ERDE || weiter === T.KRISTALL || weiter === T.SCHATZ || weiter === T.FREUND || (weiter >= T.SCHL_R && weiter <= T.SCHL_G) || (weiter >= T.HERZ && weiter <= T.LATERNE) || (weiter === T.AUSGANG && s.offen);
                var auf = s.boden[idx(p.x, p.y)] && s.g[idx(p.x, p.y)] === T.LEER && geht;     // only slide when there is room: no lost tick in front of a wall
                if (auf && !s.ende) { if (!p.rutsch) { melde({ t: 'rutsch' }); } p.rutsch = r; } else { p.rutsch = 0; }
            } else { p.rutsch = 0; }
        }

        function explodiere(cx, cy, art) {
            melde({ t: 'explosion', x: cx, y: cy, art: art });
            for (var dy = -1; dy <= 1; dy++) {
                for (var dx = -1; dx <= 1; dx++) {
                    var x = cx + dx, y = cy + dy;
                    if (!drin(x, y)) { continue; }
                    var j = idx(x, y), c = s.g[j];
                    if (spielerAuf(x, y)) { continue; }
                    if ((dx || dy) && gegner(c)) { s.spaeter.push({ x: x, y: y, art: 'gegner' }); s.f[j] |= STIRBT; continue; }
                    if ((dx || dy) && c === T.TNT) { s.spaeter.push({ x: x, y: y, art: 'tnt' }); continue; }
                    if (geschuetzt(c)) { continue; }
                    if (c === T.LAVA && art !== 'gegner') { continue; }
                    s.g[j] = art === 'gegner' ? T.KRISTALL : T.LEER;
                    s.a[j] = 0; s.f[j] = 0; s.bew[j] = s.tick; s.von[j] = -1;
                }
            }
        }

        function fallen() {
            var p = s.p;
            for (var y = h - 2; y >= 0; y--) {
                for (var x = 0; x < w; x++) {
                    var i = y * w + x, c = s.g[i];
                    if (c !== T.STEIN && c !== T.KRISTALL && c !== T.TNT) { continue; }
                    if (s.bew[i] === s.tick && !(s.f[i] & GESCHOBEN)) { continue; }
                    s.f[i] &= ~GESCHOBEN;
                    var u = i + w, cu = s.g[u], faellt = s.f[i] & FALL;
                    if (c === T.TNT) {                     // crates do not fall, they only slide on ice
                        rutschen(i, x, y); continue;
                    }
                    if (cu === T.LEER && !spielerAuf(x, y + 1)) { bewege(i, u); s.f[u] = (s.f[u] | FALL) & ~(RUTSCH_R | RUTSCH_L); continue; }
                    if (cu === T.LAVA) {      // falling or just pushed onto it: sinks and cools the lava
                        s.g[i] = T.LEER; s.f[i] = 0;
                        if (c === T.STEIN) { s.g[u] = T.LEER; }
                        melde({ t: 'zisch', x: x, y: y + 1, was: c === T.STEIN ? 'stein' : 'kristall' });
                        continue;
                    }
                    if (faellt) {
                        if (spielerAuf(x, y + 1)) {
                            if (c === T.KRISTALL) { s.g[i] = T.LEER; s.f[i] = 0; sammleKristall(x, y + 1, 'fang'); continue; }
                            s.f[i] &= ~FALL; autsch('stein', x, y); continue;
                        }
                        if (gegner(cu)) { s.g[i] = T.LEER; s.f[i] = 0; explodiere(x, y + 1, 'gegner'); continue; }
                        if (cu === T.TNT) { s.f[i] &= ~FALL; explodiere(x, y + 1, 'tnt'); continue; }
                        if (cu === T.ZAUBER) {
                            var u2 = u + w;
                            if (y + 2 < h && s.g[u2] === T.LEER && !spielerAuf(x, y + 2)) {
                                s.g[i] = T.LEER; s.f[i] = 0;
                                s.g[u2] = c === T.STEIN ? T.KRISTALL : T.STEIN; s.f[u2] = FALL; s.bew[u2] = s.tick; s.von[u2] = i;
                                melde({ t: 'zauber', x: x, y: y + 1, wird: s.g[u2] === T.KRISTALL ? 'kristall' : 'stein' });
                                continue;
                            }
                        }
                    }
                    if (s.f[i] & (RUTSCH_R | RUTSCH_L)) { if (rutschen(i, x, y)) { continue; } }
                    if (rund(cu) && !(s.f[u] & FALL)) {
                        if (x > 0 && s.g[i - 1] === T.LEER && s.g[u - 1] === T.LEER && !spielerAuf(x - 1, y) && !spielerAuf(x - 1, y + 1)) {
                            bewege(i, i - 1); s.f[i - 1] |= FALL; continue;
                        }
                        if (x < w - 1 && s.g[i + 1] === T.LEER && s.g[u + 1] === T.LEER && !spielerAuf(x + 1, y) && !spielerAuf(x + 1, y + 1)) {
                            bewege(i, i + 1); s.f[i + 1] |= FALL; continue;
                        }
                    }
                    if (faellt) { s.f[i] &= ~FALL; melde({ t: 'land', x: x, y: y, was: c === T.STEIN ? 'stein' : 'kristall' }); }
                }
            }
        }
        function rutschen(i, x, y) {
            var fl = s.f[i];
            if (!(fl & (RUTSCH_R | RUTSCH_L))) { return false; }
            var d = fl & RUTSCH_R ? 1 : -1, j = i + d;
            if (x + d >= 0 && x + d < w && s.g[j] === T.LEER && !spielerAuf(x + d, y)) {
                bewege(i, j);
                if (!s.boden[j]) { s.f[j] &= ~(RUTSCH_R | RUTSCH_L); }
                return true;
            }
            s.f[i] &= ~(RUTSCH_R | RUTSCH_L);
            melde({ t: 'land', x: x, y: y, was: 'rutsch' });
            return false;
        }

        function steigen() {
            for (var y = 1; y < h; y++) {
                for (var x = 0; x < w; x++) {
                    var i = y * w + x;
                    if (s.g[i] !== T.BALLON || s.bew[i] === s.tick) { continue; }
                    var o = i - w, co = s.g[o];
                    if (co === T.LEER && !spielerAuf(x, y - 1)) { bewege(i, o); s.f[o] |= STEIGT; continue; }
                    if (rund(co)) {
                        if (rund(co)) {
                            if (x > 0 && s.g[i - 1] === T.LEER && s.g[o - 1] === T.LEER && !spielerAuf(x - 1, y) && !spielerAuf(x - 1, y - 1)) { bewege(i, i - 1); s.f[i - 1] |= STEIGT; continue; }
                            if (x < w - 1 && s.g[i + 1] === T.LEER && s.g[o + 1] === T.LEER && !spielerAuf(x + 1, y) && !spielerAuf(x + 1, y - 1)) { bewege(i, i + 1); s.f[i + 1] |= STEIGT; continue; }
                        }
                    }
                    if (s.f[i] & STEIGT) { s.f[i] &= ~STEIGT; melde({ t: 'land', x: x, y: y, was: 'ballon' }); }
                }
            }
        }

        function gegnerZiehen() {
            for (var i = 0; i < n; i++) {
                var c = s.g[i];
                if (!gegner(c) || s.bew[i] === s.tick || (s.f[i] & STIRBT)) { continue; }     // hit by a blast: waits for its explosion
                var x = i % w, y = (i - x) / w, d = s.a[i] || 4;
                var dreh = c === T.KAEFER ? linksVon(d) : rechtsVon(d);
                var tx = x + DX[dreh], ty = y + DY[dreh];
                if (frei(tx, ty)) { bewege(i, idx(tx, ty)); s.a[idx(tx, ty)] = dreh; continue; }
                tx = x + DX[d]; ty = y + DY[d];
                if (frei(tx, ty)) { bewege(i, idx(tx, ty)); continue; }
                s.a[i] = c === T.KAEFER ? rechtsVon(d) : linksVon(d);
            }
        }
        function frei(x, y) { return drin(x, y) && s.g[idx(x, y)] === T.LEER && !spielerAuf(x, y); }

        function beruehrung() {
            var p = s.p;
            for (var r = 1; r <= 4; r++) {
                var c = zelle(p.x + DX[r], p.y + DY[r]);
                if (gegner(c)) { autsch('gegner', p.x + DX[r], p.y + DY[r]); return; }
            }
        }

        function magnet() {
            var p = s.p, best = -1, bd = 99;
            for (var dy = -3; dy <= 3; dy++) {
                for (var dx = -3; dx <= 3; dx++) {
                    var x = p.x + dx, y = p.y + dy;
                    if (!drin(x, y)) { continue; }
                    var j = idx(x, y);
                    if (s.g[j] === T.KRISTALL && !(s.f[j] & FALL)) {
                        var d = Math.abs(dx) + Math.abs(dy);
                        if (d < bd) { bd = d; best = j; }
                    }
                }
            }
            if (best >= 0) {
                s.g[best] = T.LEER; s.f[best] = 0;
                sammleKristall(best % w, Math.floor(best / w), 'magnet');
            }
        }

        s.schritt = function (ein) {
            var p = s.p;
            s.ereignisse = [];
            p.px = p.x; p.py = p.y; p.zug = false; p.sprung = false; p.grab = 0;
            if (s.ende || s.aua) { return s; }
            for (var vi = 0; vi < n; vi++) { s.von[vi] = -1; }
            s.tick++;
            ein = ein || {};
            if (ein.bombe && p.bomben > 0) {
                var schon = false;
                for (var b = 0; b < s.bomben.length; b++) { if (s.bomben[b].x === p.x && s.bomben[b].y === p.y) { schon = true; } }
                if (!schon) { p.bomben--; s.bomben.push({ x: p.x, y: p.y, zeit: 10 }); melde({ t: 'bombeLegen', x: p.x, y: p.y }); }
            }
            var zuege = p.turbo > 0 ? 2 : 1;
            for (var z = 0; z < zuege && !s.ende && !s.aua; z++) { spielerZug(ein.r || 0); }
            if (s.ende) { return s; }
            // chain explosions from the last tick
            var sp = s.spaeter; s.spaeter = [];
            for (var e = 0; e < sp.length; e++) {
                var cc = zelle(sp[e].x, sp[e].y);
                if ((sp[e].art === 'gegner' && gegner(cc)) || (sp[e].art === 'tnt' && cc === T.TNT)) { explodiere(sp[e].x, sp[e].y, sp[e].art); }
            }
            if (p.stopp > 0) { p.stopp--; }
            else {
                fallen();
                steigen();
                if (s.tick % 2 === 0) { gegnerZiehen(); }
            }
            if (!s.aua) { beruehrung(); }
            if (p.magnet > 0) { p.magnet--; if (s.tick % 2 === 0) { magnet(); } }
            if (p.turbo > 0) { p.turbo--; }
            if (p.unverw > 0) { p.unverw--; }
            for (var k = s.bomben.length - 1; k >= 0; k--) {
                s.bomben[k].zeit--;
                if (s.bomben[k].zeit <= 0) { var bo = s.bomben.splice(k, 1)[0]; explodiere(bo.x, bo.y, 'bombe'); }
            }
            return s;
        };

        // snapshots for rewinding and for the checker
        s.kopie = function () {
            var p = s.p;
            return {
                g: s.g.slice(), a: s.a.slice(), f: s.f.slice(), tick: s.tick, gesammelt: s.gesammelt, schatz: s.schatz, freunde: s.freunde, offen: s.offen,
                p: {
                    x: p.x, y: p.y, blick: p.blick, richtung: p.richtung, herzen: p.herzen, schild: p.schild, bomben: p.bomben, bohrer: p.bohrer,
                    stopp: p.stopp, magnet: p.magnet, turbo: p.turbo, licht: p.licht, unverw: p.unverw, rutsch: p.rutsch,
                    schluessel: { r: p.schluessel.r, u: p.schluessel.u, y: p.schluessel.y }
                },
                bomben: s.bomben.map(function (b) { return { x: b.x, y: b.y, zeit: b.zeit }; }),
                spaeter: s.spaeter.slice()
            };
        };
        s.zurueck = function (k) {
            s.g.set(k.g); s.a.set(k.a); s.f.set(k.f);
            s.tick = k.tick; s.gesammelt = k.gesammelt; s.schatz = k.schatz; s.freunde = k.freunde; s.offen = k.offen;
            var q = k.p, p = s.p;
            for (var key in q) { if (key !== 'schluessel') { p[key] = q[key]; } }
            p.schluessel = { r: q.schluessel.r, u: q.schluessel.u, y: q.schluessel.y };
            p.px = p.x; p.py = p.y; p.zug = false; p.sprung = true;
            s.bomben = k.bomben.map(function (b) { return { x: b.x, y: b.y, zeit: b.zeit }; });
            s.spaeter = k.spaeter.slice();
            s.aua = null; s.ende = null; s.ereignisse = [];
            for (var i = 0; i < n; i++) { s.von[i] = -1; s.bew[i] = -1; }
        };
        s.zelle = zelle;
        s.idx = idx;
        return s;
    };
})();
