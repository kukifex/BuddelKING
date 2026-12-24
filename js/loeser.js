/* BuddelKING - loeser.js: finds a way through a level with the real rules (js/spiel.js).
   Used by the level checker (pruefen.js), by the firefly help in the game (hilfe.js) and by the level workshop (baukasten.js).
   Weighted A*: f = 2 x moves + 3 x distance to the nearest goal. The distance field treats walls, lava and closed doors as
   expensive, not as impossible, so the search may take detours (keys, bombs, boulders into lava).
   The search runs in slices, so that the game can call it between two pictures:
       var su = BK.Suche(spiel, 'kristall', 20000);  su.weiter(8) -> true when finished;  su.weg = [moves] | null;  su.voll */
(function () {
    var T = BK.T, INF = 9999;

    // Earth far from everything that moves behaves like an empty tunnel for the player: the hash treats both alike.
    // That can only make the search miss a way, never invent one - every way is played with the real rules.
    var relevant = null;
    function hash(s) {
        var h1 = 2166136261 >>> 0, h2 = 5381, i, v, n = s.g.length, w = s.w, x, y, dx, dy, xx, yy, r, c, p = s.p;
        if (!relevant || relevant.length !== n) { relevant = new Uint8Array(n); }
        relevant.fill(0);
        for (i = 0; i < n; i++) {
            c = s.g[i];
            if (c === T.STEIN || c === T.KRISTALL || c === T.BALLON || c === T.TNT || c === T.KAEFER || c === T.FLITZER) {
                r = (c === T.KAEFER || c === T.FLITZER) ? 3 : 2;
                x = i % w; y = (i - x) / w;
                for (dy = -r; dy <= r; dy++) {
                    yy = y + dy; if (yy < 0 || yy >= s.h) { continue; }
                    for (dx = -r; dx <= r; dx++) { xx = x + dx; if (xx >= 0 && xx < w) { relevant[yy * w + xx] = 1; } }
                }
            }
        }
        function misch(z) { h1 = Math.imul(h1 ^ z, 16777619) >>> 0; h2 = (Math.imul(h2, 33) + z) >>> 0; }
        for (i = 0; i < n; i++) {
            c = s.g[i];
            v = (c === T.ERDE && !relevant[i] ? T.LEER : c) | ((s.f[i] & 31) << 5) | (BK.istGegner(c) ? s.a[i] << 11 : 0);
            h1 = Math.imul(h1 ^ v, 16777619) >>> 0; h2 = (Math.imul(h2, 33) + v) >>> 0;
        }
        misch(p.x); misch(p.y); misch(p.bomben); misch(p.bohrer); misch(p.stopp); misch(p.magnet); misch(p.turbo); misch(p.rutsch);
        misch((p.schild ? 1 : 0) + (p.schluessel.r ? 2 : 0) + (p.schluessel.u ? 4 : 0) + (p.schluessel.y ? 8 : 0)); misch(p.unverw);
        if (s.hatGegner) { misch(s.tick % 2); }
        for (i = 0; i < s.bomben.length; i++) { misch(s.bomben[i].x); misch(s.bomben[i].y); misch(s.bomben[i].zeit); }
        return h1 * 2097152 + (h2 & 2097151);
    }

    // steps from every cell to the nearest goal cell
    function feld(s, ist) {
        var n = s.g.length, w = s.w, d = new Int16Array(n), i, eimer = [[]], k, c, p = s.p;
        for (i = 0; i < n; i++) { d[i] = INF; if (ist(s.g[i])) { d[i] = 0; eimer[0].push(i); } }
        function kosten(c) {
            switch (c) {
                case T.FELS: case T.ZAUBER: return 0;
                case T.STEIN: case T.TNT: return 4;
                case T.BALLON: return 2;
                case T.MAUER: return p.bohrer ? 2 : 12;
                case T.LAVA: return 14;
                case T.TUER_R: return p.schluessel.r ? 1 : 25;
                case T.TUER_B: return p.schluessel.u ? 1 : 25;
                case T.TUER_G: return p.schluessel.y ? 1 : 25;
                case T.KAEFER: case T.FLITZER: return 3;
                case T.AUSGANG: return s.offen ? 30 : 12;
                default: return 1;
            }
        }
        for (k = 0; k < eimer.length; k++) {
            var e = eimer[k]; if (!e) { continue; }
            for (var q = 0; q < e.length; q++) {
                i = e[q]; if (d[i] !== k) { continue; }
                var nb = [i - 1, i + 1, i - w, i + w];
                if (s.g[i] === T.TELE) { var paar = s.tele[s.a[i]] || []; for (var z = 0; z < paar.length; z++) { if (paar[z] !== i) { nb.push(paar[z]); } } }
                for (z = 0; z < nb.length; z++) {
                    var j = nb[z]; if (j < 0 || j >= n) { continue; }
                    var kc = kosten(s.g[j]); if (!kc) { continue; }
                    if (k + kc < d[j]) { d[j] = k + kc; (eimer[k + kc] = eimer[k + kc] || []).push(j); }
                }
            }
        }
        return d;
    }

    // art: 'kristall' | 'sammeln' (gem or treasure) | 'ausgang' | 'helfer' (key, bomb, drill ...)
    // laune: optional function(cell index) -> extra distance, makes the search prefer other gems (dead-end test)
    BK.Suche = function (s, art, grenze, laune) {
        grenze = grenze || 20000;
        s.hatGegner = s.g.indexOf(T.KAEFER) >= 0 || s.g.indexOf(T.FLITZER) >= 0;
        var start = s.kopie(), g0 = s.gesammelt + s.freunde, sch0 = s.schatz, schl0 = zahlSchl(s), b0 = s.p.bomben, d0 = s.p.bohrer;
        var d = feld(s, function (c) {
            if (art === 'ausgang') { return c === T.AUSGANG; }
            if (art === 'helfer') { return (c >= T.SCHL_R && c <= T.SCHL_G) || c === T.BOMBE || c === T.BOHRER || c === T.MAGNET; }
            return c === T.KRISTALL || c === T.FREUND || (art === 'sammeln' && c === T.SCHATZ);
        });
        function zahlSchl(q) { return (q.p.schluessel.r ? 1 : 0) + (q.p.schluessel.u ? 1 : 0) + (q.p.schluessel.y ? 1 : 0); }
        function ziel() {
            if (art === 'ausgang') { return s.ende === 'sieg'; }
            if (art === 'helfer') { return zahlSchl(s) > schl0 || s.p.bomben > b0 || s.p.bohrer > d0 || s.p.magnet > start.p.magnet; }
            return s.gesammelt + s.freunde > g0 || (art === 'sammeln' && s.schatz && !sch0);
        }
        function weit() { var v = d[s.p.y * s.w + s.p.x]; return v >= INF ? 60 : v; }
        if (laune) { for (var li = 0; li < d.length; li++) { if (d[li] < INF) { d[li] += laune(li); } } }
        var knoten = [{ k: start, vor: -1, zug: -1, g: 0 }], gesehen = new Set(), eimer = [], unten = weit() * 3;
        gesehen.add(hash(s)); eimer[unten] = [0];
        var su = { weg: null, fertig: false, voll: false, leer: false, knoten: 0 };
        function ende() { su.fertig = true; su.knoten = knoten.length; s.zurueck(su.weg ? knoten[knoten.length - 1].k : start); if (!su.behalten) { knoten = []; gesehen = null; } }
        su.weiter = function (ms) {
            var bis = ms ? performance.now() + ms : Infinity, runde = 0;
            while (!su.fertig) {
                if (ms && (++runde & 15) === 0 && performance.now() > bis) { return false; }
                while (unten < eimer.length && (!eimer[unten] || !eimer[unten].length)) { unten++; }
                if (unten >= eimer.length) { su.leer = true; ende(); break; }
                if (knoten.length > grenze) { su.voll = true; ende(); break; }
                var ki = eimer[unten].pop(), kn = knoten[ki], zz = kn.k.p.bomben > 0 ? 6 : 5;
                for (var z = 0; z < zz; z++) {
                    s.zurueck(kn.k);
                    s.schritt({ r: z === 5 ? 0 : z, bombe: z === 5 });
                    if (s.aua || (s.ende && art !== 'ausgang')) { continue; }
                    var h = hash(s); if (gesehen.has(h)) { continue; } gesehen.add(h);
                    knoten.push({ k: s.kopie(), vor: ki, zug: z, g: kn.g + 1 });
                    if (ziel()) {
                        var weg = [], i = knoten.length - 1;
                        while (knoten[i].vor >= 0) { weg.push(knoten[i].zug); i = knoten[i].vor; }
                        su.weg = weg.reverse(); ende(); return true;
                    }
                    var f = (kn.g + 1) * 2 + weit() * 3; if (f < unten) { unten = f; }
                    (eimer[f] = eimer[f] || []).push(knoten.length - 1);
                }
                kn.k = null;       // expanded: only the way back is needed
            }
            return true;
        };
        return su;
    };

    // plays a whole level: modus 'noetig' = enough gems, then out; 'alle' = every gem and the treasure, then out.
    // In slices like BK.Suche:  var l = BK.Loeser(level, 'noetig');  l.weiter(8) -> true when finished;  l.erg
    BK.Loeser = function (level, modus, grenze) {
        grenze = grenze || 60000;
        var s = BK.Spiel(level), weg = [], voll = false, knoten = 0, helfer = 0, runden = 0, torHilfe = 0, su = null, art = '', l = { erg: null };
        function naechste() {
            if (++runden > 400) { return false; }
            // the way out was not found: a closed door may be in front of it - fetch a key (drill, bomb), then try again
            if (art === 'ausgang') { if (torHilfe++ > 4) { return false; } art = 'torhelfer'; su = BK.Suche(s, 'helfer', Math.min(grenze, 15000)); return true; }
            if (art === 'torhelfer') { if (!su.weg) { return false; } art = 'ausgang'; su = BK.Suche(s, art, grenze); return true; }
            var satt = modus === 'noetig' ? s.offen : (s.offen && s.gesammelt >= s.gesamt && (s.schatz || !s.schatzDa));
            if (satt || helfer > 12) { if (!s.offen) { return false; } art = 'ausgang'; su = BK.Suche(s, art, grenze); return true; }
            var klein = Math.min(grenze, 15000), sammeln = modus === 'alle' ? 'sammeln' : 'kristall';
            if (!su || su.weg) { art = sammeln; su = BK.Suche(s, art, helfer < 12 ? klein : grenze); return true; }
            // nothing found: look for a key, bomb or drill, then once more with the full limit
            if (art !== 'helfer' && helfer < 12) { helfer++; art = 'helfer'; su = BK.Suche(s, art, klein); return true; }
            if (helfer < 12) { helfer = 12; art = sammeln; su = BK.Suche(s, art, grenze); return true; }
            helfer = 13; su = null; return naechste();
        }
        function fertig(sieg) {
            l.erg = { geloest: sieg, gesammelt: s.gesammelt, gesamt: s.gesamt, brauche: s.brauche, schatz: s.schatz, schatzDa: s.schatzDa, zuege: weg.length, knoten: knoten, voll: voll,
                weg: weg.map(function (z) { return '.URDLB'.charAt(z); }).join('') };
        }
        if (!naechste()) { fertig(false); }
        l.weiter = function (ms) {
            var bis = ms ? performance.now() + ms : Infinity;
            while (!l.erg) {
                if (!su.weiter(ms ? Math.max(1, bis - performance.now()) : 0)) { return false; }
                knoten += su.knoten; voll = voll || su.voll; if (su.weg) { weg = weg.concat(su.weg); }
                var sieg = art === 'ausgang' && !!su.weg;
                if (sieg || !naechste()) { fertig(sieg); }
                if (ms && performance.now() > bis) { break; }
            }
            return !!l.erg;
        };
        return l;
    };
    BK.loese = function (level, modus, grenze) { var l = BK.Loeser(level, modus, grenze); l.weiter(0); return l.erg; };

    // Can a child that just grabs gems get stuck? Plays the level several times, each time preferring other corners.
    // Counts runs that ended in a proven dead end (every reachable state seen, no gem, no key, exit still closed).
    BK.sackgassen = function (level, laeufe, grenze) {
        var fest = 0;
        for (var l = 0; l < laeufe; l++) {
            var s = BK.Spiel(level), z = BK.saat(l * 131 + 7), px = z() * s.w, py = z() * s.h, st = 0.4 + z() * 0.8;
            var laune = function (i) { return Math.round((Math.abs(i % s.w - px) + Math.abs(Math.floor(i / s.w) - py)) * st); };
            for (var r = 0; r < 200 && !s.offen; r++) {
                var su = BK.Suche(s, 'kristall', grenze || 4000, laune); su.weiter(0);
                if (su.weg) { continue; }
                if (!su.leer) { break; }                 // too big to prove
                var sh = BK.Suche(s, 'helfer', grenze || 4000); sh.weiter(0);
                if (sh.weg) { continue; }
                if (sh.leer) { fest++; }
                break;
            }
        }
        return fest;
    };

    // replays a move string (checks that the rules are deterministic)
    var ZUG = { '.': 0, U: 1, R: 2, D: 3, L: 4, B: 0 };
    BK.nachspielen = function (level, folge) {
        var s = BK.Spiel(level);
        for (var i = 0; i < folge.length; i++) {
            s.schritt({ r: ZUG[folge[i]], bombe: folge[i] === 'B' });
            if (s.aua) { return { ok: false, warum: 'autsch bei Zug ' + i }; }
            if (s.ende) { return { ok: true, zuege: i + 1 }; }
        }
        return { ok: false, warum: 'nicht am Ziel' };
    };

    // How a level plays for a child: what the way consists of, and what happens when the child hesitates.
    //   graben  share of the moves that dig earth          erde   share of earth in the area that is not rock
    //   stehen  share of the way where standing still for 3 s hurts     zoegern  the same for a pause of 3 ticks (0.5 s), then going on
    BK.messen = function (level, folge) {
        var s = BK.Spiel(level), i, k, n = folge.length, grab = 0, stehen = 0, zoegern = 0, e = 0, l = 0, best = [];
        for (i = 0; i < s.g.length; i++) { if (s.g[i] === T.ERDE) { e++; } else if (s.g[i] === T.LEER) { l++; } }
        for (i = 0; i < n; i++) {
            best.push(s.kopie());
            s.schritt({ r: ZUG[folge[i]], bombe: folge[i] === 'B' });
            for (k = 0; k < s.ereignisse.length; k++) { if (s.ereignisse[k].t === 'grab') { grab++; break; } }
        }
        for (i = 0; i < n; i += 2) {
            s.zurueck(best[i]);
            for (k = 0; k < 20 && !s.aua; k++) { s.schritt({ r: 0 }); }
            if (s.aua) { stehen++; }
            s.zurueck(best[i]);
            for (k = 0; k < 3 && !s.aua; k++) { s.schritt({ r: 0 }); }
            for (k = i; k < n && k < i + 12 && !s.aua && !s.ende; k++) { s.schritt({ r: ZUG[folge[k]], bombe: folge[k] === 'B' }); }
            if (s.aua) { zoegern++; }
        }
        var m = Math.max(1, Math.ceil(n / 2));
        return { graben: Math.round(grab / Math.max(1, n) * 100), erde: Math.round(e / Math.max(1, e + l) * 100), stehen: Math.round(stehen / m * 100), zoegern: Math.round(zoegern / m * 100) };
    };
})();
