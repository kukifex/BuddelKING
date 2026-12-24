/* BuddelKING - karte.js: draws a level map as a still picture (level start window, workshop, own levels). */
(function () {
    var T = BK.T;
    // karte: array of strings; c: context; z: pixels per cell. The figure is drawn at P when look is given.
    BK.maleKarte = function (c, karte, themaId, z, look) {
        var th = BK.themen[themaId] || BK.themen.garten, f = th.farben, h = karte.length, w = karte[0].length, x, y;
        function typ(x, y) { if (x < 0 || y < 0 || x >= w || y >= h) { return T.FELS; } var ch = karte[y].charAt(x); return ch >= '1' && ch <= '9' ? T.TELE : (BK.ZEICHEN[ch] === undefined ? T.FELS : BK.ZEICHEN[ch]); }
        function fest(t) { return t === T.ERDE || t === T.FELS || t === T.MAUER; }
        for (y = 0; y < h; y++) {
            for (x = 0; x < w; x++) {
                var t = typ(x, y), ch = karte[y].charAt(x), v = BK.muster(x, y, 8);
                var m = (fest(typ(x, y - 1)) ? 1 : 0) | (fest(typ(x + 1, y)) ? 2 : 0) | (fest(typ(x, y + 1)) ? 4 : 0) | (fest(typ(x - 1, y)) ? 8 : 0);
                c.save(); c.translate(x * z, y * z);
                c.save(); c.beginPath(); c.rect(0, 0, z + 0.5, z + 0.5); c.clip(); BK.maleMit(th, 'rueck')(c, z, f, m, (x * 7 + y * 13) % 4); c.restore();
                if (ch === 'i') { c.fillStyle = 'rgba(200,235,255,0.75)'; c.fillRect(0, z * 0.7, z, z * 0.28); }
                if (t === T.ERDE) { BK.maleMit(th, 'erde')(c, z, f, m, v); }
                else if (t === T.FELS) {
                    var mf = (y > 0 && typ(x, y - 1) === T.FELS ? 1 : 0) | (x < w - 1 && typ(x + 1, y) === T.FELS ? 2 : 0) | (y < h - 1 && typ(x, y + 1) === T.FELS ? 4 : 0) | (x > 0 && typ(x - 1, y) === T.FELS ? 8 : 0);
                    BK.maleMit(th, 'fels')(c, z, f, mf, (x * 11 + y * 5) % 4);
                }
                else if (ch === 'P') { if (look) { BK.figur.male(c, -z * 0.05, -z * 0.12, z * 1.1, look, { t: 0.3, blick: 1 }); } }
                else { BK.maleDing(c, th, ch, z); }
                c.restore();
            }
        }
    };
    // one thing of the level legend at 0,0 (also the tool buttons of the workshop)
    BK.maleDing = function (c, th, ch, z) {
        var f = th.farben, t = ch >= '1' && ch <= '9' ? T.TELE : BK.ZEICHEN[ch];
        c.save();
        if (t === T.ERDE) { BK.maleMit(th, 'erde')(c, z, f, 0, 1); }
        else if (t === T.FELS) { BK.maleMit(th, 'fels')(c, z, f, 0, 1); }
        else if (t === T.MAUER) { c.beginPath(); c.rect(0, 0, z, z); c.clip(); BK.maleMit(th, 'mauer')(c, z, f, 15, 0); }
        else if (t === T.ZAUBER) { c.beginPath(); c.rect(0, 0, z, z); c.clip(); BK.maleMit(th, 'zauber')(c, z, f, 0.4, 1, 1); }
        else if (t === T.STEIN) { BK.maleMit(th, 'stein')(c, z, f, 1); }
        else if (t === T.KRISTALL) { BK.maleMit(th, 'kristall')(c, z, f, 0); }
        else if (t === T.AUSGANG) { BK.maleMit(th, 'ausgang')(c, z, f, 0, 0.3); }
        else if (t === T.SCHATZ) { BK.maleMit(th, 'schatz')(c, z, f, 0.3); }
        else if (t === T.FREUND) { BK.maler.freund(c, z, 0.5, false, 1); }
        else if (t === T.KAEFER || t === T.FLITZER) { BK.maleMit(th, 'gegner')(c, z, f, 0.3, 2, t === T.KAEFER ? 'kaefer' : 'flitzer'); }
        else if (t === T.BALLON) { BK.maleMit(th, 'ballon')(c, z, f, 0.3); }
        else if (t === T.TNT) { BK.maleMit(th, 'tnt')(c, z); }
        else if (t === T.LAVA) { c.beginPath(); c.rect(0, 0, z, z); c.clip(); BK.maleMit(th, 'lava')(c, z, 0.4, 1, 1); }
        else if (t === T.TELE) { BK.maler.tele(c, z, +ch, 0.4); }
        else if (t >= T.SCHL_R && t <= T.SCHL_G) { BK.maler.schluessel(c, z, ['r', 'u', 'y'][t - T.SCHL_R], 0); }
        else if (t >= T.TUER_R && t <= T.TUER_G) { BK.maler.tuer(c, z, ['r', 'u', 'y'][t - T.TUER_R]); }
        else if (t >= T.HERZ && t <= T.LATERNE) { BK.maler.kraft(c, z, BK.KRAFT[t], 0.2); }
        c.restore();
    };
    BK.karteBild = function (karte, themaId, breite, hoehe, look) {      // canvas, fits into breite x hoehe CSS pixels
        var d = Math.min(2, window.devicePixelRatio || 1), z = Math.max(6, Math.floor(Math.min(breite / karte[0].length, hoehe / karte.length) * d));
        var k = document.createElement('canvas'); k.width = z * karte[0].length; k.height = z * karte.length;
        BK.maleKarte(k.getContext('2d'), karte, themaId, z, look);
        k.style.width = k.width / d + 'px'; k.style.height = k.height / d + 'px';
        return k;
    };
})();
