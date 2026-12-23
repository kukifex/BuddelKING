/* BuddelKING - theme "eis" (world 3): ice cave under an arctic sky with northern lights, icebergs and an igloo.
   Snow earth, frosty blue rock with snow caps, ice-brick walls, snow-capped boulders, snowball critter and penguin. */
(function () {
    var M = BK.m, L = BK.LINIE;

    function leuchten(c, s, hu, offen, t, pfad, cx, cy) {
        c.save(); c.globalAlpha = offen; pfad(); c.clip();
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.55, [0, '#ffffff', 0.25, BK.hsl(hu, 100, 80), 1, BK.hsl(hu + 30, 90, 50)]);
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
    // six-armed snowflake
    function flocke(c, x, y, r, farbe, lw) {
        c.save(); c.translate(x, y); c.strokeStyle = farbe; c.lineWidth = lw; c.lineCap = 'round';
        for (var k = 0; k < 6; k++) {
            c.rotate(Math.PI / 3);
            c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -r);
            c.moveTo(0, -r * 0.55); c.lineTo(-r * 0.25, -r * 0.78); c.moveTo(0, -r * 0.55); c.lineTo(r * 0.25, -r * 0.78);
            c.stroke();
        }
        c.restore();
    }

    BK.thema({
        id: 'eis',
        name: 'Eishöhle',
        farben: {
            rueck: '#1f3d66', rueck2: '#193356', schatten: 'rgba(6,14,40,',
            erde: '#b4d5f2', erde2: '#7299c6', erde3: '#eef8ff', kiesel: '#d3f4ff',
            kante: '#ffffff',
            fels: '#5a6a93', fels2: '#36436a', fels3: '#aab9dc',
            mauer: '#86d8f2', mauer2: '#2f86b3',
            stein: '#a097c4', stein2: '#5b5486', stein3: '#e2def5',
            kristall: 322, portal: 186, kaefer: 352, flitzer: 222, ballon: 8,
            staub: '#ffffff',
            ui: '#7ce0f5', ui2: '#1fa5c9'
        },

        // ------------------------------------------------------------ background: arctic night with northern lights
        szene: function (c, w, h) {
            var z = BK.saat(33), u = Math.min(w, h), k, x, y;
            var hz = h * 0.6;
            c.fillStyle = M.verlauf(c, 0, 0, 0, hz, [0, '#1b2766', 0.45, '#2c55a8', 0.8, '#5fa8e0', 1, '#bfe9ff']);
            c.fillRect(0, 0, w, hz + 2);
            // stars
            for (k = 0; k < 90; k++) {
                x = z() * w; y = z() * hz * 0.7; var a = 0.4 + z() * 0.6;
                if (z() < 0.15) { M.funkel(c, x, y, u * (0.008 + z() * 0.006), '#ffffff', a); }
                else { c.fillStyle = 'rgba(255,255,255,' + a + ')'; M.kreis(c, x, y, u * (0.0015 + z() * 0.002)); c.fill(); }
            }
            // northern lights: soft ribbons
            c.save(); c.globalCompositeOperation = 'lighter';
            function band(y0, amp, dick, farbe, ph, frq) {
                var schritt = Math.max(2, w / 160);
                for (x = 0; x <= w; x += schritt) {
                    var yy = y0 + Math.sin(x / w * frq + ph) * amp + Math.sin(x / w * frq * 2.3 + ph * 1.7) * amp * 0.35;
                    var hh = dick * (0.6 + 0.4 * Math.sin(x / w * 9 + ph * 3));
                    c.fillStyle = M.verlauf(c, 0, yy - hh, 0, yy + hh * 0.25, [0, 'rgba(0,0,0,0)', 0.7, farbe, 1, 'rgba(0,0,0,0)']);
                    c.fillRect(x, yy - hh, schritt + 1, hh * 1.25);
                }
            }
            band(h * 0.22, h * 0.05, h * 0.16, 'rgba(70,255,170,0.42)', 0.4, 5);
            band(h * 0.3, h * 0.04, h * 0.12, 'rgba(80,220,255,0.35)', 2.1, 4);
            band(h * 0.17, h * 0.035, h * 0.09, 'rgba(255,110,220,0.28)', 4.0, 6);
            c.restore();
            // moon
            var mx = w * 0.84, my = h * 0.13, mr = u * 0.055;
            c.fillStyle = M.radial(c, mx, my, mr, mr * 3.5, [0, 'rgba(230,245,255,0.45)', 1, 'rgba(230,245,255,0)']); c.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
            M.kreis(c, mx, my, mr); c.fillStyle = M.radial(c, mx - mr * 0.3, my - mr * 0.3, mr * 0.1, mr, [0, '#ffffff', 1, '#dfe9ff']); c.fill();
            c.fillStyle = 'rgba(160,180,220,0.35)';
            M.kreis(c, mx + mr * 0.3, my + mr * 0.2, mr * 0.22); c.fill(); M.kreis(c, mx - mr * 0.35, my + mr * 0.35, mr * 0.13); c.fill(); M.kreis(c, mx - mr * 0.1, my - mr * 0.4, mr * 0.1); c.fill();
            // far ice mountains
            function berge(y0, hoehe, n, hell, dunkel, saat) {
                var zz = BK.saat(saat), pts = [], i;
                for (i = 0; i <= n; i++) { pts.push([w * i / n + (zz() - 0.5) * w / n * 0.5, y0 - hoehe * (i % 2 ? 0.45 + zz() * 0.55 : zz() * 0.12)]); }
                c.beginPath(); c.moveTo(0, hz + 2);
                for (i = 0; i <= n; i++) { c.lineTo(pts[i][0], pts[i][1]); }
                c.lineTo(w, hz + 2); c.closePath(); c.fillStyle = hell; c.fill();
                c.fillStyle = dunkel;                        // shaded right faces
                for (i = 1; i <= n; i += 2) {
                    var p = pts[i], q = pts[Math.min(n, i + 1)];
                    c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.lineTo(q[0], hz + 2); c.lineTo(p[0] + (q[0] - p[0]) * 0.2, hz + 2); c.closePath(); c.fill();
                }
                c.fillStyle = 'rgba(255,255,255,0.9)';      // snow tips
                for (i = 1; i <= n; i += 2) {
                    var t0 = pts[i], l0 = pts[i - 1], r0 = pts[Math.min(n, i + 1)];
                    c.beginPath(); c.moveTo(t0[0], t0[1]);
                    c.lineTo(t0[0] + (r0[0] - t0[0]) * 0.28, t0[1] + (r0[1] - t0[1]) * 0.28);
                    c.lineTo(t0[0] + (r0[0] - t0[0]) * 0.12, t0[1] + (r0[1] - t0[1]) * 0.36);
                    c.lineTo(t0[0], t0[1] + (hz - t0[1]) * 0.22);
                    c.lineTo(t0[0] + (l0[0] - t0[0]) * 0.14, t0[1] + (l0[1] - t0[1]) * 0.34);
                    c.lineTo(t0[0] + (l0[0] - t0[0]) * 0.3, t0[1] + (l0[1] - t0[1]) * 0.3);
                    c.closePath(); c.fill();
                }
            }
            berge(hz, h * 0.22, 9, '#9cc4ea', '#7aa5d6', 5);
            berge(hz, h * 0.13, 13, '#c3e2fa', '#9ec5ea', 9);
            // icy sea with icebergs
            c.fillStyle = M.verlauf(c, 0, hz, 0, h * 0.7, [0, '#3d8fd1', 1, '#6cc3ea']); c.fillRect(0, hz, w, h * 0.16);
            for (k = 0; k < 30; k++) { c.fillStyle = 'rgba(255,255,255,' + (0.3 + z() * 0.4) + ')'; M.ellipse(c, z() * w, hz + h * 0.01 + z() * h * 0.08, u * (0.008 + z() * 0.012), u * 0.002, 0); c.fill(); }
            function eisberg(x0, bw, bh) {
                var y0 = hz + h * 0.06;
                c.fillStyle = 'rgba(40,110,180,0.35)'; M.ellipse(c, x0, y0 + bh * 0.08, bw * 0.6, bh * 0.08, 0); c.fill();
                c.beginPath(); c.moveTo(x0 - bw * 0.5, y0); c.lineTo(x0 - bw * 0.32, y0 - bh * 0.6); c.lineTo(x0 - bw * 0.1, y0 - bh * 0.75); c.lineTo(x0 + bw * 0.05, y0 - bh);
                c.lineTo(x0 + bw * 0.28, y0 - bh * 0.62); c.lineTo(x0 + bw * 0.5, y0 - bh * 0.4); c.lineTo(x0 + bw * 0.55, y0); c.closePath();
                c.fillStyle = '#f2fbff'; c.fill();
                c.beginPath(); c.moveTo(x0 + bw * 0.05, y0 - bh); c.lineTo(x0 + bw * 0.28, y0 - bh * 0.62); c.lineTo(x0 + bw * 0.5, y0 - bh * 0.4); c.lineTo(x0 + bw * 0.55, y0); c.lineTo(x0 + bw * 0.12, y0); c.closePath();
                c.fillStyle = '#a9d8f5'; c.fill();
            }
            eisberg(w * 0.5, u * 0.16, h * 0.09); eisberg(w * 0.22, u * 0.09, h * 0.05); eisberg(w * 0.78, u * 0.11, h * 0.06);
            // snowy ground with soft hills
            function huegel(y0, amp, farbe, ph) {
                c.beginPath(); c.moveTo(0, h);
                for (x = 0; x <= w; x += w / 40) { c.lineTo(x, y0 + Math.sin(x / w * 5 + ph) * amp + Math.sin(x / w * 11 + ph * 2) * amp * 0.3); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
            }
            huegel(h * 0.72, h * 0.02, '#d6ecfb', 1);
            huegel(h * 0.78, h * 0.018, '#eaf6ff', 3);
            c.fillStyle = M.verlauf(c, 0, h * 0.84, 0, h, [0, '#f4fbff', 1, '#cfe6f7']); c.fillRect(0, h * 0.84, w, h * 0.16);
            huegel(h * 0.84, h * 0.012, '#f4fbff', 5);
            // snowy fir trees on the left
            function tanne(x0, y0, th) {
                c.fillStyle = '#6d4c3d'; c.fillRect(x0 - th * 0.05, y0 - th * 0.12, th * 0.1, th * 0.14);
                for (var i = 0; i < 3; i++) {
                    var yy = y0 - th * 0.1 - i * th * 0.27, bw = th * (0.42 - i * 0.1);
                    c.beginPath(); c.moveTo(x0 - bw, yy); c.lineTo(x0, yy - th * 0.42); c.lineTo(x0 + bw, yy); c.closePath();
                    c.fillStyle = i % 2 ? '#2f8f6b' : '#287a5c'; c.fill();
                    c.beginPath(); c.moveTo(x0 - bw * 0.45, yy - th * 0.2); c.lineTo(x0, yy - th * 0.42); c.lineTo(x0 + bw * 0.45, yy - th * 0.2);
                    c.quadraticCurveTo(x0, yy - th * 0.14, x0 - bw * 0.45, yy - th * 0.2); c.fillStyle = '#ffffff'; c.fill();
                }
            }
            tanne(w * 0.05, h * 0.8, u * 0.2); tanne(w * 0.13, h * 0.76, u * 0.14); tanne(w * 0.93, h * 0.79, u * 0.17);
            // igloo
            var ix = w * 0.68, iy = h * 0.81, ir = u * 0.085;
            c.fillStyle = 'rgba(90,140,200,0.25)'; M.ellipse(c, ix, iy, ir * 1.35, ir * 0.18, 0); c.fill();
            c.beginPath(); c.arc(ix, iy, ir, Math.PI, 0); c.closePath();
            c.fillStyle = M.radial(c, ix - ir * 0.4, iy - ir * 0.6, ir * 0.1, ir * 1.2, [0, '#ffffff', 1, '#bcdcf3']); c.fill();
            c.save(); c.clip(); c.strokeStyle = 'rgba(110,160,210,0.6)'; c.lineWidth = Math.max(1, u * 0.003);
            for (k = 1; k < 4; k++) { c.beginPath(); c.moveTo(ix - ir, iy - ir * k * 0.25); c.lineTo(ix + ir, iy - ir * k * 0.25); c.stroke(); }
            for (k = 0; k < 4; k++) {
                for (var j = -3; j <= 3; j++) { var bx = ix + j * ir * 0.3 + (k % 2) * ir * 0.15; c.beginPath(); c.moveTo(bx, iy - ir * k * 0.25); c.lineTo(bx, iy - ir * (k + 1) * 0.25); c.stroke(); }
            }
            c.restore();
            c.beginPath(); c.moveTo(ix + ir * 0.55, iy); c.lineTo(ix + ir * 0.55, iy - ir * 0.32); c.arc(ix + ir * 0.85, iy - ir * 0.32, ir * 0.3, Math.PI, 0); c.lineTo(ix + ir * 1.15, iy); c.closePath();
            c.fillStyle = '#e4f3fd'; c.fill();
            c.beginPath(); c.moveTo(ix + ir * 0.68, iy); c.lineTo(ix + ir * 0.68, iy - ir * 0.28); c.arc(ix + ir * 0.85, iy - ir * 0.28, ir * 0.17, Math.PI, 0); c.lineTo(ix + ir * 1.02, iy); c.closePath();
            c.fillStyle = '#2b4f86'; c.fill();
            // snowman
            var sx = w * 0.32, sy = h * 0.83, sr = u * 0.035;
            c.fillStyle = 'rgba(90,140,200,0.25)'; M.ellipse(c, sx, sy + sr * 0.9, sr * 1.4, sr * 0.25, 0); c.fill();
            var kugeln = [[0, 0, 1], [0, -1.55, 0.72], [0, -2.65, 0.52]];
            for (k = 0; k < 3; k++) {
                M.kreis(c, sx, sy + kugeln[k][1] * sr, kugeln[k][2] * sr);
                c.fillStyle = M.radial(c, sx - sr * 0.3, sy + kugeln[k][1] * sr - sr * 0.3, sr * 0.05, sr * kugeln[k][2], [0, '#ffffff', 1, '#cfe4f5']); c.fill();
            }
            c.fillStyle = '#2a1838'; M.kreis(c, sx - sr * 0.18, sy - sr * 2.75, sr * 0.07); c.fill(); M.kreis(c, sx + sr * 0.18, sy - sr * 2.75, sr * 0.07); c.fill();
            c.beginPath(); c.moveTo(sx, sy - sr * 2.62); c.lineTo(sx + sr * 0.5, sy - sr * 2.55); c.lineTo(sx, sy - sr * 2.5); c.closePath(); c.fillStyle = '#ff922b'; c.fill();
            c.fillStyle = '#ff4d6d'; c.fillRect(sx - sr * 0.55, sy - sr * 2.25, sr * 1.1, sr * 0.2); c.fillRect(sx + sr * 0.2, sy - sr * 2.15, sr * 0.2, sr * 0.6);
            c.fillStyle = '#2a1838'; M.kreis(c, sx, sy - sr * 1.6, sr * 0.07); c.fill(); M.kreis(c, sx, sy - sr * 1.3, sr * 0.07); c.fill();
            // sparkles on the snow
            for (k = 0; k < 18; k++) { M.funkel(c, z() * w, h * (0.74 + z() * 0.24), u * (0.004 + z() * 0.005), '#ffffff', 0.9); }
            // icicles hanging from the cave roof
            x = -u * 0.02;
            c.fillStyle = M.verlauf(c, 0, 0, 0, h * 0.16, [0, '#e8f8ff', 1, '#9fd8f5']);
            c.beginPath(); c.moveTo(0, 0);
            while (x < w) {
                var bw2 = u * (0.025 + z() * 0.03), len = h * (0.03 + z() * (z() < 0.3 ? 0.12 : 0.05));
                c.lineTo(x, h * 0.012); c.lineTo(x + bw2 / 2, h * 0.012 + len); c.lineTo(x + bw2, h * 0.012);
                x += bw2;
            }
            c.lineTo(w, 0); c.closePath(); c.fill();
            c.fillStyle = '#f4fcff'; c.fillRect(0, 0, w, h * 0.016);
        },

        atmo: { art: 'schnee', farbe: '#ffffff', menge: 30 },
        musik: { tempo: 96, grund: 67, skala: [0, 2, 4, 7, 9], saat: 33, klang: 'weich' },

        male: {
            // frosty rock with a snow cap on top
            fels: function (c, s, f, m, v) {
                BK.maler.fels(c, s, f, m, v);
                var z = BK.saat(v * 3301 + 9);
                if (!(m & 1)) { BK.maler.grasKante(c, s, { kante: '#f2fbff' }, m, z); }
                if (z() < 0.5) { M.funkel(c, s * (0.25 + z() * 0.5), s * (0.35 + z() * 0.45), s * 0.06, '#e8f8ff', 0.85); }
            },

            // translucent ice bricks with shine streaks
            mauer: function (c, s, f) {
                BK.maler.mauer(c, s, f);
                c.save(); c.beginPath(); c.rect(0, 0, s, s); c.clip();
                c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = s * 0.06;
                c.beginPath(); c.moveTo(s * 0.05, s * 0.55); c.lineTo(s * 0.55, s * 0.05); c.stroke();
                c.lineWidth = s * 0.03; c.beginPath(); c.moveTo(s * 0.4, s * 0.95); c.lineTo(s * 0.95, s * 0.4); c.stroke();
                c.restore();
                M.funkel(c, s * 0.72, s * 0.24, s * 0.07, '#ffffff', 0.9);
            },

            // boulder with a snow cap
            stein: function (c, s, f, v) {
                BK.maler.stein(c, s, f, v);
                var cx = s / 2, cy = s * 0.53;
                c.save(); M.ellipse(c, cx, cy, s * 0.4, s * 0.38, 0); c.clip();
                c.beginPath(); c.moveTo(0, 0); c.lineTo(s, 0); c.lineTo(s, s * 0.3);
                for (var k = 6; k >= 0; k--) { c.lineTo(s * k / 6, s * (0.3 + (k % 2 ? 0.07 : 0) + Math.sin(k * 1.7) * 0.02)); }
                c.closePath();
                c.fillStyle = M.verlauf(c, 0, s * 0.1, 0, s * 0.38, [0, '#ffffff', 1, '#d6ecfa']); c.fill();
                c.strokeStyle = 'rgba(90,130,190,0.7)'; c.lineWidth = s * 0.025; c.stroke();
                c.restore();
                c.fillStyle = 'rgba(255,255,255,0.9)'; M.ellipse(c, cx - s * 0.16, s * 0.2, s * 0.08, s * 0.035, -0.4); c.fill();
            },

            // exit: an ice gate of blocks, frosted door with a snowflake
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2, k;
                c.fillStyle = 'rgba(0,0,0,0.22)'; M.ellipse(c, cx, s * 0.96, s * 0.42, s * 0.04, 0); c.fill();
                M.rr(c, s * 0.05, s * 0.06, s * 0.9, s * 0.92, [s * 0.45, s * 0.45, s * 0.05, s * 0.05]);
                M.fs(c, M.verlauf(c, 0, 0, s, s, [0, '#e6f8ff', 1, '#79c4ea']), s * 0.05);
                // block seams of the arch
                c.strokeStyle = 'rgba(40,110,170,0.55)'; c.lineWidth = s * 0.025;
                for (k = 0; k < 7; k++) {
                    var a = Math.PI + k * Math.PI / 6;
                    c.beginPath(); c.moveTo(cx + Math.cos(a) * s * 0.32, s * 0.5 + Math.sin(a) * s * 0.32); c.lineTo(cx + Math.cos(a) * s * 0.45, s * 0.5 + Math.sin(a) * s * 0.44); c.stroke();
                }
                c.beginPath(); c.moveTo(s * 0.05, s * 0.74); c.lineTo(s * 0.18, s * 0.74); c.moveTo(s * 0.82, s * 0.74); c.lineTo(s * 0.95, s * 0.74); c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, s * 0.25, s * 0.22, s * 0.08, s * 0.03, -0.8); c.fill();
                function tuerPfad() { M.rr(c, s * 0.19, s * 0.2, s * 0.62, s * 0.78, [s * 0.31, s * 0.31, 0, 0]); }
                if (offen < 1) {
                    tuerPfad(); M.fs(c, M.verlauf(c, 0, s * 0.2, 0, s, [0, '#c5ecfd', 1, '#5aa9d8']), s * 0.04);
                    flocke(c, cx, s * 0.44, s * 0.16, 'rgba(255,255,255,0.9)', s * 0.035);
                    c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = s * 0.03;
                    c.beginPath(); c.moveTo(s * 0.27, s * 0.62); c.lineTo(s * 0.4, s * 0.5); c.stroke();
                    vorhaengeschloss(c, s, cx, s * 0.76 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) {
                    leuchten(c, s, f.portal, offen, t, tuerPfad, cx, s * 0.62);
                    c.globalAlpha = 1; tuerPfad(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                }
                // icicles on the arch
                c.fillStyle = '#e8f8ff'; c.strokeStyle = L; c.lineWidth = s * 0.025;
                var zap = [[0.3, 0.12, 0.1], [0.46, 0.08, 0.14], [0.62, 0.1, 0.09]];
                for (k = 0; k < zap.length; k++) {
                    var zx = s * zap[k][0], zy = s * zap[k][1];
                    c.beginPath(); c.moveTo(zx - s * 0.035, zy); c.lineTo(zx, zy + s * zap[k][2]); c.lineTo(zx + s * 0.035, zy); c.closePath(); c.fill(); c.stroke();
                }
            },

            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1, k;
                var bx = dir === 1 || dir === 3 ? 0 : 1, by = dir === 1 ? -1 : (dir === 3 ? 1 : 0);
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.3, s * 0.05, 0); c.fill();
                if (art === 'flitzer') {
                    // penguin blob: waddles, flaps its flippers
                    var hu = f.flitzer, wa = Math.sin(t * 10) * 0.12, fl = Math.sin(t * 14) * 0.35;
                    c.save(); c.translate(cx, s * 0.9); c.rotate(wa); c.translate(0, -s * 0.36); c.scale(bl, 1);
                    // feet
                    for (k = -1; k <= 1; k += 2) {
                        M.ellipse(c, k * s * 0.1 + s * 0.04, s * 0.33 + (k * Math.sin(t * 10) > 0 ? -s * 0.02 : 0), s * 0.09, s * 0.045, 0); M.fs(c, '#ff922b', s * 0.03);
                    }
                    // flippers
                    for (k = -1; k <= 1; k += 2) {
                        c.save(); c.translate(k * s * 0.24, -s * 0.02); c.rotate(k * (0.5 + fl));
                        M.ellipse(c, 0, s * 0.1, s * 0.06, s * 0.14, 0); M.fs(c, BK.hsl(hu, 45, 30), s * 0.035);
                        c.restore();
                    }
                    M.ellipse(c, 0, 0, s * 0.27, s * 0.34, 0);
                    M.fs(c, M.radial(c, -s * 0.08, -s * 0.15, s * 0.02, s * 0.4, [0, BK.hsl(hu, 50, 50), 1, BK.hsl(hu, 50, 24)]), s * 0.045);
                    M.ellipse(c, s * 0.04, s * 0.07, s * 0.17, s * 0.24, 0); c.fillStyle = '#f8fbff'; c.fill();
                    c.fillStyle = 'rgba(255,255,255,0.4)'; M.ellipse(c, -s * 0.1, -s * 0.22, s * 0.07, s * 0.03, -0.5); c.fill();
                    for (k = -1; k <= 1; k += 2) {
                        M.kreis(c, s * 0.06 + k * s * 0.08, -s * 0.13, s * 0.06); M.fs(c, '#fff', s * 0.02);
                        c.fillStyle = L; M.kreis(c, s * 0.06 + k * s * 0.08 + bx * s * 0.02, -s * 0.13 + by * s * 0.02, s * 0.03); c.fill();
                    }
                    c.beginPath(); c.moveTo(s * 0.02, -s * 0.06); c.lineTo(s * 0.2, -s * 0.03); c.lineTo(s * 0.04, s * 0.01); c.closePath(); M.fs(c, '#ffa94d', s * 0.025);
                    c.fillStyle = 'rgba(255,120,150,0.5)'; M.kreis(c, -s * 0.08, -s * 0.02, s * 0.035); c.fill(); M.kreis(c, s * 0.2, -s * 0.06, s * 0.03); c.fill();
                    c.restore();
                    return;
                }
                // snowball critter with a bobble hat: bounces along
                var hop = Math.abs(Math.sin(t * 7)) * s * 0.08, sq = 1 + (hop < s * 0.01 ? 0.06 : 0);
                c.save(); c.translate(cx, s * 0.56 - hop); c.scale(bl * sq, 1 / sq);
                // feet
                for (k = -1; k <= 1; k += 2) { M.ellipse(c, k * s * 0.12, s * 0.28, s * 0.08, s * 0.05, 0); M.fs(c, '#dbeaf7', s * 0.03); }
                // fuzzy ball
                c.beginPath();
                for (k = 0; k <= 16; k++) {
                    var a = k / 16 * Math.PI * 2, r = s * (0.3 + (k % 2 ? 0.025 : 0));
                    if (k) { c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } else { c.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
                }
                c.closePath();
                M.fs(c, M.radial(c, -s * 0.1, -s * 0.12, s * 0.02, s * 0.36, [0, '#ffffff', 0.7, '#e6f2fc', 1, '#a9c8e6']), s * 0.045);
                // hat
                c.beginPath(); c.moveTo(-s * 0.22, -s * 0.18); c.quadraticCurveTo(0, -s * 0.48, s * 0.22, -s * 0.18); c.closePath();
                M.fs(c, BK.hsl(f.kaefer, 85, 58), s * 0.035);
                M.rr(c, -s * 0.25, -s * 0.22, s * 0.5, s * 0.08, s * 0.04); M.fs(c, '#ffffff', s * 0.03);
                M.kreis(c, s * 0.02, -s * 0.38, s * 0.06); M.fs(c, '#ffffff', s * 0.03);
                // face
                for (k = -1; k <= 1; k += 2) {
                    M.kreis(c, s * 0.06 + k * s * 0.09, -s * 0.03, s * 0.065); M.fs(c, '#fff', s * 0.02);
                    c.fillStyle = L; M.kreis(c, s * 0.06 + k * s * 0.09 + bx * s * 0.022, -s * 0.03 + by * s * 0.022, s * 0.034); c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.05 + k * s * 0.09 + bx * s * 0.022, -s * 0.045 + by * s * 0.02, s * 0.012); c.fill();
                }
                c.fillStyle = 'rgba(255,110,150,0.55)'; M.kreis(c, -s * 0.1, s * 0.07, s * 0.04); c.fill(); M.kreis(c, s * 0.22, s * 0.07, s * 0.035); c.fill();
                c.strokeStyle = L; c.lineWidth = s * 0.025; c.beginPath(); c.arc(s * 0.06, s * 0.07, s * 0.05, 0.3, Math.PI - 0.3); c.stroke();
                c.restore();
            }
        }
    });
})();
