/* BuddelKING - theme "dschungel" (world 4): rainforest with layered leaves, vines, a waterfall and a parrot.
   Dark rich soil with roots and a moss rim, mossy rock, overgrown temple bricks, mossy boulders, spider and frog. */
(function () {
    var M = BK.m, L = BK.LINIE;

    function leuchten(c, s, hu, offen, t, pfad, cx, cy) {
        c.save(); c.globalAlpha = offen; pfad(); c.clip();
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.55, [0, '#ffffff', 0.25, BK.hsl(hu, 100, 75), 1, BK.hsl(hu + 40, 85, 42)]);
        c.fillRect(0, 0, s, s);
        c.translate(cx, cy);
        for (var k = 0; k < 6; k++) {
            c.rotate(t * 1.6 + k); c.fillStyle = 'rgba(255,255,255,0.35)';
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.7, 0, 0.35); c.closePath(); c.fill();
        }
        c.restore();
        for (k = 0; k < 4; k++) {
            var a = t * 2 + k * 1.57, rr = s * (0.18 + 0.05 * Math.sin(t * 3 + k));
            M.funkel(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9, s * 0.07, '#fff', 0.9 * offen);
        }
    }
    function vorhaengeschloss(c, s, cx, ly) {
        c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a';
        c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
        M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
        c.fillStyle = L; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
    }
    // pointed leaf from (x, y) towards angle a, length len, width factor br
    function blatt(c, x, y, a, len, br, farbe, ader) {
        var tx = x + Math.cos(a) * len, ty = y + Math.sin(a) * len, nx = -Math.sin(a) * len * br, ny = Math.cos(a) * len * br;
        var mx = x + Math.cos(a) * len * 0.45, my = y + Math.sin(a) * len * 0.45;
        c.beginPath(); c.moveTo(x, y);
        c.quadraticCurveTo(mx + nx, my + ny, tx, ty);
        c.quadraticCurveTo(mx - nx, my - ny, x, y);
        c.fillStyle = farbe; c.fill();
        if (ader) {
            c.strokeStyle = ader; c.lineWidth = Math.max(1, len * 0.03);
            c.beginPath(); c.moveTo(x, y); c.lineTo(tx, ty); c.stroke();
        }
    }
    // little hibiscus flower
    function bluete(c, x, y, r, farbe) {
        c.fillStyle = farbe;
        for (var k = 0; k < 5; k++) { var a = k * Math.PI * 2 / 5 - 0.3; M.ellipse(c, x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.55, r * 0.4, a); c.fill(); }
        c.fillStyle = '#ffe066'; M.kreis(c, x, y, r * 0.22); c.fill();
    }

    BK.thema({
        id: 'dschungel',
        name: 'Dschungel',
        farben: {
            rueck: '#1e2f1c', rueck2: '#172617', schatten: 'rgba(4,14,4,',
            erde: '#7d4b28', erde2: '#4f2d14', erde3: '#ab713f', kiesel: '#c8a57c',
            kante: '#66cc33', kanteBlume: '#ff4f9a',
            fels: '#8c9b86', fels2: '#546350', fels3: '#d2dfc6',
            mauer: '#bba27c', mauer2: '#6b573c',
            stein: '#c0b9ab', stein2: '#736c5f', stein3: '#f3efe5',
            kristall: 352, portal: 88, kaefer: 280, flitzer: 105, ballon: 45,
            staub: '#c9a27a',
            ui: '#2fd08a', ui2: '#0ca678'
        },

        // ------------------------------------------------------------ background: layered rainforest with a waterfall
        szene: function (c, w, h) {
            var z = BK.saat(44), u = Math.min(w, h), k, x, y, i;
            // misty green light
            c.fillStyle = M.verlauf(c, 0, 0, 0, h, [0, '#c9f5c0', 0.45, '#8fdca0', 0.8, '#4fa871', 1, '#2f7a4f']);
            c.fillRect(0, 0, w, h);
            c.fillStyle = M.radial(c, w * 0.5, h * 0.25, 0, u * 0.7, [0, 'rgba(255,255,210,0.75)', 1, 'rgba(255,255,210,0)']);
            c.fillRect(0, 0, w, h);
            // sun rays through the canopy
            c.save(); c.globalCompositeOperation = 'lighter';
            for (k = 0; k < 5; k++) {
                var rx = w * (0.3 + k * 0.1);
                c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx + w * 0.03, 0); c.lineTo(rx + w * 0.12, h * 0.75); c.lineTo(rx + w * 0.05, h * 0.75); c.closePath();
                c.fillStyle = 'rgba(255,255,200,0.08)'; c.fill();
            }
            c.restore();
            // far misty mountain with the waterfall
            c.fillStyle = '#7cc39a';
            c.beginPath(); c.moveTo(w * 0.35, h * 0.7); c.lineTo(w * 0.45, h * 0.3); c.quadraticCurveTo(w * 0.55, h * 0.18, w * 0.66, h * 0.24); c.lineTo(w * 0.78, h * 0.3); c.lineTo(w * 0.86, h * 0.7); c.closePath(); c.fill();
            c.fillStyle = '#69b088';
            c.beginPath(); c.moveTo(w * 0.62, h * 0.24); c.lineTo(w * 0.78, h * 0.3); c.lineTo(w * 0.86, h * 0.7); c.lineTo(w * 0.66, h * 0.7); c.closePath(); c.fill();
            // bushes on the cliff top
            c.fillStyle = '#4e9e6c';
            for (k = 0; k < 9; k++) { M.kreis(c, w * (0.46 + k * 0.038), h * (0.24 + Math.abs(k - 4) * 0.012), u * (0.025 + z() * 0.015)); c.fill(); }
            // waterfall
            var wx0 = w * 0.58, wx1 = w * 0.65, wy0 = h * 0.24, wy1 = h * 0.64;
            c.fillStyle = M.verlauf(c, 0, wy0, 0, wy1, [0, '#d9f6ff', 1, '#8fdcf5']);
            c.beginPath(); c.moveTo(wx0, wy0); c.lineTo(wx1, wy0); c.lineTo(wx1 + w * 0.01, wy1); c.lineTo(wx0 - w * 0.01, wy1); c.closePath(); c.fill();
            c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = Math.max(1, u * 0.004);
            for (k = 0; k < 9; k++) {
                x = wx0 + (wx1 - wx0) * (k + 0.5) / 9; y = wy0 + z() * (wy1 - wy0) * 0.5;
                c.beginPath(); c.moveTo(x, y); c.lineTo(x + (k - 4) * u * 0.0015, y + h * (0.08 + z() * 0.15)); c.stroke();
            }
            // pool and mist
            c.fillStyle = '#5cc8e6'; M.ellipse(c, (wx0 + wx1) / 2, wy1 + h * 0.01, w * 0.09, h * 0.025, 0); c.fill();
            c.fillStyle = 'rgba(255,255,255,0.8)';
            for (k = 0; k < 9; k++) { M.kreis(c, wx0 - w * 0.02 + z() * (wx1 - wx0 + w * 0.04), wy1 - z() * h * 0.02, u * (0.012 + z() * 0.012)); c.fill(); }
            // tree trunks in the mist
            function stamm(x0, dick, farbe) {
                c.fillStyle = farbe;
                c.beginPath(); c.moveTo(x0 - dick * 0.5, 0); c.lineTo(x0 + dick * 0.5, 0); c.lineTo(x0 + dick * 0.6, h * 0.8); c.lineTo(x0 + dick * 1.1, h * 0.85); c.lineTo(x0 - dick * 1.1, h * 0.85); c.lineTo(x0 - dick * 0.6, h * 0.8); c.closePath(); c.fill();
            }
            stamm(w * 0.27, u * 0.035, '#5e9b72'); stamm(w * 0.9, u * 0.04, '#5e9b72');
            stamm(w * 0.18, u * 0.05, '#3f7a55'); stamm(w * 0.78, u * 0.045, '#3f7a55');
            // ground layers of bushes
            function busch(y0, farbe, r0, saat) {
                var zz = BK.saat(saat);
                c.fillStyle = farbe;
                for (x = -u * 0.05; x < w + u * 0.1; x += r0 * 1.2) { M.kreis(c, x, y0 + zz() * r0 * 0.4, r0 * (0.8 + zz() * 0.5)); c.fill(); }
                c.fillRect(0, y0, w, h - y0);
            }
            busch(h * 0.68, '#3e9461', u * 0.06, 3);
            busch(h * 0.76, '#2f7d4e', u * 0.05, 5);
            // ferns and flowers in front of the bushes
            for (k = 0; k < 14; k++) {
                x = w * (k / 13) + (z() - 0.5) * w * 0.04; y = h * (0.8 + z() * 0.03);
                for (i = -2; i <= 2; i++) { blatt(c, x, y, -Math.PI / 2 + i * 0.45, u * (0.06 + z() * 0.03), 0.2, i % 2 ? '#48b36a' : '#3aa35c', '#2a7a45'); }
            }
            for (k = 0; k < 8; k++) { bluete(c, w * (0.06 + k * 0.125 + z() * 0.04), h * (0.78 + z() * 0.05), u * 0.018, k % 2 ? '#ff4f9a' : '#ff7b39'); }
            c.fillStyle = M.verlauf(c, 0, h * 0.84, 0, h, [0, '#2a6b42', 1, '#1c4a2e']); c.fillRect(0, h * 0.84, w, h * 0.16);
            c.fillStyle = '#66cc33'; c.fillRect(0, h * 0.835, w, h * 0.01);
            // big leaves framing the sides
            function faecher(x0, y0, a0, a1, n, len, saat) {
                var zz = BK.saat(saat);
                for (var j = 0; j < n; j++) {
                    var a = a0 + (a1 - a0) * j / (n - 1), ll = len * (0.75 + zz() * 0.35);
                    blatt(c, x0, y0, a, ll, 0.26, ['#2b9348', '#38b000', '#55a630', '#2d8a4e'][j % 4], 'rgba(20,70,30,0.6)');
                }
            }
            faecher(-u * 0.02, h * 0.95, -1.5, 0.1, 6, u * 0.38, 7);
            faecher(w + u * 0.02, h * 0.95, Math.PI + 1.5, Math.PI - 0.1, 6, u * 0.38, 8);
            // canopy leaves along the top
            for (k = 0; k < 22; k++) {
                x = w * k / 21 + (z() - 0.5) * w * 0.03;
                blatt(c, x, -u * 0.02, Math.PI / 2 + (z() - 0.5) * 1.4, u * (0.08 + z() * 0.07), 0.3, ['#2b9348', '#38b000', '#55a630', '#237a3b'][k % 4], 'rgba(20,70,30,0.5)');
            }
            // hanging vines with leaves
            function liane(x0, len, ph) {
                c.strokeStyle = '#3d7a2a'; c.lineWidth = Math.max(1.5, u * 0.006);
                c.beginPath(); c.moveTo(x0, 0);
                for (var j = 1; j <= 20; j++) { var yy = len * j / 20; c.lineTo(x0 + Math.sin(j * 0.5 + ph) * u * 0.015, yy); }
                c.stroke();
                for (j = 2; j <= 20; j += 2) {
                    var yl = len * j / 20, xl = x0 + Math.sin(j * 0.5 + ph) * u * 0.015;
                    blatt(c, xl, yl, j % 4 ? 0.5 : Math.PI - 0.5, u * 0.03, 0.35, '#57cc3e', null);
                }
            }
            liane(w * 0.12, h * 0.45, 0); liane(w * 0.36, h * 0.28, 2); liane(w * 0.7, h * 0.22, 1); liane(w * 0.85, h * 0.5, 3);
            // a parrot on a branch
            var px = w * 0.24, py = h * 0.36, pr = u * 0.03;
            c.strokeStyle = '#6b4a2b'; c.lineWidth = u * 0.008; c.beginPath(); c.moveTo(w * 0.14, py + pr * 1.3); c.quadraticCurveTo(px, py + pr * 1.1, w * 0.32, py + pr * 1.5); c.stroke();
            c.fillStyle = '#1c7ed6'; c.beginPath(); c.moveTo(px - pr * 0.2, py + pr * 0.6); c.lineTo(px - pr * 0.6, py + pr * 2.6); c.lineTo(px + pr * 0.2, py + pr * 0.8); c.closePath(); c.fill();
            M.ellipse(c, px, py + pr * 0.3, pr * 0.65, pr, 0.2); c.fillStyle = '#f03e3e'; c.fill();
            M.ellipse(c, px - pr * 0.25, py + pr * 0.45, pr * 0.35, pr * 0.7, 0.3); c.fillStyle = '#ffd43b'; c.fill();
            M.ellipse(c, px - pr * 0.3, py + pr * 0.75, pr * 0.25, pr * 0.45, 0.3); c.fillStyle = '#1c7ed6'; c.fill();
            M.kreis(c, px + pr * 0.15, py - pr * 0.6, pr * 0.5); c.fillStyle = '#f03e3e'; c.fill();
            c.fillStyle = '#fff'; M.kreis(c, px + pr * 0.3, py - pr * 0.7, pr * 0.18); c.fill();
            c.fillStyle = '#2a1838'; M.kreis(c, px + pr * 0.34, py - pr * 0.7, pr * 0.09); c.fill();
            c.beginPath(); c.moveTo(px + pr * 0.55, py - pr * 0.75); c.quadraticCurveTo(px + pr * 1.05, py - pr * 0.6, px + pr * 0.65, py - pr * 0.25); c.closePath(); c.fillStyle = '#fff3bf'; c.fill();
            // butterflies
            for (k = 0; k < 3; k++) {
                var bx = w * (0.42 + k * 0.17), by = h * (0.45 + (k % 2) * 0.08), br = u * 0.012, bf = ['#ffd43b', '#4dabf7', '#ff6bcb'][k];
                c.fillStyle = bf; M.ellipse(c, bx - br, by, br, br * 1.3, -0.4); c.fill(); M.ellipse(c, bx + br, by, br, br * 1.3, 0.4); c.fill();
                c.fillStyle = '#2a1838'; M.ellipse(c, bx, by, br * 0.25, br, 0); c.fill();
            }
        },

        atmo: { art: 'blatt', farbe: '#8ce06a', menge: 12 },
        musik: { tempo: 128, grund: 57, skala: [0, 2, 4, 7, 9], saat: 44, klang: 'froh' },

        male: {
            // soil with a root now and then
            erde: function (c, s, f, m, v) {
                BK.maler.erde(c, s, f, m, v);
                var z = BK.saat(v * 6151 + 17);
                if (z() < 0.4) {
                    var x0 = s * (0.15 + z() * 0.3), y0 = s * (0.35 + z() * 0.2);
                    c.save(); c.beginPath(); c.rect(s * 0.06, s * 0.06, s * 0.88, s * 0.88); c.clip();
                    c.strokeStyle = '#c99158'; c.lineCap = 'round'; c.lineWidth = s * 0.035;
                    c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(x0 + s * 0.2, y0 + s * 0.15, x0 + s * 0.45, y0 + s * 0.12); c.stroke();
                    c.lineWidth = s * 0.02;
                    c.beginPath(); c.moveTo(x0 + s * 0.2, y0 + s * 0.1); c.quadraticCurveTo(x0 + s * 0.25, y0 + s * 0.25, x0 + s * 0.2, y0 + s * 0.32); c.stroke();
                    c.restore();
                }
            },

            // mossy rock
            fels: function (c, s, f, m, v) {
                BK.maler.fels(c, s, f, m, v);
                var z = BK.saat(v * 2027 + 5);
                c.save(); c.beginPath(); c.rect(0, 0, s, s); c.clip();
                c.fillStyle = 'rgba(80,170,60,0.55)';
                for (var k = 0; k < 3; k++) { M.ellipse(c, s * (0.15 + z() * 0.7), s * (0.15 + z() * 0.7), s * (0.08 + z() * 0.06), s * 0.05, z() * 3); c.fill(); }
                c.restore();
                if (!(m & 1)) { BK.maler.grasKante(c, s, { kante: '#4bb33a' }, m, z); }
            },

            // overgrown temple bricks with a vine
            mauer: function (c, s, f, m, v) {
                BK.maler.mauer(c, s, f);
                c.save(); c.beginPath(); c.rect(0, 0, s, s); c.clip();
                c.strokeStyle = '#3d8a2a'; c.lineWidth = s * 0.035; c.lineCap = 'round';
                c.beginPath(); c.moveTo(s * 0.7, -s * 0.05); c.bezierCurveTo(s * 0.45, s * 0.3, s * 0.85, s * 0.55, s * 0.55, s * 1.05); c.stroke();
                var lv = [[0.62, 0.18, 2.6], [0.66, 0.45, 0.4], [0.68, 0.72, 2.7], [0.6, 0.92, 0.3]];
                for (var k = 0; k < lv.length; k++) { blatt(c, s * lv[k][0], s * lv[k][1], lv[k][2], s * 0.16, 0.38, '#5bc23e', '#2f7d22'); }
                c.restore();
            },

            // boulder with a moss cap
            stein: function (c, s, f, v) {
                BK.maler.stein(c, s, f, v);
                var cx = s / 2, cy = s * 0.53;
                c.save(); M.ellipse(c, cx, cy, s * 0.4, s * 0.38, 0); c.clip();
                c.beginPath(); c.moveTo(0, 0); c.lineTo(s, 0); c.lineTo(s, s * 0.26);
                for (var k = 8; k >= 0; k--) { c.lineTo(s * k / 8, s * (0.27 + Math.sin(k * 2.1) * 0.05 + (k % 3 === 1 ? 0.06 : 0))); }
                c.closePath();
                c.fillStyle = M.verlauf(c, 0, s * 0.1, 0, s * 0.38, [0, '#8ce06a', 1, '#3f9e3a']); c.fill();
                c.restore();
                c.fillStyle = 'rgba(255,255,255,0.45)'; M.ellipse(c, cx - s * 0.15, s * 0.2, s * 0.07, s * 0.03, -0.4); c.fill();
            },

            // exit: a little jungle temple with a stepped top
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2, k;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.96, s * 0.44, s * 0.04, 0); c.fill();
                c.beginPath();
                c.moveTo(s * 0.04, s * 0.98); c.lineTo(s * 0.04, s * 0.32); c.lineTo(s * 0.14, s * 0.32); c.lineTo(s * 0.14, s * 0.2);
                c.lineTo(s * 0.26, s * 0.2); c.lineTo(s * 0.26, s * 0.08); c.lineTo(s * 0.74, s * 0.08); c.lineTo(s * 0.74, s * 0.2);
                c.lineTo(s * 0.86, s * 0.2); c.lineTo(s * 0.86, s * 0.32); c.lineTo(s * 0.96, s * 0.32); c.lineTo(s * 0.96, s * 0.98); c.closePath();
                M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, '#c9cfb5', 1, '#7d8a6c']), s * 0.045);
                c.strokeStyle = 'rgba(60,70,40,0.45)'; c.lineWidth = s * 0.02;
                c.beginPath(); c.moveTo(s * 0.04, s * 0.55); c.lineTo(s * 0.2, s * 0.55); c.moveTo(s * 0.8, s * 0.55); c.lineTo(s * 0.96, s * 0.55);
                c.moveTo(s * 0.04, s * 0.78); c.lineTo(s * 0.2, s * 0.78); c.moveTo(s * 0.8, s * 0.78); c.lineTo(s * 0.96, s * 0.78); c.stroke();
                // carved sun on the top
                M.kreis(c, cx, s * 0.15, s * 0.045); M.fs(c, '#ffd43b', s * 0.02);
                function tuerPfad() { M.rr(c, s * 0.22, s * 0.3, s * 0.56, s * 0.68, [s * 0.06, s * 0.06, 0, 0]); }
                if (offen < 1) {
                    tuerPfad(); M.fs(c, M.verlauf(c, 0, s * 0.3, 0, s, [0, '#8d7a5c', 1, '#5d4c36']), s * 0.04);
                    c.strokeStyle = 'rgba(255,230,160,0.5)'; c.lineWidth = s * 0.025;
                    c.beginPath(); for (k = 0; k < 18; k++) { var a = k * 0.6, r = s * 0.01 + k * s * 0.0065; if (k) { c.lineTo(cx + Math.cos(a) * r, s * 0.48 + Math.sin(a) * r); } else { c.moveTo(cx, s * 0.48); } } c.stroke();
                    vorhaengeschloss(c, s, cx, s * 0.78 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) {
                    leuchten(c, s, f.portal, offen, t, tuerPfad, cx, s * 0.66);
                    c.globalAlpha = 1; tuerPfad(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                }
                // vines hanging over the frame
                c.strokeStyle = '#2f8f2a'; c.lineWidth = s * 0.03; c.lineCap = 'round';
                c.beginPath(); c.moveTo(s * 0.12, s * 0.2); c.quadraticCurveTo(s * 0.2, s * 0.4, s * 0.12, s * 0.6); c.stroke();
                c.beginPath(); c.moveTo(s * 0.8, s * 0.1); c.quadraticCurveTo(s * 0.9, s * 0.3, s * 0.86, s * 0.48); c.stroke();
                blatt(c, s * 0.14, s * 0.42, 0.6, s * 0.14, 0.4, '#5bc23e', '#2f7d22');
                blatt(c, s * 0.12, s * 0.6, 2.4, s * 0.12, 0.4, '#5bc23e', '#2f7d22');
                blatt(c, s * 0.87, s * 0.32, 2.6, s * 0.13, 0.4, '#5bc23e', '#2f7d22');
                blatt(c, s * 0.86, s * 0.48, 0.5, s * 0.11, 0.4, '#5bc23e', '#2f7d22');
            },

            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1, k, sd;
                var bx = dir === 1 || dir === 3 ? 0 : 1, by = dir === 1 ? -1 : (dir === 3 ? 1 : 0);
                c.fillStyle = 'rgba(0,0,0,0.3)'; M.ellipse(c, cx, s * 0.92, s * 0.3, s * 0.05, 0); c.fill();
                if (art === 'flitzer') {
                    // frog: hops along
                    var hu = f.flitzer, ph = (t * 2.2) % 1, hop = Math.sin(ph * Math.PI) * s * 0.12, lang = ph < 0.5 ? 1.08 : 1;
                    c.save(); c.translate(cx, s * 0.62 - hop); c.scale(bl / lang, lang);
                    // back legs
                    for (sd = -1; sd <= 1; sd += 2) {
                        M.ellipse(c, sd * s * 0.22, s * 0.14, s * 0.12, s * 0.09, sd * 0.5); M.fs(c, BK.hsl(hu, 70, 42), s * 0.035);
                        M.ellipse(c, sd * s * 0.3, s * 0.24, s * 0.09, s * 0.04, 0); M.fs(c, BK.hsl(hu, 70, 42), s * 0.03);
                    }
                    // body
                    M.ellipse(c, 0, s * 0.04, s * 0.27, s * 0.22, 0);
                    M.fs(c, M.radial(c, -s * 0.08, -s * 0.08, s * 0.02, s * 0.35, [0, BK.hsl(hu, 85, 65), 1, BK.hsl(hu, 75, 38)]), s * 0.045);
                    M.ellipse(c, 0, s * 0.12, s * 0.16, s * 0.1, 0); c.fillStyle = '#fff3a8'; c.fill();
                    // eye bumps
                    for (sd = -1; sd <= 1; sd += 2) {
                        M.kreis(c, sd * s * 0.13, -s * 0.15, s * 0.1); M.fs(c, BK.hsl(hu, 85, 58), s * 0.035);
                        M.kreis(c, sd * s * 0.13, -s * 0.16, s * 0.065); c.fillStyle = '#fff'; c.fill();
                        c.fillStyle = L; M.kreis(c, sd * s * 0.13 + bx * s * 0.02, -s * 0.16 + by * s * 0.02, s * 0.035); c.fill();
                    }
                    c.strokeStyle = L; c.lineWidth = s * 0.03;
                    c.beginPath(); c.moveTo(-s * 0.13, s * 0.0); c.quadraticCurveTo(0, s * 0.1, s * 0.13, s * 0.0); c.stroke();
                    c.fillStyle = 'rgba(255,110,140,0.55)'; M.kreis(c, -s * 0.18, s * 0.03, s * 0.035); c.fill(); M.kreis(c, s * 0.18, s * 0.03, s * 0.035); c.fill();
                    c.fillStyle = BK.hsl(hu, 80, 30); M.kreis(c, -s * 0.06, -s * 0.02, s * 0.018); c.fill(); M.kreis(c, s * 0.08, s * 0.05, s * 0.02); c.fill();
                    // front feet
                    for (sd = -1; sd <= 1; sd += 2) { M.ellipse(c, sd * s * 0.12, s * 0.25, s * 0.07, s * 0.035, 0); M.fs(c, BK.hsl(hu, 75, 48), s * 0.025); }
                    c.restore();
                    return;
                }
                // little round spider with eight wiggly legs
                var hs = f.kaefer, bob = Math.sin(t * 8) * s * 0.015;
                c.save(); c.translate(cx, s * 0.58 + bob); c.scale(bl, 1);
                c.lineCap = 'round'; c.lineJoin = 'round';
                for (sd = -1; sd <= 1; sd += 2) {
                    for (k = 0; k < 4; k++) {
                        var w = Math.sin(t * 15 + k * 1.6 + (sd > 0 ? 0 : 1.5)) * s * 0.03, ky = -s * 0.08 + k * s * 0.07;
                        c.beginPath(); c.moveTo(sd * s * 0.15, ky * 0.6);
                        c.lineTo(sd * s * (0.33 + (k === 1 || k === 2 ? 0.04 : 0)), ky - s * 0.1 + w);
                        c.lineTo(sd * s * (0.4 + (k === 1 || k === 2 ? 0.04 : 0)), ky + s * 0.18 + w * 0.5);
                        c.strokeStyle = L; c.lineWidth = s * 0.06; c.stroke();
                        c.strokeStyle = BK.hsl(hs, 55, 45); c.lineWidth = s * 0.028; c.stroke();
                    }
                }
                M.kreis(c, 0, 0, s * 0.24);
                M.fs(c, M.radial(c, -s * 0.08, -s * 0.09, s * 0.02, s * 0.3, [0, BK.hsl(hs, 75, 68), 1, BK.hsl(hs, 60, 36)]), s * 0.045);
                c.fillStyle = BK.hsl(hs + 40, 90, 70);
                M.kreis(c, -s * 0.1, s * 0.12, s * 0.03); c.fill(); M.kreis(c, s * 0.0, s * 0.15, s * 0.03); c.fill(); M.kreis(c, s * 0.1, s * 0.12, s * 0.03); c.fill();
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, -s * 0.08, -s * 0.14, s * 0.07, s * 0.03, -0.4); c.fill();
                for (k = -1; k <= 1; k += 2) {
                    M.kreis(c, s * 0.04 + k * s * 0.085, -s * 0.04, s * 0.07); M.fs(c, '#fff', s * 0.02);
                    c.fillStyle = L; M.kreis(c, s * 0.04 + k * s * 0.085 + bx * s * 0.025, -s * 0.04 + by * s * 0.025, s * 0.036); c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.03 + k * s * 0.085 + bx * s * 0.025, -s * 0.055 + by * s * 0.02, s * 0.013); c.fill();
                }
                c.fillStyle = '#fff'; M.kreis(c, s * 0.0, -s * 0.15, s * 0.025); c.fill(); M.kreis(c, s * 0.08, -s * 0.15, s * 0.025); c.fill();
                c.strokeStyle = L; c.lineWidth = s * 0.025;
                c.beginPath(); c.arc(s * 0.04, s * 0.04, s * 0.05, 0.3, Math.PI - 0.3); c.stroke();
                c.restore();
            }
        }
    });
})();
