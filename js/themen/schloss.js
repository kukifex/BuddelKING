/* BuddelKING - theme "schloss" (world 10, Königsschloss, the final world): plum castle-garden earth with gold nuggets and
   a red carpet rim, castle ashlar blocks as rock, sandstone masonry, marble boulders, a castle gate with a crown;
   helmet beetle and a friendly ghost as enemies. Gold and festive. */
(function () {
    var M = BK.m, L = BK.LINIE;

    function schloss(c, s, cx, ly) {
        c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a'; c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
        M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
        c.fillStyle = L; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
    }
    function strudel(c, s, f, offen, t, pfad, cy) {
        var cx = s / 2;
        c.save(); c.globalAlpha = offen; pfad(); c.clip();
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.5, [0, '#ffffff', 0.25, BK.hsl(f.portal, 100, 75), 1, BK.hsl(f.portal - 20, 95, 50)]);
        c.fillRect(0, 0, s, s);
        c.translate(cx, cy);
        for (var k = 0; k < 6; k++) {
            c.rotate(t * 1.6 + k);
            c.fillStyle = 'rgba(255,255,255,0.4)';
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.6, 0, 0.35); c.closePath(); c.fill();
        }
        c.restore();
        for (k = 0; k < 4; k++) {
            var a = t * 2 + k * 1.57, rr = s * (0.2 + 0.07 * Math.sin(t * 3 + k));
            M.funkel(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9, s * 0.07, '#fff', 0.9 * offen);
        }
    }
    // small crown in unit coordinates, centred on 0,0 (about 1 wide)
    function krone(c, lw) {
        c.beginPath();
        c.moveTo(-0.5, 0.3); c.lineTo(-0.5, -0.25); c.lineTo(-0.25, 0.02); c.lineTo(0, -0.4); c.lineTo(0.25, 0.02); c.lineTo(0.5, -0.25); c.lineTo(0.5, 0.3); c.closePath();
        M.fs(c, M.verlauf(c, 0, -0.4, 0, 0.3, [0, '#fff3a0', 0.5, '#ffd23f', 1, '#e8a700']), lw);
        c.fillStyle = '#ff4d6d'; M.kreis(c, 0, 0.12, 0.09); c.fill();
        c.fillStyle = '#4dabf7'; M.kreis(c, -0.3, 0.14, 0.06); c.fill(); M.kreis(c, 0.3, 0.14, 0.06); c.fill();
        c.fillStyle = '#ffffff'; M.kreis(c, 0, -0.42, 0.07); c.fill(); M.kreis(c, -0.5, -0.27, 0.06); c.fill(); M.kreis(c, 0.5, -0.27, 0.06); c.fill();
    }

    BK.thema({
        id: 'schloss',
        name: 'Königsschloss',
        farben: {
            rueck: '#3b2852', rueck2: '#302046',
            erde: '#a66f92', erde2: '#6b3f64', erde3: '#d2a0c2', kiesel: '#f2c94c',
            fels: '#a9aecb', fels2: '#5f6585', fels3: '#e0e3f2',
            mauer: '#e6aa68', mauer2: '#8a5a32',
            stein: '#e6dacd', stein2: '#9c8a7c', stein3: '#fffaf2',
            kristall: 142, portal: 46, kaefer: 214, flitzer: 265, ballon: 350,
            staub: '#efe2f6',
            ui: '#ffc531', ui2: '#d4920a'
        },

        szene: function (c, w, h) {
            var z = BK.saat(1010), u = Math.min(w, h), k, x, y, i;
            // sunset sky
            c.fillStyle = M.verlauf(c, 0, 0, 0, h * 0.72, [0, '#4b358f', 0.35, '#b25a9e', 0.65, '#ff8f7a', 1, '#ffd77a']);
            c.fillRect(0, 0, w, h);
            // sun behind the castle
            var sx = w * 0.5, sy = h * 0.44, sr = u * 0.12;
            c.fillStyle = M.radial(c, sx, sy, sr * 0.5, sr * 4.5, [0, 'rgba(255,236,160,0.85)', 1, 'rgba(255,220,150,0)']);
            c.fillRect(0, 0, w, h);
            M.kreis(c, sx, sy, sr); c.fillStyle = '#ffe9a0'; c.fill();
            // fireworks
            function feuerwerk(x, y, r, farbe, n) {
                c.save(); c.lineCap = 'round';
                for (var q = 0; q < n; q++) {
                    var a = q * Math.PI * 2 / n;
                    c.strokeStyle = farbe; c.globalAlpha = 0.85; c.lineWidth = u * 0.005;
                    c.beginPath(); c.moveTo(x + Math.cos(a) * r * 0.35, y + Math.sin(a) * r * 0.35); c.lineTo(x + Math.cos(a) * r * 0.85, y + Math.sin(a) * r * 0.85); c.stroke();
                    c.globalAlpha = 1; M.kreis(c, x + Math.cos(a) * r, y + Math.sin(a) * r, u * 0.006); c.fillStyle = farbe; c.fill();
                }
                c.restore();
                M.funkel(c, x, y, r * 0.25, '#ffffff', 0.9);
            }
            feuerwerk(w * 0.15, h * 0.16, u * 0.08, '#ffd43b', 12);
            feuerwerk(w * 0.84, h * 0.13, u * 0.09, '#ff8cc6', 14);
            feuerwerk(w * 0.66, h * 0.07, u * 0.05, '#8ce9ff', 10);
            feuerwerk(w * 0.33, h * 0.06, u * 0.045, '#b2f2bb', 10);
            for (k = 0; k < 24; k++) { M.funkel(c, z() * w, z() * h * 0.45, u * (0.006 + z() * 0.01), k % 2 ? '#fff3bf' : '#ffffff', 0.9); }
            // distant hills
            function huegel(y0, amp, farbe, ph, fr) {
                c.beginPath(); c.moveTo(0, h);
                for (var xi = 0; xi <= 50; xi++) { x = w * xi / 50; c.lineTo(x, h * y0 + Math.sin(x / w * fr + ph) * h * amp); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
            }
            huegel(0.62, 0.04, '#9a6aa8', 1, 5);
            huegel(0.67, 0.03, '#7c9a6a', 3, 7);
            // castle hill
            c.beginPath(); c.moveTo(w * 0.1, h * 0.8);
            c.bezierCurveTo(w * 0.25, h * 0.56, w * 0.35, h * 0.52, w * 0.5, h * 0.52);
            c.bezierCurveTo(w * 0.65, h * 0.52, w * 0.75, h * 0.56, w * 0.9, h * 0.8); c.closePath();
            c.fillStyle = M.verlauf(c, 0, h * 0.52, 0, h * 0.8, [0, '#7fd06a', 1, '#4ea84a']); c.fill();
            // winding path
            c.beginPath(); c.moveTo(w * 0.49, h * 0.53); c.bezierCurveTo(w * 0.42, h * 0.62, w * 0.6, h * 0.68, w * 0.5, h * 0.8);
            c.lineWidth = u * 0.03; c.strokeStyle = '#f1d9a8'; c.lineCap = 'round'; c.stroke();
            // ---- the castle (unit = cw)
            var bx = w * 0.5, by = h * 0.535, cw = Math.min(w * 0.42, h * 0.5);
            function mauerFarbe(y0, y1) { return M.verlauf(c, 0, y0, 0, y1, [0, '#fbf1e4', 1, '#d9c3b0']); }
            function zinnen(x0, x1, y0) {
                var n = Math.max(3, Math.round((x1 - x0) / (cw * 0.05))), bw = (x1 - x0) / (n * 2 - 1);
                c.fillStyle = '#efe0cf';
                for (var q = 0; q < n; q++) { c.fillRect(x0 + q * bw * 2, y0 - cw * 0.035, bw, cw * 0.04); }
            }
            function fenster(x, y, fw, fh) {
                c.beginPath(); c.moveTo(x - fw / 2, y + fh); c.lineTo(x - fw / 2, y + fw / 2); c.arc(x, y + fw / 2, fw / 2, Math.PI, 0); c.lineTo(x + fw / 2, y + fh); c.closePath();
                c.fillStyle = '#ffd95a'; c.fill();
                c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(x - fw * 0.3, y + fw * 0.45, fw * 0.18, fh * 0.4);
            }
            function turm(x, top, tw, dach, dachH) {
                c.fillStyle = mauerFarbe(top, by); c.fillRect(x - tw / 2, top, tw, by - top);
                c.fillStyle = 'rgba(120,80,90,0.15)'; c.fillRect(x + tw * 0.15, top, tw * 0.35, by - top);
                c.beginPath(); c.moveTo(x - tw * 0.62, top + cw * 0.01); c.lineTo(x, top - dachH); c.lineTo(x + tw * 0.62, top + cw * 0.01); c.closePath();
                c.fillStyle = dach; c.fill();
                c.fillStyle = 'rgba(255,255,255,0.22)'; c.beginPath(); c.moveTo(x - tw * 0.62, top + cw * 0.01); c.lineTo(x, top - dachH); c.lineTo(x - tw * 0.15, top + cw * 0.01); c.closePath(); c.fill();
                M.kreis(c, x, top - dachH, cw * 0.012); c.fillStyle = '#ffd23f'; c.fill();
                // waving pennant
                var fy = top - dachH - cw * 0.012;
                c.strokeStyle = '#7a5a40'; c.lineWidth = cw * 0.006; c.beginPath(); c.moveTo(x, fy); c.lineTo(x, fy - cw * 0.08); c.stroke();
                c.beginPath(); c.moveTo(x, fy - cw * 0.08); c.quadraticCurveTo(x + cw * 0.05, fy - cw * 0.09, x + cw * 0.09, fy - cw * 0.065); c.quadraticCurveTo(x + cw * 0.05, fy - cw * 0.06, x, fy - cw * 0.045); c.closePath();
                c.fillStyle = dach === '#4c6ef5' ? '#ff4d6d' : '#ffd23f'; c.fill();
                fenster(x, top + cw * 0.05, tw * 0.3, cw * 0.06);
            }
            // back towers, main wall, keep, front towers
            turm(bx - cw * 0.3, by - cw * 0.42, cw * 0.11, '#4c6ef5', cw * 0.17);
            turm(bx + cw * 0.3, by - cw * 0.42, cw * 0.11, '#4c6ef5', cw * 0.17);
            c.fillStyle = mauerFarbe(by - cw * 0.3, by); c.fillRect(bx - cw * 0.36, by - cw * 0.3, cw * 0.72, cw * 0.3);
            zinnen(bx - cw * 0.36, bx + cw * 0.36, by - cw * 0.3);
            turm(bx, by - cw * 0.55, cw * 0.17, '#e8455e', cw * 0.24);
            turm(bx - cw * 0.45, by - cw * 0.34, cw * 0.13, '#e8455e', cw * 0.16);
            turm(bx + cw * 0.45, by - cw * 0.34, cw * 0.13, '#e8455e', cw * 0.16);
            // wall windows
            for (k = -2; k <= 2; k++) { if (k !== 0) { fenster(bx + k * cw * 0.12, by - cw * 0.22, cw * 0.035, cw * 0.06); } }
            // gate
            c.beginPath(); c.moveTo(bx - cw * 0.07, by); c.lineTo(bx - cw * 0.07, by - cw * 0.1); c.arc(bx, by - cw * 0.1, cw * 0.07, Math.PI, 0); c.lineTo(bx + cw * 0.07, by); c.closePath();
            c.fillStyle = '#8a4e2e'; c.fill();
            c.strokeStyle = '#ffd23f'; c.lineWidth = cw * 0.008; c.stroke();
            c.strokeStyle = 'rgba(60,30,20,0.45)'; c.lineWidth = cw * 0.005;
            c.beginPath(); c.moveTo(bx, by); c.lineTo(bx, by - cw * 0.17); c.stroke();
            // crown above the gate
            c.save(); c.translate(bx, by - cw * 0.235); c.scale(cw * 0.08, cw * 0.08); krone(c, 0); c.restore();
            // banners on the wall
            function banner(x) {
                var bw2 = cw * 0.05, bh = cw * 0.12, y0 = by - cw * 0.29;
                c.beginPath(); c.moveTo(x - bw2 / 2, y0); c.lineTo(x + bw2 / 2, y0); c.lineTo(x + bw2 / 2, y0 + bh); c.lineTo(x, y0 + bh * 0.82); c.lineTo(x - bw2 / 2, y0 + bh); c.closePath();
                c.fillStyle = '#d6264f'; c.fill();
                c.strokeStyle = '#ffd23f'; c.lineWidth = cw * 0.005; c.stroke();
                c.save(); c.translate(x, y0 + bh * 0.4); c.scale(bw2 * 0.6, bw2 * 0.6); krone(c, 0); c.restore();
            }
            banner(bx - cw * 0.18); banner(bx + cw * 0.18);
            // bunting garland between the front towers
            c.strokeStyle = 'rgba(90,60,50,0.7)'; c.lineWidth = cw * 0.004;
            c.beginPath(); c.moveTo(bx - cw * 0.45, by - cw * 0.31); c.quadraticCurveTo(bx - cw * 0.22, by - cw * 0.22, bx, by - cw * 0.33); c.quadraticCurveTo(bx + cw * 0.22, by - cw * 0.22, bx + cw * 0.45, by - cw * 0.31); c.stroke();
            var wimpel = ['#ff4d6d', '#ffd23f', '#4dabf7', '#69db7c', '#cc5de8'];
            for (i = 0; i < 2; i++) {
                for (k = 1; k < 6; k++) {
                    var tq = k / 6, x0 = bx - cw * 0.45 + i * cw * 0.45, x2 = x0 + cw * 0.45, xm = x0 + (x2 - x0) * 0.5;
                    var y0 = by - cw * (i ? 0.33 : 0.31), y2 = by - cw * (i ? 0.31 : 0.33), ym = by - cw * 0.22;
                    var px = (1 - tq) * (1 - tq) * x0 + 2 * (1 - tq) * tq * xm + tq * tq * x2, py = (1 - tq) * (1 - tq) * y0 + 2 * (1 - tq) * tq * ym + tq * tq * y2;
                    c.beginPath(); c.moveTo(px - cw * 0.014, py); c.lineTo(px + cw * 0.014, py); c.lineTo(px, py + cw * 0.03); c.closePath(); c.fillStyle = wimpel[(k + i * 2) % 5]; c.fill();
                }
            }
            // foreground: hedge with roses and round topiary trees
            huegel(0.79, 0.01, '#3f8f45', 2, 9);
            for (k = 0; k < 7; k++) {
                x = w * (0.04 + k * 0.155); y = h * 0.79; var tr = u * 0.045;
                c.fillStyle = '#8a5a3a'; c.fillRect(x - tr * 0.08, y - tr * 1.2, tr * 0.16, tr * 1.2);
                M.kreis(c, x, y - tr * 1.6, tr); c.fillStyle = '#4fae4f'; c.fill();
                M.kreis(c, x - tr * 0.3, y - tr * 1.9, tr * 0.45); c.fillStyle = '#7ed07a'; c.fill();
                c.fillStyle = '#d4a04a'; c.fillRect(x - tr * 0.35, y - tr * 0.3, tr * 0.7, tr * 0.3);
            }
            c.fillStyle = M.verlauf(c, 0, h * 0.8, 0, h, [0, '#3b8a42', 1, '#2a6431']);
            c.fillRect(0, h * 0.8, w, h * 0.2);
            for (k = 0; k < 40; k++) {
                x = z() * w; y = h * (0.79 + z() * 0.03);
                M.kreis(c, x, y, u * 0.008); c.fillStyle = k % 3 ? '#ff4d6d' : '#fff0f3'; c.fill();
            }
            // a red carpet runs down the middle with a gold edge
            c.beginPath(); c.moveTo(w * 0.46, h * 0.8); c.lineTo(w * 0.54, h * 0.8); c.lineTo(w * 0.6, h); c.lineTo(w * 0.4, h); c.closePath();
            c.fillStyle = '#d6264f'; c.fill(); c.strokeStyle = '#ffd23f'; c.lineWidth = u * 0.006; c.stroke();
        },

        atmo: { art: 'funke', farbe: '#ffe066', menge: 18 },
        musik: { tempo: 120, grund: 60, skala: [0, 4, 7, 9, 12, 14], saat: 9, klang: 'froh' },

        male: {
            // castle-garden earth with gold nuggets; red carpet with gold fringe on the top side
            erde: function (c, s, f, m, v) {
                BK.maler.erde(c, s, f, m, v);
                if (m & 1) { return; }
                var l = (m & 8) ? -1 : s * 0.05, r = (m & 2) ? s + 1 : s * 0.95, rl = (m & 8) ? 0 : s * 0.08, rr = (m & 2) ? 0 : s * 0.08;
                // fringe
                c.fillStyle = '#ffd23f';
                for (var x = l + s * 0.06; x < r - s * 0.03; x += s * 0.1) { M.rr(c, x - s * 0.018, s * 0.15, s * 0.036, s * 0.07, s * 0.018); c.fill(); }
                M.rr(c, l, -s * 0.02, r - l, s * 0.19, [rl, rr, s * 0.03, s * 0.03]);
                M.fs(c, M.verlauf(c, 0, -s * 0.02, 0, s * 0.17, [0, '#f2475f', 1, '#b31d3c']), s * 0.03, BK.rgba(L, 0.7));
                c.strokeStyle = '#ffd23f'; c.lineWidth = s * 0.025;
                c.beginPath(); c.moveTo(l + (rl ? s * 0.04 : 0), s * 0.13); c.lineTo(r - (rr ? s * 0.04 : 0), s * 0.13); c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(l + s * 0.05, s * 0.01, (r - l) - s * 0.1, s * 0.03);
            },
            // castle ashlar blocks
            fels: function (c, s, f, m, v) {
                var r = s * 0.16, e = M.ecken(m, r), u = 0.6, g = s * 0.035;
                M.rr(c, -((m & 8) ? u : 0), -((m & 1) ? u : 0), s + ((m & 8) ? u : 0) + ((m & 2) ? u : 0), s + ((m & 1) ? u : 0) + ((m & 4) ? u : 0), e);
                c.fillStyle = f.fels2; c.fill();
                c.save(); c.clip();
                var xl = (m & 8) ? -s * 0.2 : g, xr = (m & 2) ? s * 1.2 : s - g;
                var teil = [[0.55 + (v % 2) * 0.12, 0.04, 0.48], [0.3 - (v % 2) * 0.1, 0.52, 0.96]];
                for (var row = 0; row < 2; row++) {
                    var sp = teil[row][0] * s, y0 = teil[row][1] * s, y1 = teil[row][2] * s;
                    var bl = [[xl, sp - g], [sp + g, xr]];
                    for (var k = 0; k < 2; k++) {
                        var x0 = bl[k][0], x1 = bl[k][1];
                        M.rr(c, x0, y0, x1 - x0, y1 - y0, s * 0.05);
                        c.fillStyle = M.verlauf(c, 0, y0, 0, y1, [0, f.fels3, 0.35, f.fels, 1, BK.ton(f.fels, -0.18)]); c.fill();
                        c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(x0 + s * 0.04, y0 + s * 0.03, (x1 - x0) - s * 0.08, s * 0.03);
                        c.fillStyle = 'rgba(30,30,70,0.18)'; c.fillRect(x0, y1 - s * 0.045, x1 - x0, s * 0.045);
                    }
                }
                if (v === 2) { c.strokeStyle = 'rgba(40,40,80,0.35)'; c.lineWidth = s * 0.02; c.beginPath(); c.moveTo(s * 0.62, s * 0.62); c.lineTo(s * 0.7, s * 0.72); c.lineTo(s * 0.68, s * 0.84); c.stroke(); }
                c.restore();
                BK.maler.randLinie(c, s, m, e, BK.ton(f.fels2, -0.45), 0.09);
            },
            // castle gate: stone arch with a crown, wooden door with iron bands
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2;
                M.rr(c, s * 0.05, s * 0.14, s * 0.9, s * 0.84, [s * 0.45, s * 0.45, s * 0.05, s * 0.05]);
                M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, '#e6e8f4', 1, '#8a90ad']), s * 0.05);
                c.strokeStyle = 'rgba(60,60,100,0.35)'; c.lineWidth = s * 0.02;
                for (var k = 0; k < 5; k++) { var a = Math.PI + (k + 0.5) * Math.PI / 5; c.beginPath(); c.moveTo(cx + Math.cos(a) * s * 0.31, s * 0.59 + Math.sin(a) * s * 0.31); c.lineTo(cx + Math.cos(a) * s * 0.44, s * 0.59 + Math.sin(a) * s * 0.44); c.stroke(); }
                function loch() { M.rr(c, s * 0.2, s * 0.3, s * 0.6, s * 0.68, [s * 0.3, s * 0.3, 0, 0]); }
                if (offen < 1) {
                    loch(); c.fillStyle = '#9a5a32'; c.fill();
                    c.save(); c.clip();
                    c.fillStyle = '#7a4424';
                    for (k = 0; k < 4; k++) { c.fillRect(s * (0.2 + k * 0.15) + s * 0.13, s * 0.3, s * 0.02, s * 0.7); }
                    c.fillStyle = '#5a5f7a'; c.fillRect(s * 0.2, s * 0.5, s * 0.6, s * 0.05); c.fillRect(s * 0.2, s * 0.82, s * 0.6, s * 0.05);
                    c.restore();
                    loch(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                    schloss(c, s, cx, s * 0.66 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) { strudel(c, s, f, offen, t, loch, s * 0.64); }
                // crown on top (glows when open)
                c.save(); c.translate(cx, s * 0.12 + Math.sin(t * 2.5) * s * 0.01);
                if (offen > 0) { c.shadowColor = 'rgba(255,215,80,0.95)'; c.shadowBlur = s * 0.2; }
                c.scale(s * 0.34, s * 0.34); krone(c, 0.1);
                c.restore();
            },
            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1;
                c.fillStyle = 'rgba(0,0,0,0.22)'; M.ellipse(c, cx, s * 0.92, s * 0.28, s * 0.05, 0); c.fill();
                c.save();
                if (art === 'flitzer') {
                    // friendly little ghost
                    var by = s * 0.5 + Math.sin(t * 3) * s * 0.05;
                    c.translate(cx, by); c.scale(bl, 1);
                    c.globalAlpha = 0.95;
                    c.beginPath();
                    c.moveTo(-s * 0.28, s * 0.28);
                    c.lineTo(-s * 0.28, -s * 0.05);
                    c.arc(0, -s * 0.05, s * 0.28, Math.PI, 0);
                    c.lineTo(s * 0.28, s * 0.28);
                    for (var k = 0; k < 4; k++) {
                        var x1 = s * 0.28 - (k + 1) * s * 0.14, wv = Math.sin(t * 6 + k * 1.6) * s * 0.03;
                        c.quadraticCurveTo(x1 + s * 0.07, s * (0.38) + wv, x1, s * 0.28);
                    }
                    c.closePath();
                    M.fs(c, M.radial(c, -s * 0.1, -s * 0.15, s * 0.02, s * 0.45, [0, '#ffffff', 0.7, BK.hsl(f.flitzer, 70, 92), 1, BK.hsl(f.flitzer, 50, 78)]), s * 0.04);
                    c.globalAlpha = 1;
                    // little arms
                    c.fillStyle = BK.hsl(f.flitzer, 60, 90); c.strokeStyle = L; c.lineWidth = s * 0.03;
                    M.ellipse(c, s * 0.3, s * 0.06 + Math.sin(t * 6) * s * 0.03, s * 0.06, s * 0.04, -0.5); c.fill(); c.stroke();
                    // face
                    c.fillStyle = L;
                    M.ellipse(c, s * 0.02, -s * 0.06, s * 0.045, s * 0.065, 0); c.fill();
                    M.ellipse(c, s * 0.16, -s * 0.06, s * 0.04, s * 0.06, 0); c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.035, -s * 0.085, s * 0.016); c.fill(); M.kreis(c, s * 0.17, -s * 0.085, s * 0.014); c.fill();
                    c.beginPath(); c.arc(s * 0.09, s * 0.04, s * 0.045, 0.15, Math.PI - 0.15); c.strokeStyle = L; c.lineWidth = s * 0.025; c.stroke();
                    c.fillStyle = 'rgba(255,120,170,0.55)'; M.kreis(c, -s * 0.06, s * 0.03, s * 0.035); c.fill(); M.kreis(c, s * 0.23, s * 0.03, s * 0.03); c.fill();
                } else {
                    // helmet beetle: a blue beetle wearing a shiny knight helmet with a red plume
                    var cy = s * 0.58;
                    c.translate(cx, cy); c.scale(bl, 1);
                    c.strokeStyle = L; c.lineWidth = s * 0.04; c.lineCap = 'round';
                    for (k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(k * s * 0.14, s * 0.12); c.lineTo(k * s * 0.2 + Math.sin(t * 14 + k * 2) * s * 0.05, s * 0.32); c.stroke(); }
                    M.ellipse(c, -s * 0.04, 0, s * 0.3, s * 0.26, 0);
                    M.fs(c, M.radial(c, -s * 0.12, -s * 0.12, s * 0.02, s * 0.38, [0, BK.hsl(f.kaefer, 85, 72), 1, BK.hsl(f.kaefer, 75, 40)]), s * 0.045);
                    c.beginPath(); c.moveTo(-s * 0.04, -s * 0.26); c.lineTo(-s * 0.04, s * 0.26); c.strokeStyle = BK.hsl(f.kaefer, 70, 25); c.lineWidth = s * 0.03; c.stroke();
                    c.fillStyle = '#ffd23f'; M.kreis(c, -s * 0.17, -s * 0.06, s * 0.045); c.fill(); M.kreis(c, s * 0.08, s * 0.08, s * 0.04); c.fill();
                    c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, -s * 0.15, -s * 0.16, s * 0.08, s * 0.035, -0.4); c.fill();
                    // plume
                    var pw = Math.sin(t * 5) * s * 0.03;
                    c.beginPath(); c.moveTo(s * 0.22, -s * 0.28); c.quadraticCurveTo(s * 0.12 + pw, -s * 0.46, s * 0.02 + pw, -s * 0.4); c.quadraticCurveTo(s * 0.12, -s * 0.36, s * 0.18, -s * 0.24); c.closePath();
                    M.fs(c, '#ff4d6d', s * 0.03);
                    // helmet
                    c.beginPath(); c.arc(s * 0.27, -s * 0.06, s * 0.19, Math.PI * 1.02, Math.PI * 1.98); c.lineTo(s * 0.46, s * 0.06); c.lineTo(s * 0.08, s * 0.06); c.closePath();
                    M.fs(c, M.verlauf(c, 0, -s * 0.26, 0, s * 0.06, [0, '#ffffff', 0.5, '#cfd4e6', 1, '#8a91ad']), s * 0.04);
                    // open visor: eyes peek out
                    M.rr(c, s * 0.2, -s * 0.08, s * 0.22, s * 0.1, s * 0.04); M.fs(c, '#2b2b3a', s * 0.02);
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.26, -s * 0.035, s * 0.035); c.fill(); M.kreis(c, s * 0.36, -s * 0.035, s * 0.032); c.fill();
                    c.fillStyle = L; M.kreis(c, s * 0.27, -s * 0.03, s * 0.018); c.fill(); M.kreis(c, s * 0.37, -s * 0.03, s * 0.016); c.fill();
                    c.fillStyle = '#ffd23f'; c.fillRect(s * 0.08, s * 0.035, s * 0.38, s * 0.03);
                    c.fillStyle = 'rgba(255,255,255,0.8)'; M.ellipse(c, s * 0.2, -s * 0.18, s * 0.05, s * 0.025, -0.5); c.fill();
                }
                c.restore();
            }
        }
    });
})();
