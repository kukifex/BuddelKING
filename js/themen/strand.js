/* BuddelKING - theme "strand" (world 2): sunny beach with sea, palms, umbrella and a sandcastle.
   Sand earth with little shells, sea-green coastal rock, striped beach pebbles, beach balls, crab and starfish. */
(function () {
    var M = BK.m, L = BK.LINIE;

    // ---------------------------------------------------------------- small helpers
    // glowing doorway of an open exit; pfad() sets the door path that is used as clip
    function leuchten(c, s, hu, offen, t, pfad, cx, cy) {
        c.save(); c.globalAlpha = offen; pfad(); c.clip();
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.55, [0, '#ffffff', 0.25, BK.hsl(hu, 100, 78), 1, BK.hsl(hu + 25, 90, 48)]);
        c.fillRect(0, 0, s, s);
        c.translate(cx, cy);
        for (var k = 0; k < 6; k++) {
            c.rotate(t * 1.6 + k); c.fillStyle = 'rgba(255,255,255,0.35)';
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.7, 0, 0.35); c.closePath(); c.fill();
        }
        c.restore();
        for (k = 0; k < 4; k++) {
            var a = t * 2 + k * 1.57, rr = s * (0.2 + 0.06 * Math.sin(t * 3 + k));
            M.funkel(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9, s * 0.07, '#fff', 0.9 * offen);
        }
    }
    function vorhaengeschloss(c, s, cx, ly) {
        c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a';
        c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
        M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
        c.fillStyle = L; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
    }
    // chubby five-armed star (all corners rounded)
    function seesternPfad(c, x, y, r1, r2, rot) {
        var P = [], i;
        for (i = 0; i < 10; i++) {
            var a = rot - Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? r2 : r1;
            P.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
        }
        c.beginPath();
        c.moveTo((P[9][0] + P[0][0]) / 2, (P[9][1] + P[0][1]) / 2);
        for (i = 0; i < 10; i++) {
            var n = P[(i + 1) % 10];
            c.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + n[0]) / 2, (P[i][1] + n[1]) / 2);
        }
        c.closePath();
    }
    // spiral sea shell (scallop) for earth and scene
    function muschel(c, x, y, r, farbe, lw) {
        c.beginPath();
        c.moveTo(x - r * 0.25, y + r * 0.75);
        c.lineTo(x - r, y - r * 0.05);
        c.quadraticCurveTo(x - r * 0.9, y - r * 0.95, x, y - r);
        c.quadraticCurveTo(x + r * 0.9, y - r * 0.95, x + r, y - r * 0.05);
        c.lineTo(x + r * 0.25, y + r * 0.75);
        c.closePath();
        M.fs(c, farbe, lw, BK.ton(farbe, -0.5));
        c.strokeStyle = BK.ton(farbe, -0.3); c.lineWidth = lw * 0.7;
        c.beginPath();
        for (var k = -2; k <= 2; k++) { c.moveTo(x, y + r * 0.7); c.lineTo(x + k * r * 0.38, y - r * 0.75); }
        c.stroke();
        M.rr(c, x - r * 0.35, y + r * 0.6, r * 0.7, r * 0.3, r * 0.1); M.fs(c, farbe, lw * 0.8, BK.ton(farbe, -0.5));
    }

    BK.thema({
        id: 'strand',
        name: 'Sonnenstrand',
        farben: {
            rueck: '#6a4630', rueck2: '#5a3a27', schatten: 'rgba(40,18,10,',
            erde: '#f2c464', erde2: '#c88f35', erde3: '#ffe7a6', kiesel: '#fff1e6',
            kante: '#fff0c4',
            fels: '#5fa8a3', fels2: '#356b69', fels3: '#b9ebe2',
            mauer: '#38b6dc', mauer2: '#1d6f91',
            stein: '#aab2c2', stein2: '#636b80', stein3: '#f0f3f9',
            kristall: 282, portal: 190, kaefer: 6, flitzer: 28, ballon: 0,
            staub: '#fff1c4',
            ui: '#ffc53d', ui2: '#f59f00'
        },

        // ------------------------------------------------------------ background: beach with sea and palms
        szene: function (c, w, h) {
            var z = BK.saat(22), u = Math.min(w, h), k, x, y;
            // sky
            c.fillStyle = M.verlauf(c, 0, 0, 0, h * 0.52, [0, '#3fbcff', 0.6, '#9fe3ff', 1, '#e6f9ff']);
            c.fillRect(0, 0, w, h * 0.53);
            // sun with soft rays
            var sx = w * 0.14, sy = h * 0.16, sr = u * 0.075;
            c.fillStyle = M.radial(c, sx, sy, sr * 0.5, sr * 4, [0, 'rgba(255,244,170,0.8)', 1, 'rgba(255,244,170,0)']);
            c.fillRect(0, 0, w, h * 0.53);
            c.save(); c.translate(sx, sy); c.fillStyle = 'rgba(255,226,92,0.55)';
            for (k = 0; k < 12; k++) {
                c.rotate(Math.PI / 6);
                c.beginPath(); c.moveTo(sr * 1.15, -sr * 0.16); c.lineTo(sr * 1.75, 0); c.lineTo(sr * 1.15, sr * 0.16); c.closePath(); c.fill();
            }
            c.restore();
            M.kreis(c, sx, sy, sr); c.fillStyle = M.radial(c, sx - sr * 0.3, sy - sr * 0.3, sr * 0.1, sr, [0, '#fff6b0', 1, '#ffd43b']); c.fill();
            // clouds
            function wolke(x, y, r) {
                c.fillStyle = 'rgba(255,255,255,0.95)';
                M.kreis(c, x, y, r); c.fill(); M.kreis(c, x + r * 0.95, y + r * 0.25, r * 0.72); c.fill();
                M.kreis(c, x - r * 0.95, y + r * 0.3, r * 0.65); c.fill(); M.ellipse(c, x, y + r * 0.5, r * 1.8, r * 0.38, 0); c.fill();
                c.fillStyle = 'rgba(190,225,245,0.5)'; M.ellipse(c, x + r * 0.2, y + r * 0.7, r * 1.5, r * 0.18, 0); c.fill();
            }
            wolke(w * 0.38, h * 0.13, u * 0.045); wolke(w * 0.62, h * 0.08, u * 0.035); wolke(w * 0.86, h * 0.2, u * 0.05);
            // seagulls
            c.strokeStyle = '#4a5a78'; c.lineWidth = Math.max(1.5, u * 0.005); c.lineCap = 'round';
            for (k = 0; k < 4; k++) {
                x = w * (0.45 + z() * 0.35); y = h * (0.22 + z() * 0.12); var gr = u * (0.012 + z() * 0.01);
                c.beginPath(); c.moveTo(x - gr, y); c.quadraticCurveTo(x - gr * 0.5, y - gr * 0.7, x, y); c.quadraticCurveTo(x + gr * 0.5, y - gr * 0.7, x + gr, y); c.stroke();
            }
            // sea
            var hz = h * 0.52, ufer = h * 0.72;
            c.fillStyle = M.verlauf(c, 0, hz, 0, ufer, [0, '#1289c9', 0.35, '#1fb4dc', 1, '#6fe3ea']);
            c.fillRect(0, hz, w, ufer - hz + 2);
            // distant island with a tiny palm
            c.fillStyle = '#3aa86b'; M.ellipse(c, w * 0.74, hz, w * 0.07, h * 0.025, 0); c.fill();
            c.fillStyle = '#f5d78a'; M.ellipse(c, w * 0.74, hz + h * 0.004, w * 0.075, h * 0.008, 0); c.fill();
            c.strokeStyle = '#7a5230'; c.lineWidth = Math.max(1, u * 0.004);
            c.beginPath(); c.moveTo(w * 0.75, hz - h * 0.01); c.quadraticCurveTo(w * 0.752, hz - h * 0.03, w * 0.756, hz - h * 0.05); c.stroke();
            c.fillStyle = '#2f9e44';
            for (k = 0; k < 5; k++) { M.ellipse(c, w * 0.756 + Math.cos(k * 1.25) * u * 0.012, hz - h * 0.05 + Math.sin(k * 1.25) * u * 0.004, u * 0.014, u * 0.004, k * 1.25); c.fill(); }
            // sailboat
            var bx = w * 0.44, by = hz + h * 0.025, bs = u * 0.05;
            c.beginPath(); c.moveTo(bx - bs * 0.9, by); c.lineTo(bx + bs * 0.9, by); c.lineTo(bx + bs * 0.6, by + bs * 0.32); c.lineTo(bx - bs * 0.6, by + bs * 0.32); c.closePath();
            c.fillStyle = '#e8590c'; c.fill();
            c.beginPath(); c.moveTo(bx, by - bs * 1.4); c.lineTo(bx + bs * 0.8, by - bs * 0.1); c.lineTo(bx, by - bs * 0.1); c.closePath(); c.fillStyle = '#ffffff'; c.fill();
            c.beginPath(); c.moveTo(bx - bs * 0.08, by - bs * 1.15); c.lineTo(bx - bs * 0.7, by - bs * 0.1); c.lineTo(bx - bs * 0.08, by - bs * 0.1); c.closePath(); c.fillStyle = '#ff6b6b'; c.fill();
            // glitter on the water
            for (k = 0; k < 40; k++) {
                x = z() * w; y = hz + h * 0.01 + z() * (ufer - hz - h * 0.03);
                c.fillStyle = 'rgba(255,255,255,' + (0.35 + z() * 0.45) + ')';
                M.ellipse(c, x, y, u * (0.008 + z() * 0.016) * (0.5 + (y - hz) / (ufer - hz)), u * 0.0025, 0); c.fill();
            }
            // waves rolling in
            function welle(y0, amp, farbe, ph, dicke) {
                c.beginPath(); c.moveTo(0, h);
                for (x = 0; x <= w; x += w / 60) { c.lineTo(x, y0 + Math.sin(x / w * 18 + ph) * amp + Math.sin(x / w * 7 + ph) * amp * 0.6); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
                if (dicke) { c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = dicke; c.stroke(); }
            }
            welle(ufer - h * 0.01, h * 0.006, '#a7f0ef', 1, u * 0.008);
            // sand
            welle(ufer + h * 0.012, h * 0.008, '#e8b45a', 2.4, 0);                // wet sand
            welle(ufer + h * 0.035, h * 0.01, '#ffd98a', 0.7, 0);
            c.fillStyle = M.verlauf(c, 0, ufer + h * 0.05, 0, h, [0, '#ffd98a', 1, '#f0b95c']);
            c.fillRect(0, ufer + h * 0.06, w, h);
            c.fillStyle = 'rgba(200,140,60,0.25)';
            for (k = 0; k < 70; k++) { M.kreis(c, z() * w, ufer + h * 0.05 + z() * h * 0.25, u * (0.002 + z() * 0.003)); c.fill(); }
            // beach umbrella
            var ux = w * 0.3, uy = h * 0.66, ur = u * 0.11;
            c.strokeStyle = '#8a5a35'; c.lineWidth = u * 0.009;
            c.beginPath(); c.moveTo(ux, uy - ur * 0.05); c.lineTo(ux + ur * 0.15, uy + ur * 1.6); c.stroke();
            c.fillStyle = 'rgba(160,100,40,0.25)'; M.ellipse(c, ux + ur * 0.35, uy + ur * 1.62, ur * 0.9, ur * 0.12, 0); c.fill();
            for (k = 0; k < 6; k++) {
                var a0 = Math.PI + k * Math.PI / 6, a1 = a0 + Math.PI / 6;
                c.beginPath(); c.moveTo(ux, uy);
                c.arc(ux, uy + ur * 0.3, ur, a0, a1); c.closePath();
                c.fillStyle = k % 2 ? '#ffffff' : '#ff5c6c'; c.fill();
            }
            c.beginPath(); for (k = 0; k <= 6; k++) { var aa = Math.PI + k * Math.PI / 6; var qx = ux + Math.cos(aa) * ur, qy = uy + ur * 0.3 + Math.sin(aa) * ur; if (k) { c.quadraticCurveTo((qx + px0) / 2, (qy + py0) / 2 + ur * 0.12, qx, qy); } else { c.moveTo(qx, qy); } var px0 = qx, py0 = qy; }
            c.strokeStyle = 'rgba(150,40,50,0.5)'; c.lineWidth = u * 0.004; c.stroke();
            M.kreis(c, ux, uy - ur * 0.02, u * 0.008); c.fillStyle = '#ffd43b'; c.fill();
            // towel
            c.save(); c.translate(ux + ur * 0.6, uy + ur * 1.45); c.rotate(-0.08);
            M.rr(c, -ur * 0.6, -ur * 0.12, ur * 1.2, ur * 0.28, ur * 0.04); c.fillStyle = '#4dabf7'; c.fill();
            c.fillStyle = '#fff'; c.fillRect(-ur * 0.3, -ur * 0.12, ur * 0.12, ur * 0.28); c.fillRect(ur * 0.15, -ur * 0.12, ur * 0.12, ur * 0.28);
            c.restore();
            // sandcastle
            var cx2 = w * 0.7, cb = h * 0.8, cs = u * 0.07;
            c.fillStyle = 'rgba(160,100,40,0.25)'; M.ellipse(c, cx2, cb, cs * 2.1, cs * 0.25, 0); c.fill();
            function turm(x, top, bw) {
                var gz = M.verlauf(c, x - bw / 2, 0, x + bw / 2, 0, [0, '#ffe3a0', 1, '#e0a650']);
                c.fillStyle = gz; c.fillRect(x - bw / 2, top, bw, cb - top);
                for (var q = 0; q < 3; q++) { c.fillRect(x - bw / 2 + q * bw * 0.4, top - bw * 0.22, bw * 0.2, bw * 0.24); }
                c.fillStyle = '#a86a2a'; M.rr(c, x - bw * 0.12, top + bw * 0.35, bw * 0.24, bw * 0.32, [bw * 0.12, bw * 0.12, 0, 0]); c.fill();
            }
            turm(cx2 - cs * 1.25, cb - cs * 1.3, cs * 0.75);
            turm(cx2 + cs * 1.25, cb - cs * 1.3, cs * 0.75);
            c.fillStyle = M.verlauf(c, 0, cb - cs, 0, cb, [0, '#ffd98a', 1, '#e8ad55']); c.fillRect(cx2 - cs * 1.25, cb - cs * 0.95, cs * 2.5, cs * 0.95);
            turm(cx2, cb - cs * 2.0, cs * 0.95);
            c.fillStyle = '#a86a2a'; M.rr(c, cx2 - cs * 0.25, cb - cs * 0.55, cs * 0.5, cs * 0.55, [cs * 0.25, cs * 0.25, 0, 0]); c.fill();
            c.strokeStyle = '#7a5230'; c.lineWidth = u * 0.004;
            c.beginPath(); c.moveTo(cx2, cb - cs * 2.25); c.lineTo(cx2, cb - cs * 3.0); c.stroke();
            c.beginPath(); c.moveTo(cx2, cb - cs * 3.0); c.lineTo(cx2 + cs * 0.55, cb - cs * 2.85); c.lineTo(cx2, cb - cs * 2.68); c.closePath(); c.fillStyle = '#ff5c6c'; c.fill();
            // bucket next to the castle
            var kx = cx2 + cs * 2.4, ky = cb - cs * 0.05;
            c.beginPath(); c.moveTo(kx - cs * 0.35, ky - cs * 0.6); c.lineTo(kx + cs * 0.35, ky - cs * 0.6); c.lineTo(kx + cs * 0.27, ky); c.lineTo(kx - cs * 0.27, ky); c.closePath();
            c.fillStyle = '#ffd43b'; c.fill();
            c.strokeStyle = '#e67700'; c.lineWidth = u * 0.004; c.beginPath(); c.arc(kx, ky - cs * 0.6, cs * 0.33, Math.PI, 0); c.stroke();
            // shells and starfish on the sand
            var deko = [[0.08, 0.93], [0.47, 0.9], [0.57, 0.96], [0.88, 0.92], [0.22, 0.97], [0.95, 0.83], [0.5, 0.78]];
            for (k = 0; k < deko.length; k++) {
                x = w * deko[k][0]; y = h * deko[k][1];
                if (k % 2) { seesternPfad(c, x, y, u * 0.022, u * 0.01, z()); M.fs(c, k % 4 === 1 ? '#ff922b' : '#ff6b8a', u * 0.003, 'rgba(120,40,20,0.6)'); }
                else { muschel(c, x, y, u * 0.016, ['#ffe0ec', '#fff4e6', '#ffd8a8'][k % 3], u * 0.003); }
            }
            // palm trees (drawn last, they frame the picture)
            function palme(x0, y0, x1, y1, gr, spiegel) {
                var n = 24, i, links = [], rechts = [], mitte = [];
                for (i = 0; i <= n; i++) {
                    var t = i / n, px = x0 + (x1 - x0) * t + Math.sin(t * Math.PI) * gr * 0.45 * spiegel, py = y0 + (y1 - y0) * t;
                    var dk = gr * (0.095 - t * 0.04);
                    mitte.push([px, py, dk]); links.push([px - dk, py]); rechts.push([px + dk, py]);
                }
                c.beginPath(); c.moveTo(links[0][0], links[0][1]);
                for (i = 1; i <= n; i++) { c.lineTo(links[i][0], links[i][1]); }
                for (i = n; i >= 0; i--) { c.lineTo(rechts[i][0], rechts[i][1]); }
                c.closePath();
                c.fillStyle = M.verlauf(c, x0 - gr * 0.1, 0, x0 + gr * 0.1, 0, [0, '#c08a52', 1, '#8a5a2e']); c.fill();
                c.strokeStyle = '#74471f'; c.lineWidth = Math.max(1, gr * 0.014);
                for (i = 1; i < n; i += 2) {
                    var q = mitte[i];
                    c.beginPath(); c.moveTo(q[0] - q[2], q[1] - q[2] * 0.2); c.quadraticCurveTo(q[0], q[1] + q[2] * 0.5, q[0] + q[2], q[1] - q[2] * 0.2); c.stroke();
                }
                var bl = [[-2.7, 1.1], [-2.2, 1.25], [-1.6, 1.15], [-0.9, 1.1], [-0.35, 1.0], [0.25, 0.95], [-3.1, 0.9]];
                for (i = 0; i < bl.length; i++) {
                    var a = bl[i][0], len = gr * bl[i][1], tx = x1 + Math.cos(a) * len, ty = y1 + Math.sin(a) * len + len * 0.45;
                    var mx = x1 + Math.cos(a) * len * 0.5, my = y1 + Math.sin(a) * len * 0.5 - len * 0.18;
                    var nx = -Math.sin(a) * len * 0.22, ny = Math.cos(a) * len * 0.22;
                    c.beginPath(); c.moveTo(x1, y1);
                    c.quadraticCurveTo(mx - nx, my - ny, tx, ty);
                    c.quadraticCurveTo(mx + nx * 0.6, my + ny * 0.6, x1, y1);
                    c.fillStyle = i % 2 ? '#2fb344' : '#40c057'; c.fill();
                    c.strokeStyle = '#1e7b34'; c.lineWidth = Math.max(1, gr * 0.025);
                    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(mx, my, tx, ty); c.stroke();
                }
                c.fillStyle = '#7a4a22';
                M.kreis(c, x1 - gr * 0.07, y1 + gr * 0.07, gr * 0.08); c.fill(); M.kreis(c, x1 + gr * 0.08, y1 + gr * 0.08, gr * 0.08); c.fill(); M.kreis(c, x1, y1 + gr * 0.14, gr * 0.075); c.fill();
            }
            palme(w * 0.05, h * 0.98, w * 0.1, h * 0.38, u * 0.26, 1);
            palme(w * 0.97, h * 0.95, w * 0.92, h * 0.5, u * 0.2, -1);
        },

        atmo: { art: 'funke', farbe: '#fffbe0', menge: 12 },
        musik: { tempo: 122, grund: 62, skala: [0, 2, 4, 7, 9], saat: 21, klang: 'froh' },

        male: {
            // sand with a shell or a tiny starfish now and then
            erde: function (c, s, f, m, v) {
                BK.maler.erde(c, s, f, m, v);
                var z = BK.saat(v * 7717 + 41);
                if (z() < 0.35) {
                    var x = s * (0.3 + z() * 0.4), y = s * (0.42 + z() * 0.3);
                    if (z() < 0.5) { muschel(c, x, y, s * 0.075, z() < 0.5 ? '#ffd3e2' : '#fff4e6', s * 0.018); }
                    else { seesternPfad(c, x, y, s * 0.09, s * 0.04, z()); M.fs(c, '#ff8a5c', s * 0.018, '#a8401c'); }
                }
            },

            // wall of painted beach-hut planks
            mauer: function (c, s, f) {
                c.fillStyle = f.mauer2; c.fillRect(0, 0, s, s);
                var h = s / 3, g = s * 0.03;
                for (var r = 0; r < 3; r++) {
                    var y = r * h + g, farbe = r % 2 ? BK.ton(f.mauer, 0.12) : f.mauer;
                    M.rr(c, g, y, s - g * 2, h - g * 2, s * 0.05);
                    c.fillStyle = M.verlauf(c, 0, y, 0, y + h, [0, BK.ton(farbe, 0.22), 1, BK.ton(farbe, -0.08)]); c.fill();
                    c.strokeStyle = BK.ton(farbe, -0.22); c.lineWidth = s * 0.015;
                    c.beginPath(); c.moveTo(s * 0.12, y + h * 0.45); c.quadraticCurveTo(s * 0.4, y + h * 0.3, s * 0.62, y + h * 0.5); c.stroke();
                    c.fillStyle = 'rgba(255,255,255,0.3)'; c.fillRect(g + s * 0.04, y + s * 0.02, s - g * 2 - s * 0.08, s * 0.03);
                    c.fillStyle = '#e9ecef';
                    M.kreis(c, s * 0.12, y + h * 0.42, s * 0.025); c.fill(); M.kreis(c, s * 0.88, y + h * 0.42, s * 0.025); c.fill();
                }
                c.strokeStyle = BK.ton(f.mauer2, -0.35); c.lineWidth = s * 0.05; c.strokeRect(s * 0.025, s * 0.025, s * 0.95, s * 0.95);
            },

            // boulder: smooth beach pebble with a white band
            stein: function (c, s, f) {
                var cx = s / 2, cy = s * 0.54, rx = s * 0.43, ry = s * 0.39;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.93, rx * 0.8, s * 0.06, 0); c.fill();
                M.ellipse(c, cx, cy, rx, ry, -0.12);
                c.fillStyle = M.radial(c, cx - rx * 0.35, cy - ry * 0.45, s * 0.03, s * 0.55, [0, f.stein3, 0.45, f.stein, 1, f.stein2]);
                c.fill();
                c.save(); c.clip();
                c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = s * 0.08;
                c.beginPath(); c.moveTo(cx - rx * 1.1, cy + ry * 0.35); c.quadraticCurveTo(cx, cy - ry * 0.05, cx + rx * 1.1, cy - ry * 0.4); c.stroke();
                c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = s * 0.025;
                c.beginPath(); c.moveTo(cx - rx * 1.1, cy + ry * 0.62); c.quadraticCurveTo(cx, cy + ry * 0.25, cx + rx * 1.1, cy - ry * 0.12); c.stroke();
                c.fillStyle = BK.rgba(f.stein2, 0.45);
                M.kreis(c, cx + rx * 0.35, cy + ry * 0.45, s * 0.03); c.fill(); M.kreis(c, cx - rx * 0.5, cy + ry * 0.05, s * 0.022); c.fill();
                c.restore();
                M.ellipse(c, cx, cy, rx, ry, -0.12); c.lineWidth = s * 0.05; c.strokeStyle = L; c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, cx - rx * 0.4, cy - ry * 0.5, rx * 0.25, ry * 0.12, -0.6); c.fill();
            },

            // balloon: a striped beach ball that floats up
            ballon: function (c, s, f, t) {
                var b = Math.sin(t * 2) * s * 0.03, cx = s / 2, cy = s * 0.5 + b, r = s * 0.37, k;
                var px = cx - r * 0.25, py = cy - r * 0.35, farben = ['#ff5c5c', '#ffffff', '#ffd43b', '#ffffff', '#4dabf7', '#ffffff', '#51cf66', '#ffffff'];
                c.save(); M.kreis(c, cx, cy, r); c.clip();
                for (k = 0; k < farben.length; k++) {
                    var a0 = k * Math.PI * 2 / farben.length + 0.3;
                    c.beginPath(); c.moveTo(px, py); c.arc(px, py, s, a0, a0 + Math.PI * 2 / farben.length); c.closePath();
                    c.fillStyle = farben[k]; c.fill();
                }
                c.fillStyle = M.radial(c, cx - r * 0.3, cy - r * 0.4, r * 0.1, r * 1.1, [0, 'rgba(255,255,255,0)', 0.7, 'rgba(0,0,0,0)', 1, 'rgba(40,20,60,0.35)']);
                c.fillRect(0, 0, s, s);
                c.restore();
                M.kreis(c, px, py, r * 0.14); M.fs(c, '#ffffff', s * 0.025);
                M.kreis(c, cx, cy, r); c.lineWidth = s * 0.045; c.strokeStyle = L; c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.75)'; M.ellipse(c, cx - r * 0.45, cy - r * 0.55, r * 0.2, r * 0.1, -0.7); c.fill();
            },

            // exit: a striped beach hut, door locked or glowing open
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2, k;
                c.fillStyle = 'rgba(0,0,0,0.22)'; M.ellipse(c, cx, s * 0.96, s * 0.42, s * 0.04, 0); c.fill();
                // walls with red and white stripes
                M.rr(c, s * 0.12, s * 0.32, s * 0.76, s * 0.65, s * 0.03);
                c.fillStyle = '#ffffff'; c.fill();
                c.save(); c.clip();
                c.fillStyle = '#ff6b6b';
                for (k = 0; k < 4; k++) { c.fillRect(s * (0.12 + k * 0.2), s * 0.3, s * 0.1, s * 0.7); }
                c.fillStyle = 'rgba(80,30,40,0.18)'; c.fillRect(s * 0.12, s * 0.32, s * 0.76, s * 0.08);
                c.restore();
                M.rr(c, s * 0.12, s * 0.32, s * 0.76, s * 0.65, s * 0.03); c.lineWidth = s * 0.045; c.strokeStyle = L; c.stroke();
                // roof
                c.beginPath(); c.moveTo(s * 0.03, s * 0.38); c.lineTo(cx, s * 0.06); c.lineTo(s * 0.97, s * 0.38); c.closePath();
                M.fs(c, M.verlauf(c, 0, s * 0.06, 0, s * 0.38, [0, '#4dd4f0', 1, '#1c9fc7']), s * 0.045);
                c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = s * 0.025;
                c.beginPath(); c.moveTo(cx, s * 0.12); c.lineTo(s * 0.2, s * 0.33); c.moveTo(cx, s * 0.12); c.lineTo(s * 0.8, s * 0.33); c.stroke();
                // little flag on the top
                c.strokeStyle = L; c.lineWidth = s * 0.025; c.beginPath(); c.moveTo(cx, s * 0.07); c.lineTo(cx, -s * 0.1); c.stroke();
                var fw = Math.sin(t * 6) * s * 0.02;
                c.beginPath(); c.moveTo(cx, -s * 0.1); c.lineTo(cx + s * 0.18, -s * 0.06 + fw); c.lineTo(cx, -s * 0.01); c.closePath(); M.fs(c, '#ffd43b', s * 0.02);
                // door
                function tuerPfad() { M.rr(c, s * 0.32, s * 0.46, s * 0.36, s * 0.51, [s * 0.18, s * 0.18, 0, 0]); }
                if (offen < 1) {
                    tuerPfad(); M.fs(c, M.verlauf(c, 0, s * 0.46, 0, s, [0, '#c98a4b', 1, '#8a5a2b']), s * 0.04);
                    c.strokeStyle = 'rgba(70,40,20,0.45)'; c.lineWidth = s * 0.02;
                    c.beginPath(); c.moveTo(s * 0.44, s * 0.52); c.lineTo(s * 0.44, s * 0.96); c.moveTo(s * 0.56, s * 0.52); c.lineTo(s * 0.56, s * 0.96); c.stroke();
                    vorhaengeschloss(c, s, cx, s * 0.7 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) {
                    leuchten(c, s, f.portal, offen, t, tuerPfad, cx, s * 0.72);
                    c.globalAlpha = 1; tuerPfad(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                }
            },

            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1, k, sd;
                var bx = dir === 1 || dir === 3 ? 0 : 1, by = dir === 1 ? -1 : (dir === 3 ? 1 : 0);
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.32, s * 0.05, 0); c.fill();
                if (art === 'flitzer') {
                    // starfish: wobbles and spins a little
                    var hu = f.flitzer, dreh = Math.sin(t * 5) * 0.3, sq = 1 + Math.sin(t * 10) * 0.05;
                    c.save(); c.translate(cx, s * 0.54); c.scale(sq, 2 - sq);
                    seesternPfad(c, 0, 0, s * 0.44, s * 0.2, dreh);
                    M.fs(c, M.radial(c, -s * 0.1, -s * 0.12, s * 0.02, s * 0.45, [0, BK.hsl(hu, 100, 72), 1, BK.hsl(hu, 90, 48)]), s * 0.045);
                    c.fillStyle = BK.hsl(hu, 100, 85);
                    for (k = 0; k < 5; k++) {
                        var a = dreh - Math.PI / 2 + k * Math.PI * 2 / 5;
                        M.kreis(c, Math.cos(a) * s * 0.27, Math.sin(a) * s * 0.27, s * 0.025); c.fill();
                        M.kreis(c, Math.cos(a) * s * 0.17, Math.sin(a) * s * 0.17, s * 0.02); c.fill();
                    }
                    c.restore();
                    c.save(); c.translate(cx, s * 0.54);
                    for (k = -1; k <= 1; k += 2) {
                        M.kreis(c, k * s * 0.075, -s * 0.03, s * 0.06); M.fs(c, '#fff', s * 0.02);
                        c.fillStyle = L; M.kreis(c, k * s * 0.075 + bx * bl * s * 0.02, -s * 0.03 + by * s * 0.02, s * 0.03); c.fill();
                    }
                    c.strokeStyle = L; c.lineWidth = s * 0.025;
                    c.beginPath(); c.arc(0, s * 0.03, s * 0.05, 0.2, Math.PI - 0.2); c.stroke();
                    c.fillStyle = 'rgba(255,80,120,0.45)'; M.kreis(c, -s * 0.13, s * 0.04, s * 0.03); c.fill(); M.kreis(c, s * 0.13, s * 0.04, s * 0.03); c.fill();
                    c.restore();
                    return;
                }
                // crab: side-steps, snaps its claws
                var hk = f.kaefer, hop = Math.abs(Math.sin(t * 9)) * s * 0.03, auf = 0.25 + 0.25 * Math.sin(t * 7);
                c.save(); c.translate(cx, s * 0.6 - hop); c.scale(bl, 1);
                c.lineCap = 'round';
                for (sd = -1; sd <= 1; sd += 2) {
                    for (k = 0; k < 3; k++) {
                        var w = Math.sin(t * 16 + k * 1.3 + sd) * s * 0.035;
                        c.beginPath(); c.moveTo(sd * s * 0.18, s * (0.04 + k * 0.035));
                        c.lineTo(sd * s * (0.33 + k * 0.02), s * (0.02 + k * 0.03));
                        c.lineTo(sd * s * (0.38 + k * 0.03) + w, s * (0.24 + k * 0.02));
                        c.strokeStyle = L; c.lineWidth = s * 0.075; c.stroke();
                        c.strokeStyle = BK.hsl(hk, 80, 52); c.lineWidth = s * 0.035; c.stroke();
                    }
                    // arm + claw
                    c.beginPath(); c.moveTo(sd * s * 0.2, -s * 0.04); c.lineTo(sd * s * 0.32, -s * 0.16);
                    c.strokeStyle = L; c.lineWidth = s * 0.08; c.stroke(); c.strokeStyle = BK.hsl(hk, 85, 58); c.lineWidth = s * 0.04; c.stroke();
                    c.save(); c.translate(sd * s * 0.33, -s * 0.2);
                    M.ellipse(c, 0, s * 0.02, s * 0.1, s * 0.075, sd * 0.4);
                    M.fs(c, BK.hsl(hk, 90, 60), s * 0.035);
                    c.rotate(-sd * auf);
                    M.ellipse(c, sd * s * 0.04, -s * 0.06, s * 0.08, s * 0.045, sd * 0.3);
                    M.fs(c, BK.hsl(hk, 95, 66), s * 0.035);
                    c.restore();
                }
                // eye stalks
                c.strokeStyle = L; c.lineWidth = s * 0.035;
                c.beginPath(); c.moveTo(-s * 0.07, -s * 0.15); c.lineTo(-s * 0.09, -s * 0.3); c.moveTo(s * 0.07, -s * 0.15); c.lineTo(s * 0.09, -s * 0.3); c.stroke();
                // body
                M.ellipse(c, 0, 0, s * 0.27, s * 0.2, 0);
                M.fs(c, M.radial(c, -s * 0.08, -s * 0.1, s * 0.02, s * 0.32, [0, BK.hsl(hk, 100, 72), 1, BK.hsl(hk, 85, 46)]), s * 0.045);
                c.fillStyle = BK.hsl(hk, 100, 80);
                M.kreis(c, -s * 0.13, -s * 0.05, s * 0.025); c.fill(); M.kreis(c, s * 0.15, -s * 0.07, s * 0.02); c.fill(); M.kreis(c, s * 0.02, -s * 0.12, s * 0.02); c.fill();
                c.fillStyle = 'rgba(255,255,255,0.55)'; M.ellipse(c, -s * 0.09, -s * 0.12, s * 0.07, s * 0.03, -0.3); c.fill();
                for (k = -1; k <= 1; k += 2) {
                    M.kreis(c, k * s * 0.09, -s * 0.32, s * 0.065); M.fs(c, '#fff', s * 0.025);
                    c.fillStyle = L; M.kreis(c, k * s * 0.09 + bx * s * 0.022, -s * 0.32 + by * s * 0.022, s * 0.032); c.fill();
                }
                c.strokeStyle = L; c.lineWidth = s * 0.025;
                c.beginPath(); c.arc(0, s * 0.02, s * 0.06, 0.25, Math.PI - 0.25); c.stroke();
                c.restore();
            }
        }
    });
})();
