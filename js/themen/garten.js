/* BuddelKING - theme "garten" (world 1). Reference theme: shows every part of the theme contract. */
BK.thema({
    id: 'garten',
    name: 'Gemüsegarten',
    farben: {
        rueck: '#4a2f24', rueck2: '#3d251c',
        erde: '#b0703e', erde2: '#7a4520', erde3: '#dca169', kiesel: '#cdbca8',
        kante: '#5ec43a', kanteBlume: '#ff7eb3',
        fels: '#9497a8', fels2: '#5f6175', fels3: '#d4d6e2',
        mauer: '#d0683e',
        stein: '#a69b91', stein2: '#62574f', stein3: '#e6ddd3',
        kristall: 172, portal: 48, kaefer: 2, flitzer: 270, ballon: 350,
        ui: '#5ec43a', ui2: '#2f9e44'          // menu colour of the world
    },
    // background scene, drawn once into a canvas of w x h pixels
    szene: function (c, w, h) {
        var M = BK.m, z = BK.saat(11);
        c.fillStyle = M.verlauf(c, 0, 0, 0, h, [0, '#6fc6ff', 0.55, '#c7ecff', 1, '#e9f9ff']);
        c.fillRect(0, 0, w, h);
        // sun
        var sx = w * 0.82, sy = h * 0.18, sr = Math.min(w, h) * 0.08;
        c.fillStyle = M.radial(c, sx, sy, sr * 0.5, sr * 3.2, [0, 'rgba(255,240,150,0.7)', 1, 'rgba(255,240,150,0)']);
        c.fillRect(0, 0, w, h);
        M.kreis(c, sx, sy, sr); c.fillStyle = '#ffe066'; c.fill();
        // clouds
        function wolke(x, y, r) {
            c.fillStyle = 'rgba(255,255,255,0.95)';
            M.kreis(c, x, y, r); c.fill(); M.kreis(c, x + r * 0.9, y + r * 0.2, r * 0.75); c.fill();
            M.kreis(c, x - r * 0.9, y + r * 0.25, r * 0.7); c.fill(); M.ellipse(c, x, y + r * 0.45, r * 1.7, r * 0.4, 0); c.fill();
        }
        for (var k = 0; k < 5; k++) { wolke(w * (0.08 + k * 0.21 + z() * 0.05), h * (0.1 + z() * 0.18), Math.min(w, h) * (0.035 + z() * 0.025)); }
        // hills
        function huegel(y0, amp, farbe, ph) {
            c.beginPath(); c.moveTo(0, h);
            for (var hi = 0; hi <= 40; hi++) { var x = w * hi / 40; c.lineTo(x, h * y0 + Math.sin(x / w * 6 + ph) * h * amp + Math.sin(x / w * 13 + ph * 2) * h * amp * 0.3); }
            c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
        }
        huegel(0.55, 0.04, '#9be07a', 1);
        huegel(0.63, 0.035, '#74cc52', 3);
        // fence
        c.fillStyle = '#fff3e0'; c.strokeStyle = 'rgba(90,60,40,0.5)'; c.lineWidth = Math.max(1, h * 0.003);
        var fy = h * 0.68;
        c.fillRect(0, fy + h * 0.02, w, h * 0.012); c.fillRect(0, fy + h * 0.05, w, h * 0.012);
        for (var x = w * 0.01; x < w; x += w * 0.035) {
            c.beginPath(); c.moveTo(x, fy + h * 0.08); c.lineTo(x, fy); c.lineTo(x + w * 0.006, fy - h * 0.012); c.lineTo(x + w * 0.012, fy); c.lineTo(x + w * 0.012, fy + h * 0.08); c.closePath(); c.fill(); c.stroke();
        }
        huegel(0.75, 0.02, '#5cb83f', 5);
        // vegetable rows: carrots tops and cabbages
        for (x = w * 0.03; x < w; x += w * 0.07) {
            var y = h * 0.78 + z() * h * 0.02, r = h * 0.022;
            if (z() < 0.5) {
                c.fillStyle = '#2f9e44';
                for (var b = -1; b <= 1; b++) { M.ellipse(c, x + b * r * 0.6, y - r * 0.9, r * 0.3, r, b * 0.4); c.fill(); }
                M.ellipse(c, x, y, r * 0.5, r * 0.35, 0); c.fillStyle = '#ff922b'; c.fill();
            } else {
                M.kreis(c, x, y - r * 0.4, r * 1.1); c.fillStyle = '#8ce99a'; c.fill();
                M.kreis(c, x - r * 0.3, y - r * 0.5, r * 0.6); c.fillStyle = '#b2f2bb'; c.fill();
            }
        }
        c.fillStyle = M.verlauf(c, 0, h * 0.82, 0, h, [0, '#8a5a35', 1, '#5c3a22']);
        c.fillRect(0, h * 0.82, w, h * 0.18);
        c.fillStyle = '#5ec43a'; c.fillRect(0, h * 0.815, w, h * 0.012);
    },
    // ambient particles over the game: blatt | schnee | blase | funke | stern | staub | pollen | glut | zucker
    atmo: { art: 'pollen', farbe: '#fff6a8', menge: 14 },
    // music: tempo (bpm), root note (MIDI), scale steps, seed for the melody generator, sound colour
    musik: { tempo: 116, grund: 60, skala: [0, 2, 4, 7, 9], saat: 3, klang: 'froh' },
    // optional painter overrides (see js/themen.js BK.maler); here: a ladybug as enemy
    male: {
        gegner: function (c, s, f, t, dir, art) {
            if (art === 'flitzer') { return BK.maler.gegner(c, s, f, t, dir, art); }
            var M = BK.m, cx = s / 2, cy = s * 0.58, bl = dir === 4 ? -1 : 1;
            c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.3, s * 0.05, 0); c.fill();
            c.save(); c.translate(cx, cy); c.scale(bl, 1);
            c.strokeStyle = BK.LINIE; c.lineWidth = s * 0.04; c.lineCap = 'round';
            for (var k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(k * s * 0.15, s * 0.12); c.lineTo(k * s * 0.22 + Math.sin(t * 14 + k * 2) * s * 0.05, s * 0.32); c.stroke(); }
            M.kreis(c, s * 0.27, -s * 0.02, s * 0.15); M.fs(c, '#2b2b3a', s * 0.04);
            M.ellipse(c, 0, 0, s * 0.33, s * 0.28, 0);
            M.fs(c, M.radial(c, -s * 0.1, -s * 0.12, s * 0.02, s * 0.4, [0, '#ff8787', 1, '#e03131']), s * 0.045);
            c.beginPath(); c.moveTo(s * 0.05, -s * 0.27); c.lineTo(-s * 0.02, s * 0.27); c.strokeStyle = BK.LINIE; c.lineWidth = s * 0.03; c.stroke();
            c.fillStyle = '#2b2b3a';
            var punkte = [[-0.17, -0.1, 0.06], [-0.12, 0.12, 0.05], [0.14, -0.08, 0.055], [0.17, 0.12, 0.045], [-0.25, 0.02, 0.035]];
            for (k = 0; k < punkte.length; k++) { M.kreis(c, punkte[k][0] * s, punkte[k][1] * s, punkte[k][2] * s); c.fill(); }
            c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, -s * 0.12, -s * 0.17, s * 0.08, s * 0.04, -0.4); c.fill();
            c.fillStyle = '#fff'; M.kreis(c, s * 0.32, -s * 0.06, s * 0.055); c.fill();
            c.fillStyle = BK.LINIE; M.kreis(c, s * 0.34, -s * 0.05, s * 0.028); c.fill();
            c.strokeStyle = BK.LINIE; c.lineWidth = s * 0.028;
            c.beginPath(); c.moveTo(s * 0.33, -s * 0.15); c.quadraticCurveTo(s * 0.36, -s * 0.3, s * 0.46, -s * 0.3); c.stroke();
            c.restore();
        }
    }
});
