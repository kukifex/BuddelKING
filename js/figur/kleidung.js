/* BuddelKING - figur/kleidung.js: outfits (README "Character part contract", slot outfit).
   male(c, f, a, info) draws over the body, hinten(c, f, a, info) behind it (capes, hoods, wings, backpacks).
   Everything hangs on the torso anchor a.rumpf (and the shoulder -> hand line for sleeves), so it fits every body.
   The head circle is cut out of the clothes, so the chin always stays in front of them. */
(function () {
    var M = BK.m, L = BK.FL, LI = BK.LINIE;

    // ---------------------------------------------------------------- helpers
    // visible torso box: l/r/o/u = left/right/top/bottom of the torso ellipse, y0 = chin (top of the visible part)
    function box(a) {
        var R = a.rumpf, K = a.kopf, o = R.y - R.h / 2, u = R.y + R.h / 2;
        var kinn = Math.min(Math.max(o, K.y + K.r), R.y + R.h * 0.15);
        return { x: R.x, y: R.y, w: R.w, h: R.h, l: R.x - R.w / 2, r: R.x + R.w / 2, o: o, u: u, y0: kinn, m: (kinn + u) / 2 };
    }
    function schwing(info, a1, a2) {
        return info.lauf !== null && info.lauf !== undefined ? Math.sin(info.lauf * 2) * a1 : Math.sin(info.t * 2) * a2;
    }
    function ohneKopf(c, a) {          // clip: everything except the head circle
        var K = a.kopf, r = K.r + L * 0.4;
        c.beginPath(); c.rect(-2, -2, 5, 5); c.moveTo(K.x + r, K.y); c.arc(K.x, K.y, r, 0, Math.PI * 2);
        c.clip('evenodd');
    }
    // draw clothes on the torso: maler(c, b) paints inside the torso ellipse, then the torso outline is drawn
    function stoff(c, a, maler) {
        var R = a.rumpf, b = box(a);
        c.save(); ohneKopf(c, a);
        c.save(); M.ellipse(c, R.x, R.y, R.w / 2, R.h / 2, 0); c.clip();
        maler(c, b);
        c.restore();
        M.ellipse(c, R.x, R.y, R.w / 2, R.h / 2, 0); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
        c.restore();
    }
    // anything else that must stay behind the chin (skirts, collars outside the torso)
    function unterKinn(c, a, maler) { c.save(); ohneKopf(c, a); maler(c, box(a)); c.restore(); }
    function grund(c, b, farbe) {
        c.fillStyle = M.verlauf(c, b.l, b.o, b.r, b.u, [0, BK.ton(farbe, 0.22), 0.55, farbe, 1, BK.ton(farbe, -0.22)]);
        c.fillRect(b.l - 0.02, b.o - 0.02, b.w + 0.04, b.h + 0.04);
    }
    function glanz(c, b) {
        c.fillStyle = 'rgba(255,255,255,0.25)'; M.ellipse(c, b.l + b.w * 0.22, b.m - b.h * 0.08, b.w * 0.09, b.h * 0.16, 0.3); c.fill();
    }
    function linie(c, x0, y0, x1, y1, b) { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = LI; c.lineWidth = b || L * 0.7; c.stroke(); }
    // band across the torso (belt, stripe) with outlines
    function band(c, b, y, hoehe, farbe, ohneRand) {
        c.fillStyle = farbe; c.fillRect(b.l - 0.02, y, b.w + 0.04, hoehe);
        if (!ohneRand) { linie(c, b.l - 0.02, y, b.r + 0.02, y, L * 0.6); linie(c, b.l - 0.02, y + hoehe, b.r + 0.02, y + hoehe, L * 0.6); }
    }
    function knoepfe(c, x, y0, y1, n, farbe, r) {
        for (var i = 0; i < n; i++) { M.kreis(c, x, y0 + (y1 - y0) * (n > 1 ? i / (n - 1) : 0.5), r || 0.016); M.fs(c, farbe, L * 0.45); }
    }
    // collar that hugs the chin: a ring around the head centre
    function kinnRing(c, a, breite, farbe, rand) {
        var K = a.kopf, r = K.r + L * 0.4 + breite / 2;
        M.kreis(c, K.x, K.y, r); c.strokeStyle = farbe; c.lineWidth = breite; c.stroke();
        if (rand !== false) { M.kreis(c, K.x, K.y, r + breite / 2); c.strokeStyle = LI; c.lineWidth = L * 0.6; c.stroke(); }
    }
    // emblem place: between chin and y1
    function brust(b, y1) {
        var y = (b.y0 + (y1 || b.u)) / 2, r = Math.max(0.035, Math.min(b.w * 0.2, ((y1 || b.u) - b.y0) * 0.4));
        return { x: b.x - b.w * 0.06, y: y + r * 0.1, r: r };
    }
    function schulter(a) { return { x: a.rumpf.x + 0.08, y: a.rumpf.y - 0.06 }; }
    function armPunkt(a, k) { var s = schulter(a), h = a.hand; return { x: s.x + (h.x - s.x) * k, y: s.y + (h.y - s.y) * k }; }
    // sleeve over the front arm, from the shoulder to the part k of the way to the hand; saum = cuff colour
    function aermel(c, a, farbe, k, saum, dick) {
        var s = schulter(a), e = armPunkt(a, k || 0.55), d = dick || 0.125;
        c.save(); c.lineCap = 'round';
        c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(e.x, e.y);
        c.strokeStyle = LI; c.lineWidth = d; c.stroke();
        c.strokeStyle = farbe; c.lineWidth = d - L * 2; c.stroke();
        if (saum) {
            var m = armPunkt(a, Math.max(0, (k || 0.55) - 0.14));
            c.beginPath(); c.moveTo(m.x, m.y); c.lineTo(e.x, e.y); c.strokeStyle = saum; c.lineWidth = d - L * 2; c.stroke();
        }
        c.restore();
    }
    // stripes across the torso
    function streifen(c, b, farbe, n, anteil, schraeg) {
        c.save(); c.fillStyle = farbe;
        if (schraeg) { c.translate(b.x, b.y); c.rotate(schraeg); c.translate(-b.x, -b.y); }
        var st = (b.h + 0.2) / n;
        for (var i = 0; i < n; i++) { c.fillRect(b.l - 0.15, b.o - 0.1 + i * st, b.w + 0.3, st * anteil); }
        c.restore();
    }
    function punkte(c, b, farbe, r, saat) {
        var z = BK.saat(saat || 7); c.fillStyle = farbe;
        for (var y = b.o; y < b.u + 0.03; y += r * 4.2) {
            for (var x = b.l + (Math.round((y - b.o) / (r * 4.2)) % 2) * r * 2.1; x < b.r + 0.03; x += r * 4.2) { M.kreis(c, x + z() * r * 0.5, y, r); c.fill(); }
        }
    }
    function blume(c, x, y, r, farbe, mitte) {
        c.fillStyle = farbe;
        for (var i = 0; i < 5; i++) { var w = i * Math.PI * 2 / 5; M.kreis(c, x + Math.cos(w) * r * 0.6, y + Math.sin(w) * r * 0.6, r * 0.48); c.fill(); }
        c.fillStyle = mitte || '#ffe066'; M.kreis(c, x, y, r * 0.35); c.fill();
    }
    // cape behind the body
    function umhang(c, a, info, f1, f2, weit, saum) {
        var R = a.rumpf, fl = schwing(info, 0.045, 0.015), y0 = R.y - R.h * 0.45, y1 = a.fuss.y - 0.02, w = weit || 0.36;
        c.beginPath(); c.moveTo(R.x - 0.07, y0);
        c.quadraticCurveTo(R.x - w * 0.8 + fl, R.y, R.x - w + fl * 1.6, y1);
        c.quadraticCurveTo(R.x - w * 0.7 + fl, y1 + 0.035, R.x - w * 0.42 + fl, y1 - 0.005);
        c.quadraticCurveTo(R.x - w * 0.15 + fl * 0.5, y1 + 0.03, R.x + 0.05, y1 - 0.05);
        c.lineTo(R.x + 0.11, y0); c.closePath();
        M.fs(c, M.verlauf(c, R.x - w, 0, R.x + 0.05, 0, [0, f1, 1, f2]), L);
        if (saum) {
            c.beginPath(); c.moveTo(R.x - w + fl * 1.6, y1);
            c.quadraticCurveTo(R.x - w * 0.7 + fl, y1 + 0.035, R.x - w * 0.42 + fl, y1 - 0.005);
            c.quadraticCurveTo(R.x - w * 0.15 + fl * 0.5, y1 + 0.03, R.x + 0.05, y1 - 0.05);
            c.strokeStyle = saum; c.lineWidth = 0.035; c.stroke();
        }
        return { x0: R.x - w + fl * 1.6, y1: y1, fl: fl };
    }
    // hood behind the head
    function kapuze(c, a, farbe, fell) {        // a hood lying on the back of the neck
        var K = a.kopf, x = K.x - K.r * 0.62, y = K.y + K.r * 0.55, rx = K.r * 0.62, ry = K.r * 0.48;
        M.ellipse(c, x, y, rx, ry, -0.55);
        M.fs(c, M.radial(c, x - rx * 0.3, y - ry * 0.5, rx * 0.1, rx * 1.2, [0, BK.ton(farbe, 0.3), 1, BK.ton(farbe, -0.18)]), L);
        M.ellipse(c, x + rx * 0.12, y - ry * 0.05, rx * 0.55, ry * 0.45, -0.55); c.fillStyle = BK.ton(farbe, -0.35); c.fill();
        if (fell) {
            for (var i = 0; i < 9; i++) {
                var w = Math.PI * 0.75 + i * Math.PI * 1.0 / 8;
                M.kreis(c, x + Math.cos(w - 0.55) * rx * 0.85, y + Math.sin(w - 0.55) * ry * 0.9, K.r * 0.14); M.fs(c, i % 2 ? '#ffffff' : '#f1f3f5', L * 0.5);
            }
        }
    }
    // a wide skirt from the waist down
    function rock(c, a, info, farbe, weite, tiefe) {
        var R = a.rumpf, sw = schwing(info, 0.015, 0.006), y0 = R.y - R.h * 0.02;
        var y1 = Math.max(R.y + R.h / 2 + 0.02, Math.min(a.fuss.y - 0.05, R.y + R.h / 2 + (tiefe || 0.06)));
        var w0 = R.w * 0.46, w1 = weite || 0.26;
        c.beginPath(); c.moveTo(R.x - w0, y0);
        c.quadraticCurveTo(R.x - w1 * 0.9, (y0 + y1) / 2, R.x - w1 + sw, y1);
        var n = 5;
        for (var i = 0; i < n; i++) {
            var xa = R.x - w1 + sw + (i + 0.5) * (w1 * 2) / n, xb = R.x - w1 + sw + (i + 1) * (w1 * 2) / n;
            c.quadraticCurveTo(xa, y1 + 0.035, xb, y1);
        }
        c.quadraticCurveTo(R.x + w1 * 0.9, (y0 + y1) / 2, R.x + w0, y0); c.closePath();
        return { y0: y0, y1: y1, w1: w1, sw: sw };
    }
    function hermelin(c, x0, y0, x1, y1, breite) {        // white ermine band with black tails
        c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1);
        c.strokeStyle = LI; c.lineWidth = breite + L * 1.2; c.stroke();
        c.strokeStyle = '#fff'; c.lineWidth = breite; c.stroke();
        var n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 0.07));
        c.fillStyle = LI;
        for (var i = 0; i < n; i++) {
            var q = (i + 0.5) / n, x = x0 + (x1 - x0) * q + (i % 2 ? 0.01 : -0.01), y = y0 + (y1 - y0) * q;
            c.beginPath(); c.moveTo(x, y - 0.014); c.quadraticCurveTo(x + 0.01, y + 0.01, x, y + 0.016); c.quadraticCurveTo(x - 0.01, y + 0.01, x, y - 0.014); c.fill();
        }
    }
    function edelstein(c, x, y, r, farbe, t) {
        c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r * 0.85, y - r * 0.25); c.lineTo(x + r * 0.5, y + r); c.lineTo(x - r * 0.5, y + r); c.lineTo(x - r * 0.85, y - r * 0.25); c.closePath();
        M.fs(c, M.verlauf(c, x - r, y - r, x + r, y + r, [0, BK.ton(farbe, 0.55), 0.5, farbe, 1, BK.ton(farbe, -0.35)]), L * 0.6);
        c.beginPath(); c.moveTo(x - r * 0.85, y - r * 0.25); c.lineTo(x + r * 0.85, y - r * 0.25); c.moveTo(x - r * 0.3, y - r * 0.25); c.lineTo(x, y + r); c.lineTo(x + r * 0.3, y - r * 0.25);
        c.strokeStyle = BK.rgba(BK.ton(farbe, -0.5), 0.6); c.lineWidth = L * 0.35; c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.75)'; M.ellipse(c, x - r * 0.35, y - r * 0.45, r * 0.22, r * 0.12, -0.5); c.fill();
        if (t !== undefined) { M.funkel(c, x + r * 0.6, y - r * 0.7, r * 0.7 * (0.4 + 0.6 * Math.abs(Math.sin(t * 2.5))), '#fff'); }
    }
    function stern5(c, x, y, r, farbe, lw) { M.stern(c, x, y, r, r * 0.45, 5); M.fs(c, farbe, lw === undefined ? L * 0.5 : lw); }
    function fluegel(c, x, y, w, h, dreh, farbe, alpha) {
        c.save(); c.translate(x, y); c.rotate(dreh);
        c.globalAlpha *= alpha || 0.85;
        M.ellipse(c, -w, 0, w, h, 0);
        M.fs(c, M.radial(c, -w * 0.6, -h * 0.3, 0, w * 1.3, [0, '#ffffff', 1, farbe]), L * 0.7);
        c.restore();
    }

    // ---------------------------------------------------------------- the outfits
    BK.teil('outfit', [
        {
            id: 'fussball', n: 'Fußballtrikot', start: true,
            male: function (c, f, a) {
                aermel(c, a, '#e03131', 0.5, '#ffffff');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#f03e3e');
                    c.fillStyle = '#fff'; c.fillRect(b.x - b.w * 0.12, b.o, b.w * 0.1, b.h); c.fillRect(b.x + b.w * 0.12, b.o, b.w * 0.1, b.h);
                    band(c, b, b.u - b.h * 0.2, b.h * 0.25, '#1c7ed6');
                    var p = brust(b, b.u - b.h * 0.2);
                    M.kreis(c, p.x + p.r * 0.2, p.y, p.r * 0.78); M.fs(c, '#fff', L * 0.6);
                    M.stern(c, p.x + p.r * 0.2, p.y, p.r * 0.36, p.r * 0.3, 5); c.fillStyle = LI; c.fill();
                    kinnRing(c, a, 0.035, '#fff');
                    glanz(c, b);
                });
            }
        },
        {
            id: 'regenjacke', n: 'Regenjacke', start: true,
            hinten: function (c, f, a) { kapuze(c, a, '#fcc419'); },
            male: function (c, f, a) {
                aermel(c, a, '#fcc419', 0.85, '#fab005');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffd43b');
                    linie(c, b.x + b.w * 0.05, b.y0, b.x + b.w * 0.05, b.u + 0.02, L * 0.6);
                    for (var i = 0; i < 3; i++) {
                        var y = b.y0 + (b.u - b.y0) * (0.22 + i * 0.26);
                        M.rr(c, b.x + b.w * 0.05 - 0.035, y - 0.012, 0.07, 0.024, 0.012); M.fs(c, '#a0522d', L * 0.45);
                    }
                    M.rr(c, b.x + b.w * 0.18, b.m + b.h * 0.08, b.w * 0.24, b.h * 0.12, 0.01); M.fs(c, '#fab005', L * 0.5);
                    glanz(c, b); glanz(c, { l: b.l + b.w * 0.08, w: b.w, m: b.m + b.h * 0.25, h: b.h * 0.6 });
                });
            }
        },
        {
            id: 'ringel', n: 'Ringelshirt', preis: 25, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#fff', 0.45, '#f03e3e');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffffff');
                    streifen(c, b, '#f03e3e', 6, 0.45);
                    c.fillStyle = 'rgba(0,0,0,0.08)'; c.fillRect(b.l, b.o, b.w * 0.25, b.h);
                    glanz(c, b);
                });
            }
        },
        {
            id: 'schlafanzug', n: 'Schlafanzug', preis: 30, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#a5d8ff', 0.85, '#74c0fc');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#a5d8ff');
                    punkte(c, b, 'rgba(255,255,255,0.8)', 0.022, 3);
                    stern5(c, b.x - b.w * 0.2, b.m + b.h * 0.05, 0.04, '#ffe066', L * 0.5);
                    stern5(c, b.x + b.w * 0.3, b.u - b.h * 0.18, 0.03, '#ffe066', L * 0.4);
                    kinnRing(c, a, 0.035, '#74c0fc');
                });
            }
        },
        {
            id: 'matrose', n: 'Matrosenanzug', preis: 45, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#fff', 0.6, '#1c3d8a');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffffff');
                    // big sailor collar: a V down the front
                    c.beginPath(); c.moveTo(b.l - 0.05, b.o - 0.05); c.lineTo(b.r + 0.05, b.o - 0.05); c.lineTo(b.r + 0.05, b.y0 + 0.02);
                    c.lineTo(b.x + b.w * 0.08, b.m + b.h * 0.05); c.lineTo(b.l - 0.05, b.y0 + 0.05); c.closePath(); M.fs(c, '#1c3d8a', L * 0.6);
                    c.beginPath(); c.moveTo(b.r + 0.05, b.y0 + 0.0); c.lineTo(b.x + b.w * 0.08, b.m + b.h * 0.0); c.lineTo(b.l - 0.05, b.y0 + 0.03);
                    c.strokeStyle = '#fff'; c.lineWidth = 0.012; c.stroke();
                    band(c, b, b.u - b.h * 0.16, b.h * 0.2, '#1c3d8a');
                    // red neckerchief knot
                    var x = b.x + b.w * 0.08, y = b.m + b.h * 0.05;
                    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 0.05, y + 0.075); c.lineTo(x - 0.01, y + 0.07); c.lineTo(x, y + 0.02); c.lineTo(x + 0.01, y + 0.07); c.lineTo(x + 0.05, y + 0.075); c.closePath(); M.fs(c, '#f03e3e', L * 0.55);
                    M.kreis(c, x, y, 0.025); M.fs(c, '#f03e3e', L * 0.55);
                });
            }
        },
        {
            id: 'bauarbeiter', n: 'Bauarbeiter-Weste', preis: 50, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#4dabf7', 0.45);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ff922b');
                    // shirt peeking out in the front opening
                    c.beginPath(); c.moveTo(b.x + b.w * 0.02, b.o - 0.05); c.lineTo(b.x + b.w * 0.2, b.o - 0.05); c.lineTo(b.x + b.w * 0.13, b.m); c.closePath(); M.fs(c, '#4dabf7', L * 0.5);
                    // reflective stripes
                    band(c, b, b.m - b.h * 0.02, b.h * 0.13, '#e9ecef'); band(c, b, b.u - b.h * 0.22, b.h * 0.13, '#e9ecef');
                    c.fillStyle = '#ffe066'; c.fillRect(b.l - 0.02, b.m + b.h * 0.035, b.w + 0.04, b.h * 0.02); c.fillRect(b.l - 0.02, b.u - b.h * 0.165, b.w + 0.04, b.h * 0.02);
                    linie(c, b.x + b.w * 0.13, b.m, b.x + b.w * 0.13, b.u + 0.02, L * 0.5);
                    glanz(c, b);
                });
            }
        },
        {
            id: 'koch', n: 'Kochjacke', preis: 55, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#fff', 0.8, '#f1f3f5');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffffff');
                    c.fillStyle = 'rgba(0,0,0,0.06)'; c.fillRect(b.x + b.w * 0.15, b.o, b.w, b.h);
                    linie(c, b.x + b.w * 0.15, b.y0 + 0.02, b.x + b.w * 0.15, b.u + 0.02, L * 0.5);
                    knoepfe(c, b.x - b.w * 0.08, b.m, b.u - 0.035, 2, '#495057', 0.02);
                    knoepfe(c, b.x + b.w * 0.3, b.m, b.u - 0.035, 2, '#495057', 0.02);
                    // red neckerchief
                    kinnRing(c, a, 0.05, '#f03e3e');
                });
            }
        },
        {
            id: 'arzt', n: 'Arztkittel', preis: 60, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#fff', 0.85, '#f1f3f5');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffffff');
                    // blue shirt in the V
                    c.beginPath(); c.moveTo(b.x - b.w * 0.15, b.o - 0.05); c.lineTo(b.x + b.w * 0.35, b.o - 0.05); c.lineTo(b.x + b.w * 0.12, b.m + b.h * 0.12); c.closePath(); M.fs(c, '#74c0fc', L * 0.6);
                    linie(c, b.x + b.w * 0.12, b.m + b.h * 0.12, b.x + b.w * 0.12, b.u + 0.02, L * 0.5);
                    knoepfe(c, b.x + b.w * 0.2, b.m + b.h * 0.2, b.u - 0.03, 2, '#dee2e6', 0.012);
                    // stethoscope
                    c.beginPath(); c.moveTo(b.x - b.w * 0.18, b.y0); c.quadraticCurveTo(b.x - b.w * 0.3, b.m + b.h * 0.25, b.x - b.w * 0.05, b.m + b.h * 0.3);
                    c.strokeStyle = LI; c.lineWidth = 0.028; c.stroke(); c.strokeStyle = '#495057'; c.lineWidth = 0.014; c.stroke();
                    M.kreis(c, b.x - b.w * 0.05, b.m + b.h * 0.3, 0.03); M.fs(c, '#ced4da', L * 0.5);
                    M.kreis(c, b.x - b.w * 0.05, b.m + b.h * 0.3, 0.014); c.fillStyle = '#868e96'; c.fill();
                    // pocket with pens
                    M.rr(c, b.x + b.w * 0.2, b.y0 + 0.04, b.w * 0.18, b.h * 0.14, 0.008); M.fs(c, '#f8f9fa', L * 0.4);
                    c.fillStyle = '#f03e3e'; c.fillRect(b.x + b.w * 0.23, b.y0 + 0.015, 0.012, 0.04); c.fillStyle = '#1c7ed6'; c.fillRect(b.x + b.w * 0.29, b.y0 + 0.02, 0.012, 0.035);
                });
            }
        },
        {
            id: 'cowboy', n: 'Cowboy-Weste', preis: 70, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#e8590c', 0.6, '#c92a2a');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#e8590c');
                    c.fillStyle = 'rgba(255,255,255,0.35)';
                    for (var x = b.l; x < b.r; x += 0.05) { c.fillRect(x, b.o, 0.02, b.h); }
                    for (var y = b.o; y < b.u; y += 0.05) { c.fillRect(b.l, y, b.w, 0.02); }
                    // leather vest, open at the front
                    c.beginPath(); c.moveTo(b.l - 0.05, b.o - 0.05); c.lineTo(b.x - b.w * 0.02, b.o - 0.05); c.lineTo(b.x + b.w * 0.02, b.u - b.h * 0.05); c.lineTo(b.l - 0.05, b.u + 0.05); c.closePath();
                    c.moveTo(b.x + b.w * 0.24, b.o - 0.05); c.lineTo(b.r + 0.05, b.o - 0.05); c.lineTo(b.r + 0.05, b.u + 0.05); c.lineTo(b.x + b.w * 0.2, b.u - b.h * 0.05); c.closePath();
                    M.fs(c, M.verlauf(c, b.l, 0, b.r, 0, [0, '#a0612c', 1, '#7a4419']), L * 0.6);
                    // fringes
                    c.strokeStyle = '#7a4419'; c.lineWidth = 0.012;
                    for (var i = 0; i < 6; i++) { var fx = b.l + b.w * (0.05 + i * 0.07); c.beginPath(); c.moveTo(fx, b.u - b.h * 0.12); c.lineTo(fx - 0.005, b.u + 0.02); c.stroke(); }
                    // sheriff star
                    var p = brust(b); stern5(c, p.x + b.w * 0.22, p.y, Math.min(0.05, p.r), '#ffd43b', L * 0.5);
                    M.kreis(c, p.x + b.w * 0.22, p.y, Math.min(0.05, p.r) * 0.25); c.fillStyle = '#fab005'; c.fill();
                    kinnRing(c, a, 0.035, '#c92a2a');
                });
            }
        },
        {
            id: 'rucksack', n: 'Rucksack', preis: 60, geschenk: true,
            hinten: function (c, f, a) {
                var R = a.rumpf, x = R.x - R.w / 2 - 0.11, y = R.y - R.h * 0.48, w = 0.2, h = R.h * 0.95;
                M.rr(c, x, y, w, h, 0.05); M.fs(c, M.verlauf(c, x, y, x + w, y + h, [0, '#ffa94d', 1, '#e8590c']), L);
                M.rr(c, x, y, w, h * 0.38, [0.05, 0.05, 0.03, 0.03]); M.fs(c, '#fd7e14', L * 0.8);
                M.rr(c, x + 0.025, y + h * 0.55, w * 0.65, h * 0.32, 0.03); M.fs(c, '#ffc078', L * 0.7);
                M.kreis(c, x + w * 0.45, y + h * 0.38, 0.018); M.fs(c, '#ffd43b', L * 0.5);
                c.beginPath(); c.arc(x + w * 0.5, y + 0.005, 0.045, Math.PI, Math.PI * 2); c.strokeStyle = LI; c.lineWidth = 0.03; c.stroke(); c.strokeStyle = '#e8590c'; c.lineWidth = 0.014; c.stroke();
            },
            male: function (c, f, a) {
                stoff(c, a, function (c, b) {
                    c.beginPath(); c.moveTo(b.x - b.w * 0.2, b.o - 0.02); c.quadraticCurveTo(b.x - b.w * 0.05, b.m, b.x - b.w * 0.28, b.u + 0.02);
                    c.strokeStyle = LI; c.lineWidth = 0.065; c.stroke(); c.strokeStyle = '#fd7e14'; c.lineWidth = 0.065 - L * 1.2; c.stroke();
                    M.rr(c, b.x - b.w * 0.2, b.m - 0.02, 0.05, 0.04, 0.01); M.fs(c, '#ced4da', L * 0.45);
                });
            }
        },
        {
            id: 'pirat', n: 'Piratenweste', preis: 80, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#fff', 0.55, '#ffc9c9');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffffff');
                    streifen(c, b, '#e03131', 7, 0.42);
                    c.beginPath(); c.moveTo(b.l - 0.05, b.o - 0.05); c.lineTo(b.x - b.w * 0.05, b.o - 0.05); c.quadraticCurveTo(b.x - b.w * 0.08, b.m, b.x, b.u + 0.05); c.lineTo(b.l - 0.05, b.u + 0.05); c.closePath();
                    c.moveTo(b.x + b.w * 0.3, b.o - 0.05); c.lineTo(b.r + 0.05, b.o - 0.05); c.lineTo(b.r + 0.05, b.u + 0.05); c.lineTo(b.x + b.w * 0.26, b.u + 0.05); c.closePath();
                    M.fs(c, M.verlauf(c, b.l, 0, b.r, 0, [0, '#343a40', 1, '#1b1e22']), L * 0.6);
                    knoepfe(c, b.x - b.w * 0.12, b.y0 + 0.04, b.u - 0.06, 3, '#ffd43b', 0.014);
                    // sash with a gold coin
                    band(c, b, b.u - b.h * 0.3, b.h * 0.16, '#c92a2a');
                    M.kreis(c, b.x + b.w * 0.12, b.u - b.h * 0.22, 0.03); M.fs(c, '#ffd43b', L * 0.5);
                    M.kreis(c, b.x + b.w * 0.12, b.u - b.h * 0.22, 0.016); c.strokeStyle = '#f59f00'; c.lineWidth = 0.008; c.stroke();
                });
            }
        },
        {
            id: 'ninja', n: 'Ninja-Anzug', preis: 90, geschenk: true,
            male: function (c, f, a) {
                aermel(c, a, '#364fc7', 0.85, '#2b3a8f');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#364fc7');
                    // wrap-over front
                    c.beginPath(); c.moveTo(b.r + 0.05, b.o); c.lineTo(b.x - b.w * 0.1, b.m + b.h * 0.15); c.strokeStyle = '#748ffc'; c.lineWidth = 0.03; c.stroke();
                    linie(c, b.r + 0.05, b.o - 0.015, b.x - b.w * 0.12, b.m + b.h * 0.12, L * 0.5);
                    // red belt with a big bow
                    band(c, b, b.u - b.h * 0.33, b.h * 0.14, '#f03e3e');
                    var x = b.x + b.w * 0.15, y = b.u - b.h * 0.26;
                    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 0.05, y + 0.07); c.lineTo(x - 0.015, y + 0.075); c.closePath(); M.fs(c, '#f03e3e', L * 0.5);
                    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 0.04, y + 0.075); c.lineTo(x + 0.06, y + 0.06); c.closePath(); M.fs(c, '#f03e3e', L * 0.5);
                    M.kreis(c, x, y, 0.02); M.fs(c, '#ff6b6b', L * 0.5);
                    // little leaf badge
                    var p = brust(b, b.u - b.h * 0.33);
                    c.save(); c.translate(p.x - b.w * 0.25, p.y); c.rotate(-0.6); M.ellipse(c, 0, 0, 0.03, 0.017, 0); M.fs(c, '#69db7c', L * 0.4); c.restore();
                    glanz(c, b);
                });
            }
        },
        {
            id: 'tutu', n: 'Tutu', preis: 90, geschenk: true,
            male: function (c, f, a, info) {
                stoff(c, a, function (c, b) {
                    grund(c, b, '#f783ac');
                    c.fillStyle = 'rgba(255,255,255,0.8)';
                    for (var i = 0; i < 5; i++) { M.funkel(c, b.l + b.w * (0.2 + i * 0.15), b.y0 + 0.03 + (i % 2) * 0.03, 0.018, '#fff'); }
                    glanz(c, b);
                });
                var R = a.rumpf, sw = schwing(info, 0.01, 0.006);
                for (var k = 0; k < 3; k++) {
                    var y = R.y + R.h * (0.12 + k * 0.07), w = R.w * (0.82 - k * 0.07);
                    c.beginPath(); c.moveTo(R.x - w, y);
                    for (var j = 0; j < 8; j++) {
                        var xa = R.x - w + (j + 0.5) * w * 2 / 8, xb = R.x - w + (j + 1) * w * 2 / 8;
                        c.quadraticCurveTo(xa + sw, y + 0.06 + (j % 2) * 0.01, xb, y + 0.02);
                    }
                    c.quadraticCurveTo(R.x, y - 0.06, R.x - w, y); c.closePath();
                    c.save(); c.globalAlpha *= 0.85; M.fs(c, k === 1 ? '#fcc2d7' : '#faa2c1', L * 0.6); c.restore();
                }
                M.rr(c, R.x - R.w * 0.45, R.y + R.h * 0.05, R.w * 0.9, 0.035, 0.015); M.fs(c, '#e64980', L * 0.6);
            }
        },
        {
            id: 'detektiv', n: 'Detektiv-Mantel', preis: 100, geschenk: true,
            hinten: function (c, f, a, info) {
                var R = a.rumpf, sw = schwing(info, 0.03, 0.008);
                c.beginPath(); c.moveTo(R.x - R.w * 0.45, R.y); c.lineTo(R.x - R.w * 0.62 + sw, R.y + R.h / 2 + 0.09); c.lineTo(R.x - R.w * 0.05, R.y + R.h / 2 + 0.07); c.lineTo(R.x, R.y); c.closePath();
                M.fs(c, '#b08850', L);
            },
            male: function (c, f, a) {
                aermel(c, a, '#c9a26b', 0.85, '#b08850');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#c9a26b');
                    // lapels
                    c.beginPath(); c.moveTo(b.x - b.w * 0.1, b.o); c.lineTo(b.x + b.w * 0.02, b.m + b.h * 0.05); c.lineTo(b.x - b.w * 0.2, b.y0 + 0.03); c.closePath(); M.fs(c, '#b08850', L * 0.5);
                    c.beginPath(); c.moveTo(b.x + b.w * 0.42, b.o); c.lineTo(b.x + b.w * 0.08, b.m + b.h * 0.05); c.lineTo(b.x + b.w * 0.4, b.y0 + 0.03); c.closePath(); M.fs(c, '#b08850', L * 0.5);
                    knoepfe(c, b.x - b.w * 0.02, b.m + b.h * 0.12, b.u - 0.03, 2, '#5c3d1e', 0.014);
                    knoepfe(c, b.x + b.w * 0.22, b.m + b.h * 0.12, b.u - 0.03, 2, '#5c3d1e', 0.014);
                    band(c, b, b.m + b.h * 0.2, b.h * 0.1, '#8a6534');
                    M.rr(c, b.x + b.w * 0.04, b.m + b.h * 0.18, 0.05, b.h * 0.14, 0.008); M.fs(c, '#ffd43b', L * 0.45);
                });
                // magnifier peeking out of the pocket
                var R = a.rumpf, x = R.x - R.w * 0.28, y = R.y + R.h * 0.12;
                linie(c, x, y + 0.02, x - 0.02, y - 0.07, 0.03); c.beginPath(); c.moveTo(x, y + 0.02); c.lineTo(x - 0.02, y - 0.07); c.strokeStyle = '#7a4419'; c.lineWidth = 0.014; c.stroke();
                M.kreis(c, x - 0.03, y - 0.1, 0.04); M.fs(c, 'rgba(208,235,255,0.8)', L * 0.8);
                c.fillStyle = 'rgba(255,255,255,0.8)'; M.kreis(c, x - 0.045, y - 0.115, 0.012); c.fill();
                M.rr(c, R.x - R.w * 0.42, y - 0.005, R.w * 0.26, R.h * 0.18, 0.01); M.fs(c, '#b08850', L * 0.6);
            }
        },
        {
            id: 'prinzessin', n: 'Prinzessinnenkleid', preis: 140, geschenk: true,
            male: function (c, f, a, info) {
                var R = a.rumpf;
                // puff sleeve
                var s = schulter(a); M.kreis(c, s.x + 0.02, s.y + 0.01, 0.065); M.fs(c, M.radial(c, s.x, s.y - 0.02, 0, 0.08, [0, '#ffdeeb', 1, '#f783ac']), L);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#f783ac');
                    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 0.012;
                    for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(b.x + i * 0.035, b.y0); c.lineTo(b.x + i * 0.02, b.u); c.stroke(); }
                    kinnRing(c, a, 0.03, '#ffdeeb');
                    edelstein(c, b.x + b.w * 0.12, b.y0 + (b.y - b.y0) * 0.7 + 0.02, 0.03, '#cc5de8', info.t);
                });
                unterKinn(c, a, function (c) {
                    var r = rock(c, a, info, '#f783ac', R.w * 0.9, 0.09);
                    M.fs(c, M.verlauf(c, R.x - r.w1, 0, R.x + r.w1, 0, [0, '#e64980', 0.4, '#f783ac', 1, '#faa2c1']), L);
                    // frill + sparkles
                    c.beginPath(); c.moveTo(R.x - r.w1 * 0.9 + r.sw, r.y1 - 0.025);
                    for (var j = 0; j < 6; j++) { c.quadraticCurveTo(R.x - r.w1 * 0.9 + (j + 0.5) * r.w1 * 1.8 / 6 + r.sw, r.y1 + 0.005, R.x - r.w1 * 0.9 + (j + 1) * r.w1 * 1.8 / 6 + r.sw, r.y1 - 0.025); }
                    c.strokeStyle = '#ffdeeb'; c.lineWidth = 0.02; c.stroke();
                    for (j = 0; j < 4; j++) { M.funkel(c, R.x - r.w1 * 0.55 + j * r.w1 * 0.38, r.y0 + (r.y1 - r.y0) * (0.4 + (j % 2) * 0.25), 0.022 * (0.6 + 0.4 * Math.sin(info.t * 3 + j)), '#fff'); }
                    M.rr(c, R.x - R.w * 0.46, r.y0 - 0.02, R.w * 0.92, 0.04, 0.02); M.fs(c, '#cc5de8', L * 0.6);
                });
            }
        },
        {
            id: 'zauberer', n: 'Zauberer-Umhang', preis: 160, geschenk: true,
            hinten: function (c, f, a, info) {
                var u = umhang(c, a, info, '#3b2a8a', '#6741d9', 0.4, '#ffd43b');
                var R = a.rumpf, z = BK.saat(5);
                for (var i = 0; i < 6; i++) {
                    var x = R.x - 0.05 - z() * 0.28 + u.fl * (0.4 + i * 0.1), y = R.y - 0.02 + z() * (u.y1 - R.y - 0.05);
                    M.stern(c, x, y, 0.025, 0.011, 5); c.fillStyle = '#ffe066'; c.fill();
                }
            },
            male: function (c, f, a, info) {
                aermel(c, a, '#5f3dc4', 0.85, '#ffd43b');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#5f3dc4');
                    var z = BK.saat(9);
                    for (var i = 0; i < 5; i++) { stern5(c, b.l + b.w * (0.15 + z() * 0.75), b.o + b.h * (0.3 + z() * 0.62), 0.022, '#ffe066', 0); }
                    M.kreis(c, b.x - b.w * 0.18, b.m + b.h * 0.15, 0.032); c.fillStyle = '#ffe066'; c.fill();
                    M.kreis(c, b.x - b.w * 0.18 + 0.016, b.m + b.h * 0.15 - 0.01, 0.028); c.fillStyle = '#5f3dc4'; c.fill();
                    kinnRing(c, a, 0.035, '#ffd43b');
                });
                var K = a.kopf; M.kreis(c, K.x + K.r * 0.5, K.y + K.r * 0.95, 0.03); M.fs(c, '#ffd43b', L * 0.6);
                M.funkel(c, K.x + K.r * 0.5, K.y + K.r * 0.95, 0.025 * (0.5 + 0.5 * Math.sin(info.t * 4)), '#fff');
            }
        },
        {
            id: 'feenfluegel', n: 'Feenflügel', preis: 200, geschenk: true,
            hinten: function (c, f, a, info) {
                var R = a.rumpf, x = R.x - 0.04, y = R.y - R.h * 0.3, fl = Math.sin(info.t * 5) * 0.12;
                fluegel(c, x, y, 0.21, 0.125, 0.8 + fl, '#d0bfff', 0.85);
                fluegel(c, x, y + 0.05, 0.14, 0.085, -0.3 - fl * 0.6, '#fcc2d7', 0.85);
                fluegel(c, x + 0.03, y - 0.01, 0.18, 0.105, 1.15 + fl, '#a5d8ff', 0.75);
                for (var i = 0; i < 3; i++) { M.funkel(c, x - 0.2 - i * 0.05, y - 0.22 + i * 0.1, 0.025 * (0.5 + 0.5 * Math.sin(info.t * 4 + i * 2)), '#fff'); }
            },
            male: function (c, f, a, info) {
                stoff(c, a, function (c, b) {
                    grund(c, b, '#d0bfff');
                    blume(c, b.x + b.w * 0.12, b.y0 + 0.05, 0.045, '#f783ac');
                    c.fillStyle = 'rgba(255,255,255,0.7)';
                    for (var i = 0; i < 4; i++) { M.funkel(c, b.l + b.w * (0.2 + i * 0.2), b.m + b.h * (0.15 + (i % 2) * 0.12), 0.018, '#fff'); }
                });
            }
        },
        // ---------------------------------------------------- gift-only
        {
            id: 'dino', n: 'Dino-Kostüm', quelle: 'geschenk',
            hinten: function (c, f, a, info) {
                var R = a.rumpf, K = a.kopf, w = Math.sin(info.t * 3) * 0.03;
                // tail
                c.beginPath(); c.moveTo(R.x - R.w * 0.3, R.y - R.h * 0.15);
                c.quadraticCurveTo(R.x - R.w * 0.6 - 0.05, R.y + R.h * 0.2, R.x - R.w * 0.5 - 0.2 + w, a.fuss.y - 0.03);
                c.quadraticCurveTo(R.x - R.w * 0.4, R.y + R.h * 0.45, R.x - R.w * 0.1, R.y + R.h * 0.4); c.closePath();
                M.fs(c, M.verlauf(c, R.x - 0.4, 0, R.x, 0, [0, '#2f9e44', 1, '#51cf66']), L);
                // spikes on the back of head and body
                var i, sp = [];
                for (i = 0; i < 4; i++) { var wk = -Math.PI * 0.62 - i * 0.28; sp.push([K.x + Math.cos(wk) * K.r * 0.95, K.y + Math.sin(wk) * K.r * 0.95, wk, 0.07 - i * 0.008]); }
                for (i = 0; i < 3; i++) { var wr = Math.PI * 1.08 - i * 0.22; sp.push([R.x + Math.cos(wr) * R.w * 0.48, R.y + Math.sin(wr) * R.h * 0.48, wr, 0.055]); }
                for (i = 0; i < sp.length; i++) {
                    var s = sp[i], q = s[3];
                    c.beginPath(); c.moveTo(s[0] + Math.cos(s[2] - 0.5) * 0.01, s[1] + Math.sin(s[2] - 0.5) * 0.01);
                    c.lineTo(s[0] + Math.cos(s[2]) * q * 1.5, s[1] + Math.sin(s[2]) * q * 1.5);
                    c.lineTo(s[0] + Math.cos(s[2] + 0.5) * 0.01 - Math.sin(s[2]) * 0.04, s[1] + Math.sin(s[2] + 0.5) * 0.01 + Math.cos(s[2]) * 0.04);
                    c.lineTo(s[0] - Math.sin(s[2]) * -0.04, s[1] + Math.cos(s[2]) * -0.04); c.closePath();
                    M.fs(c, '#ff922b', L * 0.7);
                }
            },
            male: function (c, f, a) {
                aermel(c, a, '#40c057', 0.85, '#37b24d');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#40c057');
                    M.ellipse(c, b.x + b.w * 0.12, b.m + b.h * 0.05, b.w * 0.28, (b.u - b.y0) * 0.55, 0); M.fs(c, '#ffe066', L * 0.6);
                    for (var i = 1; i < 4; i++) { var y = b.y0 + (b.u - b.y0) * i / 4 + 0.01; linie(c, b.x + b.w * 0.12 - b.w * 0.2, y, b.x + b.w * 0.12 + b.w * 0.2, y, L * 0.4); }
                    c.fillStyle = '#2f9e44';
                    M.kreis(c, b.l + b.w * 0.15, b.m, 0.02); c.fill(); M.kreis(c, b.l + b.w * 0.22, b.m + 0.06, 0.014); c.fill();
                });
            }
        },
        {
            id: 'biene', n: 'Bienenkostüm', quelle: 'geschenk',
            hinten: function (c, f, a, info) {
                var R = a.rumpf, x = R.x - R.w * 0.3, y = R.y - R.h * 0.3, fl = Math.sin(info.t * 22) * 0.15;
                fluegel(c, x, y, 0.16, 0.09, 0.55 + fl, '#d0ebff', 0.9);
                fluegel(c, x + 0.02, y + 0.03, 0.13, 0.075, 0.1 - fl, '#e7f5ff', 0.9);
                c.beginPath(); c.moveTo(R.x - R.w * 0.45, R.y + R.h * 0.1); c.lineTo(R.x - R.w * 0.5 - 0.07, R.y + R.h * 0.25); c.lineTo(R.x - R.w * 0.4, R.y + R.h * 0.32); c.closePath(); M.fs(c, '#343a40', L * 0.7);
            },
            male: function (c, f, a) {
                aermel(c, a, '#343a40', 0.5);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffd43b');
                    c.save(); c.translate(b.x, b.y); c.rotate(0.15); c.translate(-b.x, -b.y);
                    var st = b.h / 3.4; c.fillStyle = '#343a40';
                    for (var i = 0; i < 4; i++) { c.fillRect(b.l - 0.1, b.o + st * 0.3 + i * st, b.w + 0.2, st * 0.48); }
                    c.restore();
                    glanz(c, b);
                });
            }
        },
        // ---------------------------------------------------- world rewards
        {
            id: 'gaertner', n: 'Gärtner-Schürze', quelle: 'welt:garten',
            male: function (c, f, a) {
                aermel(c, a, '#fff3bf', 0.5, '#ffe066');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#fff3bf');
                    c.fillStyle = 'rgba(250,176,5,0.35)';
                    for (var x = b.l; x < b.r; x += 0.045) { c.fillRect(x, b.o, 0.015, b.h); }
                    // apron
                    M.rr(c, b.x - b.w * 0.2, b.y0 - 0.01, b.w * 0.5, b.u - b.y0 + 0.05, 0.03); M.fs(c, M.verlauf(c, b.l, 0, b.r, 0, [0, '#51cf66', 1, '#2f9e44']), L * 0.6);
                    band(c, b, b.m - b.h * 0.02, b.h * 0.08, '#2b8a3e');
                    // pocket with a carrot
                    var px = b.x - b.w * 0.12, py = b.m + b.h * 0.14;
                    c.beginPath(); c.moveTo(px + 0.02, py + 0.01); c.lineTo(px + 0.045, py - 0.075); c.lineTo(px + 0.07, py + 0.01); c.closePath(); M.fs(c, '#ff922b', L * 0.45);
                    c.fillStyle = '#40c057'; M.ellipse(c, px + 0.035, py - 0.085, 0.012, 0.025, -0.4); c.fill(); M.ellipse(c, px + 0.055, py - 0.085, 0.012, 0.025, 0.4); c.fill();
                    M.rr(c, px, py, b.w * 0.3, b.h * 0.2, 0.012); M.fs(c, '#69db7c', L * 0.5);
                    blume(c, px + b.w * 0.15, py + b.h * 0.1, 0.022, '#ff8cc6');
                });
            }
        },
        {
            id: 'hawaii', n: 'Hawaiihemd', quelle: 'welt:strand',
            male: function (c, f, a) {
                aermel(c, a, '#22b8cf', 0.5, '#15aabf');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#3bc9db');
                    var z = BK.saat(21);
                    for (var i = 0; i < 4; i++) { var lx = b.l + z() * b.w, ly = b.o + z() * b.h; c.save(); c.translate(lx, ly); c.rotate(z() * 6); M.ellipse(c, 0, 0, 0.04, 0.018, 0); c.fillStyle = '#2f9e44'; c.fill(); c.restore(); }
                    var pos = [[0.25, 0.45, '#ff6b6b'], [0.7, 0.35, '#ffd43b'], [0.45, 0.78, '#ff8cc6'], [0.85, 0.75, '#ff6b6b'], [0.12, 0.85, '#ffd43b']];
                    for (i = 0; i < pos.length; i++) { blume(c, b.l + b.w * pos[i][0], b.o + b.h * pos[i][1], 0.045, pos[i][2], '#fff3bf'); }
                    // open collar
                    c.beginPath(); c.moveTo(b.x - b.w * 0.05, b.y0 - 0.02); c.lineTo(b.x + b.w * 0.12, b.y0 + 0.07); c.lineTo(b.x + b.w * 0.3, b.y0 - 0.02); c.strokeStyle = '#fff'; c.lineWidth = 0.025; c.stroke();
                    linie(c, b.x + b.w * 0.12, b.y0 + 0.07, b.x + b.w * 0.12, b.u + 0.02, L * 0.5);
                    knoepfe(c, b.x + b.w * 0.17, b.y0 + 0.1, b.u - 0.04, 2, '#fff', 0.012);
                });
            }
        },
        {
            id: 'parka', n: 'Eis-Parka', quelle: 'welt:eis',
            hinten: function (c, f, a) { kapuze(c, a, '#4dabf7', true); },
            male: function (c, f, a) {
                aermel(c, a, '#4dabf7', 0.82, '#fff', 0.14);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#4dabf7');
                    // quilted puffs
                    var n = 4, st = (b.u - b.o) / n;
                    for (var i = 1; i < n; i++) {
                        var y = b.o + i * st; c.beginPath(); c.moveTo(b.l - 0.02, y); c.quadraticCurveTo(b.x, y + 0.02, b.r + 0.02, y);
                        c.strokeStyle = '#1c7ed6'; c.lineWidth = 0.014; c.stroke();
                        c.fillStyle = 'rgba(255,255,255,0.25)'; M.ellipse(c, b.x - b.w * 0.15, y - st * 0.55, b.w * 0.25, st * 0.15, 0); c.fill();
                    }
                    linie(c, b.x + b.w * 0.1, b.y0, b.x + b.w * 0.1, b.u + 0.02, L * 0.6);
                    // fur trim at the bottom
                    for (i = 0; i < 6; i++) { M.kreis(c, b.l + b.w * (0.05 + i * 0.18), b.u - 0.012, 0.03); M.fs(c, '#fff', L * 0.4); }
                    kinnRing(c, a, 0.04, '#f8f9fa');
                });
            }
        },
        {
            id: 'entdecker', n: 'Entdecker-Weste', quelle: 'welt:dschungel',
            male: function (c, f, a) {
                aermel(c, a, '#e9d8a6', 0.55, '#d4b483');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#e9d8a6');
                    c.beginPath(); c.moveTo(b.l - 0.05, b.o - 0.05); c.lineTo(b.x - b.w * 0.05, b.o - 0.05); c.lineTo(b.x, b.u + 0.05); c.lineTo(b.l - 0.05, b.u + 0.05); c.closePath();
                    c.moveTo(b.x + b.w * 0.26, b.o - 0.05); c.lineTo(b.r + 0.05, b.o - 0.05); c.lineTo(b.r + 0.05, b.u + 0.05); c.lineTo(b.x + b.w * 0.22, b.u + 0.05); c.closePath();
                    M.fs(c, M.verlauf(c, b.l, 0, b.r, 0, [0, '#8f9a4b', 1, '#66702f']), L * 0.6);
                    // pockets
                    M.rr(c, b.l + b.w * 0.12, b.m - b.h * 0.02, b.w * 0.24, b.h * 0.2, 0.012); M.fs(c, '#a3ae5c', L * 0.45);
                    M.rr(c, b.l + b.w * 0.12, b.m - b.h * 0.02, b.w * 0.24, b.h * 0.07, 0.012); M.fs(c, '#7d8840', L * 0.45);
                    M.rr(c, b.x + b.w * 0.27, b.m + b.h * 0.1, b.w * 0.18, b.h * 0.16, 0.012); M.fs(c, '#a3ae5c', L * 0.45);
                    // compass badge
                    var p = brust(b); M.kreis(c, p.x + b.w * 0.25, p.y, 0.035); M.fs(c, '#ffd43b', L * 0.5);
                    M.kreis(c, p.x + b.w * 0.25, p.y, 0.022); c.fillStyle = '#fff'; c.fill();
                    c.beginPath(); c.moveTo(p.x + b.w * 0.25, p.y - 0.02); c.lineTo(p.x + b.w * 0.25 + 0.008, p.y); c.lineTo(p.x + b.w * 0.25 - 0.008, p.y); c.closePath(); c.fillStyle = '#f03e3e'; c.fill();
                });
            }
        },
        {
            id: 'pharao', n: 'Wüsten-Gewand', quelle: 'welt:wueste',
            male: function (c, f, a) {
                aermel(c, a, '#fff9db', 0.5);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#fff9db');
                    // broad collar in rings
                    var farben = ['#fcc419', '#20c997', '#fcc419', '#3b5bdb', '#fcc419'], K = a.kopf, r = K.r + L * 0.4;
                    for (var i = 0; i < farben.length; i++) { M.kreis(c, K.x, K.y, r + 0.014 + i * 0.024); c.strokeStyle = farben[i]; c.lineWidth = 0.026; c.stroke(); }
                    M.kreis(c, K.x, K.y, r + 0.026 + farben.length * 0.024); c.strokeStyle = LI; c.lineWidth = L * 0.6; c.stroke();
                    // belt and apron
                    band(c, b, b.u - b.h * 0.28, b.h * 0.12, '#fcc419');
                    c.save(); c.beginPath(); c.moveTo(b.x + b.w * 0.02, b.u - b.h * 0.16); c.lineTo(b.x + b.w * 0.24, b.u - b.h * 0.16); c.lineTo(b.x + b.w * 0.3, b.u + 0.04); c.lineTo(b.x - b.w * 0.04, b.u + 0.04); c.closePath();
                    M.fs(c, '#3b5bdb', L * 0.5); c.clip();
                    c.fillStyle = '#fcc419'; for (var y = b.u - b.h * 0.12; y < b.u + 0.04; y += 0.03) { c.fillRect(b.x - b.w * 0.1, y, b.w * 0.5, 0.012); }
                    c.restore();
                });
            }
        },
        {
            id: 'taucher', n: 'Taucheranzug', quelle: 'welt:meer',
            hinten: function (c, f, a) {
                var R = a.rumpf, x = R.x - R.w / 2 - 0.1, y = R.y - R.h * 0.55, w = 0.13, h = R.h * 1.0;
                M.rr(c, x, y, w, h, 0.06); M.fs(c, M.verlauf(c, x, 0, x + w, 0, [0, '#ffe066', 0.4, '#fcc419', 1, '#e67700']), L);
                M.rr(c, x + w * 0.3, y - 0.035, w * 0.4, 0.045, 0.01); M.fs(c, '#868e96', L * 0.7);
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.rr(c, x + w * 0.18, y + 0.03, w * 0.18, h * 0.6, 0.02); c.fill();
                c.beginPath(); c.moveTo(x + w * 0.5, y - 0.03); c.quadraticCurveTo(a.kopf.x - 0.05, a.kopf.y - a.kopf.r - 0.08, a.kopf.x + 0.05, a.kopf.y + 0.05);
                c.strokeStyle = LI; c.lineWidth = 0.04; c.stroke(); c.strokeStyle = '#495057'; c.lineWidth = 0.022; c.stroke();
            },
            male: function (c, f, a) {
                aermel(c, a, '#1b2a3a', 0.85, '#ff922b');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#264653');
                    c.fillStyle = '#ff922b';
                    c.beginPath(); c.moveTo(b.r + 0.05, b.o); c.lineTo(b.r + 0.05, b.o + 0.05); c.lineTo(b.l, b.u + 0.03); c.lineTo(b.l - 0.05, b.u - 0.02); c.closePath(); c.fill();
                    c.fillStyle = '#20c997'; c.fillRect(b.l - 0.02, b.u - b.h * 0.15, b.w + 0.04, b.h * 0.05);
                    linie(c, b.x + b.w * 0.18, b.y0, b.x + b.w * 0.18, b.u, L * 0.5);
                    M.rr(c, b.x + b.w * 0.18 - 0.012, b.y0 + 0.01, 0.024, 0.04, 0.008); M.fs(c, '#ced4da', L * 0.4);
                    glanz(c, b);
                });
            }
        },
        {
            id: 'bonbon', n: 'Bonbon-Kostüm', quelle: 'welt:zucker',
            hinten: function (c, f, a, info) {
                var R = a.rumpf, w = Math.sin(info.t * 3) * 0.01;
                for (var s = -1; s <= 1; s += 2) {
                    var x = R.x + s * R.w * 0.47, y = R.y + 0.01, x2 = x + s * (0.13 + w);
                    c.beginPath(); c.moveTo(x, y - 0.02); c.lineTo(x2, y - 0.08); c.lineTo(x2 + s * 0.01, y - 0.03); c.lineTo(x2 - s * 0.005, y + 0.01); c.lineTo(x2 + s * 0.012, y + 0.05); c.lineTo(x2, y + 0.09); c.lineTo(x, y + 0.025); c.closePath();
                    M.fs(c, M.verlauf(c, x, 0, x2, 0, [0, '#ff8cc6', 1, '#fcc2d7']), L * 0.8);
                }
            },
            male: function (c, f, a) {
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ffffff');
                    c.save(); c.translate(b.x, b.y);
                    for (var i = 0; i < 8; i++) {
                        c.rotate(Math.PI / 4); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(0.08, -0.04, 0.2, 0.02); c.lineTo(0.2, 0.1); c.quadraticCurveTo(0.08, 0.03, 0, 0); c.closePath();
                        c.fillStyle = i % 2 ? '#f06595' : '#ff8cc6'; c.fill();
                    }
                    c.restore();
                    glanz(c, b);
                    c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, b.x + b.w * 0.18, b.m - b.h * 0.05, 0.03, 0.015, -0.5); c.fill();
                });
            }
        },
        {
            id: 'feuerwehr', n: 'Feuerwehr-Jacke', quelle: 'welt:vulkan',
            male: function (c, f, a) {
                aermel(c, a, '#c92a2a', 0.82, '#ffd43b', 0.135);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#e03131');
                    band(c, b, b.m - b.h * 0.04, b.h * 0.17, '#ffd43b'); c.fillStyle = '#dee2e6'; c.fillRect(b.l - 0.02, b.m + b.h * 0.025, b.w + 0.04, b.h * 0.04);
                    band(c, b, b.u - b.h * 0.24, b.h * 0.17, '#ffd43b'); c.fillStyle = '#dee2e6'; c.fillRect(b.l - 0.02, b.u - b.h * 0.175, b.w + 0.04, b.h * 0.04);
                    linie(c, b.x + b.w * 0.12, b.y0, b.x + b.w * 0.12, b.u + 0.02, L * 0.6);
                    for (var i = 0; i < 3; i++) { var y = b.y0 + 0.03 + i * (b.u - b.y0 - 0.05) / 2.2; M.rr(c, b.x + b.w * 0.12 - 0.02, y - 0.008, 0.04, 0.016, 0.006); M.fs(c, '#343a40', L * 0.35); }
                    kinnRing(c, a, 0.04, '#a51111');
                    glanz(c, b);
                });
            }
        },
        {
            id: 'astronaut', n: 'Astronautenanzug', quelle: 'welt:weltall',
            hinten: function (c, f, a) {
                var R = a.rumpf, x = R.x - R.w / 2 - 0.1, y = R.y - R.h * 0.55, w = 0.19, h = R.h * 1.0;
                M.rr(c, x, y, w, h, 0.04); M.fs(c, M.verlauf(c, x, 0, x + w, 0, [0, '#f8f9fa', 1, '#adb5bd']), L);
                M.rr(c, x + 0.03, y + 0.03, w * 0.45, h * 0.25, 0.015); M.fs(c, '#4dabf7', L * 0.5);
                M.kreis(c, x + w * 0.4, y + h * 0.7, 0.025); M.fs(c, '#ff6b6b', L * 0.5);
            },
            male: function (c, f, a, info) {
                aermel(c, a, '#f1f3f5', 0.82, '#ff922b', 0.14);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#f1f3f5');
                    var py = b.y0 + (b.u - b.y0) * 0.22, ph = (b.u - b.y0) * 0.42;
                    M.rr(c, b.x - b.w * 0.12, py, b.w * 0.5, ph, 0.02); M.fs(c, '#868e96', L * 0.6);
                    var farben = ['#ff6b6b', '#51cf66', '#4dabf7', '#ffd43b'];
                    for (var i = 0; i < 4; i++) {
                        var an = Math.sin(info.t * 3 + i * 1.7) > 0.2;
                        M.kreis(c, b.x - b.w * 0.04 + (i % 2) * b.w * 0.17, py + ph * (0.3 + Math.floor(i / 2) * 0.42), 0.018);
                        M.fs(c, an ? farben[i] : BK.ton(farben[i], -0.45), L * 0.35);
                    }
                    M.rr(c, b.x + b.w * 0.26, py + ph * 0.15, b.w * 0.07, ph * 0.7, 0.01); c.fillStyle = '#ced4da'; c.fill();
                    band(c, b, b.u - b.h * 0.14, b.h * 0.08, '#4dabf7');
                    kinnRing(c, a, 0.05, '#ced4da');
                    glanz(c, b);
                });
            }
        },
        {
            id: 'koenigsmantel', n: 'Königsmantel', quelle: 'welt:schloss',
            hinten: function (c, f, a, info) {
                var u = umhang(c, a, info, '#8f1d2c', '#d6336c', 0.44);
                var R = a.rumpf;
                c.save();
                c.beginPath(); c.moveTo(u.x0, u.y1);
                c.quadraticCurveTo(R.x - 0.44 * 0.7 + u.fl, u.y1 + 0.035, R.x - 0.44 * 0.42 + u.fl, u.y1 - 0.005);
                c.quadraticCurveTo(R.x - 0.44 * 0.15 + u.fl * 0.5, u.y1 + 0.03, R.x + 0.05, u.y1 - 0.05);
                c.strokeStyle = LI; c.lineWidth = 0.06; c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 0.06 - L * 1.2; c.stroke();
                c.fillStyle = LI;
                for (var i = 0; i < 5; i++) { var q = (i + 0.5) / 5; M.ellipse(c, u.x0 + (R.x + 0.05 - u.x0) * q, u.y1 + 0.005 - q * 0.03, 0.007, 0.013, 0); c.fill(); }
                c.restore();
            },
            male: function (c, f, a, info) {
                aermel(c, a, '#c2255c', 0.82, '#fff', 0.135);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#c2255c');
                    c.fillStyle = 'rgba(255,255,255,0.12)'; M.ellipse(c, b.x - b.w * 0.15, b.m, b.w * 0.15, b.h * 0.4, 0); c.fill();
                    band(c, b, b.u - b.h * 0.22, b.h * 0.12, '#fcc419');
                    kinnRing(c, a, 0.07, '#fff');
                    var K = a.kopf, r = K.r + L * 0.4 + 0.035;
                    c.fillStyle = LI;
                    for (var i = 0; i < 9; i++) { var w = Math.PI * (0.05 + i * 0.11); M.ellipse(c, K.x + Math.cos(w) * r, K.y + Math.sin(w) * r, 0.008, 0.015, w); c.fill(); }
                    // medallion with a ruby
                    var mx = b.x - b.w * 0.08, my = Math.max(b.y0 + 0.07, b.m);
                    M.kreis(c, mx, my, 0.042); M.fs(c, M.radial(c, mx - 0.01, my - 0.01, 0, 0.045, [0, '#fff3bf', 1, '#f59f00']), L * 0.6);
                    edelstein(c, mx, my, 0.024, '#e03131', info.t);
                });
            }
        },
        // ---------------------------------------------------- trophy rewards
        {
            id: 'superheld', n: 'Superhelden-Anzug', quelle: 'pokal:schieben50',
            hinten: function (c, f, a, info) { umhang(c, a, info, '#c92a2a', '#ff6b6b', 0.42, '#ffd43b'); },
            male: function (c, f, a, info) {
                aermel(c, a, '#3b5bdb', 0.82, '#f03e3e', 0.13);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#4263eb');
                    c.fillStyle = '#f03e3e'; c.fillRect(b.l - 0.02, b.u - b.h * 0.2, b.w + 0.04, b.h * 0.3);
                    band(c, b, b.u - b.h * 0.3, b.h * 0.1, '#ffd43b');
                    M.rr(c, b.x + b.w * 0.05, b.u - b.h * 0.32, b.w * 0.16, b.h * 0.14, 0.01); M.fs(c, '#fab005', L * 0.5);
                    var p = brust(b, b.u - b.h * 0.3);
                    c.beginPath(); c.moveTo(p.x, p.y - p.r); c.lineTo(p.x + p.r, p.y - p.r * 0.2); c.lineTo(p.x, p.y + p.r); c.lineTo(p.x - p.r, p.y - p.r * 0.2); c.closePath();
                    M.fs(c, '#ffd43b', L * 0.6);
                    stern5(c, p.x, p.y - p.r * 0.05, p.r * 0.55, '#f03e3e', L * 0.4);
                    glanz(c, b);
                });
                var R = a.rumpf; M.kreis(c, R.x + 0.07, R.y - R.h * 0.4, 0.025); M.fs(c, '#ffd43b', L * 0.6);
            }
        },
        {
            id: 'ritter', n: 'Ritterrüstung', quelle: 'pokal:autsch',
            male: function (c, f, a, info) {
                aermel(c, a, '#ced4da', 0.82, '#adb5bd', 0.135);
                stoff(c, a, function (c, b) {
                    grund(c, b, '#ced4da');
                    c.strokeStyle = '#868e96'; c.lineWidth = 0.012;
                    for (var i = 1; i < 4; i++) { var y = b.y0 + (b.u - b.y0) * i / 4; c.beginPath(); c.moveTo(b.l, y - 0.02); c.quadraticCurveTo(b.x, y + 0.025, b.r, y - 0.02); c.stroke(); }
                    c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, b.x - b.w * 0.12, b.m - b.h * 0.05, b.w * 0.06, b.h * 0.25, 0.2); c.fill();
                    // blue tabard with a golden star
                    M.rr(c, b.x + b.w * 0.02, b.y0 - 0.02, b.w * 0.28, b.u - b.y0 + 0.06, 0.02); M.fs(c, '#1971c2', L * 0.6);
                    stern5(c, b.x + b.w * 0.16, b.m, Math.min(0.045, b.w * 0.12), '#ffd43b', L * 0.4);
                    for (i = 0; i < 3; i++) { M.kreis(c, b.l + b.w * 0.14, b.y0 + 0.03 + i * 0.05, 0.01); M.fs(c, '#f1f3f5', L * 0.3); }
                });
                // shoulder plate
                var s = schulter(a);
                c.beginPath(); c.arc(s.x, s.y + 0.02, 0.075, Math.PI * 1.05, Math.PI * 2.0); c.closePath();
                M.fs(c, M.verlauf(c, s.x, s.y - 0.07, s.x, s.y + 0.03, [0, '#f1f3f5', 1, '#adb5bd']), L * 0.8);
                c.beginPath(); c.arc(s.x, s.y + 0.035, 0.07, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = '#868e96'; c.lineWidth = 0.01; c.stroke();
            }
        },
        {
            id: 'edelsteinpulli', n: 'Edelstein-Pulli', quelle: 'pokal:kaufen5',
            male: function (c, f, a, info) {
                aermel(c, a, '#9775fa', 0.85, '#7950f2');
                stoff(c, a, function (c, b) {
                    grund(c, b, '#9775fa');
                    // knit pattern
                    c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 0.01;
                    for (var x = b.l; x < b.r; x += 0.04) { c.beginPath(); for (var y = b.o; y < b.u; y += 0.03) { c.moveTo(x, y); c.lineTo(x + 0.015, y + 0.02); c.lineTo(x + 0.03, y); } c.stroke(); }
                    band(c, b, b.u - b.h * 0.12, b.h * 0.15, '#7950f2');
                    kinnRing(c, a, 0.035, '#7950f2');
                    var p = brust(b, b.u - b.h * 0.12), r = Math.min(0.065, p.r * 1.1);
                    c.save(); c.globalAlpha *= 0.35 + 0.2 * Math.sin(info.t * 3); M.kreis(c, p.x, p.y, r * 1.6); c.fillStyle = M.radial(c, p.x, p.y, 0, r * 1.6, [0, '#fff', 1, 'rgba(255,255,255,0)']); c.fill(); c.restore();
                    edelstein(c, p.x, p.y, r, '#22b8cf', info.t);
                });
            }
        }
    ]);
})();
