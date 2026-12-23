/* BuddelKING - theme "zucker" (world 7, Zuckerland): chocolate-cake earth with sprinkles and icing, pink rock candy,
   candy-stripe brick walls, peppermint boulders, a candy machine as magic wall, gummy blob and candy bee as enemies. */
(function () {
    var M = BK.m, L = BK.LINIE;
    var STREUSEL = ['#ff5c8a', '#4dabf7', '#ffe066', '#69db7c', '#ffffff', '#b197fc', '#ff922b'];

    // closed padlock, same look as the generic exit
    function schloss(c, s, cx, ly) {
        c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a'; c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
        M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
        c.fillStyle = L; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
    }
    // glowing swirl inside the opening path (pfad builds the path)
    function strudel(c, s, f, offen, t, pfad, cy) {
        var cx = s / 2;
        c.save(); c.globalAlpha = offen; pfad(); c.clip();
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.5, [0, '#ffffff', 0.25, BK.hsl(f.portal, 100, 80), 1, BK.hsl(f.portal + 30, 90, 52)]);
        c.fillRect(0, 0, s, s);
        c.translate(cx, cy);
        for (var k = 0; k < 6; k++) {
            c.rotate(t * 1.6 + k);
            c.fillStyle = 'rgba(255,255,255,0.35)';
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.6, 0, 0.35); c.closePath(); c.fill();
        }
        c.restore();
        for (k = 0; k < 4; k++) {
            var a = t * 2 + k * 1.57, rr = s * (0.22 + 0.07 * Math.sin(t * 3 + k));
            M.funkel(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9, s * 0.07, '#fff', 0.9 * offen);
        }
    }

    BK.thema({
        id: 'zucker',
        name: 'Zuckerland',
        farben: {
            rueck: '#5e2848', rueck2: '#4e1f3d',
            erde: '#a5603a', erde2: '#6b3520', erde3: '#d08e5c',
            fels: '#f59ccb', fels2: '#b4559a', fels3: '#ffe0f0',
            mauer: '#ff7aa8', mauer2: '#c2386e',
            stein: '#ffffff', stein2: '#e03150', stein3: '#ffffff',
            kristall: 188, portal: 315, kaefer: 125, flitzer: 48, ballon: 280,
            staub: '#ffe3f1',
            ui: '#ff7eb6', ui2: '#d6336c'
        },

        szene: function (c, w, h) {
            var z = BK.saat(77), u = Math.min(w, h), k, x, y;
            // pink-peach sky
            c.fillStyle = M.verlauf(c, 0, 0, 0, h, [0, '#ff9ed2', 0.45, '#ffd1e6', 0.75, '#fff0d9', 1, '#fff6ea']);
            c.fillRect(0, 0, w, h);
            // soft sun
            var sx = w * 0.18, sy = h * 0.16, sr = u * 0.075;
            c.fillStyle = M.radial(c, sx, sy, sr * 0.5, sr * 3.5, [0, 'rgba(255,250,200,0.8)', 1, 'rgba(255,250,200,0)']);
            c.fillRect(0, 0, w, h);
            M.kreis(c, sx, sy, sr); c.fillStyle = '#fff3a8'; c.fill();
            // rainbow
            var rx = w * 0.62, ry = h * 0.62, rr = Math.max(w * 0.42, h * 0.5);
            var bunt = ['#ff6b8b', '#ffa94d', '#ffe066', '#8ce99a', '#74c0fc', '#b197fc'];
            c.save(); c.globalAlpha = 0.55;
            for (k = 0; k < bunt.length; k++) {
                c.beginPath(); c.arc(rx, ry, rr - k * u * 0.028, Math.PI, 0);
                c.lineWidth = u * 0.03; c.strokeStyle = bunt[k]; c.stroke();
            }
            c.restore();
            // cotton-candy clouds
            function watte(x, y, r, farbe) {
                c.fillStyle = farbe;
                M.kreis(c, x, y, r); c.fill(); M.kreis(c, x + r * 0.95, y + r * 0.25, r * 0.78); c.fill();
                M.kreis(c, x - r * 0.95, y + r * 0.3, r * 0.72); c.fill(); M.kreis(c, x + r * 0.35, y - r * 0.45, r * 0.6); c.fill();
                M.ellipse(c, x, y + r * 0.5, r * 1.8, r * 0.42, 0); c.fill();
                c.fillStyle = 'rgba(255,255,255,0.6)'; M.kreis(c, x - r * 0.3, y - r * 0.3, r * 0.35); c.fill();
            }
            var wf = ['#ffffff', '#ffc2e2', '#c5e4ff', '#ffffff', '#e8d4ff'];
            for (k = 0; k < 5; k++) { watte(w * (0.1 + k * 0.2 + z() * 0.05), h * (0.08 + z() * 0.16), u * (0.035 + z() * 0.022), wf[k]); }
            // cake mountains with dripping icing
            function torte(cx, base, bw, bh, teig, guss, kirsche) {
                c.beginPath();
                c.moveTo(cx - bw / 2, base);
                c.quadraticCurveTo(cx - bw * 0.18, base - bh * 1.02, cx, base - bh);
                c.quadraticCurveTo(cx + bw * 0.18, base - bh * 1.02, cx + bw / 2, base);
                c.closePath(); c.fillStyle = teig; c.fill();
                // cream layers
                c.save(); c.clip();
                c.fillStyle = 'rgba(255,255,255,0.45)';
                for (var l = 1; l < 3; l++) { c.fillRect(cx - bw, base - bh * l * 0.3, bw * 2, bh * 0.05); }
                // icing cap with drips
                c.beginPath(); c.moveTo(cx - bw, base - bh * 2);
                c.lineTo(cx - bw, base - bh * 0.62);
                var n = 9;
                for (var i = 0; i <= n; i++) {
                    var xx = cx - bw * 0.5 + bw * i / n, tief = (i % 2) ? bh * 0.1 : bh * (0.18 + z() * 0.12);
                    c.quadraticCurveTo(xx - bw / n * 0.5, base - bh * 0.6 + tief, xx, base - bh * 0.62);
                }
                c.lineTo(cx + bw, base - bh * 2); c.closePath(); c.fillStyle = guss; c.fill();
                c.restore();
                if (kirsche) {
                    M.kreis(c, cx, base - bh - u * 0.018, u * 0.022); c.fillStyle = '#ff3b5c'; c.fill();
                    c.fillStyle = 'rgba(255,255,255,0.7)'; M.kreis(c, cx - u * 0.007, base - bh - u * 0.025, u * 0.007); c.fill();
                    c.strokeStyle = '#2f9e44'; c.lineWidth = u * 0.005; c.beginPath(); c.moveTo(cx, base - bh - u * 0.04); c.quadraticCurveTo(cx + u * 0.01, base - bh - u * 0.07, cx + u * 0.03, base - bh - u * 0.075); c.stroke();
                }
            }
            torte(w * 0.15, h * 0.62, w * 0.42, h * 0.27, '#ffcf8a', '#ff9ccf', false);
            torte(w * 0.86, h * 0.62, w * 0.46, h * 0.3, '#f58fae', '#ffffff', true);
            torte(w * 0.5, h * 0.62, w * 0.5, h * 0.36, '#8a5236', '#ffe3f1', true);
            // gumdrop hills
            function huegel(y0, amp, farbe, ph) {
                c.beginPath(); c.moveTo(0, h);
                for (var xi = 0; xi <= 40; xi++) { x = w * xi / 40; y = h * y0 + Math.sin(x / w * 7 + ph) * h * amp; c.lineTo(x, y); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
            }
            huegel(0.62, 0.025, '#ffb3d6', 2);
            // little gumdrops sitting on the hill
            var gd = ['#ff6b8b', '#ffd43b', '#69db7c', '#74c0fc', '#b197fc'];
            for (k = 0; k < 9; k++) {
                x = w * (0.05 + k * 0.11 + z() * 0.03); y = h * 0.66 + Math.sin(x / w * 7 + 2) * h * 0.025;
                var gr = u * 0.022;
                c.beginPath(); c.moveTo(x - gr, y); c.quadraticCurveTo(x - gr, y - gr * 1.6, x, y - gr * 1.6); c.quadraticCurveTo(x + gr, y - gr * 1.6, x + gr, y); c.closePath();
                c.fillStyle = gd[k % 5]; c.fill();
                c.fillStyle = 'rgba(255,255,255,0.75)';
                for (var p = 0; p < 4; p++) { M.kreis(c, x + (z() - 0.5) * gr * 1.2, y - gr * (0.3 + z() * 1), gr * 0.1); c.fill(); }
            }
            // lollipop trees: swirl discs on white sticks
            function lolli(x, y, r, farbe, hoch) {
                var ly = y - hoch;
                c.fillStyle = '#fffaf2'; M.rr(c, x - r * 0.1, ly, r * 0.2, hoch, r * 0.08); c.fill();
                c.fillStyle = 'rgba(200,140,170,0.45)'; c.fillRect(x + r * 0.02, ly, r * 0.08, hoch);
                M.kreis(c, x, ly, r * 1.06); c.fillStyle = BK.ton(farbe, -0.25); c.fill();
                M.kreis(c, x, ly, r); c.fillStyle = '#ffffff'; c.fill();
                c.save(); M.kreis(c, x, ly, r); c.clip();
                c.fillStyle = farbe;
                for (var q = 0; q < 5; q++) {
                    var a = q * Math.PI * 2 / 5;
                    c.beginPath(); c.moveTo(x, ly);
                    c.quadraticCurveTo(x + Math.cos(a + 0.9) * r * 0.7, ly + Math.sin(a + 0.9) * r * 0.7, x + Math.cos(a + 1.5) * r * 1.2, ly + Math.sin(a + 1.5) * r * 1.2);
                    c.lineTo(x + Math.cos(a + 2.1) * r * 1.2, ly + Math.sin(a + 2.1) * r * 1.2);
                    c.quadraticCurveTo(x + Math.cos(a + 1.3) * r * 0.55, ly + Math.sin(a + 1.3) * r * 0.55, x, ly);
                    c.fill();
                }
                c.fillStyle = M.radial(c, x - r * 0.4, ly - r * 0.45, r * 0.05, r * 1.3, [0, 'rgba(255,255,255,0.5)', 0.5, 'rgba(255,255,255,0)', 1, 'rgba(80,10,50,0.25)']);
                c.fillRect(x - r, ly - r, r * 2, r * 2);
                c.restore();
                c.fillStyle = 'rgba(255,255,255,0.8)'; M.ellipse(c, x - r * 0.42, ly - r * 0.5, r * 0.28, r * 0.13, -0.6); c.fill();
            }
            huegel(0.7, 0.02, '#ff9ccb', 4.5);
            var lf = ['#ff4d8d', '#4dabf7', '#ffa94d', '#9775fa', '#40c057', '#ff6b6b'];
            for (k = 0; k < 7; k++) {
                x = w * (0.06 + k * 0.145 + (z() - 0.5) * 0.04); y = h * 0.735;
                lolli(x, y, u * (0.042 + z() * 0.018), lf[k % lf.length], h * (0.08 + z() * 0.05));
            }
            // candy canes between the lollipops
            var fy = h * 0.775, sb = u * 0.011;
            for (k = 0; k < 8; k++) {
                x = w * (0.13 + k * 0.145); var sh = h * (0.05 + (k % 2) * 0.012);
                c.beginPath(); c.moveTo(x, fy); c.lineTo(x, fy - sh); c.arc(x + sb * 2.4, fy - sh, sb * 2.4, Math.PI, Math.PI * 2.15, false);
                c.lineCap = 'round'; c.lineWidth = sb * 2; c.strokeStyle = '#ffffff'; c.stroke();
                c.lineCap = 'butt'; c.setLineDash([sb * 1.1, sb * 1.5]); c.strokeStyle = '#ff3b5c'; c.stroke(); c.setLineDash([]);
            }
            // chocolate ground with icing top
            c.fillStyle = M.verlauf(c, 0, h * 0.8, 0, h, [0, '#8a4a30', 1, '#5a2a1c']);
            c.fillRect(0, h * 0.8, w, h * 0.2);
            c.fillStyle = '#ffffff';
            c.beginPath(); c.moveTo(0, h * 0.79);
            for (var xi = 0; xi <= 30; xi++) { x = w * xi / 30; c.lineTo(x, h * 0.795); c.quadraticCurveTo(x + w / 60, h * (0.81 + (Math.sin(x * 0.07) + 1) * 0.008), x + w / 30, h * 0.795); }
            c.lineTo(w, h * 0.785); c.lineTo(0, h * 0.785); c.closePath(); c.fill();
            for (k = 0; k < 60; k++) {
                c.save(); c.translate(z() * w, h * (0.82 + z() * 0.17)); c.rotate(z() * 3);
                c.fillStyle = STREUSEL[k % STREUSEL.length]; c.fillRect(-u * 0.008, -u * 0.003, u * 0.016, u * 0.006); c.restore();
            }
        },

        atmo: { art: 'zucker', farbe: '#ffffff', menge: 16 },
        musik: { tempo: 126, grund: 64, skala: [0, 2, 4, 7, 9], saat: 7, klang: 'froh' },

        male: {
            // chocolate cake with sprinkles and an icing rim
            erde: function (c, s, f, m, v) {
                BK.maler.erde(c, s, f, m, v);
                var z = BK.saat(v * 523 + 41);
                for (var k = 0; k < 7; k++) {
                    c.save(); c.translate(s * (0.2 + z() * 0.6), s * (0.28 + z() * 0.55)); c.rotate(z() * 3.2);
                    M.rr(c, -s * 0.045, -s * 0.016, s * 0.09, s * 0.032, s * 0.016); c.fillStyle = STREUSEL[(k + v) % STREUSEL.length]; c.fill();
                    c.restore();
                }
                if (!(m & 1)) {
                    var l = (m & 8) ? -1 : s * 0.06, r = (m & 2) ? s + 1 : s * 0.94, gu = (m & 8) ? 0 : s * 0.12, gr = (m & 2) ? 0 : s * 0.12;
                    // strawberry icing with round drips
                    var base = s * 0.15, n = 3, dz = BK.saat(v * 97 + 3);
                    c.beginPath(); c.moveTo(l, base);
                    for (var i = 0; i < n; i++) {
                        var xm = l + (r - l) * (i + 0.3 + dz() * 0.4) / n, tief = s * (0.04 + dz() * 0.13), dw = s * (0.045 + dz() * 0.02);
                        c.lineTo(xm - dw, base);
                        c.lineTo(xm - dw, base + tief);
                        c.arc(xm, base + tief, dw, Math.PI, 0, true);
                        c.lineTo(xm + dw, base);
                    }
                    c.lineTo(r, base); c.lineTo(r, s * 0.04); c.arcTo(r, -s * 0.02, r - gr, -s * 0.02, gr);
                    c.lineTo(l + gu, -s * 0.02); c.arcTo(l, -s * 0.02, l, s * 0.04, gu); c.closePath();
                    M.fs(c, '#ffb3d6', s * 0.035, BK.rgba(L, 0.6));
                    c.fillStyle = 'rgba(255,255,255,0.7)'; M.rr(c, l + s * 0.07, s * 0.025, (r - l) - s * 0.14, s * 0.035, s * 0.02); c.fill();
                    c.fillStyle = '#ffffff'; M.kreis(c, l + (r - l) * (0.2 + dz() * 0.6), s * 0.075, s * 0.03); c.fill();
                }
            },
            // rock candy: the generic cobbles in pink with sugar glitter
            fels: function (c, s, f, m, v) {
                BK.maler.fels(c, s, f, m, v);
                var z = BK.saat(v * 71 + 9);
                for (var k = 0; k < 4; k++) { M.funkel(c, s * (0.15 + z() * 0.7), s * (0.15 + z() * 0.7), s * (0.04 + z() * 0.03), '#ffffff', 0.9); }
            },
            // candy-stripe bricks
            mauer: function (c, s, f) {
                c.fillStyle = '#b8336a'; c.fillRect(0, 0, s, s);
                var h = s / 3, g = s * 0.035;
                for (var r = 0; r < 3; r++) {
                    var off = (r % 2) ? -s / 4 : 0;
                    for (var k = -1; k < 3; k++) {
                        var x = off + k * s / 2 + g, y = r * h + g, bw = s / 2 - g * 2, bh = h - g * 2;
                        if (x + bw < 0 || x > s) { continue; }
                        c.save();
                        M.rr(c, x, y, bw, bh, s * 0.05); c.fillStyle = '#fff6fa'; c.fill(); c.clip();
                        c.fillStyle = (r + k) % 2 ? '#ff4d7e' : '#ff8fb8';
                        for (var q = -2; q < 6; q++) {
                            var sx = x + q * s * 0.11;
                            c.beginPath(); c.moveTo(sx, y + bh); c.lineTo(sx + s * 0.055, y + bh); c.lineTo(sx + s * 0.055 + bh, y); c.lineTo(sx + bh, y); c.closePath(); c.fill();
                        }
                        c.fillStyle = 'rgba(255,255,255,0.55)'; c.fillRect(x + s * 0.03, y + s * 0.02, bw - s * 0.06, s * 0.035);
                        c.fillStyle = 'rgba(120,20,60,0.18)'; c.fillRect(x, y + bh - s * 0.04, bw, s * 0.04);
                        c.restore();
                    }
                }
                c.strokeStyle = '#8a1f4e'; c.lineWidth = s * 0.05; c.strokeRect(s * 0.025, s * 0.025, s * 0.95, s * 0.95);
            },
            // peppermint candy boulder (it rolls, so the swirl turns nicely)
            stein: function (c, s, f) {
                var cx = s / 2, cy = s * 0.52, r = s * 0.42;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.93, r * 0.8, s * 0.06, 0); c.fill();
                M.kreis(c, cx, cy, r); c.fillStyle = '#ffffff'; c.fill();
                c.save(); M.kreis(c, cx, cy, r); c.clip();
                c.fillStyle = '#f03e5a';
                for (var k = 0; k < 6; k++) {
                    var a = k * Math.PI / 3;
                    c.beginPath(); c.moveTo(cx, cy);
                    c.quadraticCurveTo(cx + Math.cos(a + 0.5) * r * 0.6, cy + Math.sin(a + 0.5) * r * 0.6, cx + Math.cos(a + 0.75) * r * 1.1, cy + Math.sin(a + 0.75) * r * 1.1);
                    c.lineTo(cx + Math.cos(a + 1.2) * r * 1.1, cy + Math.sin(a + 1.2) * r * 1.1);
                    c.quadraticCurveTo(cx + Math.cos(a + 0.75) * r * 0.5, cy + Math.sin(a + 0.75) * r * 0.5, cx, cy);
                    c.fill();
                }
                c.fillStyle = M.radial(c, cx - r * 0.4, cy - r * 0.45, r * 0.05, r * 1.25, [0, 'rgba(255,255,255,0.55)', 0.5, 'rgba(255,255,255,0)', 1, 'rgba(90,10,40,0.35)']);
                c.fillRect(0, 0, s, s);
                c.restore();
                M.kreis(c, cx, cy, r * 0.16); M.fs(c, '#ffffff', s * 0.025, '#f03e5a');
                M.kreis(c, cx, cy, r); c.lineWidth = s * 0.05; c.strokeStyle = L; c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.85)'; M.ellipse(c, cx - r * 0.42, cy - r * 0.5, r * 0.25, r * 0.12, -0.6); c.fill();
            },
            // candy gate: two candy-cane pillars, frosted arch, chocolate-bar door
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2;
                function pfeiler(x) {
                    M.rr(c, x, s * 0.3, s * 0.15, s * 0.68, s * 0.04); M.fs(c, '#ffffff', s * 0.04);
                    c.save(); M.rr(c, x, s * 0.3, s * 0.15, s * 0.68, s * 0.04); c.clip();
                    c.fillStyle = '#f03e5a';
                    for (var y = s * 0.24; y < s; y += s * 0.13) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + s * 0.15, y - s * 0.08); c.lineTo(x + s * 0.15, y - s * 0.02); c.lineTo(x, y + s * 0.06); c.closePath(); c.fill(); }
                    c.restore();
                    M.rr(c, x, s * 0.3, s * 0.15, s * 0.68, s * 0.04); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                }
                // frosted arch
                M.rr(c, s * 0.06, s * 0.08, s * 0.88, s * 0.5, [s * 0.44, s * 0.44, 0, 0]); M.fs(c, '#ff9ccf', s * 0.045);
                c.fillStyle = '#ffd6ec'; M.rr(c, s * 0.14, s * 0.14, s * 0.72, s * 0.08, s * 0.04); c.fill();
                var bunt = ['#ffe066', '#4dabf7', '#69db7c', '#ffffff', '#b197fc'];
                for (var k = 0; k < 7; k++) { var a = Math.PI + (k + 0.5) * Math.PI / 7; M.kreis(c, cx + Math.cos(a) * s * 0.37, s * 0.52 + Math.sin(a) * s * 0.37, s * 0.03); c.fillStyle = bunt[k % 5]; c.fill(); }
                M.kreis(c, cx, s * 0.08, s * 0.06); M.fs(c, '#ff3b5c', s * 0.03);
                pfeiler(s * 0.04); pfeiler(s * 0.81);
                function loch() { M.rr(c, s * 0.2, s * 0.26, s * 0.6, s * 0.72, [s * 0.3, s * 0.3, 0, 0]); }
                if (offen < 1) {
                    loch(); c.fillStyle = '#7a3e22'; c.fill();
                    c.save(); c.clip();
                    for (var yy = 0; yy < 4; yy++) {
                        for (var xx = 0; xx < 3; xx++) {
                            M.rr(c, s * (0.22 + xx * 0.19), s * (0.28 + yy * 0.18), s * 0.17, s * 0.16, s * 0.03);
                            c.fillStyle = '#9c5530'; c.fill();
                            c.fillStyle = 'rgba(255,220,180,0.35)'; c.fillRect(s * (0.235 + xx * 0.19), s * (0.29 + yy * 0.18), s * 0.14, s * 0.025);
                        }
                    }
                    c.restore();
                    loch(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                    schloss(c, s, cx, s * 0.64 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) { strudel(c, s, f, offen, t, loch, s * 0.62); }
            },
            // candy machine as magic wall: glass dome full of tumbling candy balls
            zauber: function (c, s, f, t, x, y) {
                M.rr(c, s * 0.02, s * 0.02, s * 0.96, s * 0.96, s * 0.14); M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, '#c77dff', 1, '#7b2cbf']), s * 0.045);
                M.rr(c, s * 0.1, s * 0.72, s * 0.8, s * 0.2, s * 0.06); M.fs(c, '#ff6fae', s * 0.03);
                M.rr(c, s * 0.38, s * 0.78, s * 0.24, s * 0.08, s * 0.03); M.fs(c, '#3c1a52', s * 0.02);
                var cx = s / 2, cy = s * 0.4, r = s * 0.3;
                M.kreis(c, cx, cy, r); c.fillStyle = 'rgba(230,245,255,0.9)'; c.fill();
                c.save(); M.kreis(c, cx, cy, r); c.clip();
                var bunt = ['#ff4d6d', '#ffd43b', '#51cf66', '#339af0', '#ff922b', '#cc5de8', '#ffffff'];
                for (var k = 0; k < 9; k++) {
                    var a = t * 1.8 + k * 0.7 + x, rr = r * (0.25 + (k % 3) * 0.25);
                    M.kreis(c, cx + Math.cos(a) * rr, cy + r * 0.25 + Math.sin(a) * rr * 0.6, s * 0.075);
                    c.fillStyle = bunt[(k + y) % bunt.length]; c.fill();
                }
                c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, cx - r * 0.4, cy - r * 0.45, r * 0.35, r * 0.18, -0.6); c.fill();
                c.restore();
                M.kreis(c, cx, cy, r); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                var ph = (t * 0.9 + x * 0.3 + y * 0.2) % 1;
                M.funkel(c, s * 0.82, s * (0.15 + ph * 0.5), s * 0.08 * Math.sin(ph * Math.PI), '#fff');
            },
            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1;
                c.fillStyle = 'rgba(0,0,0,0.22)'; M.ellipse(c, cx, s * 0.92, s * 0.3, s * 0.05, 0); c.fill();
                c.save();
                if (art === 'flitzer') {
                    // candy bee: round yellow body with pink stripes, fluttering wings
                    var by = s * 0.5 + Math.sin(t * 5) * s * 0.04;
                    c.translate(cx, by); c.scale(bl, 1);
                    var fl = Math.abs(Math.sin(t * 30));
                    c.fillStyle = 'rgba(220,240,255,0.85)'; c.strokeStyle = L; c.lineWidth = s * 0.03;
                    M.ellipse(c, -s * 0.08, -s * 0.24, s * 0.12, s * 0.17 * (0.5 + fl * 0.5), -0.5); c.fill(); c.stroke();
                    M.ellipse(c, s * 0.06, -s * 0.26, s * 0.12, s * 0.18 * (0.5 + fl * 0.5), 0.4); c.fill(); c.stroke();
                    M.ellipse(c, 0, 0, s * 0.3, s * 0.24, 0);
                    c.fillStyle = BK.hsl(f.flitzer, 100, 62); c.fill();
                    c.save(); c.clip();
                    c.fillStyle = '#ff5c9a';
                    c.fillRect(-s * 0.16, -s * 0.3, s * 0.08, s * 0.6); c.fillRect(-s * 0.01, -s * 0.3, s * 0.08, s * 0.6);
                    c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, -s * 0.08, -s * 0.13, s * 0.14, s * 0.05, -0.2); c.fill();
                    c.restore();
                    M.ellipse(c, 0, 0, s * 0.3, s * 0.24, 0); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                    c.beginPath(); c.moveTo(-s * 0.3, 0); c.lineTo(-s * 0.38, s * 0.03); c.lineTo(-s * 0.3, s * 0.06); c.fillStyle = L; c.fill();
                    // face
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.17, -s * 0.05, s * 0.075); c.fill(); c.stroke();
                    c.fillStyle = L; M.kreis(c, s * 0.19, -s * 0.045, s * 0.04); c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.205, -s * 0.06, s * 0.014); c.fill();
                    c.fillStyle = 'rgba(255,90,140,0.6)'; M.kreis(c, s * 0.14, s * 0.07, s * 0.035); c.fill();
                    c.strokeStyle = L; c.lineWidth = s * 0.025; c.beginPath(); c.arc(s * 0.2, s * 0.05, s * 0.04, 0.2, 2.2); c.stroke();
                    // antennae with candy balls
                    c.beginPath(); c.moveTo(s * 0.18, -s * 0.18); c.quadraticCurveTo(s * 0.2, -s * 0.3, s * 0.27, -s * 0.33); c.stroke();
                    M.kreis(c, s * 0.28, -s * 0.34, s * 0.035); M.fs(c, '#ff5c9a', s * 0.02);
                } else {
                    // gummy blob: a wobbly translucent jelly drop
                    var sq = Math.sin(t * 6) * 0.07;
                    c.translate(cx, s * 0.9); c.scale(bl * (1 + sq), 1 - sq);
                    var hu = f.kaefer;
                    c.beginPath();
                    c.moveTo(-s * 0.36, 0);
                    c.bezierCurveTo(-s * 0.4, -s * 0.4, -s * 0.2, -s * 0.66, s * 0.02, -s * 0.66);
                    c.bezierCurveTo(s * 0.26, -s * 0.66, s * 0.4, -s * 0.4, s * 0.36, 0);
                    c.quadraticCurveTo(0, s * 0.04, -s * 0.36, 0);
                    c.closePath();
                    c.fillStyle = M.radial(c, -s * 0.1, -s * 0.45, s * 0.02, s * 0.5, [0, BK.hsl(hu, 90, 82), 0.6, BK.hsl(hu, 75, 55), 1, BK.hsl(hu, 70, 38)]);
                    c.fill(); c.lineWidth = s * 0.045; c.strokeStyle = L; c.lineJoin = 'round'; c.stroke();
                    // little sugar crystals
                    c.fillStyle = 'rgba(255,255,255,0.7)';
                    M.kreis(c, -s * 0.2, -s * 0.2, s * 0.018); c.fill(); M.kreis(c, s * 0.05, -s * 0.1, s * 0.015); c.fill(); M.kreis(c, -s * 0.08, -s * 0.5, s * 0.015); c.fill();
                    c.fillStyle = 'rgba(255,255,255,0.75)'; M.ellipse(c, -s * 0.15, -s * 0.5, s * 0.08, s * 0.04, -0.6); c.fill();
                    // eyes and smile
                    var bz = (t % 3.2) < 0.12;
                    c.fillStyle = '#fff'; c.strokeStyle = L; c.lineWidth = s * 0.03;
                    if (bz) { c.beginPath(); c.moveTo(s * 0.02, -s * 0.38); c.lineTo(s * 0.12, -s * 0.38); c.moveTo(s * 0.17, -s * 0.38); c.lineTo(s * 0.27, -s * 0.38); c.stroke(); }
                    else {
                        M.kreis(c, s * 0.07, -s * 0.38, s * 0.07); c.fill(); c.stroke();
                        M.kreis(c, s * 0.22, -s * 0.38, s * 0.065); c.fill(); c.stroke();
                        c.fillStyle = L; M.kreis(c, s * 0.09, -s * 0.37, s * 0.035); c.fill(); M.kreis(c, s * 0.24, -s * 0.37, s * 0.033); c.fill();
                        c.fillStyle = '#fff'; M.kreis(c, s * 0.1, -s * 0.385, s * 0.012); c.fill(); M.kreis(c, s * 0.25, -s * 0.385, s * 0.012); c.fill();
                    }
                    c.beginPath(); c.arc(s * 0.16, -s * 0.26, s * 0.05, 0.3, Math.PI - 0.3); c.strokeStyle = L; c.lineWidth = s * 0.03; c.stroke();
                    c.fillStyle = 'rgba(255,120,160,0.55)'; M.kreis(c, s * 0.0, -s * 0.27, s * 0.03); c.fill(); M.kreis(c, s * 0.3, -s * 0.27, s * 0.03); c.fill();
                }
                c.restore();
            }
        }
    });
})();
