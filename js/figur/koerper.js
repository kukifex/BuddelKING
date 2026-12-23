/* BuddelKING - figur/koerper.js: more bodies (animals, fantasy friends, children) and more colours.
   Every body keeps the chibi proportion of figur.js (head = anchor kopf, small body), so hats, eyes and clothes
   fit everyone. The colour slot (f.haupt / hell / dunkel / bauch / nase) drives fur, skin or hair. */
(function () {
    var M = BK.m, T = BK.ft, L = BK.FL, LI = BK.LINIE;

    // ------------------------------------------------------------- small helpers
    function jubelt(info) { return info.jubel !== null && info.jubel !== undefined; }
    function laeuft(info) { return info.lauf !== null && info.lauf !== undefined; }
    // polygon path from a flat list x0, y0, x1, y1 ...
    function poly(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) { c.lineTo(p[i], p[i + 1]); } c.closePath(); }
    // stroke the current path twice: outline, then colour (a thick "tube")
    function rohr(c, farbe, b) { c.strokeStyle = LI; c.lineWidth = b; c.stroke(); c.strokeStyle = farbe; c.lineWidth = b - L * 2; c.stroke(); }
    // standard back arm, legs, body
    function grund(c, f, a, info, o) {
        T.arm2(c, f, a, info, o.arm);
        T.beine(c, f, a, info, o.bein || o.arm, o.schuh);
        T.rumpf(c, a, o.rumpf, o.bauch);
    }
    // pointed ear: base x1/y1 .. x3/y3, tip x2/y2; inner colour optional
    function ohrSpitz(c, x1, y1, x2, y2, x3, y3, farbe, innen) {
        poly(c, [x1, y1, x2, y2, x3, y3]); M.fs(c, farbe, L);
        if (innen) {
            var mx = (x1 + x2 + x3) / 3, my = (y1 + y2 + y3) / 3 + 0.02, k = 0.5;
            poly(c, [x1 + (mx - x1) * k, y1 + (my - y1) * k, x2 + (mx - x2) * k * 0.7, y2 + (my - y2) * k * 0.7, x3 + (mx - x3) * k, y3 + (my - y3) * k]);
            c.fillStyle = innen; c.fill();
        }
    }
    function ohrRund(c, x, y, r, farbe, innen) {
        M.kreis(c, x, y, r); M.fs(c, farbe, L);
        if (innen) { M.kreis(c, x + r * 0.08, y + r * 0.1, r * 0.55); c.fillStyle = innen; c.fill(); }
    }
    // mouth: smile, or open with tongue while cheering
    function mund(c, x, y, b, info, zaehne) {
        if (!jubelt(info)) { T.laecheln(c, x, y, b, false); return; }
        c.beginPath(); c.moveTo(x - b, y); c.quadraticCurveTo(x, y + b * 2, x + b, y); c.closePath();
        c.fillStyle = '#a61e4d'; c.fill();
        c.save(); c.clip();
        M.ellipse(c, x + b * 0.15, y + b * 1.15, b * 0.62, b * 0.45, 0); c.fillStyle = '#ff8fab'; c.fill();
        if (zaehne) { c.fillStyle = '#fff'; c.fillRect(x - b * 0.5, y - 0.01, b * 0.4, b * 0.4); c.fillRect(x + b * 0.05, y - 0.01, b * 0.4, b * 0.4); }
        c.restore();
        c.beginPath(); c.moveTo(x - b, y); c.quadraticCurveTo(x, y + b * 2, x + b, y); c.closePath();
        c.strokeStyle = LI; c.lineWidth = L * 0.7; c.stroke();
    }
    // a light muzzle patch
    function schnauze(c, x, y, rx, ry, farbe) { M.ellipse(c, x, y, rx, ry, 0); M.fs(c, farbe, L * 0.8); }
    function nase(c, x, y, r, farbe) {
        M.ellipse(c, x, y, r * 1.2, r * 0.9, 0); M.fs(c, farbe || LI, L * 0.6);
        c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, x - r * 0.35, y - r * 0.35, r * 0.4, r * 0.25, 0); c.fill();
    }
    function schnurrhaare(c, x, y) {
        c.strokeStyle = LI; c.lineWidth = L * 0.45;
        c.beginPath();
        c.moveTo(x, y); c.lineTo(x + 0.12, y - 0.02);
        c.moveTo(x, y + 0.025); c.lineTo(x + 0.12, y + 0.04);
        c.stroke();
    }
    // head with a wavy (fluffy) rim
    function kopfWellig(c, K, farbe, n, amp) {
        c.beginPath();
        for (var i = 0; i <= 72; i++) {
            var w = i / 72 * Math.PI * 2, r = K.r * (1 + amp * Math.cos(w * n));
            if (i) { c.lineTo(K.x + Math.cos(w) * r, K.y + Math.sin(w) * r); } else { c.moveTo(K.x + r, K.y); }
        }
        c.closePath();
        M.fs(c, M.radial(c, K.x - K.r * 0.35, K.y - K.r * 0.4, K.r * 0.1, K.r * 1.25, [0, BK.ton(farbe, 0.2), 0.7, farbe, 1, BK.ton(farbe, -0.12)]), L);
    }
    // a cloud of circles [x, y, r] with ONE outline around all of them
    function wolke(c, k, farbe) {
        var i;
        for (i = 0; i < k.length; i++) { M.kreis(c, k[i][0], k[i][1], k[i][2]); c.strokeStyle = LI; c.lineWidth = L * 2; c.stroke(); }
        for (i = 0; i < k.length; i++) { M.kreis(c, k[i][0], k[i][1], k[i][2]); c.fillStyle = farbe; c.fill(); }
    }
    // a coloured strand through the circle centres, shifted sideways by v
    function strang(c, k, farbe, b, v) {
        c.beginPath();
        for (var i = 0; i < k.length; i++) {
            var p = k[Math.max(0, i - 1)], q = k[Math.min(k.length - 1, i + 1)], dx = q[0] - p[0], dy = q[1] - p[1], d = Math.sqrt(dx * dx + dy * dy) || 1;
            var x = k[i][0] - dy / d * v, y = k[i][1] + dx / d * v;
            if (i) { c.lineTo(x, y); } else { c.moveTo(x, y); }
        }
        c.strokeStyle = farbe; c.lineWidth = b; c.stroke();
    }
    function glanz(c, x, y, r, t, phase) {
        var q = 0.5 + 0.5 * Math.sin(t * 3 + (phase || 0));
        M.funkel(c, x, y, r * (0.4 + q * 0.6), '#fff', 0.5 + q * 0.5);
    }

    // ------------------------------------------------------------- children: skin is fixed per variant, hair from the colour
    function kindKoerper(haut, hemd, hose, schuh, hinten, vorneHaar, extra) {
        return {
            male: function (c, f, a, info) {
                T.arm2(c, f, a, info, haut);
                T.beine(c, f, a, info, hose, schuh);
                T.rumpf(c, a, hemd);
                // shirt collar + a small sticker
                var R = a.rumpf;
                c.beginPath(); c.arc(R.x + 0.02, R.y - R.h * 0.5, 0.05, 0.1, Math.PI - 0.1); c.strokeStyle = BK.ton(hemd, -0.25); c.lineWidth = 0.018; c.stroke();
                if (extra) { extra(c, f, a, info); }
                if (hinten) { hinten(c, f, a, info); }
                T.kopf(c, a, haut);
                if (vorneHaar) { vorneHaar(c, f, a, info); }
                T.arm(c, f, a, haut);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                M.ellipse(c, K.x + 0.22, K.y + 0.05, 0.028, 0.032, 0); c.fillStyle = BK.ton(haut, -0.18); c.fill();
                mund(c, K.x + 0.11, K.y + 0.13, 0.05, info);
                T.wangen(c, a, haut === '#ffe0c7' || haut === '#f6c9a0' ? 'rgba(255,110,140,0.45)' : 'rgba(230,80,110,0.4)');
            },
            handFarbe: function () { return haut; }
        };
    }
    // the usual hair cap: from the back of the head over the top, ends in a fringe at the forehead
    function haarKappe(c, K, farbe, zacken) {
        c.beginPath();
        c.arc(K.x, K.y, K.r + 0.012, Math.PI * 0.86, Math.PI * 1.97);
        if (zacken) {
            c.lineTo(K.x + 0.19, K.y - 0.12); c.lineTo(K.x + 0.12, K.y - 0.15); c.lineTo(K.x + 0.08, K.y - 0.08);
            c.lineTo(K.x + 0.02, K.y - 0.14); c.lineTo(K.x - 0.04, K.y - 0.07); c.lineTo(K.x - 0.1, K.y - 0.1);
        } else {
            c.quadraticCurveTo(K.x + 0.14, K.y - 0.1, K.x + 0.02, K.y - 0.12);
            c.quadraticCurveTo(K.x - 0.1, K.y - 0.12, K.x - 0.12, K.y - 0.04);
        }
        c.quadraticCurveTo(K.x - 0.15, K.y + 0.06, K.x - K.r + 0.01, K.y + 0.1);
        c.closePath();
        M.fs(c, M.verlauf(c, 0, K.y - K.r, 0, K.y + 0.1, [0, BK.ton(farbe, 0.15), 1, BK.ton(farbe, -0.1)]), L);
        c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 0.02;
        c.beginPath(); c.arc(K.x, K.y, K.r * 0.78, Math.PI * 1.25, Math.PI * 1.5); c.stroke();
    }
    function haar(f) { return f.haupt; }
    function mix(a, b) { for (var k in b) { a[k] = b[k]; } return a; }

    // ------------------------------------------------------------- bodies
    BK.teil('koerper', [
        // ---- cat
        {
            id: 'katze', n: 'Katze', start: true,
            male: function (c, f, a, info) {
                var K = a.kopf, w = Math.sin(info.t * 2.5) * 0.05;
                c.beginPath(); c.moveTo(a.rumpf.x - 0.12, a.rumpf.y + 0.05);
                c.bezierCurveTo(0.12, 0.82, 0.08 + w, 0.6, 0.17 + w, 0.52); rohr(c, f.haupt, 0.08);
                M.kreis(c, 0.17 + w, 0.52, 0.035); c.fillStyle = f.dunkel; c.fill();
                grund(c, f, a, info, { arm: f.haupt, schuh: f.bauch, rumpf: f.haupt, bauch: f.bauch });
                ohrSpitz(c, K.x - 0.24, K.y - 0.06, K.x - 0.21, K.y - 0.36, K.x - 0.04, K.y - 0.25, f.haupt, f.nase);
                ohrSpitz(c, K.x + 0.03, K.y - 0.26, K.x + 0.19, K.y - 0.35, K.x + 0.25, K.y - 0.08, f.haupt, f.nase);
                T.kopf(c, a, f.haupt);
                c.strokeStyle = f.dunkel; c.lineWidth = 0.024;
                c.beginPath();
                for (var i = 0; i < 3; i++) { c.moveTo(K.x - 0.07 + i * 0.055, K.y - 0.255); c.lineTo(K.x - 0.06 + i * 0.05, K.y - 0.19 + (i === 1 ? 0.01 : 0)); }
                c.stroke();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.17, K.y + 0.11, 0.08, 0.055, f.bauch);
                poly(c, [K.x + 0.17, K.y + 0.055, K.x + 0.23, K.y + 0.055, K.x + 0.2, K.y + 0.09]); M.fs(c, f.nase, L * 0.6);
                if (jubelt(info)) { mund(c, K.x + 0.18, K.y + 0.11, 0.04, info); }
                else {
                    c.beginPath(); c.moveTo(K.x + 0.14, K.y + 0.11); c.quadraticCurveTo(K.x + 0.17, K.y + 0.14, K.x + 0.2, K.y + 0.1);
                    c.quadraticCurveTo(K.x + 0.22, K.y + 0.14, K.x + 0.25, K.y + 0.11); c.strokeStyle = LI; c.lineWidth = L * 0.7; c.stroke();
                }
                schnurrhaare(c, K.x + 0.24, K.y + 0.08);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- dog
        {
            id: 'hund', n: 'Hund', start: true,
            male: function (c, f, a, info) {
                var K = a.kopf, w = Math.sin(info.t * (jubelt(info) ? 18 : 7)) * 0.25;
                c.save(); c.translate(a.rumpf.x - 0.15, a.rumpf.y - 0.02); c.rotate(-0.9 + w);
                c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-0.02, -0.1, 0.03, -0.15); rohr(c, f.haupt, 0.07); c.restore();
                grund(c, f, a, info, { arm: f.haupt, schuh: f.bauch, rumpf: f.haupt, bauch: f.bauch });
                // ear peeking behind the head (right)
                M.ellipse(c, K.x + 0.14, K.y - 0.22, 0.06, 0.09, 0.5); M.fs(c, f.dunkel, L);
                T.kopf(c, a, f.haupt);
                // patch around the back eye
                M.ellipse(c, a.augen.x - a.augen.abstand / 2, a.augen.y, 0.07, 0.085, -0.3); c.fillStyle = BK.rgba(f.dunkel, 0.55); c.fill();
                // big floppy ear on the left side
                var sw = Math.sin(info.t * 2) * 0.05 + (laeuft(info) ? Math.sin(info.lauf * 2) * 0.12 : 0);
                c.save(); c.translate(K.x - 0.16, K.y - 0.17); c.rotate(0.35 + sw);
                c.beginPath(); c.moveTo(-0.03, 0); c.bezierCurveTo(-0.13, 0.05, -0.12, 0.26, -0.03, 0.27); c.bezierCurveTo(0.05, 0.27, 0.07, 0.08, 0.04, 0);
                c.closePath(); M.fs(c, f.dunkel, L); c.restore();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.17, K.y + 0.1, 0.1, 0.075, f.bauch);
                nase(c, K.x + 0.25, K.y + 0.05, 0.035, LI);
                c.strokeStyle = LI; c.lineWidth = L * 0.6; c.beginPath(); c.moveTo(K.x + 0.24, K.y + 0.08); c.lineTo(K.x + 0.23, K.y + 0.12); c.stroke();
                if (jubelt(info)) {
                    mund(c, K.x + 0.19, K.y + 0.12, 0.05, info);
                    M.rr(c, K.x + 0.18, K.y + 0.14, 0.05, 0.08, 0.025); M.fs(c, '#ff8fab', L * 0.6);
                } else { T.laecheln(c, K.x + 0.18, K.y + 0.12, 0.05, false); }
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- bunny
        {
            id: 'hase', n: 'Hase', start: true,
            male: function (c, f, a, info) {
                var K = a.kopf, w = Math.sin(info.t * 2.2) * 0.05;
                // fluffy tail
                M.kreis(c, a.rumpf.x - 0.17, a.rumpf.y + 0.03, 0.06); M.fs(c, '#fff', L);
                grund(c, f, a, info, { arm: f.haupt, schuh: f.bauch, rumpf: f.haupt, bauch: f.bauch });
                // long ears
                for (var i = 0; i < 2; i++) {
                    c.save(); c.translate(K.x + (i ? 0.06 : -0.1), K.y - 0.2); c.rotate(i ? 0.22 + w : -0.32 - w * 0.5);
                    M.ellipse(c, 0, -0.1, 0.055, 0.15, 0); M.fs(c, f.haupt, L);
                    M.ellipse(c, 0.005, -0.09, 0.028, 0.11, 0); c.fillStyle = f.nase; c.fill();
                    c.restore();
                }
                T.kopf(c, a, f.haupt);
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.18, K.y + 0.1, 0.075, 0.055, f.bauch);
                M.ellipse(c, K.x + 0.21, K.y + 0.065, 0.028, 0.02, 0); M.fs(c, f.nase, L * 0.6);
                // buck teeth
                M.rr(c, K.x + 0.165, K.y + 0.115, 0.045, 0.045, 0.01); M.fs(c, '#fff', L * 0.55);
                c.strokeStyle = LI; c.lineWidth = L * 0.4; c.beginPath(); c.moveTo(K.x + 0.1875, K.y + 0.118); c.lineTo(K.x + 0.1875, K.y + 0.158); c.stroke();
                c.lineWidth = L * 0.7;
                c.beginPath(); c.moveTo(K.x + 0.14, K.y + 0.1); c.quadraticCurveTo(K.x + 0.185, K.y + (jubelt(info) ? 0.14 : 0.125), K.x + 0.235, K.y + 0.1); c.stroke();
                schnurrhaare(c, K.x + 0.24, K.y + 0.085);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- fox
        {
            id: 'fuchs', n: 'Fuchs', preis: 80, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, w = Math.sin(info.t * 2) * 0.04;
                // bushy tail with white tip
                c.save(); c.translate(a.rumpf.x - 0.12, a.rumpf.y + 0.06); c.rotate(w);
                c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-0.2, 0.02, -0.3, -0.12, -0.26, -0.3); c.bezierCurveTo(-0.18, -0.22, -0.05, -0.15, 0.04, -0.06); c.closePath();
                M.fs(c, f.haupt, L);
                c.save(); c.clip(); M.kreis(c, -0.27, -0.29, 0.09); c.fillStyle = '#fff'; c.fill(); c.restore();
                c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-0.2, 0.02, -0.3, -0.12, -0.26, -0.3); c.bezierCurveTo(-0.18, -0.22, -0.05, -0.15, 0.04, -0.06); c.closePath();
                c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                c.restore();
                grund(c, f, a, info, { arm: f.dunkel, schuh: LI, rumpf: f.haupt, bauch: '#fff' });
                ohrSpitz(c, K.x - 0.25, K.y - 0.04, K.x - 0.23, K.y - 0.38, K.x - 0.04, K.y - 0.25, f.haupt, '#fff');
                ohrSpitz(c, K.x + 0.03, K.y - 0.26, K.x + 0.2, K.y - 0.37, K.x + 0.25, K.y - 0.06, f.haupt, '#fff');
                T.kopf(c, a, f.haupt);
                // white cheeks
                c.save(); M.kreis(c, K.x, K.y, K.r - L * 0.5); c.clip();
                c.beginPath(); c.moveTo(K.x - 0.2, K.y + 0.08); c.quadraticCurveTo(K.x - 0.05, K.y + 0.0, K.x + 0.05, K.y + 0.06);
                c.quadraticCurveTo(K.x + 0.2, K.y + 0.0, K.x + 0.28, K.y + 0.04); c.quadraticCurveTo(K.x + 0.2, K.y + 0.25, K.x, K.y + 0.26);
                c.quadraticCurveTo(K.x - 0.15, K.y + 0.24, K.x - 0.2, K.y + 0.08); c.closePath();
                c.fillStyle = '#fff'; c.fill(); c.restore();
                T.arm(c, f, a, f.dunkel);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                nase(c, K.x + 0.255, K.y + 0.055, 0.028, LI);
                mund(c, K.x + 0.18, K.y + 0.11, 0.045, info);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.dunkel; }
        },
        // ---- bear
        {
            id: 'baer', n: 'Bär', preis: 40, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf;
                M.kreis(c, a.rumpf.x - 0.16, a.rumpf.y + 0.04, 0.04); M.fs(c, f.haupt, L);
                grund(c, f, a, info, { arm: f.haupt, schuh: f.dunkel, rumpf: f.haupt, bauch: f.bauch });
                ohrRund(c, K.x - 0.18, K.y - 0.19, 0.08, f.haupt, f.bauch);
                ohrRund(c, K.x + 0.12, K.y - 0.23, 0.075, f.haupt, f.bauch);
                T.kopf(c, a, f.haupt);
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.16, K.y + 0.1, 0.1, 0.08, f.bauch);
                c.beginPath(); c.moveTo(K.x + 0.17, K.y + 0.04); c.lineTo(K.x + 0.25, K.y + 0.04); c.quadraticCurveTo(K.x + 0.25, K.y + 0.08, K.x + 0.21, K.y + 0.09); c.quadraticCurveTo(K.x + 0.17, K.y + 0.08, K.x + 0.17, K.y + 0.04);
                M.fs(c, LI, L * 0.5);
                c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, K.x + 0.195, K.y + 0.05, 0.015, 0.008, 0); c.fill();
                mund(c, K.x + 0.18, K.y + 0.125, 0.045, info);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- panda: white fur, the colour paints the patches
        {
            id: 'panda', n: 'Panda', preis: 80, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, A = a.augen;
                grund(c, f, a, info, { arm: f.haupt, schuh: f.dunkel, rumpf: f.haupt, bauch: '#fbfbfd' });
                ohrRund(c, K.x - 0.18, K.y - 0.19, 0.075, f.haupt);
                ohrRund(c, K.x + 0.12, K.y - 0.23, 0.07, f.haupt);
                T.kopf(c, a, '#f8f9fa');
                c.fillStyle = f.haupt;
                M.ellipse(c, A.x + A.abstand / 2 + 0.005, A.y + 0.01, 0.065, 0.085, 0.5); c.fill();
                M.ellipse(c, A.x - A.abstand / 2 - 0.005, A.y + 0.01, 0.06, 0.08, -0.5); c.fill();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.17, K.y + 0.11, 0.08, 0.06, '#fff');
                nase(c, K.x + 0.21, K.y + 0.075, 0.027, LI);
                mund(c, K.x + 0.18, K.y + 0.13, 0.04, info);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- penguin
        {
            id: 'pinguin', n: 'Pinguin', preis: 50, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf;
                T.arm2(c, f, a, info, f.haupt);
                T.beine(c, f, a, info, '#ffa94d', '#fd7e14');
                T.rumpf(c, a, f.haupt);
                var R = a.rumpf; M.ellipse(c, R.x + 0.03, R.y + 0.01, R.w * 0.36, R.h * 0.42, 0); c.fillStyle = '#fff'; c.fill();
                T.kopf(c, a, f.haupt);
                // white face mask
                c.save(); M.kreis(c, K.x, K.y, K.r - L * 0.5); c.clip();
                var A = a.augen;
                c.fillStyle = '#fff';
                M.kreis(c, A.x + A.abstand / 2 + 0.01, A.y + 0.005, 0.1); c.fill();
                M.kreis(c, A.x - A.abstand / 2 - 0.01, A.y + 0.01, 0.085); c.fill();
                M.ellipse(c, K.x + 0.1, K.y + 0.14, 0.2, 0.14, 0); c.fill();
                c.restore();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                var o = jubelt(info) ? 0.03 : 0;
                c.beginPath(); c.moveTo(K.x + 0.15, K.y + 0.05); c.quadraticCurveTo(K.x + 0.26, K.y + 0.04, K.x + 0.3, K.y + 0.08); c.quadraticCurveTo(K.x + 0.24, K.y + 0.1, K.x + 0.15, K.y + 0.1); c.closePath();
                M.fs(c, '#ffa94d', L * 0.7);
                if (o) {
                    c.beginPath(); c.moveTo(K.x + 0.15, K.y + 0.11); c.quadraticCurveTo(K.x + 0.24, K.y + 0.16, K.x + 0.28, K.y + 0.11); c.closePath(); M.fs(c, '#fd7e14', L * 0.7);
                }
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- frog
        {
            id: 'frosch', n: 'Frosch', preis: 40, geschenk: true,
            anker: { augen: { x: 0.56, y: 0.37, abstand: 0.16, r: 0.062 } },
            male: function (c, f, a, info) {
                var K = a.kopf, A = a.augen;
                T.arm2(c, f, a, info, f.haupt);
                T.beine(c, f, a, info, f.haupt, f.dunkel);
                T.rumpf(c, a, f.haupt, f.bauch);
                // eye bumps on the top of the head, then the wide frog head
                M.kreis(c, K.x - 0.04, K.y - 0.2, 0.085); M.fs(c, f.haupt, L);
                M.kreis(c, K.x + 0.14, K.y - 0.2, 0.09); M.fs(c, f.haupt, L);
                M.ellipse(c, K.x + 0.01, K.y + 0.01, K.r + 0.04, K.r - 0.01, 0);
                M.fs(c, M.radial(c, K.x - K.r * 0.35, K.y - K.r * 0.4, K.r * 0.1, K.r * 1.3, [0, BK.ton(f.haupt, 0.2), 0.7, f.haupt, 1, BK.ton(f.haupt, -0.12)]), L);
                // soft eye sockets
                c.fillStyle = BK.rgba(f.hell, 0.7);
                M.kreis(c, A.x + A.abstand / 2, A.y - 0.005, 0.1); c.fill(); M.kreis(c, A.x - A.abstand / 2, A.y - 0.005, 0.09); c.fill();
                // spots
                c.fillStyle = BK.rgba(f.dunkel, 0.5);
                M.kreis(c, K.x - 0.15, K.y + 0.02, 0.025); c.fill(); M.kreis(c, K.x - 0.1, K.y + 0.12, 0.018); c.fill();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                c.fillStyle = LI; M.kreis(c, K.x + 0.2, K.y + 0.03, 0.01); c.fill(); M.kreis(c, K.x + 0.24, K.y + 0.03, 0.01); c.fill();
                if (jubelt(info)) {
                    c.beginPath(); c.moveTo(K.x - 0.02, K.y + 0.09); c.quadraticCurveTo(K.x + 0.13, K.y + 0.27, K.x + 0.26, K.y + 0.08); c.closePath();
                    c.fillStyle = '#a61e4d'; c.fill();
                    c.save(); c.clip(); M.ellipse(c, K.x + 0.12, K.y + 0.2, 0.08, 0.05, 0); c.fillStyle = '#ff8fab'; c.fill(); c.restore();
                    c.beginPath(); c.moveTo(K.x - 0.02, K.y + 0.09); c.quadraticCurveTo(K.x + 0.13, K.y + 0.27, K.x + 0.26, K.y + 0.08); c.closePath();
                    c.strokeStyle = LI; c.lineWidth = L * 0.7; c.stroke();
                } else {
                    c.beginPath(); c.moveTo(K.x - 0.02, K.y + 0.1); c.quadraticCurveTo(K.x + 0.12, K.y + 0.2, K.x + 0.26, K.y + 0.08);
                    c.strokeStyle = LI; c.lineWidth = L * 0.8; c.stroke();
                }
                c.fillStyle = 'rgba(255,120,150,0.45)'; M.ellipse(c, K.x + 0.2, K.y + 0.14, 0.035, 0.022, 0); c.fill();
                M.ellipse(c, K.x - 0.08, K.y + 0.1, 0.03, 0.02, 0); c.fill();
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- dino
        {
            id: 'dino', n: 'Dino', preis: 120, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, w = Math.sin(info.t * 2) * 0.02;
                // tail
                c.beginPath(); c.moveTo(R.x - 0.1, R.y - 0.08); c.quadraticCurveTo(R.x - 0.28, R.y + 0.0, R.x - 0.4, R.y + 0.12 + w);
                c.quadraticCurveTo(R.x - 0.24, R.y + 0.13, R.x - 0.06, R.y + 0.1); c.closePath(); M.fs(c, f.haupt, L);
                // back spikes (body + head)
                var sp = f.bauch;
                ohrSpitz(c, R.x - 0.3, R.y + 0.06, R.x - 0.3, R.y - 0.02, R.x - 0.24, R.y + 0.04, sp);
                ohrSpitz(c, R.x - 0.2, R.y + 0.0, R.x - 0.22, R.y - 0.09, R.x - 0.14, R.y - 0.04, sp);
                for (var i = 0; i < 5; i++) {
                    var w0 = Math.PI * (0.92 + i * 0.16), w1 = w0 + 0.22, wm = w0 + 0.11;
                    ohrSpitz(c, K.x + Math.cos(w0) * (K.r - 0.02), K.y + Math.sin(w0) * (K.r - 0.02), K.x + Math.cos(wm) * (K.r + 0.08), K.y + Math.sin(wm) * (K.r + 0.08), K.x + Math.cos(w1) * (K.r - 0.02), K.y + Math.sin(w1) * (K.r - 0.02), sp);
                }
                grund(c, f, a, info, { arm: f.haupt, schuh: f.dunkel, rumpf: f.haupt, bauch: f.bauch });
                c.strokeStyle = BK.rgba(f.dunkel, 0.45); c.lineWidth = 0.012;
                c.beginPath(); for (i = 0; i < 3; i++) { c.moveTo(R.x - 0.03, R.y - 0.04 + i * 0.035); c.lineTo(R.x + 0.08, R.y - 0.04 + i * 0.035); } c.stroke();
                T.kopf(c, a, f.haupt);
                c.fillStyle = BK.rgba(f.dunkel, 0.4);
                M.kreis(c, K.x - 0.13, K.y - 0.1, 0.03); c.fill(); M.kreis(c, K.x - 0.07, K.y - 0.17, 0.02); c.fill(); M.kreis(c, K.x - 0.17, K.y + 0.0, 0.02); c.fill();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.17, K.y + 0.09, 0.11, 0.08, f.hell);
                c.fillStyle = LI; M.ellipse(c, K.x + 0.23, K.y + 0.04, 0.012, 0.008, 0); c.fill(); M.ellipse(c, K.x + 0.26, K.y + 0.05, 0.01, 0.007, 0); c.fill();
                mund(c, K.x + 0.18, K.y + 0.11, 0.06, info, true);
                if (!jubelt(info)) {
                    poly(c, [K.x + 0.16, K.y + 0.125, K.x + 0.18, K.y + 0.125, K.x + 0.17, K.y + 0.15]); M.fs(c, '#fff', L * 0.4);
                }
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- little dragon (wings, horns, smoke puff when happy)
        {
            id: 'drache', n: 'Drache', preis: 200, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, fl = Math.sin(info.t * (jubelt(info) ? 16 : 3)) * 0.15;
                // wing
                c.save(); c.translate(R.x - 0.06, R.y - 0.08); c.rotate(-0.4 + fl);
                c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-0.12, -0.2, -0.3, -0.18);
                c.quadraticCurveTo(-0.26, -0.1, -0.28, -0.05); c.quadraticCurveTo(-0.2, -0.04, -0.2, 0.02); c.quadraticCurveTo(-0.12, 0.0, -0.1, 0.06); c.closePath();
                M.fs(c, f.bauch, L);
                c.strokeStyle = BK.rgba(f.dunkel, 0.6); c.lineWidth = 0.014; c.beginPath(); c.moveTo(0, 0); c.lineTo(-0.27, -0.12); c.moveTo(0, 0); c.lineTo(-0.19, -0.02); c.stroke();
                c.restore();
                // tail with heart tip
                c.beginPath(); c.moveTo(R.x - 0.1, R.y + 0.02); c.bezierCurveTo(R.x - 0.3, R.y + 0.12, R.x - 0.3, R.y + 0.0, R.x - 0.36, R.y - 0.06); rohr(c, f.haupt, 0.07);
                c.save(); c.translate(R.x - 0.37, R.y - 0.08); c.rotate(-0.7); M.herz(c, 0, 0, 0.045); M.fs(c, f.dunkel, L * 0.8); c.restore();
                grund(c, f, a, info, { arm: f.haupt, schuh: f.dunkel, rumpf: f.haupt, bauch: f.bauch });
                c.strokeStyle = BK.rgba(f.dunkel, 0.45); c.lineWidth = 0.012;
                c.beginPath(); for (var i = 0; i < 3; i++) { c.moveTo(R.x - 0.03, R.y - 0.04 + i * 0.035); c.lineTo(R.x + 0.08, R.y - 0.04 + i * 0.035); } c.stroke();
                // horns
                ohrSpitz(c, K.x - 0.17, K.y - 0.17, K.x - 0.22, K.y - 0.35, K.x - 0.08, K.y - 0.23, '#fff3bf');
                ohrSpitz(c, K.x + 0.02, K.y - 0.25, K.x + 0.08, K.y - 0.4, K.x + 0.13, K.y - 0.22, '#fff3bf');
                T.kopf(c, a, f.haupt);
                // small ear fin
                ohrSpitz(c, K.x - 0.23, K.y - 0.02, K.x - 0.34, K.y - 0.1, K.x - 0.22, K.y + 0.08, f.bauch);
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.17, K.y + 0.09, 0.1, 0.075, f.hell);
                c.fillStyle = LI; M.ellipse(c, K.x + 0.23, K.y + 0.045, 0.012, 0.008, 0); c.fill(); M.ellipse(c, K.x + 0.255, K.y + 0.055, 0.01, 0.007, 0); c.fill();
                mund(c, K.x + 0.18, K.y + 0.11, 0.055, info);
                if (jubelt(info)) {        // little smoke puffs
                    for (var i = 0; i < 3; i++) {
                        var p = (info.t * 1.2 + i / 3) % 1;
                        c.save(); c.globalAlpha = 0.8 * (1 - p);
                        M.kreis(c, K.x + 0.3 + p * 0.15, K.y + 0.02 - p * 0.18, 0.025 + p * 0.04); M.fs(c, '#f1f3f5', L * 0.5);
                        c.restore();
                    }
                }
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- unicorn: pastel coat, the colour paints the mane
        {
            id: 'einhorn', n: 'Einhorn', preis: 180, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, fell = BK.mische(f.haupt, '#ffffff', 0.82), w = Math.sin(info.t * 2) * 0.03, i;
                var maehne = [f.haupt, BK.ton(f.haupt, 0.45), BK.mische(f.haupt, '#ff8fd0', 0.5)];
                // tail: a cloud of locks with coloured strands
                var sk = [];
                for (i = 0; i < 5; i++) { sk.push([R.x - 0.14 - i * 0.035 - w * i * 0.3, R.y - 0.02 + i * 0.045, 0.055 - i * 0.004]); }
                wolke(c, sk, maehne[0]);
                strang(c, sk, maehne[1], 0.022, -0.012); strang(c, sk, maehne[2], 0.018, 0.016);
                grund(c, f, a, info, { arm: fell, schuh: BK.mische(f.haupt, '#c5a3ff', 0.4), rumpf: fell, bauch: '#fff' });
                ohrSpitz(c, K.x - 0.13, K.y - 0.2, K.x - 0.14, K.y - 0.36, K.x - 0.03, K.y - 0.26, fell, '#ffc9de');
                T.kopf(c, a, fell);
                // mane along the back of the head
                var mk = [];
                for (i = 0; i < 8; i++) {
                    var ang = Math.PI * (1.6 - i * 0.12), rr = K.r * 0.95;
                    mk.push([K.x + Math.cos(ang) * rr, K.y + Math.sin(ang) * rr, 0.075 - i * 0.003]);
                }
                wolke(c, mk, maehne[0]);
                strang(c, mk, maehne[1], 0.026, -0.018); strang(c, mk, maehne[2], 0.022, 0.02);
                // forelock next to the horn
                c.beginPath(); c.moveTo(K.x - 0.04, K.y - 0.25); c.quadraticCurveTo(K.x + 0.1, K.y - 0.32, K.x + 0.17, K.y - 0.16);
                c.quadraticCurveTo(K.x + 0.08, K.y - 0.21, K.x - 0.01, K.y - 0.17); c.closePath(); M.fs(c, maehne[1], L);
                // horn
                c.save(); c.translate(K.x + 0.05, K.y - 0.25); c.rotate(0.25);
                poly(c, [-0.045, 0, 0, -0.17, 0.045, 0]); M.fs(c, M.verlauf(c, -0.04, 0, 0.04, 0, [0, '#fff3bf', 1, '#fcc419']), L);
                c.strokeStyle = '#e8a700'; c.lineWidth = 0.012; c.beginPath(); c.moveTo(-0.03, -0.04); c.lineTo(0.03, -0.06); c.moveTo(-0.02, -0.09); c.lineTo(0.02, -0.11); c.stroke();
                c.restore();
                T.arm(c, f, a, fell);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.18, K.y + 0.1, 0.09, 0.07, '#ffe3ef');
                c.fillStyle = BK.rgba(LI, 0.7); M.ellipse(c, K.x + 0.22, K.y + 0.08, 0.01, 0.014, 0); c.fill(); M.ellipse(c, K.x + 0.25, K.y + 0.085, 0.009, 0.012, 0); c.fill();
                mund(c, K.x + 0.17, K.y + 0.13, 0.04, info);
                T.wangen(c, a, 'rgba(255,100,170,0.5)');
                glanz(c, K.x + 0.25, K.y - 0.3, 0.035, info.t);
            },
            handFarbe: function (f) { return BK.mische(f.haupt, '#c5a3ff', 0.4); }
        },
        // ---- robot
        {
            id: 'roboter', n: 'Roboter', preis: 150, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, met = f.hell;
                T.arm2(c, f, a, info, '#adb5bd');
                T.beine(c, f, a, info, '#adb5bd', f.dunkel);
                M.rr(c, R.x - R.w / 2, R.y - R.h / 2, R.w, R.h, 0.06); M.fs(c, M.verlauf(c, 0, R.y - R.h / 2, 0, R.y + R.h / 2, [0, f.hell, 1, f.haupt]), L);
                M.rr(c, R.x - 0.06, R.y - 0.06, 0.13, 0.09, 0.02); M.fs(c, '#243047', L * 0.6);
                var lampen = ['#ff6b6b', '#ffd43b', '#69db7c'];
                for (var i = 0; i < 3; i++) { M.kreis(c, R.x - 0.03 + i * 0.035, R.y - 0.015, 0.012); c.fillStyle = (Math.floor(info.t * 3) % 3) === i ? lampen[i] : BK.ton(lampen[i], -0.5); c.fill(); }
                // antenna
                c.strokeStyle = LI; c.lineWidth = 0.022; c.beginPath(); c.moveTo(K.x - 0.02, K.y - K.r); c.lineTo(K.x - 0.04, K.y - K.r - 0.08); c.stroke();
                M.kreis(c, K.x - 0.04, K.y - K.r - 0.1, 0.035); M.fs(c, (info.t % 1) < 0.5 ? '#ff6b6b' : '#ffa8a8', L * 0.7);
                // ear bolts
                M.rr(c, K.x - K.r - 0.03, K.y - 0.05, 0.06, 0.1, 0.02); M.fs(c, '#868e96', L * 0.8);
                M.rr(c, K.x - K.r, K.y - K.r * 0.95, K.r * 2, K.r * 1.9, 0.1);
                M.fs(c, M.radial(c, K.x - 0.1, K.y - 0.12, 0.02, 0.35, [0, BK.ton(met, 0.3), 0.7, met, 1, f.haupt]), L);
                // screen
                M.rr(c, K.x - 0.11, K.y - 0.13, 0.36, 0.25, 0.07); M.fs(c, M.verlauf(c, 0, K.y - 0.13, 0, K.y + 0.12, [0, '#34405e', 1, '#1b2236']), L * 0.8);
                c.fillStyle = 'rgba(255,255,255,0.18)'; M.ellipse(c, K.x - 0.04, K.y - 0.09, 0.05, 0.02, -0.3); c.fill();
                // rivets
                c.fillStyle = f.dunkel; M.kreis(c, K.x - 0.2, K.y - 0.17, 0.012); c.fill(); M.kreis(c, K.x - 0.2, K.y + 0.17, 0.012); c.fill();
                T.arm(c, f, a, '#adb5bd');
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                c.strokeStyle = '#66d9e8'; c.lineWidth = 0.02;
                c.beginPath();
                if (jubelt(info)) { c.moveTo(K.x + 0.06, K.y + 0.06); c.quadraticCurveTo(K.x + 0.12, K.y + 0.14, K.x + 0.18, K.y + 0.06); c.closePath(); c.fillStyle = '#66d9e8'; c.fill(); }
                else { c.moveTo(K.x + 0.06, K.y + 0.07); c.quadraticCurveTo(K.x + 0.12, K.y + 0.11, K.x + 0.18, K.y + 0.07); c.stroke(); }
                c.fillStyle = 'rgba(255,120,150,0.5)'; M.rr(c, K.x + 0.2, K.y + 0.05, 0.035, 0.018, 0.009); c.fill();
            },
            handFarbe: function () { return '#adb5bd'; }
        },
        // ---- little monster (fluffy, small horns, one tooth)
        {
            id: 'monster', n: 'Monsterchen', quelle: 'geschenk',
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf;
                T.arm2(c, f, a, info, f.haupt);
                T.beine(c, f, a, info, f.haupt, f.dunkel);
                M.ellipse(c, R.x, R.y, R.w / 2 + 0.01, R.h / 2 + 0.01, 0); M.fs(c, f.haupt, L);
                c.fillStyle = BK.rgba(f.dunkel, 0.5);
                M.kreis(c, R.x - 0.08, R.y - 0.02, 0.025); c.fill(); M.kreis(c, R.x + 0.06, R.y + 0.05, 0.02); c.fill(); M.kreis(c, R.x + 0.1, R.y - 0.05, 0.015); c.fill();
                ohrSpitz(c, K.x - 0.17, K.y - 0.17, K.x - 0.17, K.y - 0.34, K.x - 0.06, K.y - 0.24, '#e9ecef');
                ohrSpitz(c, K.x + 0.06, K.y - 0.25, K.x + 0.14, K.y - 0.37, K.x + 0.17, K.y - 0.19, '#e9ecef');
                kopfWellig(c, K, f.haupt, 14, 0.035);
                c.fillStyle = BK.rgba(f.dunkel, 0.45);
                M.kreis(c, K.x - 0.14, K.y - 0.06, 0.03); c.fill(); M.kreis(c, K.x - 0.08, K.y + 0.14, 0.022); c.fill();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                if (jubelt(info)) { mund(c, K.x + 0.12, K.y + 0.1, 0.09, info); }
                else {
                    c.beginPath(); c.moveTo(K.x + 0.02, K.y + 0.1); c.quadraticCurveTo(K.x + 0.12, K.y + 0.18, K.x + 0.22, K.y + 0.09);
                    c.strokeStyle = LI; c.lineWidth = L * 0.8; c.stroke();
                }
                poly(c, [K.x + 0.08, K.y + 0.125, K.x + 0.12, K.y + 0.13, K.x + 0.1, K.y + 0.17]); M.fs(c, '#fff', L * 0.45);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- alien
        {
            id: 'alien', n: 'Alien', quelle: 'geschenk',
            anker: { augen: { x: 0.56, y: 0.4, abstand: 0.15, r: 0.07 } },
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, w = Math.sin(info.t * 3) * 0.03;
                grund(c, f, a, info, { arm: f.haupt, schuh: f.dunkel, rumpf: f.haupt, bauch: f.bauch });
                M.rr(c, R.x - R.w / 2 + 0.01, R.y - 0.005, R.w - 0.02, 0.03, 0.01); c.fillStyle = BK.rgba(f.dunkel, 0.6); c.fill();
                M.kreis(c, R.x + 0.03, R.y + 0.01, 0.02); M.fs(c, '#ffd43b', L * 0.5);
                // antennae
                for (var i = 0; i < 2; i++) {
                    var bx = K.x + (i ? 0.08 : -0.1), ex = bx + (i ? 0.04 : -0.05) + w, ey = K.y - K.r - 0.11;
                    c.beginPath(); c.moveTo(bx, K.y - K.r + 0.03); c.quadraticCurveTo(bx, ey + 0.03, ex, ey); c.strokeStyle = LI; c.lineWidth = 0.024; c.stroke();
                    c.save(); c.globalAlpha = 0.35 + 0.25 * Math.sin(info.t * 5 + i); M.kreis(c, ex, ey, 0.06); c.fillStyle = '#fff3a0'; c.fill(); c.restore();
                    M.kreis(c, ex, ey, 0.035); M.fs(c, '#ffe066', L * 0.7);
                }
                // pointy side ears
                ohrSpitz(c, K.x - 0.22, K.y - 0.06, K.x - 0.36, K.y - 0.1, K.x - 0.24, K.y + 0.08, f.haupt, f.bauch);
                T.kopf(c, a, f.haupt);
                c.fillStyle = BK.rgba(f.dunkel, 0.35);
                M.kreis(c, K.x - 0.12, K.y - 0.16, 0.025); c.fill(); M.kreis(c, K.x - 0.06, K.y - 0.21, 0.017); c.fill(); M.kreis(c, K.x - 0.17, K.y - 0.09, 0.015); c.fill();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                if (jubelt(info)) { M.ellipse(c, K.x + 0.14, K.y + 0.15, 0.04, 0.05, 0); M.fs(c, '#a61e4d', L * 0.7); }
                else { T.laecheln(c, K.x + 0.14, K.y + 0.14, 0.04, false); }
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- owl
        {
            id: 'eule', n: 'Eule', preis: 90, geschenk: true,
            anker: { augen: { x: 0.56, y: 0.38, abstand: 0.15, r: 0.065 } },
            male: function (c, f, a, info) {
                var K = a.kopf, A = a.augen, R = a.rumpf;
                T.arm2(c, f, a, info, f.dunkel);
                T.beine(c, f, a, info, '#ffa94d', '#f08c00');
                T.rumpf(c, a, f.haupt, f.bauch);
                c.strokeStyle = BK.rgba(f.dunkel, 0.55); c.lineWidth = 0.012;
                c.beginPath();
                for (var i = 0; i < 4; i++) { var x = R.x - 0.03 + (i % 2) * 0.05, y = R.y - 0.03 + Math.floor(i / 2) * 0.05; c.moveTo(x - 0.015, y); c.lineTo(x, y + 0.012); c.lineTo(x + 0.015, y); }
                c.stroke();
                // feather tufts (two points each)
                ohrSpitz(c, K.x - 0.2, K.y - 0.12, K.x - 0.33, K.y - 0.26, K.x - 0.14, K.y - 0.2, f.dunkel);
                ohrSpitz(c, K.x - 0.24, K.y - 0.06, K.x - 0.31, K.y - 0.33, K.x - 0.1, K.y - 0.22, f.haupt);
                ohrSpitz(c, K.x + 0.13, K.y - 0.21, K.x + 0.3, K.y - 0.27, K.x + 0.2, K.y - 0.14, f.dunkel);
                ohrSpitz(c, K.x + 0.07, K.y - 0.24, K.x + 0.25, K.y - 0.36, K.x + 0.24, K.y - 0.1, f.haupt);
                T.kopf(c, a, f.haupt);
                c.strokeStyle = BK.rgba(f.dunkel, 0.55); c.lineWidth = 0.014; c.beginPath();
                for (var j = 0; j < 3; j++) { var vx = K.x - 0.12 + j * 0.06, vy = K.y - 0.2 + (j === 1 ? -0.015 : 0); c.moveTo(vx - 0.02, vy); c.lineTo(vx, vy + 0.018); c.lineTo(vx + 0.02, vy); }
                c.stroke();
                // facial disc
                c.fillStyle = f.bauch;
                M.kreis(c, A.x + A.abstand / 2, A.y + 0.01, 0.125); c.fill(); M.kreis(c, A.x - A.abstand / 2, A.y + 0.01, 0.11); c.fill();
                c.strokeStyle = BK.rgba(f.dunkel, 0.5); c.lineWidth = 0.012;
                c.beginPath(); c.arc(A.x + A.abstand / 2, A.y + 0.01, 0.125, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
                c.beginPath(); c.arc(A.x - A.abstand / 2, A.y + 0.01, 0.11, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
                T.arm(c, f, a, f.dunkel);
            },
            vorne: function (c, f, a, info) {
                var A = a.augen, x = A.x + 0.03, y = A.y + 0.07;
                if (jubelt(info)) {
                    poly(c, [x - 0.03, y - 0.01, x + 0.035, y - 0.01, x + 0.005, y + 0.03]); M.fs(c, '#ffa94d', L * 0.6);
                    poly(c, [x - 0.02, y + 0.035, x + 0.025, y + 0.035, x + 0.002, y + 0.065]); M.fs(c, '#f08c00', L * 0.6);
                } else { poly(c, [x - 0.03, y - 0.01, x + 0.035, y - 0.01, x + 0.002, y + 0.05]); M.fs(c, '#ffa94d', L * 0.6); }
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.dunkel; }
        },
        // ---- hamster with chubby cheeks
        {
            id: 'hamster', n: 'Hamster', preis: 50, geschenk: true,
            anker: { rumpf: { x: 0.5, y: 0.74, w: 0.4, h: 0.25 } },
            male: function (c, f, a, info) {
                var K = a.kopf;
                grund(c, f, a, info, { arm: f.haupt, schuh: f.nase, rumpf: f.haupt, bauch: '#fff' });
                ohrRund(c, K.x - 0.17, K.y - 0.2, 0.055, f.haupt, f.nase);
                ohrRund(c, K.x + 0.12, K.y - 0.23, 0.05, f.haupt, f.nase);
                T.kopf(c, a, f.haupt);
                // white lower face
                c.save(); M.kreis(c, K.x, K.y, K.r - L * 0.5); c.clip();
                M.ellipse(c, K.x + 0.06, K.y + 0.2, 0.26, 0.15, 0); c.fillStyle = '#fff'; c.fill();
                c.restore();
                // cheeks
                M.kreis(c, K.x - 0.2, K.y + 0.1, 0.1); M.fs(c, f.bauch, L);
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                M.kreis(c, K.x + 0.22, K.y + 0.12, 0.09); M.fs(c, f.bauch, L);
                c.fillStyle = 'rgba(255,120,150,0.5)'; M.ellipse(c, K.x + 0.23, K.y + 0.12, 0.045, 0.03, 0); c.fill();
                M.ellipse(c, K.x - 0.2, K.y + 0.11, 0.04, 0.028, 0); c.fill();
                M.ellipse(c, K.x + 0.155, K.y + 0.07, 0.022, 0.016, 0); M.fs(c, f.nase, L * 0.5);
                M.rr(c, K.x + 0.135, K.y + 0.115, 0.035, 0.032, 0.008); M.fs(c, '#fff', L * 0.45);
                c.strokeStyle = LI; c.lineWidth = L * 0.65;
                c.beginPath(); c.moveTo(K.x + 0.11, K.y + 0.1); c.quadraticCurveTo(K.x + 0.152, K.y + (jubelt(info) ? 0.14 : 0.125), K.x + 0.19, K.y + 0.1); c.stroke();
            },
            handFarbe: function (f) { return f.nase; }
        },
        // ---- hedgehog
        {
            id: 'igel', n: 'Igel', preis: 60, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, gesicht = BK.mische(f.bauch, '#f3d9b1', 0.5);
                T.arm2(c, f, a, info, gesicht);
                T.beine(c, f, a, info, f.dunkel, f.dunkel);
                // spikes on the back of body and head
                for (var i = 0; i < 4; i++) {
                    var by = R.y - 0.08 + i * 0.05;
                    ohrSpitz(c, R.x - 0.12, by - 0.03, R.x - 0.27, by - 0.01 + i * 0.01, R.x - 0.1, by + 0.04, f.dunkel);
                }
                for (i = 0; i < 9; i++) {
                    var w0 = Math.PI * (0.7 + i * 0.14), w1 = w0 + 0.3, wm = w0 + 0.12, r2 = K.r + 0.09;
                    ohrSpitz(c, K.x + Math.cos(w0) * (K.r - 0.04), K.y + Math.sin(w0) * (K.r - 0.04), K.x + Math.cos(wm) * r2, K.y + Math.sin(wm) * r2, K.x + Math.cos(w1) * (K.r - 0.04), K.y + Math.sin(w1) * (K.r - 0.04), i % 2 ? f.haupt : f.dunkel);
                }
                T.rumpf(c, a, gesicht, '#fff');
                T.kopf(c, a, gesicht);
                // spiky cap
                c.beginPath(); c.arc(K.x, K.y, K.r + 0.01, Math.PI * 0.75, Math.PI * 1.82);
                var z = [0.1, -0.17, 0.05, -0.2, 0.02, -0.12, -0.04, -0.17, -0.07, -0.1, -0.12, -0.12, -0.12, -0.02, -0.17, -0.02, -0.16, 0.08, -0.22, 0.1];
                for (i = 0; i < z.length; i += 2) { c.lineTo(K.x + z[i], K.y + z[i + 1]); }
                c.closePath();
                M.fs(c, M.verlauf(c, 0, K.y - K.r, 0, K.y + 0.1, [0, f.hell, 1, f.haupt]), L);
                T.arm(c, f, a, gesicht);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                c.beginPath(); c.moveTo(K.x + 0.14, K.y + 0.02); c.quadraticCurveTo(K.x + 0.3, K.y + 0.04, K.x + 0.31, K.y + 0.07); c.quadraticCurveTo(K.x + 0.26, K.y + 0.14, K.x + 0.13, K.y + 0.14); c.closePath();
                c.fillStyle = BK.mische(f.bauch, '#f3d9b1', 0.5); c.fill();
                nase(c, K.x + 0.3, K.y + 0.065, 0.025, LI);
                mund(c, K.x + 0.17, K.y + 0.12, 0.04, info);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return BK.mische(f.bauch, '#f3d9b1', 0.5); }
        },
        // ---- koala
        {
            id: 'koala', n: 'Koala', quelle: 'geschenk',
            male: function (c, f, a, info) {
                var K = a.kopf;
                grund(c, f, a, info, { arm: f.haupt, schuh: f.dunkel, rumpf: f.haupt, bauch: f.bauch });
                for (var i = 0; i < 2; i++) {
                    var ex = K.x + (i ? 0.2 : -0.25), ey = K.y - (i ? 0.15 : 0.1), r = i ? 0.12 : 0.125;
                    kopfWellig(c, { x: ex, y: ey, r: r }, f.haupt, 9, 0.08);
                    M.kreis(c, ex + 0.005, ey + 0.01, r * 0.58); c.fillStyle = '#fff'; c.fill();
                }
                T.kopf(c, a, f.haupt);
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                M.ellipse(c, K.x + 0.19, K.y + 0.07, 0.055, 0.075, 0); M.fs(c, M.verlauf(c, 0, K.y, 0, K.y + 0.14, [0, '#5c5470', 1, LI]), L * 0.6);
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, K.x + 0.175, K.y + 0.03, 0.018, 0.012, 0); c.fill();
                mund(c, K.x + 0.14, K.y + 0.16, 0.035, info);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.haupt; }
        },
        // ---- monkey
        {
            id: 'affe', n: 'Äffchen', preis: 70, geschenk: true,
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, w = Math.sin(info.t * 2) * 0.03;
                // curled tail
                c.beginPath(); c.moveTo(R.x - 0.12, R.y + 0.06); c.bezierCurveTo(R.x - 0.32, R.y + 0.1, R.x - 0.36, R.y - 0.12 + w, R.x - 0.26, R.y - 0.15 + w);
                c.bezierCurveTo(R.x - 0.18, R.y - 0.17 + w, R.x - 0.18, R.y - 0.08 + w, R.x - 0.24, R.y - 0.09 + w); rohr(c, f.haupt, 0.055);
                grund(c, f, a, info, { arm: f.haupt, schuh: f.bauch, rumpf: f.haupt, bauch: f.bauch });
                ohrRund(c, K.x - 0.25, K.y + 0.0, 0.08, f.haupt, f.bauch);
                T.kopf(c, a, f.haupt);
                // face mask
                c.beginPath(); c.moveTo(K.x + 0.04, K.y - 0.12);
                c.bezierCurveTo(K.x - 0.04, K.y - 0.2, K.x - 0.12, K.y - 0.06, K.x - 0.07, K.y + 0.08);
                c.bezierCurveTo(K.x - 0.04, K.y + 0.24, K.x + 0.26, K.y + 0.26, K.x + 0.27, K.y + 0.06);
                c.bezierCurveTo(K.x + 0.28, K.y - 0.08, K.x + 0.18, K.y - 0.2, K.x + 0.04, K.y - 0.12); c.closePath();
                M.fs(c, f.bauch, L * 0.7);
                // hair tuft
                c.beginPath(); c.moveTo(K.x - 0.04, K.y - K.r + 0.02); c.quadraticCurveTo(K.x - 0.02, K.y - K.r - 0.08, K.x + 0.06, K.y - K.r - 0.05);
                c.moveTo(K.x - 0.01, K.y - K.r + 0.02); c.quadraticCurveTo(K.x + 0.04, K.y - K.r - 0.04, K.x + 0.1, K.y - K.r - 0.01);
                c.strokeStyle = LI; c.lineWidth = 0.05; c.stroke(); c.strokeStyle = f.haupt; c.lineWidth = 0.05 - L * 2; c.stroke();
                T.arm(c, f, a, f.haupt);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                schnauze(c, K.x + 0.15, K.y + 0.13, 0.1, 0.07, BK.ton(f.bauch, 0.3));
                c.fillStyle = LI; M.ellipse(c, K.x + 0.17, K.y + 0.08, 0.011, 0.008, 0); c.fill(); M.ellipse(c, K.x + 0.205, K.y + 0.085, 0.01, 0.007, 0); c.fill();
                mund(c, K.x + 0.15, K.y + 0.14, 0.055, info);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return f.bauch; }
        },
        // ---- children (skin tone is part of the variant, the colour slot paints the hair)
        mix({ id: 'kind_zoepfe', n: 'Kind mit Zöpfen', start: true }, kindKoerper('#f1c27d', '#ff6b9a', '#7950f2', '#5f3dc4',
            function (c, f, a, info) {
                var K = a.kopf, h = haar(f), sw = laeuft(info) ? Math.sin(info.lauf) * 0.03 : Math.sin(info.t * 2) * 0.01;
                for (var i = 0; i < 2; i++) {
                    var bx = K.x + (i ? 0.19 : -0.25), by = K.y + 0.04, d = i ? 0.012 : -0.012;
                    for (var k = 0; k < 4; k++) { M.ellipse(c, bx + (sw + d) * k, by + k * 0.07, 0.05 - k * 0.004, 0.045, 0); M.fs(c, h, L * 0.9); }
                    // ribbon + tuft
                    M.herz(c, bx + (sw + d) * 3.6, by + 0.27, 0.04); M.fs(c, '#ffd43b', L * 0.7);
                    poly(c, [bx + (sw + d) * 4 - 0.03, by + 0.3, bx + (sw + d) * 4.3, by + 0.37, bx + (sw + d) * 4 + 0.03, by + 0.3]); M.fs(c, h, L * 0.8);
                }
            },
            function (c, f, a) { haarKappe(c, a.kopf, haar(f)); }
        )),
        mix({ id: 'kind_locken', n: 'Kind mit Locken', start: true }, kindKoerper('#8d5524', '#ffd43b', '#1c7ed6', '#343a40',
            function (c, f, a) {
                var K = a.kopf, h = haar(f), i, w, r = K.r + 0.012;
                // all curls first outlined, then filled: one outline around the whole hair cloud
                for (var p = 0; p < 2; p++) {
                    for (i = 0; i < 13; i++) {
                        w = Math.PI * (0.62 + i * 0.105);
                        M.kreis(c, K.x + Math.cos(w) * r - 0.01, K.y + Math.sin(w) * r - 0.01, 0.066);
                        if (p) { c.fillStyle = h; c.fill(); } else { c.strokeStyle = LI; c.lineWidth = L * 2; c.stroke(); }
                    }
                }
                c.strokeStyle = BK.rgba(BK.ton(h, -0.35), 0.7); c.lineWidth = 0.014;
                for (i = 0; i < 13; i += 2) {
                    w = Math.PI * (0.62 + i * 0.105);
                    c.beginPath(); c.arc(K.x + Math.cos(w) * (r + 0.01) - 0.01, K.y + Math.sin(w) * (r + 0.01) - 0.01, 0.03, w + 0.5, w + 3.2); c.stroke();
                }
            },
            function (c, f, a) {
                var K = a.kopf, h = haar(f);
                c.beginPath(); c.arc(K.x, K.y, K.r + 0.025, Math.PI * 0.78, Math.PI * 1.98);
                c.lineTo(K.x + 0.16, K.y - 0.14); c.lineTo(K.x - 0.12, K.y - 0.1); c.lineTo(K.x - 0.2, K.y + 0.12); c.closePath();
                c.fillStyle = h; c.fill();
                var pk = [[0.17, -0.18, 0.045], [0.1, -0.17, 0.05], [0.025, -0.17, 0.05], [-0.05, -0.155, 0.05], [-0.12, -0.1, 0.05], [-0.17, -0.01, 0.048], [-0.2, 0.08, 0.044]];
                for (var p = 0; p < 2; p++) {
                    for (var i = 0; i < pk.length; i++) {
                        M.kreis(c, K.x + pk[i][0], K.y + pk[i][1], pk[i][2]);
                        if (p) { c.fillStyle = h; c.fill(); } else { c.strokeStyle = LI; c.lineWidth = L * 1.8; c.stroke(); }
                    }
                }
                c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 0.018;
                c.beginPath(); c.arc(K.x - 0.05, K.y - 0.23, 0.035, Math.PI * 1.1, Math.PI * 1.7); c.stroke();
                c.beginPath(); c.arc(K.x + 0.06, K.y - 0.24, 0.03, Math.PI * 1.1, Math.PI * 1.7); c.stroke();
            }
        )),
        mix({ id: 'kind_igel', n: 'Kind mit Stachelhaar', preis: 40, geschenk: true }, kindKoerper('#ffe0c7', '#51cf66', '#495057', '#e03131',
            null,
            function (c, f, a) {
                var K = a.kopf, h = haar(f);
                c.beginPath(); c.moveTo(K.x - K.r - 0.005, K.y + 0.06);
                var z = [[-0.33, -0.1], [-0.2, -0.13], [-0.3, -0.26], [-0.13, -0.24], [-0.17, -0.38], [-0.03, -0.29], [0.02, -0.41], [0.08, -0.29], [0.18, -0.36], [0.17, -0.24], [0.3, -0.24], [0.21, -0.14], [0.13, -0.16], [0.07, -0.1], [0.01, -0.15], [-0.06, -0.08], [-0.1, -0.12], [-0.15, 0.0], [-0.2, 0.1]];
                for (var i = 0; i < z.length; i++) { c.lineTo(K.x + z[i][0], K.y + z[i][1]); }
                c.closePath();
                M.fs(c, M.verlauf(c, 0, K.y - 0.4, 0, K.y + 0.05, [0, BK.ton(h, 0.25), 1, BK.ton(h, -0.1)]), L);
            },
            function (c, f, a) {     // freckles drawn on the face later? -> stripes on the shirt instead
                var R = a.rumpf;
                c.save(); M.ellipse(c, R.x, R.y, R.w / 2, R.h / 2, 0); c.clip();
                c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(R.x - R.w, R.y + 0.0, R.w * 2, 0.03); c.fillRect(R.x - R.w, R.y + 0.06, R.w * 2, 0.03);
                c.restore();
            }
        )),
        mix({ id: 'kind_zopf', n: 'Kind mit Pferdeschwanz', preis: 40, geschenk: true }, kindKoerper('#c68642', '#ff8787', '#364fc7', '#f8f9fa',
            function (c, f, a, info) {
                var K = a.kopf, h = haar(f), sw = laeuft(info) ? Math.sin(info.lauf * 2) * 0.06 : Math.sin(info.t * 2) * 0.02;
                c.beginPath(); c.moveTo(K.x - 0.2, K.y - 0.2);
                c.bezierCurveTo(K.x - 0.4 - sw, K.y - 0.2, K.x - 0.42 - sw, K.y + 0.05, K.x - 0.33 - sw * 1.5, K.y + 0.2);
                c.bezierCurveTo(K.x - 0.32 - sw, K.y + 0.06, K.x - 0.3, K.y - 0.06, K.x - 0.18, K.y - 0.1); c.closePath();
                M.fs(c, h, L);
                M.ellipse(c, K.x - 0.23, K.y - 0.17, 0.035, 0.05, 0.6); M.fs(c, '#ffd43b', L * 0.7);
            },
            function (c, f, a) { haarKappe(c, a.kopf, haar(f)); }
        )),
        mix({ id: 'kind_dutt', n: 'Kind mit Haarknoten', preis: 50, geschenk: true }, kindKoerper('#a0663c', '#20c997', '#f76707', '#5c3a21',
            function (c, f, a) {
                var K = a.kopf, h = haar(f);
                M.kreis(c, K.x - 0.1, K.y - K.r - 0.02, 0.085); M.fs(c, h, L);
                c.strokeStyle = BK.ton(h, -0.25); c.lineWidth = 0.012; c.beginPath(); c.arc(K.x - 0.1, K.y - K.r - 0.02, 0.05, Math.PI * 0.9, Math.PI * 1.9); c.stroke();
                M.rr(c, K.x - 0.16, K.y - K.r + 0.035, 0.11, 0.035, 0.015); M.fs(c, '#ff6b9a', L * 0.7);
            },
            function (c, f, a) { haarKappe(c, a.kopf, haar(f), true); }
        )),
        // ---- trophy and special bodies
        {
            id: 'marienkaefer', n: 'Marienkäfer', quelle: 'pokal:gegner25',
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, kopf = '#3d3a4f', fl = jubelt(info) ? Math.sin(info.t * 14) * 0.12 : 0;
                T.arm2(c, f, a, info, kopf);
                T.beine(c, f, a, info, kopf, LI);
                // shell = two wings
                for (var i = 0; i < 2; i++) {
                    c.save(); c.translate(R.x, R.y - R.h * 0.45); c.rotate(i ? -0.08 - fl : 0.08 + fl);
                    c.beginPath(); c.ellipse(i ? 0.03 : -0.03, R.h * 0.5, R.w * 0.32, R.h * 0.58, 0, 0, Math.PI * 2);
                    M.fs(c, M.radial(c, -0.04, R.h * 0.25, 0.01, 0.2, [0, '#ff8787', 0.6, '#f03e3e', 1, '#c92a2a']), L);
                    c.fillStyle = LI;
                    M.kreis(c, i ? 0.07 : -0.08, R.h * 0.35, 0.025); c.fill(); M.kreis(c, i ? 0.04 : -0.04, R.h * 0.75, 0.022); c.fill();
                    c.restore();
                }
                // antennae
                c.strokeStyle = LI; c.lineWidth = 0.02;
                c.beginPath(); c.moveTo(K.x - 0.05, K.y - K.r + 0.02); c.quadraticCurveTo(K.x - 0.08, K.y - K.r - 0.1, K.x - 0.14, K.y - K.r - 0.09);
                c.moveTo(K.x + 0.06, K.y - K.r + 0.02); c.quadraticCurveTo(K.x + 0.1, K.y - K.r - 0.1, K.x + 0.16, K.y - K.r - 0.1); c.stroke();
                M.kreis(c, K.x - 0.14, K.y - K.r - 0.09, 0.025); M.fs(c, '#f03e3e', L * 0.6);
                M.kreis(c, K.x + 0.16, K.y - K.r - 0.1, 0.025); M.fs(c, '#f03e3e', L * 0.6);
                T.kopf(c, a, kopf);
                T.arm(c, f, a, kopf);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                c.save(); c.strokeStyle = '#fff'; c.fillStyle = '#fff';
                if (jubelt(info)) { mund(c, K.x + 0.14, K.y + 0.13, 0.05, info); }
                else { c.beginPath(); c.moveTo(K.x + 0.09, K.y + 0.13); c.quadraticCurveTo(K.x + 0.14, K.y + 0.17, K.x + 0.19, K.y + 0.13); c.lineWidth = L * 0.8; c.stroke(); }
                c.restore();
                T.wangen(c, a, 'rgba(255,110,140,0.7)');
            },
            handFarbe: function () { return '#3d3a4f'; }
        },
        {
            id: 'kristall', n: 'Kristall-Wesen', quelle: 'pokal:kristall500',
            male: function (c, f, a, info) {
                var K = a.kopf, R = a.rumpf, g = kristallFarbe(f), g2 = BK.ton(g, -0.3), g3 = BK.ton(g, 0.55);
                T.arm2(c, f, a, info, g);
                T.beine(c, f, a, info, g, g2);
                // body as a gem
                poly(c, [R.x - R.w / 2, R.y - 0.03, R.x - R.w * 0.3, R.y - R.h / 2, R.x + R.w * 0.3, R.y - R.h / 2, R.x + R.w / 2, R.y - 0.03, R.x, R.y + R.h / 2 + 0.02]);
                M.fs(c, M.verlauf(c, R.x - R.w / 2, R.y - R.h / 2, R.x + R.w / 2, R.y + R.h / 2, [0, g3, 0.5, g, 1, g2]), L);
                c.strokeStyle = BK.rgba(g2, 0.7); c.lineWidth = 0.01;
                c.beginPath(); c.moveTo(R.x - R.w / 2, R.y - 0.03); c.lineTo(R.x + R.w / 2, R.y - 0.03); c.moveTo(R.x - R.w * 0.15, R.y - 0.03); c.lineTo(R.x, R.y + R.h / 2); c.lineTo(R.x + R.w * 0.15, R.y - 0.03); c.stroke();
                // shards on the head
                ohrSpitz(c, K.x - 0.16, K.y - 0.17, K.x - 0.2, K.y - 0.36, K.x - 0.08, K.y - 0.24, g3);
                ohrSpitz(c, K.x - 0.06, K.y - 0.25, K.x - 0.01, K.y - 0.42, K.x + 0.05, K.y - 0.25, g);
                ohrSpitz(c, K.x + 0.06, K.y - 0.24, K.x + 0.15, K.y - 0.37, K.x + 0.16, K.y - 0.19, g3);
                T.kopf(c, a, g);
                // facets
                c.save(); M.kreis(c, K.x, K.y, K.r - L * 0.5); c.clip();
                c.fillStyle = 'rgba(255,255,255,0.35)'; poly(c, [K.x - 0.27, K.y - 0.05, K.x - 0.12, K.y - 0.28, K.x + 0.02, K.y - 0.12]); c.fill();
                c.fillStyle = 'rgba(255,255,255,0.18)'; poly(c, [K.x + 0.02, K.y - 0.12, K.x - 0.12, K.y - 0.28, K.x + 0.2, K.y - 0.25]); c.fill();
                c.fillStyle = BK.rgba(g2, 0.25); poly(c, [K.x - 0.27, K.y + 0.08, K.x - 0.1, K.y + 0.3, K.x - 0.3, K.y + 0.3]); c.fill();
                c.restore();
                T.arm(c, f, a, g);
                glanz(c, K.x - 0.12, K.y - 0.15, 0.06, info.t, 0);
                glanz(c, R.x + 0.08, R.y - 0.05, 0.045, info.t, 2);
                glanz(c, K.x - 0.01, K.y - 0.38, 0.04, info.t, 4);
            },
            vorne: function (c, f, a, info) {
                var K = a.kopf;
                mund(c, K.x + 0.12, K.y + 0.13, 0.05, info);
                T.wangen(c, a, 'rgba(255,140,200,0.55)');
            },
            handFarbe: function (f) { return kristallFarbe(f); }
        },
        {
            id: 'goldmaulwurf', n: 'Gold-Maulwurf', quelle: 'pokal:erde5000',
            anker: { augen: { x: 0.57, y: 0.37, abstand: 0.12, r: 0.05 } },
            male: function (c, f, a, info) {
                var m = BK.findeTeil('koerper', 'maulwurf');
                m.male(c, goldF(), a, info);
                glanz(c, a.kopf.x - 0.13, a.kopf.y - 0.12, 0.06, info.t, 0);
                glanz(c, a.rumpf.x - 0.08, a.rumpf.y - 0.03, 0.045, info.t, 2.5);
            },
            vorne: function (c, f, a, info) {
                BK.findeTeil('koerper', 'maulwurf').vorne(c, goldF(), a, info);
                glanz(c, a.kopf.x + 0.28, a.kopf.y - 0.05, 0.04, info.t, 1.3);
            },
            handFarbe: function () { return '#ffd8a8'; }
        }
    ]);
    // crystal colour: a clear ice blue, only tinted by the chosen colour
    function kristallFarbe(f) { return BK.mische('#6fe3ff', f.haupt, 0.22); }
    function goldF() {
        return { haupt: '#f5b80c', hell: '#ffe066', dunkel: '#c98a00', bauch: '#fff3bf', linie: LI, nase: '#ff8fa3' };
    }

    // ------------------------------------------------------------- colours
    BK.teil('farbe', [
        { id: 'orange', n: 'Orange', haupt: '#ff922b', bauch: '#ffe8cc', start: true },
        { id: 'bonbonrosa', n: 'Bonbonrosa', haupt: '#f783ac', bauch: '#ffe3ec', nase: '#e64980', start: true },
        { id: 'lila', n: 'Lila', haupt: '#9775fa', bauch: '#f3f0ff', start: true },
        { id: 'himmelblau', n: 'Himmelblau', haupt: '#5cb8f5', bauch: '#e7f5ff', preis: 20, geschenk: true },
        { id: 'apfelgruen', n: 'Apfelgrün', haupt: '#94d82d', bauch: '#f4fce3', preis: 20, geschenk: true },
        { id: 'pfirsich', n: 'Pfirsich', haupt: '#ffa985', bauch: '#fff0e6', preis: 20, geschenk: true },
        { id: 'karamell', n: 'Karamell', haupt: '#c98a4b', bauch: '#fff0db', preis: 20, geschenk: true },
        { id: 'minze', n: 'Minze', haupt: '#4fd1a5', bauch: '#e6fcf5', preis: 30, geschenk: true },
        { id: 'tuerkis', n: 'Türkis', haupt: '#15aabf', bauch: '#e3fafc', preis: 30, geschenk: true },
        { id: 'himbeere', n: 'Himbeere', haupt: '#d6336c', bauch: '#ffdeeb', preis: 30, geschenk: true },
        { id: 'zitrone', n: 'Zitrone', haupt: '#ffe066', bauch: '#fff9db', preis: 30, geschenk: true },
        { id: 'schoko', n: 'Schoko', haupt: '#6b4226', bauch: '#e6c9a8', preis: 30, geschenk: true },
        { id: 'flieder', n: 'Flieder', haupt: '#c0a8ff', bauch: '#f8f5ff', preis: 40, geschenk: true },
        { id: 'nachtblau', n: 'Nachtblau', haupt: '#3b4cca', bauch: '#dbe4ff', preis: 40, geschenk: true },
        { id: 'weiss', n: 'Schneeweiß', haupt: '#f1f3f5', bauch: '#ffffff', preis: 50, geschenk: true },
        { id: 'silber', n: 'Silber', haupt: '#b4bcc8', bauch: '#f1f3f5', preis: 60, geschenk: true },
        { id: 'koralle', n: 'Koralle', haupt: '#ff6b6b', bauch: '#fff0f0', quelle: 'geschenk' }
    ]);
})();
