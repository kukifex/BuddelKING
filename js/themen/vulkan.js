/* BuddelKING - theme "vulkan" (world 8, Feuerberg): warm red-clay earth with an ash crust, dark basalt with glowing
   cracks, magma boulders, bubbling lava, a basalt cave door; lava snail and fire sprite as enemies. Friendly, not scary. */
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
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.5, [0, '#ffffff', 0.25, BK.hsl(f.portal, 100, 72), 1, BK.hsl(f.portal - 25, 95, 48)]);
        c.fillRect(0, 0, s, s);
        c.translate(cx, cy);
        for (var k = 0; k < 6; k++) {
            c.rotate(t * 1.6 + k);
            c.fillStyle = 'rgba(255,255,220,0.35)';
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.6, 0, 0.35); c.closePath(); c.fill();
        }
        c.restore();
        for (k = 0; k < 4; k++) {
            var a = t * 2 + k * 1.57, rr = s * (0.2 + 0.07 * Math.sin(t * 3 + k));
            M.funkel(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9, s * 0.07, '#fff6c0', 0.9 * offen);
        }
    }
    // glowing crack: a zigzag line, drawn twice (wide soft glow, thin hot core)
    function riss(c, s, pts) {
        c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
        c.beginPath(); c.moveTo(pts[0] * s, pts[1] * s);
        for (var i = 2; i < pts.length; i += 2) { c.lineTo(pts[i] * s, pts[i + 1] * s); }
        c.strokeStyle = 'rgba(255,120,30,0.45)'; c.lineWidth = s * 0.09; c.stroke();
        c.strokeStyle = '#ff8a1f'; c.lineWidth = s * 0.04; c.stroke();
        c.strokeStyle = '#ffe680'; c.lineWidth = s * 0.016; c.stroke();
        c.restore();
    }

    BK.thema({
        id: 'vulkan',
        name: 'Feuerberg',
        farben: {
            rueck: '#3d1a24', rueck2: '#30131c',
            erde: '#c46f4c', erde2: '#83402c', erde3: '#eba277', kiesel: '#4c4258',
            kante: '#5d4c5c', kanteBlume: '#ffb02e',
            fels: '#4f4862', fels2: '#2f2a3e', fels3: '#7f77a0',
            mauer: '#b3553a', mauer2: '#5c2418',
            stein: '#6e6274', stein2: '#3a3044', stein3: '#b0a4bc',
            kristall: 182, portal: 42, kaefer: 22, flitzer: 45, ballon: 205,
            staub: '#a8969c',
            ui: '#ff7a3c', ui2: '#c2410c'
        },

        szene: function (c, w, h) {
            var z = BK.saat(808), u = Math.min(w, h), k, x, y;
            // evening sky
            c.fillStyle = M.verlauf(c, 0, 0, 0, h * 0.7, [0, '#3a2a70', 0.35, '#7d3f92', 0.7, '#ff7a72', 1, '#ffc27a']);
            c.fillRect(0, 0, w, h);
            for (k = 0; k < 40; k++) {
                x = z() * w; y = z() * h * 0.3;
                if (k % 6 === 0) { M.funkel(c, x, y, u * 0.012, '#fff6d8', 0.8); } else { M.kreis(c, x, y, u * 0.0025 + z() * u * 0.002); c.fillStyle = 'rgba(255,240,220,0.75)'; c.fill(); }
            }
            // low sun glow
            var sx = w * 0.15, sy = h * 0.5, sr = u * 0.08;
            c.fillStyle = M.radial(c, sx, sy, sr * 0.4, sr * 4, [0, 'rgba(255,220,140,0.75)', 1, 'rgba(255,200,120,0)']);
            c.fillRect(0, 0, w, h);
            M.kreis(c, sx, sy, sr); c.fillStyle = '#ffd98a'; c.fill();
            // far mountains
            function kette(y0, amp, farbe, ph, n) {
                c.beginPath(); c.moveTo(0, h);
                for (var xi = 0; xi <= 60; xi++) { x = w * xi / 60; c.lineTo(x, h * y0 - Math.abs(Math.sin(x / w * n + ph)) * h * amp); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
            }
            kette(0.6, 0.12, '#8a4a8e', 0.5, 4);
            // small volcano far left
            function berg(cx, base, bw, top, kw, farbe1, farbe2) {
                c.beginPath(); c.moveTo(cx - bw / 2, base);
                c.quadraticCurveTo(cx - bw * 0.2, base - (base - top) * 0.55, cx - kw / 2, top);
                c.lineTo(cx + kw / 2, top);
                c.quadraticCurveTo(cx + bw * 0.2, base - (base - top) * 0.55, cx + bw / 2, base);
                c.closePath(); c.fillStyle = M.verlauf(c, 0, top, 0, base, [0, farbe1, 1, farbe2]); c.fill();
            }
            berg(w * 0.12, h * 0.66, w * 0.34, h * 0.4, w * 0.05, '#7a3f62', '#5e2e52');
            M.ellipse(c, w * 0.12, h * 0.4, w * 0.025, h * 0.01, 0); c.fillStyle = '#ffb347'; c.fill();
            // smoke puffs
            function puff(x, y, r, farbe) {
                c.fillStyle = farbe;
                M.kreis(c, x, y, r); c.fill(); M.kreis(c, x + r * 0.8, y + r * 0.3, r * 0.7); c.fill(); M.kreis(c, x - r * 0.8, y + r * 0.3, r * 0.65); c.fill();
                c.fillStyle = 'rgba(255,255,255,0.25)'; M.kreis(c, x - r * 0.3, y - r * 0.3, r * 0.4); c.fill();
            }
            puff(w * 0.13, h * 0.33, u * 0.03, 'rgba(240,190,220,0.7)');
            // the friendly volcano
            var vx = w * 0.62, vb = h * 0.7, vt = h * 0.26, vkw = w * 0.13;
            puff(vx - w * 0.03, vt - h * 0.06, u * 0.06, 'rgba(255,200,225,0.85)');
            puff(vx + w * 0.05, vt - h * 0.13, u * 0.07, 'rgba(245,190,230,0.8)');
            puff(vx - w * 0.01, vt - h * 0.22, u * 0.055, 'rgba(235,185,235,0.7)');
            c.fillStyle = M.radial(c, vx, vt, 0, u * 0.25, [0, 'rgba(255,180,80,0.7)', 1, 'rgba(255,140,60,0)']);
            c.fillRect(0, 0, w, h);
            berg(vx, vb, w * 0.78, vt, vkw, '#c2646a', '#6a3050');
            // light from the sun on the left flank, shade on the right, rock layers and bumps
            c.save(); c.clip();
            c.fillStyle = M.verlauf(c, vx - w * 0.39, 0, vx + w * 0.39, 0, [0, 'rgba(255,200,160,0.35)', 0.45, 'rgba(255,200,160,0.08)', 0.55, 'rgba(40,10,40,0.1)', 1, 'rgba(40,10,40,0.4)']);
            c.fillRect(0, 0, w, h);
            c.strokeStyle = 'rgba(255,220,200,0.12)'; c.lineWidth = u * 0.012;
            for (k = 1; k < 5; k++) { y = vt + (vb - vt) * k / 5; c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(vx, y + h * 0.03, w, y); c.stroke(); }
            for (k = 0; k < 16; k++) {
                x = vx + (z() - 0.5) * w * 0.6; y = vt + (vb - vt) * (0.25 + z() * 0.7);
                M.ellipse(c, x, y, u * (0.012 + z() * 0.012), u * 0.008, 0); c.fillStyle = 'rgba(60,20,50,0.3)'; c.fill();
                M.ellipse(c, x - u * 0.004, y - u * 0.004, u * 0.008, u * 0.004, 0); c.fillStyle = 'rgba(255,210,200,0.25)'; c.fill();
            }
            c.restore();
            // crater with lava
            M.ellipse(c, vx, vt, vkw * 0.5, h * 0.018, 0); c.fillStyle = '#ffcf5a'; c.fill();
            M.ellipse(c, vx, vt + h * 0.004, vkw * 0.4, h * 0.01, 0); c.fillStyle = '#fff2a8'; c.fill();
            // lava rivers down the slopes
            function strom(pts, breit) {
                c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
                c.beginPath(); c.moveTo(pts[0] * w, pts[1] * h);
                for (var i = 2; i < pts.length; i += 4) { c.quadraticCurveTo(pts[i] * w, pts[i + 1] * h, pts[i + 2] * w, pts[i + 3] * h); }
                c.strokeStyle = 'rgba(255,140,40,0.35)'; c.lineWidth = breit * 2.4; c.stroke();
                c.strokeStyle = '#ff8a1f'; c.lineWidth = breit; c.stroke();
                c.strokeStyle = '#ffd45a'; c.lineWidth = breit * 0.4; c.stroke();
                c.restore();
            }
            strom([0.585, 0.27, 0.56, 0.36, 0.53, 0.42, 0.5, 0.5, 0.45, 0.58], u * 0.022);
            strom([0.66, 0.27, 0.69, 0.36, 0.72, 0.44, 0.75, 0.52, 0.8, 0.6], u * 0.02);
            // happy face on the volcano
            var fy = h * 0.47;
            c.strokeStyle = 'rgba(42,24,56,0.85)'; c.lineWidth = u * 0.009; c.lineCap = 'round';
            c.beginPath(); c.arc(vx - w * 0.035, fy, u * 0.018, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
            c.beginPath(); c.arc(vx + w * 0.035, fy, u * 0.018, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
            c.beginPath(); c.arc(vx, fy + h * 0.02, u * 0.03, 0.25, Math.PI - 0.25); c.stroke();
            c.fillStyle = 'rgba(255,120,140,0.55)';
            M.ellipse(c, vx - w * 0.06, fy + h * 0.025, u * 0.02, u * 0.012, 0); c.fill();
            M.ellipse(c, vx + w * 0.06, fy + h * 0.025, u * 0.02, u * 0.012, 0); c.fill();
            // sparks above the crater
            for (k = 0; k < 14; k++) {
                x = vx + (z() - 0.5) * w * 0.16; y = vt - z() * h * 0.16;
                M.funkel(c, x, y, u * (0.006 + z() * 0.008), k % 2 ? '#ffe066' : '#ff922b', 0.9);
            }
            // mid hills and a glowing lava river
            kette(0.74, 0.05, '#5a2a48', 2, 3);
            c.save(); c.beginPath();
            for (var xi = 0; xi <= 40; xi++) { x = w * xi / 40; y = h * 0.765 + Math.sin(x / w * 9) * h * 0.008; if (x === 0) { c.moveTo(x, y); } else { c.lineTo(x, y); } }
            for (var xj = 40; xj >= 0; xj--) { x = w * xj / 40; c.lineTo(x, h * 0.79 + Math.sin(x / w * 9 + 1) * h * 0.006); }
            c.closePath(); c.shadowColor = 'rgba(255,140,40,0.9)'; c.shadowBlur = u * 0.03;
            c.fillStyle = M.verlauf(c, 0, h * 0.765, 0, h * 0.79, [0, '#ffe066', 0.5, '#ff922b', 1, '#f0503c']); c.fill();
            c.restore();
            // dark basalt ground with glowing cracks
            c.fillStyle = M.verlauf(c, 0, h * 0.79, 0, h, [0, '#43233f', 1, '#28142a']);
            c.fillRect(0, h * 0.79, w, h * 0.21);
            for (k = 0; k < 9; k++) {
                x = z() * w; y = h * (0.83 + z() * 0.14);
                c.beginPath(); c.moveTo(x, y); c.lineTo(x + u * 0.03, y + u * 0.01); c.lineTo(x + u * 0.05, y - u * 0.008); c.lineTo(x + u * 0.08, y + u * 0.004);
                c.strokeStyle = 'rgba(255,130,40,0.5)'; c.lineWidth = u * 0.008; c.stroke();
                c.strokeStyle = '#ffb347'; c.lineWidth = u * 0.003; c.stroke();
            }
            // fire flowers along the rim
            for (k = 0; k < 10; k++) {
                x = w * (0.04 + k * 0.1 + z() * 0.04); y = h * 0.8;
                c.strokeStyle = '#2b5a3a'; c.lineWidth = u * 0.004; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h * 0.025); c.stroke();
                for (var b = 0; b < 5; b++) { var a = b * Math.PI * 2 / 5; M.kreis(c, x + Math.cos(a) * u * 0.008, y - h * 0.03 + Math.sin(a) * u * 0.008, u * 0.007); c.fillStyle = '#ff7a2a'; c.fill(); }
                M.kreis(c, x, y - h * 0.03, u * 0.006); c.fillStyle = '#ffe066'; c.fill();
            }
        },

        atmo: { art: 'glut', farbe: '#ffa94d', menge: 18 },
        musik: { tempo: 112, grund: 57, skala: [0, 3, 5, 7, 10], saat: 11, klang: 'froh' },

        male: {
            // basalt with glowing cracks
            fels: function (c, s, f, m, v) {
                BK.maler.fels(c, s, f, m, v);
                c.save(); c.beginPath(); c.rect(s * 0.06, s * 0.06, s * 0.88, s * 0.88); c.clip();
                if (v === 0) { riss(c, s, [0.1, 0.48, 0.3, 0.55, 0.45, 0.46, 0.62, 0.54]); }
                else if (v === 2) { riss(c, s, [0.4, 0.92, 0.5, 0.72, 0.68, 0.66, 0.9, 0.72]); }
                c.restore();
            },
            // magma boulder: dark rock with a few glowing cracks
            stein: function (c, s, f, v) {
                BK.maler.stein(c, s, f, v);
                c.save(); M.kreis(c, s / 2, s * 0.53, s * 0.38); c.clip();
                riss(c, s, [0.25, 0.4, 0.38, 0.5, 0.33, 0.66]);
                riss(c, s, [0.58, 0.72, 0.66, 0.6, 0.8, 0.58]);
                c.restore();
            },
            // bubbling lava with floating dark crust plates
            lava: function (c, s, t, x, y) {
                c.fillStyle = M.verlauf(c, 0, 0, 0, s, [0, '#ffe066', 0.3, '#ff9a1f', 0.75, '#f0503c', 1, '#c2255c']);
                c.fillRect(0, 0, s, s);
                // swirls of hot light
                c.save(); c.globalAlpha = 0.5; c.strokeStyle = '#fff3a0'; c.lineWidth = s * 0.05; c.lineCap = 'round';
                for (var k = 0; k < 2; k++) {
                    var yy = s * (0.4 + k * 0.3), ph = t * 1.5 + x * 1.3 + k * 2;
                    c.beginPath(); c.moveTo(s * 0.05, yy);
                    c.bezierCurveTo(s * 0.3, yy + Math.sin(ph) * s * 0.08, s * 0.6, yy - Math.sin(ph) * s * 0.08, s * 0.95, yy);
                    c.stroke();
                }
                c.restore();
                // crust plates drift slowly sideways
                var dx = ((t * 0.08 + x * 0.37) % 1) * s;
                c.save(); c.beginPath(); c.rect(0, 0, s, s); c.clip();
                for (k = -1; k < 1; k++) {
                    var px = dx + k * s, py = s * (0.55 + ((x + y) % 2) * 0.12);
                    c.beginPath(); c.moveTo(px + s * 0.1, py); c.lineTo(px + s * 0.32, py - s * 0.08); c.lineTo(px + s * 0.5, py + s * 0.02); c.lineTo(px + s * 0.38, py + s * 0.14); c.lineTo(px + s * 0.16, py + s * 0.12); c.closePath();
                    c.fillStyle = 'rgba(110,40,50,0.75)'; c.fill(); c.strokeStyle = 'rgba(255,220,120,0.8)'; c.lineWidth = s * 0.02; c.stroke();
                }
                c.restore();
                // bubbles that pop
                for (k = 0; k < 3; k++) {
                    var ph2 = (t * 0.7 + k * 0.33 + (x * 0.37 + y * 0.71) % 1) % 1, bx = s * (0.2 + k * 0.3), by = s * (0.85 - ph2 * 0.65);
                    M.kreis(c, bx, by, s * 0.075 * Math.sin(ph2 * Math.PI));
                    c.fillStyle = 'rgba(255,245,170,0.75)'; c.fill();
                    c.strokeStyle = 'rgba(255,120,40,0.8)'; c.lineWidth = s * 0.015; c.stroke();
                }
                // bright wavy surface
                c.beginPath(); c.moveTo(0, s * 0.14);
                for (var i = 0; i <= 8; i++) { c.lineTo(s * i / 8, s * (0.11 + 0.05 * Math.sin(t * 3 + i + x))); }
                c.lineTo(s, 0); c.lineTo(0, 0); c.closePath();
                c.fillStyle = 'rgba(255,255,210,0.8)'; c.fill();
            },
            // basalt cave door with glowing runes
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2, gl = 0.5 + 0.5 * Math.sin(t * 3);
                M.rr(c, s * 0.04, s * 0.06, s * 0.92, s * 0.92, [s * 0.46, s * 0.46, s * 0.06, s * 0.06]);
                M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, '#6a5f86', 1, '#2f2a3e']), s * 0.05);
                // rough stone bumps on the arch
                c.fillStyle = 'rgba(255,255,255,0.14)';
                for (var k = 0; k < 7; k++) { var a = Math.PI + (k + 0.5) * Math.PI / 7; M.kreis(c, cx + Math.cos(a) * s * 0.39, s * 0.5 + Math.sin(a) * s * 0.39, s * 0.04); c.fill(); }
                // glowing runes on both sides
                c.save(); c.shadowColor = '#ff922b'; c.shadowBlur = s * 0.12 * (0.5 + gl * 0.5);
                c.strokeStyle = BK.hsl(35, 100, 60 + gl * 15); c.lineWidth = s * 0.03; c.lineCap = 'round';
                c.beginPath(); c.moveTo(s * 0.11, s * 0.62); c.lineTo(s * 0.11, s * 0.82); c.moveTo(s * 0.07, s * 0.7); c.lineTo(s * 0.15, s * 0.7);
                c.moveTo(s * 0.89, s * 0.6); c.lineTo(s * 0.85, s * 0.7); c.lineTo(s * 0.93, s * 0.74); c.lineTo(s * 0.89, s * 0.84);
                c.stroke(); c.restore();
                function loch() { M.rr(c, s * 0.19, s * 0.22, s * 0.62, s * 0.76, [s * 0.31, s * 0.31, 0, 0]); }
                if (offen < 1) {
                    loch(); c.fillStyle = '#857a90'; c.fill();
                    c.save(); c.clip();
                    c.strokeStyle = '#5a5068'; c.lineWidth = s * 0.03;
                    c.beginPath(); c.moveTo(s * 0.19, s * 0.48); c.lineTo(s * 0.81, s * 0.46); c.moveTo(s * 0.19, s * 0.76); c.lineTo(s * 0.81, s * 0.78); c.moveTo(s * 0.5, s * 0.47); c.lineTo(s * 0.5, s * 0.77); c.stroke();
                    c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(s * 0.19, s * 0.22, s * 0.62, s * 0.05);
                    c.restore();
                    loch(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                    schloss(c, s, cx, s * 0.62 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) { strudel(c, s, f, offen, t, loch, s * 0.6); }
            },
            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.3, s * 0.05, 0); c.fill();
                c.save();
                if (art === 'flitzer') {
                    // fire sprite: a flickering flame with a happy face
                    var by = s * 0.55 + Math.sin(t * 4) * s * 0.04, fl = Math.sin(t * 13) * 0.06, fl2 = Math.sin(t * 17 + 1) * 0.05;
                    c.translate(cx, by); c.scale(bl, 1);
                    c.save(); c.shadowColor = 'rgba(255,150,40,0.9)'; c.shadowBlur = s * 0.2;
                    c.beginPath();
                    c.moveTo(0, s * 0.3);
                    c.bezierCurveTo(-s * 0.34, s * 0.3, -s * 0.36, -s * 0.02, -s * 0.2, -s * 0.16);
                    c.quadraticCurveTo(-s * 0.18, -s * 0.3, -s * (0.1 + fl), -s * 0.38);
                    c.quadraticCurveTo(-s * 0.03, -s * 0.22, s * 0.02, -s * 0.2);
                    c.quadraticCurveTo(s * 0.06, -s * 0.36, s * (0.02 + fl2), -s * 0.5);
                    c.quadraticCurveTo(s * 0.26, -s * 0.32, s * 0.24, -s * 0.12);
                    c.bezierCurveTo(s * 0.38, s * 0.0, s * 0.34, s * 0.3, 0, s * 0.3);
                    c.closePath();
                    c.fillStyle = M.verlauf(c, 0, -s * 0.5, 0, s * 0.3, [0, '#ffd43b', 0.5, '#ff8a1f', 1, '#f03e3e']);
                    c.fill(); c.restore();
                    c.lineWidth = s * 0.04; c.strokeStyle = L; c.lineJoin = 'round'; c.stroke();
                    M.ellipse(c, 0, s * 0.1, s * 0.17, s * 0.15, 0); c.fillStyle = '#fff3a0'; c.fill();
                    // face
                    c.fillStyle = '#fff'; c.strokeStyle = L; c.lineWidth = s * 0.025;
                    M.kreis(c, s * 0.0, s * 0.02, s * 0.06); c.fill(); c.stroke();
                    M.kreis(c, s * 0.14, s * 0.02, s * 0.055); c.fill(); c.stroke();
                    c.fillStyle = L; M.kreis(c, s * 0.02, s * 0.03, s * 0.03); c.fill(); M.kreis(c, s * 0.155, s * 0.03, s * 0.028); c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.03, s * 0.015, s * 0.01); c.fill(); M.kreis(c, s * 0.165, s * 0.015, s * 0.01); c.fill();
                    c.beginPath(); c.arc(s * 0.08, s * 0.12, s * 0.045, 0.2, Math.PI - 0.2); c.strokeStyle = L; c.lineWidth = s * 0.025; c.stroke();
                    c.fillStyle = 'rgba(255,80,80,0.6)'; M.kreis(c, -s * 0.07, s * 0.11, s * 0.03); c.fill(); M.kreis(c, s * 0.22, s * 0.11, s * 0.028); c.fill();
                } else {
                    // lava snail: soft yellow body, glowing spiral shell, eye stalks
                    var st = Math.sin(t * 5) * 0.04;
                    c.translate(cx, s * 0.62); c.scale(bl, 1);
                    c.beginPath();
                    c.moveTo(-s * 0.4, s * 0.24);
                    c.quadraticCurveTo(-s * 0.4, s * 0.12, -s * 0.2, s * 0.12);
                    c.lineTo(s * 0.22, s * 0.08);
                    c.quadraticCurveTo(s * (0.38 + st), -s * 0.02, s * (0.4 + st), s * 0.1);
                    c.quadraticCurveTo(s * (0.44 + st), s * 0.26, s * 0.2, s * 0.26);
                    c.closePath();
                    M.fs(c, M.verlauf(c, 0, 0, 0, s * 0.26, [0, '#ffd07a', 1, '#f59f3a']), s * 0.04);
                    // eye stalks
                    c.strokeStyle = L; c.lineWidth = s * 0.03;
                    c.beginPath(); c.moveTo(s * 0.3, s * 0.05); c.lineTo(s * 0.28, -s * 0.12); c.moveTo(s * 0.38, s * 0.06); c.lineTo(s * 0.42, -s * 0.1); c.stroke();
                    c.strokeStyle = '#ffd07a'; c.lineWidth = s * 0.015; c.stroke();
                    c.fillStyle = '#fff'; c.strokeStyle = L; c.lineWidth = s * 0.025;
                    M.kreis(c, s * 0.28, -s * 0.14, s * 0.05); c.fill(); c.stroke();
                    M.kreis(c, s * 0.43, -s * 0.12, s * 0.05); c.fill(); c.stroke();
                    c.fillStyle = L; M.kreis(c, s * 0.29, -s * 0.135, s * 0.025); c.fill(); M.kreis(c, s * 0.44, -s * 0.115, s * 0.025); c.fill();
                    c.beginPath(); c.arc(s * 0.37, s * 0.13, s * 0.035, 0.2, Math.PI - 0.2); c.strokeStyle = L; c.lineWidth = s * 0.02; c.stroke();
                    // shell
                    c.save(); c.shadowColor = 'rgba(255,120,30,0.8)'; c.shadowBlur = s * 0.15;
                    M.kreis(c, -s * 0.08, -s * 0.06, s * 0.24);
                    c.fillStyle = M.radial(c, -s * 0.15, -s * 0.15, s * 0.02, s * 0.3, [0, '#ff9e6b', 0.6, '#e8533a', 1, '#a8283c']); c.fill();
                    c.restore();
                    M.kreis(c, -s * 0.08, -s * 0.06, s * 0.24); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                    c.beginPath();
                    for (var a = 0; a < Math.PI * 4.2; a += 0.25) { var q = s * 0.2 * (1 - a / (Math.PI * 4.6)); var px = -s * 0.08 + Math.cos(-a) * q, py = -s * 0.06 + Math.sin(-a) * q; if (a === 0) { c.moveTo(px, py); } else { c.lineTo(px, py); } }
                    c.strokeStyle = '#ffd45a'; c.lineWidth = s * 0.03; c.stroke();
                    c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, -s * 0.17, -s * 0.2, s * 0.07, s * 0.035, -0.6); c.fill();
                }
                c.restore();
            }
        }
    });
})();
