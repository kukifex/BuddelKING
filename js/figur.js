/* BuddelKING - figur.js: draws the player figure from its parts (README "Character part contract").
   Everything is drawn in unit coordinates: the figure stands in a 1 x 1 box, feet at y = 0.95, looking RIGHT. */
(function () {
    var L = BK.FL = 0.035;          // outline width in unit coordinates
    BK.SLOTS = ['koerper', 'farbe', 'augen', 'hut', 'outfit', 'werkzeug', 'spur', 'begleiter', 'jubel'];
    BK.SLOT_NAME = { koerper: 'Figur', farbe: 'Farbe', augen: 'Augen', hut: 'Hut', outfit: 'Kleidung', werkzeug: 'Werkzeug', spur: 'Spur', begleiter: 'Freund', jubel: 'Jubel' };

    var ANKER = {         // defaults; a body may change any of them
        kopf: { x: 0.5, y: 0.4, r: 0.27 },
        augen: { x: 0.56, y: 0.39, abstand: 0.13, r: 0.06 },
        mund: { x: 0.6, y: 0.5 },
        rumpf: { x: 0.5, y: 0.73, w: 0.34, h: 0.24 },
        hand: { x: 0.73, y: 0.73 },
        hand2: { x: 0.29, y: 0.73 },
        fuss: { y: 0.93 }
    };
    function anker(k) {
        var a = {}, n;
        for (n in ANKER) { a[n] = {}; for (var m in ANKER[n]) { a[n][m] = ANKER[n][m]; } }
        if (k && k.anker) { for (n in k.anker) { for (var q in k.anker[n]) { a[n][q] = k.anker[n][q]; } } }
        return a;
    }
    function teil(slot, id) { return BK.findeTeil(slot, id) || (BK.teile[slot] || [])[0] || null; }

    BK.figur = {
        anker: anker,
        farben: function (fa) {
            var h = fa ? fa.haupt : '#8b5a3c';
            return {
                haupt: h, hell: BK.ton(h, 0.3), dunkel: BK.ton(h, -0.3),
                bauch: fa && fa.bauch ? fa.bauch : BK.ton(h, 0.55), linie: BK.LINIE,
                nase: fa && fa.nase ? fa.nase : '#ff8fa3'
            };
        },
        // c: context, x/y: top-left of the box in pixels, s: box size in pixels, look: { slot: id }, an: animation
        // an = { t, lauf (radians, null = standing), grab 0..1, jubel 0..1 (null = no dance), aua 0..1, blinzel 0..1, blick 1|-1, schild }
        male: function (c, x, y, s, look, an) {
            an = an || {};
            var t = an.t || 0;
            var k = teil('koerper', look.koerper), f = BK.figur.farben(teil('farbe', look.farbe));
            var a = anker(k), o = teil('outfit', look.outfit), h = teil('hut', look.hut), au = teil('augen', look.augen), wz = teil('werkzeug', look.werkzeug);
            var j = an.jubel !== null && an.jubel !== undefined ? teil('jubel', look.jubel) : null;
            c.save();
            c.translate(x, y); c.scale(s, s);
            c.lineJoin = 'round'; c.lineCap = 'round';
            // shadow
            c.fillStyle = 'rgba(0,0,0,0.22)'; BK.m.ellipse(c, 0.5, 0.955, 0.26, 0.045, 0); c.fill();
            var bob = an.lauf !== null && an.lauf !== undefined ? -Math.abs(Math.sin(an.lauf)) * 0.05 : Math.sin(t * 2.2) * 0.008;
            var tr = { dx: 0, dy: 0, dreh: 0, sx: 1, sy: 1 };
            if (j && j.bewegung) { tr = j.bewegung(an.jubel, t); }
            if (an.aua) { var q = Math.sin(an.aua * Math.PI); tr.sx *= 1 + q * 0.25; tr.sy *= 1 - q * 0.3; }
            var atem = 1 + Math.sin(t * 2.2) * 0.012;
            c.translate(0.5 + (tr.dx || 0), 0.95 + bob + (tr.dy || 0));
            c.rotate(tr.dreh || 0);
            c.scale((an.blick || 1) * (tr.sx || 1), (tr.sy || 1) * atem);
            c.translate(-0.5, -0.95);
            var info = { t: t, lauf: an.lauf, grab: an.grab || 0, jubel: an.jubel, aua: an.aua || 0, blinzel: an.blinzel || 0, L: L };
            if (o && o.hinten) { o.hinten(c, f, a, info); }
            if (h && h.hinten) { h.hinten(c, f, a, info); }
            if (k) { k.male(c, f, a, info); }
            if (o && o.male) { o.male(c, f, a, info); }
            if (!(k && k.eigeneAugen) && au && au.male) {
                var A = a.augen;
                au.male(c, { x: A.x, y: A.y, abstand: A.abstand, r: A.r }, info, f);
            }
            if (k && k.vorne) { k.vorne(c, f, a, info); }
            if (an.aua) {     // dizzy stars
                for (var i = 0; i < 3; i++) {
                    var ang = t * 6 + i * 2.1;
                    BK.m.stern(c, a.kopf.x + Math.cos(ang) * 0.25, a.kopf.y - a.kopf.r - 0.05 + Math.sin(ang) * 0.06, 0.05, 0.022, 5);
                    BK.m.fs(c, '#ffd43b', 0.015);
                }
            }
            if (h && h.male) { h.male(c, a.kopf, info, f); }
            // tool in the front hand
            var w = 0.55;
            if (info.grab) { w = 0.55 - Math.sin(info.grab * Math.PI) * 1.4; }
            else if (info.lauf !== null && info.lauf !== undefined) { w = 0.55 + Math.sin(info.lauf) * 0.15; }
            else if (info.jubel !== null && info.jubel !== undefined) { w = -1.2 + Math.sin(t * 10) * 0.3; }
            if (wz && wz.male) {
                c.save(); c.translate(a.hand.x, a.hand.y); c.rotate(w); wz.male(c, info, f); c.restore();
            }
            // hand over the handle
            var hf = k && k.handFarbe ? k.handFarbe(f) : f.haupt;
            BK.m.kreis(c, a.hand.x, a.hand.y, 0.055); BK.m.fs(c, hf, L * 0.8);
            if (an.schild) {
                c.save();
                var g = BK.m.radial(c, 0.5, 0.6, 0.1, 0.55, [0, 'rgba(120,200,255,0)', 0.8, 'rgba(120,200,255,0.25)', 1, 'rgba(180,230,255,0.7)']);
                BK.m.kreis(c, 0.5, 0.6, 0.52 + Math.sin(t * 5) * 0.02); c.fillStyle = g; c.fill();
                c.lineWidth = 0.02; c.strokeStyle = 'rgba(200,240,255,0.9)'; c.stroke();
                c.restore();
            }
            c.restore();
        },
        // a pet in a box of size s (pixels), feet at the bottom
        maleBegleiter: function (c, x, y, s, id, an) {
            var b = teil('begleiter', id);
            if (!b || !b.male) { return; }
            c.save(); c.translate(x, y); c.scale(s, s);
            c.lineJoin = 'round'; c.lineCap = 'round';
            c.fillStyle = 'rgba(0,0,0,0.2)'; BK.m.ellipse(c, 0.5, 0.955, 0.22, 0.04, 0); c.fill();
            var bob = an.lauf !== null && an.lauf !== undefined ? -Math.abs(Math.sin(an.lauf)) * 0.06 : 0;
            c.translate(0.5, 0.95 + bob); c.scale(an.blick || 1, 1); c.translate(-0.5, -0.95);
            b.male(c, { t: an.t || 0, lauf: an.lauf, L: L });
            c.restore();
        }
    };

    // ---- small shared drawing pieces for part files
    var T = BK.ft = {};
    // standard legs + feet (walking with info.lauf)
    T.beine = function (c, f, a, info, farbe, schuh) {
        var ph = info.lauf !== null && info.lauf !== undefined ? info.lauf : 0, sw = info.lauf !== null && info.lauf !== undefined ? 0.06 : 0;
        for (var i = 0; i < 2; i++) {
            var x = a.rumpf.x + (i ? 0.08 : -0.08) + Math.sin(ph + i * Math.PI) * sw;
            c.beginPath(); c.moveTo(a.rumpf.x + (i ? 0.07 : -0.07), a.rumpf.y + 0.08); c.lineTo(x, a.fuss.y - 0.03);
            c.strokeStyle = L > 0 ? BK.LINIE : farbe; c.lineWidth = 0.11; c.stroke();
            c.strokeStyle = farbe; c.lineWidth = 0.11 - L * 2; c.stroke();
            BK.m.ellipse(c, x + 0.025, a.fuss.y - 0.02, 0.07, 0.04, 0); BK.m.fs(c, schuh || BK.ton(farbe, -0.3), L * 0.8);
        }
    };
    // back arm (behind the body)
    T.arm2 = function (c, f, a, info, farbe) {
        var sw = info.lauf !== null && info.lauf !== undefined ? Math.sin(info.lauf + Math.PI) * 0.05 : 0;
        c.beginPath(); c.moveTo(a.rumpf.x - 0.08, a.rumpf.y - 0.06); c.lineTo(a.hand2.x + sw, a.hand2.y);
        c.strokeStyle = BK.LINIE; c.lineWidth = 0.1; c.stroke(); c.strokeStyle = farbe; c.lineWidth = 0.1 - L * 2; c.stroke();
        BK.m.kreis(c, a.hand2.x + sw, a.hand2.y, 0.05); BK.m.fs(c, farbe, L * 0.8);
    };
    T.arm = function (c, f, a, farbe) {
        c.beginPath(); c.moveTo(a.rumpf.x + 0.08, a.rumpf.y - 0.06); c.lineTo(a.hand.x, a.hand.y);
        c.strokeStyle = BK.LINIE; c.lineWidth = 0.1; c.stroke(); c.strokeStyle = farbe; c.lineWidth = 0.1 - L * 2; c.stroke();
    };
    T.rumpf = function (c, a, farbe, bauch) {
        var R = a.rumpf;
        BK.m.ellipse(c, R.x, R.y, R.w / 2, R.h / 2, 0); BK.m.fs(c, farbe, L);
        if (bauch) { BK.m.ellipse(c, R.x + 0.03, R.y + 0.02, R.w * 0.3, R.h * 0.34, 0); c.fillStyle = bauch; c.fill(); }
    };
    T.kopf = function (c, a, farbe) {
        var K = a.kopf;
        BK.m.kreis(c, K.x, K.y, K.r);
        BK.m.fs(c, BK.m.radial(c, K.x - K.r * 0.35, K.y - K.r * 0.4, K.r * 0.1, K.r * 1.25, [0, BK.ton(farbe, 0.2), 0.7, farbe, 1, BK.ton(farbe, -0.12)]), L);
    };
    T.wangen = function (c, a, farbe) {
        c.fillStyle = farbe || 'rgba(255,120,150,0.45)';
        BK.m.ellipse(c, a.augen.x + a.augen.abstand * 0.85, a.augen.y + 0.075, 0.04, 0.025, 0); c.fill();
        BK.m.ellipse(c, a.augen.x - a.augen.abstand * 0.95, a.augen.y + 0.075, 0.035, 0.022, 0); c.fill();
    };
    T.laecheln = function (c, x, y, b, offen) {
        c.beginPath();
        if (offen) { c.moveTo(x - b, y); c.quadraticCurveTo(x, y + b * 1.6, x + b, y); c.closePath(); BK.m.fs(c, '#c2255c', L * 0.7); }
        else { c.moveTo(x - b, y); c.quadraticCurveTo(x, y + b * 0.9, x + b, y); c.strokeStyle = BK.LINIE; c.lineWidth = L * 0.8; c.stroke(); }
    };
})();
