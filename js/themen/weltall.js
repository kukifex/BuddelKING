/* BuddelKING - theme "weltall" (world 9, Weltraum): moon-dust earth with craters, metal hull plates as rock, asteroids
   as boulders, a starry back wall, a round rocket hatch as exit; a little alien and a UFO blob as enemies. */
(function () {
    var M = BK.m, L = BK.LINIE;

    function schloss(c, s, cx, ly) {
        c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a'; c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
        M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
        c.fillStyle = L; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
    }

    BK.thema({
        id: 'weltall',
        name: 'Weltraum',
        farben: {
            rueck: '#1d1b48', rueck2: '#17153d',
            erde: '#aaa6cc', erde2: '#6c6898', erde3: '#dcdaf0',
            fels: '#7f8db4', fels2: '#4a5580', fels3: '#c2cde8',
            mauer: '#e07b4c',
            stein: '#a68a78', stein2: '#5e4a40', stein3: '#dcc6b4',
            kristall: 318, portal: 190, kaefer: 105, flitzer: 275, ballon: 48,
            staub: '#e2e0f4',
            ui: '#7b6cff', ui2: '#4c3fd1'
        },

        szene: function (c, w, h) {
            var z = BK.saat(909), u = Math.min(w, h), k, x, y;
            c.fillStyle = M.verlauf(c, 0, 0, 0, h, [0, '#110b38', 0.4, '#251863', 0.7, '#4a2483', 1, '#6a3093']);
            c.fillRect(0, 0, w, h);
            // nebula clouds
            function nebel(x, y, r, farbe) { c.fillStyle = M.radial(c, x, y, 0, r, [0, farbe + '0.45)', 0.5, farbe + '0.18)', 1, farbe + '0)']); c.fillRect(x - r, y - r, r * 2, r * 2); }
            nebel(w * 0.3, h * 0.3, u * 0.5, 'rgba(255,90,190,');
            nebel(w * 0.75, h * 0.25, u * 0.45, 'rgba(70,210,230,');
            nebel(w * 0.55, h * 0.55, u * 0.45, 'rgba(150,90,255,');
            nebel(w * 0.05, h * 0.6, u * 0.35, 'rgba(90,140,255,');
            // stars
            for (k = 0; k < 160; k++) {
                x = z() * w; y = z() * h * 0.8;
                M.kreis(c, x, y, u * (0.0015 + z() * 0.003)); c.fillStyle = 'rgba(255,255,255,' + (0.5 + z() * 0.5) + ')'; c.fill();
            }
            for (k = 0; k < 14; k++) { M.funkel(c, z() * w, z() * h * 0.7, u * (0.01 + z() * 0.012), k % 3 ? '#ffffff' : '#ffe9a8', 0.95); }
            // ringed planet
            var px = w * 0.2, py = h * 0.26, pr = u * 0.12;
            function ring(vorne) {
                c.save(); c.translate(px, py); c.rotate(-0.35);
                c.beginPath(); c.ellipse(0, 0, pr * 1.9, pr * 0.5, 0, vorne ? 0 : Math.PI, vorne ? Math.PI : Math.PI * 2);
                c.lineWidth = pr * 0.22; c.strokeStyle = 'rgba(255,214,150,0.9)'; c.stroke();
                c.lineWidth = pr * 0.07; c.strokeStyle = 'rgba(255,240,210,0.9)'; c.stroke();
                c.restore();
            }
            ring(false);
            M.kreis(c, px, py, pr);
            c.fillStyle = M.radial(c, px - pr * 0.4, py - pr * 0.4, pr * 0.1, pr * 1.2, [0, '#ffd8a8', 0.5, '#ff9f68', 1, '#c2456a']); c.fill();
            c.save(); M.kreis(c, px, py, pr); c.clip();
            c.fillStyle = 'rgba(255,255,255,0.18)';
            for (k = 0; k < 3; k++) { c.save(); c.translate(px, py); c.rotate(-0.35); c.fillRect(-pr, -pr * 0.55 + k * pr * 0.45, pr * 2, pr * 0.14); c.restore(); }
            c.restore();
            ring(true);
            // blue planet with craters
            var bx = w * 0.86, by = h * 0.17, br = u * 0.06;
            M.kreis(c, bx, by, br); c.fillStyle = M.radial(c, bx - br * 0.4, by - br * 0.4, br * 0.1, br * 1.2, [0, '#a5f3ff', 0.55, '#4dabf7', 1, '#3b4fc2']); c.fill();
            c.fillStyle = 'rgba(40,60,160,0.35)';
            M.kreis(c, bx + br * 0.3, by + br * 0.2, br * 0.22); c.fill(); M.kreis(c, bx - br * 0.35, by + br * 0.35, br * 0.13); c.fill(); M.kreis(c, bx + br * 0.05, by - br * 0.45, br * 0.12); c.fill();
            // small green planet
            var gx = w * 0.5, gy = h * 0.1, gr = u * 0.028;
            M.kreis(c, gx, gy, gr); c.fillStyle = M.radial(c, gx - gr * 0.4, gy - gr * 0.4, gr * 0.1, gr * 1.2, [0, '#d3f9d8', 0.5, '#69db7c', 1, '#2b8a3e']); c.fill();
            // shooting star
            c.save(); c.lineCap = 'round';
            c.strokeStyle = M.verlauf(c, w * 0.38, h * 0.32, w * 0.48, h * 0.24, [0, 'rgba(255,255,255,0)', 1, 'rgba(255,255,255,0.9)']);
            c.lineWidth = u * 0.006; c.beginPath(); c.moveTo(w * 0.38, h * 0.32); c.lineTo(w * 0.48, h * 0.24); c.stroke(); c.restore();
            M.funkel(c, w * 0.48, h * 0.24, u * 0.015, '#fff', 1);
            // friendly rocket flying up to the right
            var rx = w * 0.7, ry = h * 0.44, rs = u * 0.17;
            for (k = 1; k < 7; k++) { M.kreis(c, rx - k * rs * 0.28, ry + k * rs * 0.22, rs * (0.06 + k * 0.012)); c.fillStyle = 'rgba(255,255,255,' + (0.5 - k * 0.06) + ')'; c.fill(); }
            c.save(); c.translate(rx, ry); c.rotate(0.9); c.scale(rs, rs);
            var lw = 0.035;
            // flame
            c.beginPath(); c.moveTo(-0.1, 0.32); c.quadraticCurveTo(0, 0.75, 0.1, 0.32); c.closePath(); c.fillStyle = '#ff922b'; c.fill();
            c.beginPath(); c.moveTo(-0.055, 0.32); c.quadraticCurveTo(0, 0.58, 0.055, 0.32); c.closePath(); c.fillStyle = '#ffe066'; c.fill();
            // fins
            c.beginPath(); c.moveTo(-0.13, 0.05); c.lineTo(-0.26, 0.3); c.lineTo(-0.12, 0.28); c.closePath(); M.fs(c, '#ff5c6c', lw);
            c.beginPath(); c.moveTo(0.13, 0.05); c.lineTo(0.26, 0.3); c.lineTo(0.12, 0.28); c.closePath(); M.fs(c, '#ff5c6c', lw);
            // body
            c.beginPath(); c.moveTo(0, -0.45); c.bezierCurveTo(0.2, -0.3, 0.17, 0.15, 0.12, 0.32); c.lineTo(-0.12, 0.32); c.bezierCurveTo(-0.17, 0.15, -0.2, -0.3, 0, -0.45); c.closePath();
            M.fs(c, M.verlauf(c, -0.17, 0, 0.17, 0, [0, '#ffffff', 0.6, '#e7e9f5', 1, '#a9aec8']), lw);
            c.save(); c.clip(); c.fillStyle = '#ff5c6c'; c.fillRect(-0.3, -0.5, 0.6, 0.17); c.fillRect(-0.3, 0.2, 0.6, 0.06); c.restore();
            c.beginPath(); c.moveTo(0, -0.45); c.bezierCurveTo(0.2, -0.3, 0.17, 0.15, 0.12, 0.32); c.lineTo(-0.12, 0.32); c.bezierCurveTo(-0.17, 0.15, -0.2, -0.3, 0, -0.45); c.closePath();
            c.lineWidth = lw; c.strokeStyle = L; c.stroke();
            M.kreis(c, 0, -0.08, 0.075); M.fs(c, '#74c0fc', lw);
            c.fillStyle = 'rgba(255,255,255,0.8)'; M.kreis(c, -0.025, -0.105, 0.025); c.fill();
            c.restore();
            // moon surface with craters
            function huegel(y0, amp, farbe, ph) {
                c.beginPath(); c.moveTo(0, h);
                for (var xi = 0; xi <= 40; xi++) { x = w * xi / 40; c.lineTo(x, h * y0 + Math.sin(x / w * 5 + ph) * h * amp + Math.sin(x / w * 13 + ph) * h * amp * 0.3); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
            }
            huegel(0.7, 0.03, '#7d77ad', 1);
            // little dome base with lit windows
            var dx = w * 0.2, dy = h * 0.71, dr = u * 0.07;
            c.beginPath(); c.arc(dx, dy, dr, Math.PI, 0); c.closePath(); c.fillStyle = 'rgba(200,235,255,0.85)'; c.fill();
            c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, dx - dr * 0.4, dy - dr * 0.6, dr * 0.25, dr * 0.12, -0.5); c.fill();
            c.fillStyle = '#c3c7de'; c.fillRect(dx - dr * 1.15, dy - dr * 0.12, dr * 2.3, dr * 0.2);
            c.fillStyle = '#ffd43b'; for (k = 0; k < 4; k++) { M.kreis(c, dx - dr * 0.6 + k * dr * 0.4, dy - dr * 0.3, dr * 0.07); c.fill(); }
            c.strokeStyle = '#c3c7de'; c.lineWidth = u * 0.005; c.beginPath(); c.moveTo(dx + dr * 1.4, dy); c.lineTo(dx + dr * 1.4, dy - dr * 1.3); c.stroke();
            M.kreis(c, dx + dr * 1.4, dy - dr * 1.35, u * 0.008); c.fillStyle = '#ff6b6b'; c.fill();
            huegel(0.77, 0.02, '#9893c4', 3);
            for (k = 0; k < 10; k++) {
                x = z() * w; y = h * (0.8 + z() * 0.02); var cr = u * (0.015 + z() * 0.025);
                M.ellipse(c, x, y, cr, cr * 0.32, 0); c.fillStyle = 'rgba(70,62,120,0.45)'; c.fill();
                M.ellipse(c, x, y + cr * 0.06, cr * 0.85, cr * 0.22, 0); c.fillStyle = 'rgba(220,216,245,0.35)'; c.fill();
            }
            c.fillStyle = M.verlauf(c, 0, h * 0.84, 0, h, [0, '#a29ecc', 1, '#6e6a9a']);
            c.fillRect(0, h * 0.84, w, h * 0.16);
            for (k = 0; k < 14; k++) {
                x = z() * w; y = h * (0.87 + z() * 0.11); var cr2 = u * (0.015 + z() * 0.03);
                M.ellipse(c, x, y, cr2, cr2 * 0.35, 0); c.fillStyle = 'rgba(80,72,130,0.4)'; c.fill();
                M.ellipse(c, x + cr2 * 0.1, y + cr2 * 0.06, cr2 * 0.8, cr2 * 0.22, 0); c.fillStyle = 'rgba(230,228,250,0.3)'; c.fill();
            }
        },

        atmo: { art: 'stern', farbe: '#ffffff', menge: 16 },
        musik: { tempo: 92, grund: 62, skala: [0, 2, 4, 7, 11], saat: 5, klang: 'weich' },

        male: {
            // starry back wall
            rueck: function (c, s, f, m, v) {
                BK.maler.rueck(c, s, f, m, v);
                var z = BK.saat(v * 331 + 17);
                for (var k = 0; k < 4; k++) { M.kreis(c, s * (0.1 + z() * 0.8), s * (0.1 + z() * 0.8), s * (0.008 + z() * 0.012)); c.fillStyle = 'rgba(255,255,255,0.75)'; c.fill(); }
                if (v % 2 === 0) { M.funkel(c, s * (0.2 + z() * 0.6), s * (0.2 + z() * 0.6), s * 0.05, '#fff6d0', 0.7); }
            },
            // moon dust with little craters
            erde: function (c, s, f, m, v) {
                BK.maler.erde(c, s, f, m, v);
                var z = BK.saat(v * 613 + 5), n = v % 2 ? 2 : 1;
                for (var k = 0; k < n; k++) {
                    var x = s * (0.28 + z() * 0.44), y = s * (0.35 + z() * 0.4), r = s * (n === 1 ? 0.15 : 0.09);
                    M.ellipse(c, x, y, r, r * 0.7, 0); c.fillStyle = BK.rgba(f.erde2, 0.55); c.fill();
                    M.ellipse(c, x + r * 0.08, y + r * 0.12, r * 0.75, r * 0.48, 0); c.fillStyle = BK.rgba(f.erde, 0.9); c.fill();
                    c.beginPath(); c.ellipse(x, y, r, r * 0.7, 0, 0.2, Math.PI - 0.2); c.strokeStyle = BK.rgba(f.erde3, 0.9); c.lineWidth = s * 0.025; c.stroke();
                }
            },
            // metal hull plates with rivets
            fels: function (c, s, f, m, v) {
                var r = s * 0.2, e = M.ecken(m, r), u = 0.6;
                M.rr(c, -((m & 8) ? u : 0), -((m & 1) ? u : 0), s + ((m & 8) ? u : 0) + ((m & 2) ? u : 0), s + ((m & 1) ? u : 0) + ((m & 4) ? u : 0), e);
                c.fillStyle = M.verlauf(c, 0, 0, s, s, [0, f.fels3, 0.45, f.fels, 1, f.fels2]); c.fill();
                c.save(); c.clip();
                M.rr(c, s * 0.1, s * 0.1, s * 0.8, s * 0.8, s * 0.08);
                c.lineWidth = s * 0.035; c.strokeStyle = 'rgba(25,30,70,0.45)'; c.stroke();
                M.rr(c, s * 0.12, s * 0.12, s * 0.78, s * 0.78, s * 0.08);
                c.lineWidth = s * 0.02; c.strokeStyle = 'rgba(255,255,255,0.35)'; c.stroke();
                var pos = [[0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]];
                for (var k = 0; k < 4; k++) {
                    M.kreis(c, s * pos[k][0], s * pos[k][1], s * 0.045); c.fillStyle = f.fels2; c.fill();
                    M.kreis(c, s * pos[k][0] - s * 0.012, s * pos[k][1] - s * 0.012, s * 0.025); c.fillStyle = f.fels3; c.fill();
                }
                if (v === 1) {             // air vent
                    c.fillStyle = 'rgba(25,30,70,0.55)';
                    for (k = 0; k < 3; k++) { M.rr(c, s * 0.3, s * (0.36 + k * 0.12), s * 0.4, s * 0.06, s * 0.03); c.fill(); }
                } else if (v === 3) {      // little status light
                    M.kreis(c, s * 0.5, s * 0.5, s * 0.08); M.fs(c, '#69db7c', s * 0.025, 'rgba(25,30,70,0.6)');
                    c.fillStyle = 'rgba(255,255,255,0.7)'; M.kreis(c, s * 0.48, s * 0.48, s * 0.025); c.fill();
                }
                if (!(m & 1)) { c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, 0, s, s * 0.06); }
                c.restore();
                BK.maler.randLinie(c, s, m, e, BK.ton(f.fels2, -0.45), 0.09);
            },
            // asteroid: lumpy rock with craters
            stein: function (c, s, f, v) {
                var z = BK.saat(424), cx = s / 2, cy = s * 0.53, rx = s * 0.43, ry = s * 0.4;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.93, rx * 0.8, s * 0.06, 0); c.fill();
                c.beginPath();
                var n = 11;
                for (var i = 0; i < n; i++) {
                    var a = i / n * Math.PI * 2, rr = 1 + (z() - 0.5) * 0.16;
                    var x = cx + Math.cos(a) * rx * rr, y = cy + Math.sin(a) * ry * rr;
                    if (i === 0) { c.moveTo(x, y); } else { c.lineTo(x, y); }
                }
                c.closePath();
                c.fillStyle = M.radial(c, cx - rx * 0.35, cy - ry * 0.45, s * 0.03, s * 0.55, [0, f.stein3, 0.45, f.stein, 1, f.stein2]);
                c.fill(); c.lineWidth = s * 0.05; c.strokeStyle = L; c.lineJoin = 'round'; c.stroke();
                c.save(); c.clip();
                var kr = [[0.36, 0.62, 0.11], [0.64, 0.42, 0.08], [0.6, 0.72, 0.06], [0.3, 0.38, 0.05]];
                for (i = 0; i < kr.length; i++) {
                    var kx = kr[i][0] * s, ky = kr[i][1] * s, r = kr[i][2] * s;
                    M.kreis(c, kx, ky, r); c.fillStyle = BK.rgba(f.stein2, 0.65); c.fill();
                    M.kreis(c, kx + r * 0.2, ky + r * 0.2, r * 0.75); c.fillStyle = BK.rgba(f.stein, 0.8); c.fill();
                    c.beginPath(); c.arc(kx, ky, r, 0.1, Math.PI * 0.9); c.strokeStyle = BK.rgba(f.stein3, 0.8); c.lineWidth = s * 0.02; c.stroke();
                }
                c.restore();
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, cx - rx * 0.4, cy - ry * 0.55, rx * 0.22, ry * 0.11, -0.6); c.fill();
            },
            // round rocket hatch: closed metal hatch with a lock, open swirl portal; lamp red / green
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2, cy = s * 0.53;
                M.kreis(c, cx, cy, s * 0.45); M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, '#d6dcef', 1, '#6c789e']), s * 0.05);
                for (var k = 0; k < 8; k++) {
                    var a = k * Math.PI / 4 + Math.PI / 8;
                    M.kreis(c, cx + Math.cos(a) * s * 0.385, cy + Math.sin(a) * s * 0.385, s * 0.03); c.fillStyle = '#4a5580'; c.fill();
                }
                function loch() { M.kreis(c, cx, cy, s * 0.32); }
                if (offen < 1) {
                    loch(); M.fs(c, M.radial(c, cx - s * 0.1, cy - s * 0.12, s * 0.02, s * 0.4, [0, '#e4e8f6', 1, '#8a95b8']), s * 0.04);
                    c.strokeStyle = 'rgba(40,50,90,0.45)'; c.lineWidth = s * 0.03;
                    M.kreis(c, cx, cy, s * 0.22); c.stroke();
                    schloss(c, s, cx, cy + s * 0.02 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) {
                    c.save(); c.globalAlpha = offen; loch(); c.clip();
                    c.fillStyle = M.radial(c, cx, cy, 0, s * 0.34, [0, '#ffffff', 0.25, BK.hsl(f.portal, 100, 75), 0.7, BK.hsl(f.portal + 60, 90, 55), 1, '#2a1060']);
                    c.fillRect(0, 0, s, s);
                    c.translate(cx, cy);
                    for (k = 0; k < 3; k++) {
                        c.rotate(t * 2 + k * 2.1);
                        c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = s * 0.035;
                        c.beginPath(); for (var q = 0; q < 1; q += 0.05) { var aa = q * 4, rr = q * s * 0.32; if (q === 0) { c.moveTo(0, 0); } c.lineTo(Math.cos(aa) * rr, Math.sin(aa) * rr); } c.stroke();
                    }
                    c.restore();
                    for (k = 0; k < 4; k++) {
                        var b = t * 2 + k * 1.57, r2 = s * (0.2 + 0.06 * Math.sin(t * 3 + k));
                        M.funkel(c, cx + Math.cos(b) * r2, cy + Math.sin(b) * r2, s * 0.06, '#fff', 0.9 * offen);
                    }
                    loch(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                }
                // lamp on top
                var an = offen > 0, bl = 0.6 + 0.4 * Math.sin(t * 6);
                c.save(); c.shadowColor = an ? '#69db7c' : '#ff6b6b'; c.shadowBlur = s * 0.15 * bl;
                M.kreis(c, cx, s * 0.06, s * 0.065); M.fs(c, an ? '#8ce99a' : '#ff8787', s * 0.03);
                c.restore();
            },
            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.28, s * 0.05, 0); c.fill();
                c.save();
                if (art === 'flitzer') {
                    // UFO blob: a purple blob in a glass dome on a little saucer with blinking lights
                    var by = s * 0.55 + Math.sin(t * 3.5) * s * 0.05;
                    c.translate(cx, by); c.scale(bl * 1.1, 1.1); c.rotate(Math.sin(t * 2.5) * 0.08);
                    c.fillStyle = 'rgba(160,255,230,0.18)';
                    c.beginPath(); c.moveTo(-s * 0.12, s * 0.08); c.lineTo(s * 0.12, s * 0.08); c.lineTo(s * 0.22, s * 0.36); c.lineTo(-s * 0.22, s * 0.36); c.closePath(); c.fill();
                    // blob in the dome
                    M.kreis(c, 0, -s * 0.08, s * 0.2); c.fillStyle = 'rgba(200,240,255,0.35)'; c.fill();
                    M.ellipse(c, 0, -s * 0.04, s * 0.14, s * 0.13, 0); c.fillStyle = BK.hsl(f.flitzer, 70, 62); c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.02, -s * 0.07, s * 0.05); c.fill(); M.kreis(c, s * 0.11, -s * 0.07, s * 0.04); c.fill();
                    c.fillStyle = L; M.kreis(c, s * 0.035, -s * 0.065, s * 0.025); c.fill(); M.kreis(c, s * 0.12, -s * 0.065, s * 0.02); c.fill();
                    c.beginPath(); c.arc(s * 0.07, -s * 0.0, s * 0.03, 0.2, Math.PI - 0.2); c.strokeStyle = L; c.lineWidth = s * 0.02; c.stroke();
                    c.beginPath(); c.arc(0, -s * 0.08, s * 0.2, Math.PI, 0); c.lineWidth = s * 0.035; c.strokeStyle = L; c.stroke();
                    c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, -s * 0.09, -s * 0.18, s * 0.05, s * 0.025, -0.7); c.fill();
                    // saucer
                    M.ellipse(c, 0, s * 0.03, s * 0.4, s * 0.12, 0);
                    M.fs(c, M.verlauf(c, 0, -s * 0.09, 0, s * 0.15, [0, '#f1f3fa', 0.5, '#b8bfd8', 1, '#6c7598']), s * 0.04);
                    var lampen = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#ff6b6b'];
                    for (var k = 0; k < 5; k++) {
                        var an = Math.floor(t * 6 + k) % 2 === 0;
                        M.kreis(c, -s * 0.26 + k * s * 0.13, s * 0.05 + Math.abs(k - 2) * -s * 0.012, s * 0.03);
                        c.fillStyle = an ? lampen[k] : BK.ton(lampen[k], -0.45); c.fill();
                    }
                } else {
                    // little alien: green bean with antennae and big eyes, walking
                    var hp = Math.abs(Math.sin(t * 8)) * s * 0.04;
                    c.translate(cx, s * 0.6 - hp); c.scale(bl * 1.18, 1.18);
                    c.strokeStyle = L; c.lineWidth = s * 0.045; c.lineCap = 'round';
                    var sw = Math.sin(t * 8) * s * 0.05;
                    c.beginPath(); c.moveTo(-s * 0.1, s * 0.15); c.lineTo(-s * 0.12 + sw, s * 0.28 + hp); c.moveTo(s * 0.1, s * 0.15); c.lineTo(s * 0.12 - sw, s * 0.28 + hp); c.stroke();
                    // antennae
                    c.lineWidth = s * 0.03;
                    c.beginPath(); c.moveTo(-s * 0.08, -s * 0.24); c.quadraticCurveTo(-s * 0.14, -s * 0.36, -s * 0.18, -s * 0.4); c.moveTo(s * 0.1, -s * 0.24); c.quadraticCurveTo(s * 0.16, -s * 0.36, s * 0.22, -s * 0.38); c.stroke();
                    var gl = 0.6 + 0.4 * Math.sin(t * 5);
                    c.save(); c.shadowColor = '#ffe066'; c.shadowBlur = s * 0.12 * gl;
                    M.kreis(c, -s * 0.18, -s * 0.41, s * 0.045); M.fs(c, '#ffe066', s * 0.025);
                    M.kreis(c, s * 0.22, -s * 0.39, s * 0.045); M.fs(c, '#ffe066', s * 0.025);
                    c.restore();
                    M.ellipse(c, 0, -s * 0.03, s * 0.25, s * 0.25, 0);
                    M.fs(c, M.radial(c, -s * 0.08, -s * 0.12, s * 0.02, s * 0.32, [0, BK.hsl(f.kaefer, 80, 75), 1, BK.hsl(f.kaefer, 70, 40)]), s * 0.045);
                    c.fillStyle = 'rgba(255,255,255,0.45)'; M.ellipse(c, -s * 0.1, -s * 0.16, s * 0.07, s * 0.035, -0.6); c.fill();
                    var zu = (t % 2.7) < 0.12;
                    if (zu) { c.strokeStyle = L; c.lineWidth = s * 0.03; c.beginPath(); c.moveTo(-s * 0.02, -s * 0.06); c.lineTo(s * 0.1, -s * 0.06); c.moveTo(s * 0.13, -s * 0.06); c.lineTo(s * 0.22, -s * 0.06); c.stroke(); }
                    else {
                        c.fillStyle = '#fff'; c.strokeStyle = L; c.lineWidth = s * 0.025;
                        M.ellipse(c, s * 0.04, -s * 0.06, s * 0.07, s * 0.085, 0); c.fill(); c.stroke();
                        M.ellipse(c, s * 0.18, -s * 0.06, s * 0.055, s * 0.07, 0); c.fill(); c.stroke();
                        c.fillStyle = L; M.kreis(c, s * 0.06, -s * 0.05, s * 0.035); c.fill(); M.kreis(c, s * 0.19, -s * 0.05, s * 0.028); c.fill();
                        c.fillStyle = '#fff'; M.kreis(c, s * 0.07, -s * 0.065, s * 0.012); c.fill(); M.kreis(c, s * 0.2, -s * 0.065, s * 0.01); c.fill();
                    }
                    c.beginPath(); c.arc(s * 0.11, s * 0.06, s * 0.05, 0.2, Math.PI - 0.2); c.strokeStyle = L; c.lineWidth = s * 0.025; c.stroke();
                }
                c.restore();
            }
        }
    });
})();
