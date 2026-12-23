/* BuddelKING - theme "wueste" (world 5): desert at sunset with pyramids, dunes, cacti and a camel.
   Orange sand earth, limestone block rock, red bricks with abstract golden signs, scarab and mummy blob. */
(function () {
    var M = BK.m, L = BK.LINIE;

    function leuchten(c, s, hu, offen, t, pfad, cx, cy) {
        c.save(); c.globalAlpha = offen; pfad(); c.clip();
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.55, [0, '#ffffff', 0.25, BK.hsl(hu, 100, 72), 1, BK.hsl(hu - 20, 90, 45)]);
        c.fillRect(0, 0, s, s);
        c.translate(cx, cy);
        for (var k = 0; k < 6; k++) {
            c.rotate(t * 1.6 + k); c.fillStyle = 'rgba(255,255,255,0.35)';
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.7, 0, 0.35); c.closePath(); c.fill();
        }
        c.restore();
        for (k = 0; k < 4; k++) {
            var a = t * 2 + k * 1.57, rr = s * (0.17 + 0.05 * Math.sin(t * 3 + k));
            M.funkel(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9, s * 0.07, '#fff', 0.9 * offen);
        }
    }
    function vorhaengeschloss(c, s, cx, ly) {
        c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a';
        c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
        M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
        c.fillStyle = L; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
    }
    // abstract carved signs (no real script): 0 sun, 1 waves, 2 triangle, 3 eye-drop, 4 zigzag, 5 bird-v
    function zeichen(c, art, x, y, r, farbe, lw) {
        c.strokeStyle = farbe; c.fillStyle = farbe; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
        c.beginPath();
        if (art === 0) { M.kreis(c, x, y, r * 0.7); c.stroke(); M.kreis(c, x, y, r * 0.2); c.fill(); return; }
        if (art === 1) { for (var k = 0; k < 2; k++) { var yy = y - r * 0.3 + k * r * 0.6; c.moveTo(x - r, yy); c.quadraticCurveTo(x - r * 0.5, yy - r * 0.4, x, yy); c.quadraticCurveTo(x + r * 0.5, yy + r * 0.4, x + r, yy); } }
        else if (art === 2) { c.moveTo(x, y - r * 0.75); c.lineTo(x + r * 0.8, y + r * 0.6); c.lineTo(x - r * 0.8, y + r * 0.6); c.closePath(); }
        else if (art === 3) { M.ellipse(c, x, y, r * 0.85, r * 0.45, 0); c.stroke(); c.beginPath(); M.kreis(c, x, y, r * 0.22); c.fill(); return; }
        else if (art === 4) { c.moveTo(x - r, y + r * 0.4); c.lineTo(x - r * 0.5, y - r * 0.4); c.lineTo(x, y + r * 0.4); c.lineTo(x + r * 0.5, y - r * 0.4); c.lineTo(x + r, y + r * 0.4); }
        else { c.moveTo(x - r * 0.8, y - r * 0.4); c.quadraticCurveTo(x - r * 0.3, y - r * 0.4, x, y + r * 0.3); c.quadraticCurveTo(x + r * 0.3, y - r * 0.4, x + r * 0.8, y - r * 0.4); }
        c.stroke();
    }

    BK.thema({
        id: 'wueste',
        name: 'Wüstenpyramide',
        farben: {
            rueck: '#5a3325', rueck2: '#4b2a1e', schatten: 'rgba(40,12,5,',
            erde: '#eda24f', erde2: '#b8652a', erde3: '#ffd394', kiesel: '#f7e0bd',
            kante: '#ffe2a8',
            fels: '#d9c7a2', fels2: '#8f7b58', fels3: '#fbf2dc',
            mauer: '#bd4f39', mauer2: '#6b2618',
            stein: '#8b97ae', stein2: '#4e5970', stein3: '#d9e0ec',
            kristall: 172, portal: 46, kaefer: 200, flitzer: 40, ballon: 330,
            staub: '#ffe2a8',
            ui: '#ff9f43', ui2: '#e8590c'
        },

        // ------------------------------------------------------------ background: pyramids at sunset
        szene: function (c, w, h) {
            var z = BK.saat(55), u = Math.min(w, h), k, x, y;
            var hz = h * 0.62;
            c.fillStyle = M.verlauf(c, 0, 0, 0, hz, [0, '#4b3b9a', 0.3, '#b04f9e', 0.55, '#f2717a', 0.8, '#ffa54f', 1, '#ffd770']);
            c.fillRect(0, 0, w, h);
            for (k = 0; k < 40; k++) { c.fillStyle = 'rgba(255,255,255,' + (0.3 + z() * 0.5) + ')'; M.kreis(c, z() * w, z() * h * 0.22, u * (0.0015 + z() * 0.002)); c.fill(); }
            // setting sun
            var sx = w * 0.64, sy = h * 0.5, sr = u * 0.13;
            c.fillStyle = M.radial(c, sx, sy, sr * 0.6, sr * 3.5, [0, 'rgba(255,230,140,0.7)', 1, 'rgba(255,200,120,0)']); c.fillRect(0, 0, w, hz);
            M.kreis(c, sx, sy, sr); c.fillStyle = M.verlauf(c, 0, sy - sr, 0, sy + sr, [0, '#fff3a0', 1, '#ff9f43']); c.fill();
            c.fillStyle = 'rgba(255,140,90,0.55)';
            for (k = 0; k < 4; k++) { c.fillRect(sx - sr, sy + sr * (0.15 + k * 0.2), sr * 2, sr * (0.04 + k * 0.025)); }
            // long thin clouds
            c.fillStyle = 'rgba(255,190,200,0.55)';
            M.ellipse(c, w * 0.22, h * 0.2, w * 0.13, h * 0.012, 0); c.fill(); M.ellipse(c, w * 0.3, h * 0.24, w * 0.09, h * 0.009, 0); c.fill();
            M.ellipse(c, w * 0.82, h * 0.3, w * 0.12, h * 0.011, 0); c.fill(); M.ellipse(c, w * 0.48, h * 0.12, w * 0.08, h * 0.008, 0); c.fill();
            // far dunes
            function duene(y0, amp, farbe, ph, frq) {
                c.beginPath(); c.moveTo(0, h);
                for (x = 0; x <= w; x += w / 60) { c.lineTo(x, y0 + Math.sin(x / w * frq + ph) * amp + Math.sin(x / w * frq * 2.7 + ph) * amp * 0.25); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
            }
            duene(hz - h * 0.01, h * 0.015, '#d9824a', 1, 5);
            // pyramids
            function pyramide(px, base, ph, licht, schatten) {
                var top = base - ph, bw = ph * 1.25;
                c.beginPath(); c.moveTo(px - bw, base); c.lineTo(px, top); c.lineTo(px + bw * 0.25, base); c.closePath(); c.fillStyle = licht; c.fill();
                c.beginPath(); c.moveTo(px, top); c.lineTo(px + bw, base); c.lineTo(px + bw * 0.25, base); c.closePath(); c.fillStyle = schatten; c.fill();
                c.save();
                c.beginPath(); c.moveTo(px - bw, base); c.lineTo(px, top); c.lineTo(px + bw, base); c.closePath(); c.clip();
                c.strokeStyle = 'rgba(120,50,30,0.25)'; c.lineWidth = Math.max(1, ph * 0.012);
                for (var r = 1; r < 9; r++) { var yy = top + ph * r / 9; c.beginPath(); c.moveTo(px - bw, yy); c.lineTo(px + bw, yy); c.stroke(); }
                c.restore();
                c.beginPath(); c.moveTo(px, top); c.lineTo(px - bw * 0.1, top + ph * 0.08); c.lineTo(px + bw * 0.03, top + ph * 0.08); c.closePath(); c.fillStyle = '#ffe066'; c.fill();
                c.beginPath(); c.moveTo(px, top); c.lineTo(px + bw * 0.03, top + ph * 0.08); c.lineTo(px + bw * 0.1, top + ph * 0.08); c.closePath(); c.fillStyle = '#e8a700'; c.fill();
            }
            pyramide(w * 0.85, hz + h * 0.02, h * 0.18, '#f0a868', '#b8603e');
            pyramide(w * 0.5, hz + h * 0.03, h * 0.3, '#ffbe6e', '#c9683c');
            pyramide(w * 0.25, hz + h * 0.03, h * 0.2, '#f6b066', '#bd623d');
            // camel on a dune ridge
            duene(hz + h * 0.04, h * 0.018, '#eb9550', 3, 4);
            var kx = w * 0.72, ky = hz + h * 0.025, kr = u * 0.03;
            c.fillStyle = '#7a3e3a';
            M.ellipse(c, kx, ky - kr * 1.5, kr * 1.1, kr * 0.55, 0); c.fill();
            M.ellipse(c, kx - kr * 0.1, ky - kr * 2.0, kr * 0.5, kr * 0.45, 0); c.fill();
            c.lineWidth = kr * 0.22; c.strokeStyle = '#7a3e3a'; c.lineCap = 'round';
            c.beginPath(); c.moveTo(kx + kr * 0.9, ky - kr * 1.6); c.quadraticCurveTo(kx + kr * 1.6, ky - kr * 1.7, kx + kr * 1.6, ky - kr * 2.5); c.stroke();
            M.ellipse(c, kx + kr * 1.75, ky - kr * 2.55, kr * 0.35, kr * 0.2, 0.2); c.fill();
            for (k = 0; k < 4; k++) { c.beginPath(); c.moveTo(kx - kr * 0.7 + k * kr * 0.45, ky - kr * 1.3); c.lineTo(kx - kr * 0.75 + k * kr * 0.47, ky); c.stroke(); }
            // nearer dunes
            duene(h * 0.72, h * 0.02, '#f5ad5f', 0.4, 3.5);
            duene(h * 0.8, h * 0.018, '#ffc070', 2.2, 3);
            c.fillStyle = M.verlauf(c, 0, h * 0.85, 0, h, [0, '#ffc979', 1, '#f2a654']); c.fillRect(0, h * 0.86, w, h * 0.14);
            duene(h * 0.86, h * 0.01, '#ffc979', 4, 4);
            // sand ripples
            c.strokeStyle = 'rgba(190,110,50,0.3)'; c.lineWidth = Math.max(1, u * 0.003);
            for (k = 0; k < 16; k++) {
                x = z() * w; y = h * (0.75 + z() * 0.23); var lw = u * (0.04 + z() * 0.05);
                c.beginPath(); c.moveTo(x - lw, y); c.quadraticCurveTo(x, y - u * 0.008, x + lw, y); c.stroke();
            }
            // oasis: pond with a palm
            var ox = w * 0.36, oy = h * 0.8;
            c.fillStyle = '#5cc8e6'; M.ellipse(c, ox, oy, u * 0.09, u * 0.018, 0); c.fill();
            c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, ox - u * 0.03, oy - u * 0.004, u * 0.03, u * 0.004, 0); c.fill();
            c.fillStyle = '#5aa84a'; for (k = 0; k < 6; k++) { M.ellipse(c, ox - u * 0.1 + k * u * 0.04, oy + u * 0.012, u * 0.02, u * 0.01, 0); c.fill(); }
            c.strokeStyle = '#8a5a35'; c.lineWidth = u * 0.008;
            c.beginPath(); c.moveTo(ox + u * 0.06, oy); c.quadraticCurveTo(ox + u * 0.07, oy - u * 0.08, ox + u * 0.04, oy - u * 0.15); c.stroke();
            for (k = 0; k < 6; k++) {
                var a = -Math.PI + k * Math.PI / 5 - 0.1, fx = ox + u * 0.04, fy = oy - u * 0.15, ll = u * 0.07;
                c.beginPath(); c.moveTo(fx, fy); c.quadraticCurveTo(fx + Math.cos(a) * ll * 0.6, fy + Math.sin(a) * ll * 0.6 - ll * 0.25, fx + Math.cos(a) * ll, fy + Math.sin(a) * ll + ll * 0.3);
                c.lineWidth = u * 0.016; c.strokeStyle = k % 2 ? '#2f9e44' : '#40c057'; c.stroke();
            }
            // cacti
            function kaktus(cx0, by, kh) {
                var kw = kh * 0.18;
                c.fillStyle = 'rgba(150,80,30,0.3)'; M.ellipse(c, cx0, by, kw * 1.6, kw * 0.3, 0); c.fill();
                function arm(x0, y0, dx, hh) {
                    c.strokeStyle = '#3f9a4a'; c.lineWidth = kw * 0.75; c.lineCap = 'round';
                    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + dx, y0); c.lineTo(x0 + dx, y0 - hh); c.stroke();
                }
                arm(cx0, by - kh * 0.45, -kw * 1.2, kh * 0.25); arm(cx0, by - kh * 0.6, kw * 1.2, kh * 0.22);
                M.rr(c, cx0 - kw / 2, by - kh, kw, kh, kw / 2); c.fillStyle = M.verlauf(c, cx0 - kw / 2, 0, cx0 + kw / 2, 0, [0, '#5cc25f', 1, '#2f8a3e']); c.fill();
                c.strokeStyle = 'rgba(30,90,40,0.6)'; c.lineWidth = Math.max(1, kw * 0.08);
                c.beginPath(); c.moveTo(cx0, by - kh * 0.95); c.lineTo(cx0, by - kh * 0.05); c.stroke();
                bl(cx0, by - kh, kw * 0.35);
            }
            function bl(x0, y0, r) { c.fillStyle = '#ff6bb5'; for (var j = 0; j < 5; j++) { var aa = j * 1.256; M.kreis(c, x0 + Math.cos(aa) * r * 0.5, y0 + Math.sin(aa) * r * 0.5, r * 0.45); c.fill(); } c.fillStyle = '#ffe066'; M.kreis(c, x0, y0, r * 0.3); c.fill(); }
            kaktus(w * 0.1, h * 0.86, u * 0.26);
            kaktus(w * 0.9, h * 0.84, u * 0.2);
            kaktus(w * 0.6, h * 0.79, u * 0.1);
            // little stones
            c.fillStyle = '#c9885a';
            for (k = 0; k < 8; k++) { M.ellipse(c, z() * w, h * (0.82 + z() * 0.16), u * (0.006 + z() * 0.008), u * 0.004, 0); c.fill(); }
        },

        atmo: { art: 'pollen', farbe: '#ffe0a8', menge: 16 },
        musik: { tempo: 104, grund: 57, skala: [0, 1, 4, 7, 8], saat: 55, klang: 'weich' },

        male: {
            // limestone blocks
            fels: function (c, s, f, m, v) {
                var z = BK.saat(v * 911 + 3), r = s * 0.16, e = M.ecken(m, r), u = 0.6;
                M.rr(c, -((m & 8) ? u : 0), -((m & 1) ? u : 0), s + ((m & 8) ? u : 0) + ((m & 2) ? u : 0), s + ((m & 1) ? u : 0) + ((m & 4) ? u : 0), e);
                c.fillStyle = f.fels2; c.fill();
                c.save(); c.clip();
                var g = s * 0.035, off = (v % 2) ? s * 0.5 : s * 0.25;
                for (var row = 0; row < 2; row++) {
                    var y = row * s * 0.5 + g, bh = s * 0.5 - g * 2, o = row ? off - s * 0.5 : -off + s * 0.1;
                    for (var x = o - s; x < s; x += s * 0.75) {
                        var bw = s * 0.75 - g * 2;
                        M.rr(c, x + g, y, bw, bh, s * 0.05);
                        c.fillStyle = M.verlauf(c, 0, y, 0, y + bh, [0, f.fels3, 0.5, f.fels, 1, BK.ton(f.fels, -0.12)]); c.fill();
                        c.fillStyle = 'rgba(150,120,80,0.35)';
                        M.kreis(c, x + g + bw * (0.2 + z() * 0.6), y + bh * (0.3 + z() * 0.5), s * 0.02); c.fill();
                        M.kreis(c, x + g + bw * (0.2 + z() * 0.6), y + bh * (0.3 + z() * 0.5), s * 0.014); c.fill();
                    }
                }
                if (z() < 0.4) {
                    c.strokeStyle = BK.ton(f.fels2, -0.1); c.lineWidth = s * 0.02;
                    var cx0 = s * (0.2 + z() * 0.5); c.beginPath(); c.moveTo(cx0, s * 0.55); c.lineTo(cx0 + s * 0.06, s * 0.68); c.lineTo(cx0 + s * 0.02, s * 0.8); c.stroke();
                }
                if (!(m & 1)) { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, 0, s, s * 0.07); }
                c.restore();
                BK.maler.randLinie(c, s, m, e, BK.ton(f.fels2, -0.45), 0.09);
            },

            // red bricks with abstract golden signs
            mauer: function (c, s, f) {
                BK.maler.mauer(c, s, f);
                var gold = 'rgba(255,214,110,0.95)', lw = s * 0.025, r = s * 0.075;
                zeichen(c, 0, s * 0.25, s * 0.17, r, gold, lw);
                zeichen(c, 1, s * 0.75, s * 0.17, r, gold, lw);
                zeichen(c, 2, s * 0.5, s * 0.5, r, gold, lw);
                zeichen(c, 3, s * 0.25, s * 0.83, r, gold, lw);
                zeichen(c, 4, s * 0.75, s * 0.83, r, gold, lw);
            },

            // exit: temple gate of a pyramid with a winged sun
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2, k;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.96, s * 0.44, s * 0.04, 0); c.fill();
                // sloped gate (pylon)
                c.beginPath(); c.moveTo(s * 0.03, s * 0.98); c.lineTo(s * 0.12, s * 0.1); c.lineTo(s * 0.88, s * 0.1); c.lineTo(s * 0.97, s * 0.98); c.closePath();
                M.fs(c, M.verlauf(c, 0, 0, s, 0, [0, '#fbe3b0', 0.6, '#e8c483', 1, '#c79a58']), s * 0.045);
                c.strokeStyle = 'rgba(120,80,40,0.35)'; c.lineWidth = s * 0.02;
                for (k = 1; k < 4; k++) { var yy = s * (0.1 + k * 0.22); c.beginPath(); c.moveTo(s * 0.03 + s * 0.09 * (1 - (yy - s * 0.1) / (s * 0.88)), yy); c.lineTo(s * 0.2, yy); c.moveTo(s * 0.8, yy); c.lineTo(s * 0.97 - s * 0.09 * (1 - (yy - s * 0.1) / (s * 0.88)), yy); c.stroke(); }
                // top band with winged sun
                M.rr(c, s * 0.1, s * 0.06, s * 0.8, s * 0.13, s * 0.03); M.fs(c, '#3bb5c9', s * 0.035);
                c.fillStyle = '#ffd43b';
                c.beginPath(); c.moveTo(cx - s * 0.08, s * 0.12); c.quadraticCurveTo(cx - s * 0.22, s * 0.08, cx - s * 0.33, s * 0.1); c.quadraticCurveTo(cx - s * 0.22, s * 0.16, cx - s * 0.08, s * 0.15); c.closePath(); c.fill();
                c.beginPath(); c.moveTo(cx + s * 0.08, s * 0.12); c.quadraticCurveTo(cx + s * 0.22, s * 0.08, cx + s * 0.33, s * 0.1); c.quadraticCurveTo(cx + s * 0.22, s * 0.16, cx + s * 0.08, s * 0.15); c.closePath(); c.fill();
                M.kreis(c, cx, s * 0.125, s * 0.05); M.fs(c, '#ff922b', s * 0.02);
                function tuerPfad() { c.beginPath(); c.moveTo(s * 0.26, s * 0.98); c.lineTo(s * 0.3, s * 0.3); c.lineTo(s * 0.7, s * 0.3); c.lineTo(s * 0.74, s * 0.98); c.closePath(); }
                if (offen < 1) {
                    tuerPfad(); M.fs(c, M.verlauf(c, 0, s * 0.3, 0, s, [0, '#a8784a', 1, '#6d4a2a']), s * 0.04);
                    zeichen(c, 3, cx, s * 0.42, s * 0.08, 'rgba(255,214,110,0.9)', s * 0.025);
                    vorhaengeschloss(c, s, cx, s * 0.72 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) {
                    leuchten(c, s, f.portal, offen, t, tuerPfad, cx, s * 0.66);
                    c.globalAlpha = 1; tuerPfad(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                }
            },

            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1, k, sd;
                var bx = dir === 1 || dir === 3 ? 0 : 1, by = dir === 1 ? -1 : (dir === 3 ? 1 : 0);
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.3, s * 0.05, 0); c.fill();
                if (art === 'flitzer') {
                    // mummy blob: a wrapped round ghost-like fellow that floats and waves
                    var fl = Math.sin(t * 4) * s * 0.04, wk = Math.sin(t * 8) * 0.3;
                    c.save(); c.translate(cx, s * 0.52 + fl); c.scale(bl, 1);
                    // waving arms
                    for (sd = -1; sd <= 1; sd += 2) {
                        c.save(); c.translate(sd * s * 0.22, s * 0.02); c.rotate(sd * (0.9 + (sd > 0 ? wk : -wk)));
                        M.rr(c, -s * 0.05, -s * 0.02, s * 0.1, s * 0.2, s * 0.05); M.fs(c, '#efe2c2', s * 0.035);
                        c.restore();
                    }
                    // body: dome with a wavy hem
                    c.beginPath(); c.moveTo(-s * 0.26, s * 0.25); c.lineTo(-s * 0.26, -s * 0.05);
                    c.arc(0, -s * 0.05, s * 0.26, Math.PI, 0);
                    c.lineTo(s * 0.26, s * 0.25);
                    for (k = 0; k < 4; k++) { var x1 = s * 0.26 - (k + 1) * s * 0.13; c.quadraticCurveTo(x1 + s * 0.065, s * (0.33 + (k % 2 ? -0.02 : 0.03) + Math.sin(t * 6 + k) * 0.02), x1, s * 0.25); }
                    c.closePath();
                    M.fs(c, M.radial(c, -s * 0.08, -s * 0.15, s * 0.02, s * 0.38, [0, '#fffaf0', 1, '#d9c79f']), s * 0.045);
                    // bandage stripes
                    c.save(); c.clip();
                    c.strokeStyle = 'rgba(150,120,80,0.55)'; c.lineWidth = s * 0.022;
                    var str = [-0.24, -0.12, 0.12, 0.22];
                    for (k = 0; k < str.length; k++) { c.beginPath(); c.moveTo(-s * 0.3, s * (str[k] + 0.04)); c.lineTo(s * 0.3, s * (str[k] - 0.04 + (k % 2) * 0.06)); c.stroke(); }
                    c.restore();
                    // eye gap with big friendly eyes
                    M.rr(c, -s * 0.2, -s * 0.09, s * 0.42, s * 0.14, s * 0.07); c.fillStyle = '#5a3a3a'; c.fill();
                    for (k = -1; k <= 1; k += 2) {
                        M.kreis(c, s * 0.02 + k * s * 0.09, -s * 0.02, s * 0.055); c.fillStyle = '#fff'; c.fill();
                        c.fillStyle = L; M.kreis(c, s * 0.02 + k * s * 0.09 + bx * s * 0.018, -s * 0.02 + by * s * 0.018, s * 0.03); c.fill();
                    }
                    c.fillStyle = 'rgba(255,120,140,0.55)'; M.kreis(c, -s * 0.13, s * 0.09, s * 0.035); c.fill(); M.kreis(c, s * 0.17, s * 0.09, s * 0.035); c.fill();
                    c.strokeStyle = L; c.lineWidth = s * 0.025; c.beginPath(); c.arc(s * 0.02, s * 0.08, s * 0.045, 0.3, Math.PI - 0.3); c.stroke();
                    // loose bandage end
                    c.strokeStyle = '#efe2c2'; c.lineWidth = s * 0.05; c.lineCap = 'round';
                    c.beginPath(); c.moveTo(-s * 0.18, -s * 0.24); c.quadraticCurveTo(-s * 0.32, -s * 0.32 + wk * s * 0.05, -s * 0.4, -s * 0.24 - wk * s * 0.05); c.stroke();
                    c.restore();
                    return;
                }
                // scarab: shiny beetle rolling a little sand ball
                var hu = f.kaefer, rol = t * 6;
                c.save(); c.translate(cx, s * 0.6); c.scale(bl, 1);
                // the ball in front
                M.kreis(c, s * 0.36, s * 0.16, s * 0.11); M.fs(c, '#e0a060', s * 0.03);
                c.strokeStyle = 'rgba(140,80,30,0.7)'; c.lineWidth = s * 0.02;
                c.beginPath(); c.arc(s * 0.36, s * 0.16, s * 0.06, rol, rol + 2); c.stroke();
                // legs
                c.lineCap = 'round';
                for (k = -1; k <= 1; k++) {
                    var w = Math.sin(t * 15 + k * 2) * s * 0.04;
                    c.beginPath(); c.moveTo(k * s * 0.12, s * 0.08); c.lineTo(k * s * 0.17 + w, s * 0.3);
                    c.strokeStyle = L; c.lineWidth = s * 0.06; c.stroke(); c.strokeStyle = BK.hsl(hu, 50, 35); c.lineWidth = s * 0.028; c.stroke();
                }
                // head shield with little horns
                M.ellipse(c, s * 0.21, -s * 0.06, s * 0.12, s * 0.1, 0); M.fs(c, '#e8b84a', s * 0.04);
                c.strokeStyle = L; c.lineWidth = s * 0.03;
                c.beginPath(); c.moveTo(s * 0.27, -s * 0.13); c.lineTo(s * 0.33, -s * 0.24); c.moveTo(s * 0.2, -s * 0.15); c.lineTo(s * 0.22, -s * 0.27); c.stroke();
                // shiny wing covers
                M.ellipse(c, -s * 0.04, 0, s * 0.27, s * 0.22, 0);
                M.fs(c, M.radial(c, -s * 0.12, -s * 0.1, s * 0.02, s * 0.34, [0, BK.hsl(hu - 30, 90, 75), 0.5, BK.hsl(hu, 80, 50), 1, BK.hsl(hu + 30, 70, 30)]), s * 0.045);
                c.strokeStyle = BK.hsl(hu + 30, 70, 22); c.lineWidth = s * 0.025;
                c.beginPath(); c.moveTo(s * 0.12, -s * 0.12); c.quadraticCurveTo(-s * 0.04, -s * 0.02, -s * 0.28, s * 0.0); c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, -s * 0.1, -s * 0.13, s * 0.09, s * 0.035, -0.2); c.fill();
                c.fillStyle = '#ffd43b'; M.kreis(c, -s * 0.12, s * 0.08, s * 0.025); c.fill(); M.kreis(c, s * 0.02, s * 0.1, s * 0.02); c.fill();
                // eyes
                M.kreis(c, s * 0.25, -s * 0.07, s * 0.055); M.fs(c, '#fff', s * 0.02);
                c.fillStyle = L; M.kreis(c, s * 0.25 + bx * s * 0.02, -s * 0.07 + by * s * 0.02, s * 0.028); c.fill();
                c.restore();
            }
        }
    });
})();
