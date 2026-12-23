/* BuddelKING - theme "meer" (world 6): underwater reef with light rays, corals, fish, a turtle and bubbles.
   Sea-floor sand with seagrass, coral rock, ship planks, barnacled boulders, air bubbles, jellyfish and pufferfish. */
(function () {
    var M = BK.m, L = BK.LINIE;

    function leuchten(c, s, hu, offen, t, pfad, cx, cy) {
        c.save(); c.globalAlpha = offen; pfad(); c.clip();
        c.fillStyle = M.radial(c, cx, cy, 0, s * 0.5, [0, '#ffffff', 0.3, BK.hsl(hu, 100, 75), 1, BK.hsl(hu + 30, 90, 45)]);
        c.fillRect(0, 0, s, s);
        c.translate(cx, cy);
        for (var k = 0; k < 6; k++) {
            c.rotate(t * 1.6 + k); c.fillStyle = 'rgba(255,255,255,0.35)';
            c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.7, 0, 0.35); c.closePath(); c.fill();
        }
        c.restore();
        for (k = 0; k < 4; k++) {
            var a = t * 2 + k * 1.57, rr = s * (0.18 + 0.05 * Math.sin(t * 3 + k));
            M.funkel(c, cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, s * 0.07, '#fff', 0.9 * offen);
        }
    }
    function vorhaengeschloss(c, s, cx, ly) {
        c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a';
        c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
        M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
        c.fillStyle = L; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
    }
    // simple side-view fish looking right (scale with r, mirror with sx)
    function fisch(c, x, y, r, sx, koerper, streifen) {
        c.save(); c.translate(x, y); c.scale(sx, 1);
        c.beginPath(); c.moveTo(-r * 0.8, 0); c.lineTo(-r * 1.5, -r * 0.55); c.lineTo(-r * 1.4, 0); c.lineTo(-r * 1.5, r * 0.55); c.closePath(); c.fillStyle = koerper; c.fill();
        M.ellipse(c, 0, 0, r, r * 0.65, 0); c.fill();
        if (streifen) {
            c.save(); M.ellipse(c, 0, 0, r, r * 0.65, 0); c.clip();
            c.fillStyle = streifen; c.fillRect(-r * 0.15, -r, r * 0.25, r * 2); c.fillRect(-r * 0.75, -r, r * 0.2, r * 2);
            c.restore();
        }
        c.fillStyle = '#fff'; M.kreis(c, r * 0.5, -r * 0.12, r * 0.2); c.fill();
        c.fillStyle = '#2a1838'; M.kreis(c, r * 0.55, -r * 0.12, r * 0.1); c.fill();
        c.restore();
    }

    BK.thema({
        id: 'meer',
        name: 'Unterwasserwelt',
        farben: {
            rueck: '#15416a', rueck2: '#11365a', schatten: 'rgba(4,16,40,',
            erde: '#e6cb8e', erde2: '#ae8f58', erde3: '#fcefc8', kiesel: '#ffd6e0',
            kante: '#3fc77c', kanteBlume: '#ff8fb8',
            fels: '#ec7d97', fels2: '#a8455f', fels3: '#ffc8d5',
            mauer: '#ab7742', mauer2: '#5a391d',
            stein: '#96a3ad', stein2: '#55626c', stein3: '#e0e8ee',
            kristall: 48, portal: 176, kaefer: 305, flitzer: 30, ballon: 195,
            blase: true,
            staub: '#fcefc8',
            ui: '#5c7cfa', ui2: '#3b5bdb'
        },

        // ------------------------------------------------------------ background: a sunny coral reef
        szene: function (c, w, h) {
            var z = BK.saat(66), u = Math.min(w, h), k, x, y;
            c.fillStyle = M.verlauf(c, 0, 0, 0, h, [0, '#7fe6f2', 0.25, '#33b8dc', 0.65, '#1a7cc0', 1, '#125494']);
            c.fillRect(0, 0, w, h);
            // shimmering surface
            c.fillStyle = 'rgba(255,255,255,0.35)';
            c.beginPath(); c.moveTo(0, 0);
            for (x = 0; x <= w; x += w / 50) { c.lineTo(x, h * 0.035 + Math.sin(x / w * 30) * h * 0.008); }
            c.lineTo(w, 0); c.closePath(); c.fill();
            c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = Math.max(1, u * 0.003);
            for (k = 0; k < 25; k++) {
                x = z() * w; y = h * (0.05 + z() * 0.08);
                c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + u * 0.02, y - u * 0.008, x + u * 0.04, y); c.stroke();
            }
            // light rays
            c.save(); c.globalCompositeOperation = 'lighter';
            for (k = 0; k < 7; k++) {
                var rx = w * (0.05 + k * 0.15 + z() * 0.05), rb = w * (0.03 + z() * 0.04);
                c.beginPath(); c.moveTo(rx, 0); c.lineTo(rx + rb, 0); c.lineTo(rx + rb * 2.5 + w * 0.12, h * 0.85); c.lineTo(rx + w * 0.12, h * 0.85); c.closePath();
                c.fillStyle = M.verlauf(c, 0, 0, 0, h * 0.85, [0, 'rgba(255,255,255,0.16)', 1, 'rgba(255,255,255,0)']); c.fill();
            }
            c.restore();
            // distant reef shapes
            c.fillStyle = 'rgba(20,90,150,0.55)';
            c.beginPath(); c.moveTo(0, h);
            for (x = 0; x <= w; x += w / 30) { c.lineTo(x, h * 0.66 + Math.sin(x / w * 9) * h * 0.03 + Math.sin(x / w * 23) * h * 0.015); }
            c.lineTo(w, h); c.closePath(); c.fill();
            // a school of far fish
            c.fillStyle = 'rgba(30,100,160,0.6)';
            for (k = 0; k < 14; k++) {
                x = w * 0.55 + (k % 5) * u * 0.035 + (z() - 0.5) * u * 0.02; y = h * 0.28 + Math.floor(k / 5) * u * 0.03 + (z() - 0.5) * u * 0.015;
                M.ellipse(c, x, y, u * 0.012, u * 0.006, 0); c.fill();
                c.beginPath(); c.moveTo(x - u * 0.01, y); c.lineTo(x - u * 0.02, y - u * 0.006); c.lineTo(x - u * 0.02, y + u * 0.006); c.closePath(); c.fill();
            }
            // turtle
            var tx = w * 0.24, ty = h * 0.24, tr = u * 0.055;
            c.fillStyle = '#7ccf8a';
            M.ellipse(c, tx - tr * 0.7, ty - tr * 0.6, tr * 0.55, tr * 0.2, -0.7); c.fill();
            M.ellipse(c, tx + tr * 0.7, ty - tr * 0.6, tr * 0.55, tr * 0.2, 0.7); c.fill();
            M.ellipse(c, tx - tr * 0.55, ty + tr * 0.6, tr * 0.35, tr * 0.15, 0.6); c.fill();
            M.ellipse(c, tx + tr * 0.55, ty + tr * 0.6, tr * 0.35, tr * 0.15, -0.6); c.fill();
            M.kreis(c, tx, ty - tr * 0.95, tr * 0.3); c.fill();
            M.ellipse(c, tx, ty, tr * 0.7, tr * 0.85, 0); c.fillStyle = '#4c9a5a'; c.fill();
            c.strokeStyle = '#2f7040'; c.lineWidth = Math.max(1, tr * 0.06);
            M.ellipse(c, tx, ty, tr * 0.35, tr * 0.42, 0); c.stroke();
            c.beginPath(); c.moveTo(tx, ty - tr * 0.85); c.lineTo(tx, ty - tr * 0.42); c.moveTo(tx, ty + tr * 0.42); c.lineTo(tx, ty + tr * 0.85);
            c.moveTo(tx - tr * 0.68, ty); c.lineTo(tx - tr * 0.35, ty); c.moveTo(tx + tr * 0.35, ty); c.lineTo(tx + tr * 0.68, ty); c.stroke();
            c.fillStyle = '#2a1838'; M.kreis(c, tx - tr * 0.12, ty - tr * 1.02, tr * 0.06); c.fill(); M.kreis(c, tx + tr * 0.12, ty - tr * 1.02, tr * 0.06); c.fill();
            // colourful fish
            fisch(c, w * 0.42, h * 0.42, u * 0.03, 1, '#ff922b', '#ffffff');
            fisch(c, w * 0.48, h * 0.47, u * 0.022, 1, '#ff922b', '#ffffff');
            fisch(c, w * 0.78, h * 0.5, u * 0.032, -1, '#ffd43b', null);
            fisch(c, w * 0.88, h * 0.18, u * 0.026, -1, '#4dabf7', '#ffe066');
            fisch(c, w * 0.12, h * 0.55, u * 0.024, 1, '#da77f2', null);
            // sea floor
            function boden(y0, amp, farbe, ph) {
                c.beginPath(); c.moveTo(0, h);
                for (x = 0; x <= w; x += w / 40) { c.lineTo(x, y0 + Math.sin(x / w * 6 + ph) * amp + Math.sin(x / w * 15 + ph) * amp * 0.3); }
                c.lineTo(w, h); c.closePath(); c.fillStyle = farbe; c.fill();
            }
            boden(h * 0.8, h * 0.02, '#d9bf86', 1);
            c.fillStyle = M.verlauf(c, 0, h * 0.84, 0, h, [0, '#ecd49c', 1, '#c9a96c']); c.fillRect(0, h * 0.85, w, h * 0.15);
            boden(h * 0.85, h * 0.01, '#ecd49c', 3);
            c.fillStyle = 'rgba(160,120,60,0.3)';
            for (k = 0; k < 40; k++) { M.kreis(c, z() * w, h * (0.84 + z() * 0.15), u * (0.002 + z() * 0.003)); c.fill(); }
            // seaweed
            function tang(x0, y0, hh, farbe, ph) {
                c.strokeStyle = farbe; c.lineCap = 'round'; c.lineWidth = u * 0.016;
                c.beginPath(); c.moveTo(x0, y0);
                for (var j = 1; j <= 12; j++) { c.lineTo(x0 + Math.sin(j * 0.7 + ph) * u * 0.02, y0 - hh * j / 12); }
                c.stroke();
                c.fillStyle = farbe;
                for (j = 2; j <= 12; j += 2) { var yy = y0 - hh * j / 12, xx = x0 + Math.sin(j * 0.7 + ph) * u * 0.02; M.ellipse(c, xx + (j % 4 ? 1 : -1) * u * 0.018, yy, u * 0.02, u * 0.008, (j % 4 ? 0.5 : -0.5)); c.fill(); }
            }
            tang(w * 0.04, h * 0.9, h * 0.5, '#2fb36a', 0); tang(w * 0.08, h * 0.92, h * 0.36, '#46c97c', 2);
            tang(w * 0.95, h * 0.9, h * 0.48, '#2fb36a', 1); tang(w * 0.91, h * 0.92, h * 0.3, '#46c97c', 3);
            tang(w * 0.55, h * 0.84, h * 0.2, '#38b56f', 4);
            // branching coral
            function koralle(x0, y0, hh, farbe, saat) {
                var zz = BK.saat(saat);
                c.strokeStyle = farbe; c.lineCap = 'round';
                function ast(x, y, a, len, dick, tiefe) {
                    var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
                    c.lineWidth = dick; c.beginPath(); c.moveTo(x, y); c.lineTo(x2, y2); c.stroke();
                    if (tiefe > 0) { ast(x2, y2, a - 0.45 - zz() * 0.2, len * 0.72, dick * 0.75, tiefe - 1); ast(x2, y2, a + 0.45 + zz() * 0.2, len * 0.72, dick * 0.75, tiefe - 1); }
                    else { c.fillStyle = farbe; M.kreis(c, x2, y2, dick * 0.7); c.fill(); }
                }
                ast(x0, y0, -Math.PI / 2, hh * 0.35, u * 0.034, 3);
            }
            koralle(w * 0.17, h * 0.86, h * 0.3, '#ff6b9a', 1);
            koralle(w * 0.83, h * 0.86, h * 0.28, '#ff922b', 2);
            koralle(w * 0.66, h * 0.84, h * 0.18, '#f06595', 3);
            // brain corals and anemone
            function hirn(x0, y0, r, farbe) {
                c.beginPath(); c.arc(x0, y0, r, Math.PI, 0); c.closePath(); c.fillStyle = farbe; c.fill();
                c.strokeStyle = BK.ton(farbe, -0.25); c.lineWidth = Math.max(1, r * 0.08);
                for (var j = 1; j < 4; j++) { c.beginPath(); c.arc(x0, y0, r * j / 4, Math.PI + 0.2, -0.2); c.stroke(); }
            }
            hirn(w * 0.27, h * 0.86, u * 0.05, '#b197fc');
            hirn(w * 0.75, h * 0.87, u * 0.04, '#ffd43b');
            for (k = 0; k < 9; k++) {
                var ax = w * 0.4, ay = h * 0.86, a = -Math.PI / 2 + (k - 4) * 0.25;
                c.strokeStyle = '#ff8787'; c.lineWidth = u * 0.008; c.lineCap = 'round';
                c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo(ax + Math.cos(a) * u * 0.03, ay + Math.sin(a) * u * 0.05, ax + Math.cos(a) * u * 0.05 + Math.sin(k) * u * 0.01, ay + Math.sin(a) * u * 0.07); c.stroke();
            }
            c.fillStyle = '#e8590c'; M.ellipse(c, w * 0.4, h * 0.865, u * 0.025, u * 0.012, 0); c.fill();
            // starfish and shells on the floor
            function stern(x0, y0, r, farbe) { M.stern(c, x0, y0, r, r * 0.45, 5, 0.2); c.fillStyle = farbe; c.lineJoin = 'round'; c.strokeStyle = farbe; c.lineWidth = r * 0.25; c.fill(); c.stroke(); }
            stern(w * 0.32, h * 0.93, u * 0.02, '#ff6b6b'); stern(w * 0.6, h * 0.95, u * 0.017, '#ffa94d'); stern(w * 0.88, h * 0.96, u * 0.02, '#f783ac');
            c.fillStyle = '#fff0f6'; M.ellipse(c, w * 0.5, h * 0.92, u * 0.014, u * 0.01, 0); c.fill(); M.ellipse(c, w * 0.12, h * 0.95, u * 0.012, u * 0.009, 0); c.fill();
            // bubbles
            for (k = 0; k < 28; k++) {
                x = z() * w; y = z() * h * 0.8; var br = u * (0.004 + z() * 0.012);
                M.kreis(c, x, y, br); c.strokeStyle = 'rgba(230,250,255,0.75)'; c.lineWidth = Math.max(1, br * 0.25); c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.6)'; M.kreis(c, x - br * 0.35, y - br * 0.35, br * 0.25); c.fill();
            }
        },

        atmo: { art: 'blase', farbe: '#dcf8ff', menge: 18 },
        musik: { tempo: 88, grund: 60, skala: [0, 2, 4, 7, 9], saat: 66, klang: 'weich' },

        male: {
            // sea-floor sand with a little shell now and then
            erde: function (c, s, f, m, v) {
                BK.maler.erde(c, s, f, m, v);
                var z = BK.saat(v * 4421 + 23);
                if (z() < 0.3) {
                    var x = s * (0.3 + z() * 0.4), y = s * (0.45 + z() * 0.3), r = s * 0.06;
                    c.save(); c.translate(x, y); c.rotate((z() - 0.5) * 1.2);
                    c.beginPath(); c.moveTo(-r, r * 0.4); c.quadraticCurveTo(-r * 1.1, -r, 0, -r); c.quadraticCurveTo(r * 1.1, -r, r, r * 0.4); c.closePath();
                    M.fs(c, z() < 0.5 ? '#ffd6e0' : '#fff4e6', s * 0.016, '#a8647a');
                    c.strokeStyle = 'rgba(168,100,122,0.6)'; c.lineWidth = s * 0.012;
                    c.beginPath(); c.moveTo(0, r * 0.4); c.lineTo(0, -r * 0.9); c.moveTo(0, r * 0.4); c.lineTo(-r * 0.6, -r * 0.7); c.moveTo(0, r * 0.4); c.lineTo(r * 0.6, -r * 0.7); c.stroke();
                    c.restore();
                }
            },

            // coral rock: cobbles with little polyp holes
            fels: function (c, s, f, m, v) {
                BK.maler.fels(c, s, f, m, v);
                var z = BK.saat(v * 1777 + 11);
                c.save(); c.beginPath(); c.rect(0, 0, s, s); c.clip();
                for (var k = 0; k < 7; k++) {
                    var x = s * (0.1 + z() * 0.8), y = s * (0.1 + z() * 0.8);
                    c.fillStyle = BK.rgba(f.fels2, 0.7); M.kreis(c, x, y, s * 0.022); c.fill();
                    c.fillStyle = BK.rgba(f.fels3, 0.8); M.kreis(c, x - s * 0.008, y - s * 0.01, s * 0.01); c.fill();
                }
                c.restore();
            },

            // planks of a sunken ship with rivets and a bit of algae
            mauer: function (c, s, f) {
                c.fillStyle = f.mauer2; c.fillRect(0, 0, s, s);
                var h = s / 3, g = s * 0.03;
                for (var r = 0; r < 3; r++) {
                    var y = r * h + g, farbe = r % 2 ? BK.ton(f.mauer, -0.08) : f.mauer, cut = (r % 2) ? s * 0.62 : s * 0.3;
                    var teile = [[g, cut - g * 1.5], [cut + g * 0.5, s - g]];
                    for (var j = 0; j < 2; j++) {
                        var x0 = teile[j][0], x1 = teile[j][1];
                        M.rr(c, x0, y, x1 - x0, h - g * 2, s * 0.04);
                        c.fillStyle = M.verlauf(c, 0, y, 0, y + h, [0, BK.ton(farbe, 0.2), 1, BK.ton(farbe, -0.12)]); c.fill();
                        c.strokeStyle = BK.ton(farbe, -0.25); c.lineWidth = s * 0.012;
                        c.beginPath(); c.moveTo(x0 + s * 0.04, y + h * 0.35); c.lineTo(x1 - s * 0.04, y + h * 0.4); c.stroke();
                        c.fillStyle = '#d9b26a'; M.kreis(c, x0 + s * 0.05, y + h * 0.45, s * 0.022); c.fill(); M.kreis(c, x1 - s * 0.05, y + h * 0.45, s * 0.022); c.fill();
                    }
                }
                c.fillStyle = 'rgba(70,190,120,0.75)';
                M.ellipse(c, s * 0.2, s * 0.95, s * 0.12, s * 0.06, 0); c.fill(); M.ellipse(c, s * 0.78, s * 0.04, s * 0.1, s * 0.05, 0); c.fill();
                c.strokeStyle = BK.ton(f.mauer2, -0.35); c.lineWidth = s * 0.05; c.strokeRect(s * 0.025, s * 0.025, s * 0.95, s * 0.95);
            },

            // boulder with barnacles
            stein: function (c, s, f, v) {
                BK.maler.stein(c, s, f, v);
                var pl = [[0.3, 0.32, 0.05], [0.62, 0.26, 0.04], [0.7, 0.62, 0.045], [0.36, 0.7, 0.035]];
                for (var k = 0; k < pl.length; k++) {
                    var x = s * pl[k][0], y = s * pl[k][1], r = s * pl[k][2];
                    M.kreis(c, x, y, r); M.fs(c, '#f1ece0', s * 0.018, '#7a7466');
                    c.fillStyle = '#7a7466'; M.kreis(c, x, y, r * 0.35); c.fill();
                }
                c.fillStyle = 'rgba(80,190,120,0.7)'; M.ellipse(c, s * 0.5, s * 0.15, s * 0.12, s * 0.04, 0); c.fill();
            },

            // exit: a round brass ship hatch with a porthole window
            ausgang: function (c, s, f, offen, t) {
                var cx = s / 2, cy = s * 0.52, k;
                c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.96, s * 0.4, s * 0.04, 0); c.fill();
                M.kreis(c, cx, cy, s * 0.45); M.fs(c, M.verlauf(c, 0, cy - s * 0.45, 0, cy + s * 0.45, [0, '#ffe08a', 0.5, '#e6a93a', 1, '#a86a1c']), s * 0.05);
                c.fillStyle = '#7a4a12';
                for (k = 0; k < 8; k++) { var a = k * Math.PI / 4 + Math.PI / 8; M.kreis(c, cx + Math.cos(a) * s * 0.39, cy + Math.sin(a) * s * 0.39, s * 0.03); c.fill(); }
                c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(cx, cy, s * 0.42, Math.PI * 1.1, Math.PI * 1.45); c.arc(cx, cy, s * 0.36, Math.PI * 1.45, Math.PI * 1.1, true); c.closePath(); c.fill();
                function tuerPfad() { M.kreis(c, cx, cy, s * 0.31); }
                if (offen < 1) {
                    tuerPfad(); M.fs(c, M.radial(c, cx - s * 0.1, cy - s * 0.1, s * 0.02, s * 0.35, [0, '#4b8fb8', 1, '#173a5e']), s * 0.04);
                    // hatch wheel
                    c.strokeStyle = '#c9cfd6'; c.lineWidth = s * 0.035; c.lineCap = 'round';
                    M.kreis(c, cx, cy - s * 0.04, s * 0.15); c.stroke();
                    for (k = 0; k < 4; k++) { var b = k * Math.PI / 4 + t * 0.0; c.beginPath(); c.moveTo(cx + Math.cos(b) * s * 0.19, cy - s * 0.04 + Math.sin(b) * s * 0.19); c.lineTo(cx - Math.cos(b) * s * 0.19, cy - s * 0.04 - Math.sin(b) * s * 0.19); c.stroke(); }
                    c.fillStyle = 'rgba(255,255,255,0.45)'; M.ellipse(c, cx - s * 0.13, cy - s * 0.16, s * 0.07, s * 0.035, -0.7); c.fill();
                    vorhaengeschloss(c, s, cx, s * 0.73 + Math.sin(t * 3) * s * 0.01);
                }
                if (offen > 0) {
                    leuchten(c, s, f.portal, offen, t, tuerPfad, cx, cy);
                    c.globalAlpha = 1; tuerPfad(); c.lineWidth = s * 0.04; c.strokeStyle = L; c.stroke();
                }
            },

            gegner: function (c, s, f, t, dir, art) {
                var cx = s / 2, bl = dir === 4 ? -1 : 1, k;
                var bx = dir === 1 || dir === 3 ? 0 : 1, by = dir === 1 ? -1 : (dir === 3 ? 1 : 0);
                c.fillStyle = 'rgba(0,0,0,0.2)'; M.ellipse(c, cx, s * 0.93, s * 0.26, s * 0.045, 0); c.fill();
                if (art === 'flitzer') {
                    // pufferfish: round, a little spiky, puffs up and down, fins flap
                    var hu = f.flitzer, puff = 1 + Math.sin(t * 5) * 0.06, fl = Math.sin(t * 16) * 0.4;
                    c.save(); c.translate(cx, s * 0.52 + Math.sin(t * 3) * s * 0.02); c.scale(bl, 1);
                    // tail
                    c.save(); c.translate(-s * 0.3, 0); c.rotate(Math.sin(t * 10) * 0.25);
                    c.beginPath(); c.moveTo(0, 0); c.lineTo(-s * 0.15, -s * 0.12); c.quadraticCurveTo(-s * 0.1, 0, -s * 0.15, s * 0.12); c.closePath();
                    M.fs(c, BK.hsl(hu, 90, 55), s * 0.035); c.restore();
                    c.scale(puff, puff);
                    // spikes
                    c.fillStyle = BK.hsl(hu, 70, 40);
                    for (k = 0; k < 12; k++) {
                        var a = k * Math.PI / 6 + 0.2, r1 = s * 0.29, r2 = s * 0.36;
                        c.beginPath(); c.moveTo(Math.cos(a - 0.12) * r1, Math.sin(a - 0.12) * r1); c.lineTo(Math.cos(a) * r2, Math.sin(a) * r2); c.lineTo(Math.cos(a + 0.12) * r1, Math.sin(a + 0.12) * r1); c.closePath();
                        c.fill(); c.strokeStyle = L; c.lineWidth = s * 0.02; c.stroke();
                    }
                    M.kreis(c, 0, 0, s * 0.3);
                    M.fs(c, M.radial(c, -s * 0.08, -s * 0.1, s * 0.02, s * 0.36, [0, BK.hsl(hu + 20, 100, 75), 1, BK.hsl(hu, 90, 50)]), s * 0.045);
                    M.ellipse(c, s * 0.02, s * 0.14, s * 0.2, s * 0.12, 0); c.fillStyle = '#fff6d6'; c.fill();
                    c.fillStyle = BK.hsl(hu, 80, 38);
                    M.kreis(c, -s * 0.12, -s * 0.12, s * 0.025); c.fill(); M.kreis(c, -s * 0.04, -s * 0.2, s * 0.022); c.fill(); M.kreis(c, -s * 0.18, 0, s * 0.02); c.fill();
                    // side fin
                    c.save(); c.translate(-s * 0.02, s * 0.05); c.rotate(fl);
                    M.ellipse(c, -s * 0.06, 0, s * 0.08, s * 0.045, 0.3); M.fs(c, BK.hsl(hu, 95, 62), s * 0.025); c.restore();
                    // eyes and an o-mouth
                    M.kreis(c, s * 0.12, -s * 0.07, s * 0.075); M.fs(c, '#fff', s * 0.022);
                    c.fillStyle = L; M.kreis(c, s * 0.12 + bx * s * 0.025, -s * 0.07 + by * s * 0.025, s * 0.038); c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, s * 0.11 + bx * s * 0.025, -s * 0.09 + by * s * 0.02, s * 0.014); c.fill();
                    M.kreis(c, s * 0.26, s * 0.05, s * 0.035); M.fs(c, '#ff8fab', s * 0.02);
                    c.restore();
                    return;
                }
                // jellyfish: pulsing bell, wavy tentacles
                var hj = f.kaefer, pul = Math.sin(t * 6), sxp = 1 + pul * 0.07, syp = 1 - pul * 0.07;
                c.save(); c.translate(cx, s * 0.42 + Math.sin(t * 3) * s * 0.03);
                // tentacles
                c.lineCap = 'round';
                for (k = -2; k <= 2; k++) {
                    var x0 = k * s * 0.08;
                    c.beginPath(); c.moveTo(x0, s * 0.05);
                    for (var j = 1; j <= 5; j++) { c.lineTo(x0 + Math.sin(t * 6 + j * 1.1 + k) * s * 0.035, s * 0.05 + j * s * 0.075); }
                    c.strokeStyle = L; c.lineWidth = s * 0.055; c.stroke();
                    c.strokeStyle = BK.hsl(hj, 80, k % 2 ? 78 : 70); c.lineWidth = s * 0.028; c.stroke();
                }
                // bell
                c.save(); c.scale(sxp, syp);
                c.beginPath(); c.moveTo(-s * 0.3, s * 0.06);
                c.bezierCurveTo(-s * 0.32, -s * 0.36, s * 0.32, -s * 0.36, s * 0.3, s * 0.06);
                for (k = 0; k < 5; k++) { var xa = s * 0.3 - (k + 1) * s * 0.12; c.quadraticCurveTo(xa + s * 0.06, s * 0.14, xa, s * 0.06); }
                c.closePath();
                M.fs(c, M.radial(c, -s * 0.08, -s * 0.15, s * 0.02, s * 0.38, [0, BK.hsl(hj, 100, 88), 0.6, BK.hsl(hj, 85, 70), 1, BK.hsl(hj, 75, 55)]), s * 0.045);
                c.fillStyle = BK.hsl(hj, 100, 92, 0.8);
                M.kreis(c, -s * 0.15, -s * 0.12, s * 0.03); c.fill(); M.kreis(c, s * 0.17, -s * 0.1, s * 0.025); c.fill(); M.kreis(c, s * 0.02, -s * 0.2, s * 0.025); c.fill();
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, -s * 0.12, -s * 0.18, s * 0.08, s * 0.035, -0.5); c.fill();
                c.restore();
                // face
                for (k = -1; k <= 1; k += 2) {
                    M.kreis(c, k * s * 0.09 + bx * bl * s * 0.02, -s * 0.04, s * 0.055); M.fs(c, '#fff', s * 0.02);
                    c.fillStyle = L; M.kreis(c, k * s * 0.09 + bx * bl * s * 0.035, -s * 0.04 + by * s * 0.02, s * 0.03); c.fill();
                }
                c.fillStyle = 'rgba(255,90,150,0.5)'; M.kreis(c, -s * 0.17, s * 0.02, s * 0.03); c.fill(); M.kreis(c, s * 0.17, s * 0.02, s * 0.03); c.fill();
                c.strokeStyle = L; c.lineWidth = s * 0.025; c.beginPath(); c.arc(bx * bl * s * 0.02, s * 0.01, s * 0.045, 0.3, Math.PI - 0.3); c.stroke();
                c.restore();
            }
        }
    });
})();
