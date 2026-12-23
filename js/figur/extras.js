/* BuddelKING - figur/extras.js: tools, trails, pets and victory dances (README "Character part contract").
   werkzeug  male(c, info, f)        origin = grip in the hand, the tool points along +x
   spur      teilchen(fx, x, y, an)  spawns particles at the feet (world cells)
   begleiter male(c, info)           own unit box, feet at 0.95, looking right
   jubel     bewegung(p, t)          -> { dx, dy, dreh, sx, sy }, p runs 0..1 per loop */
(function () {
    var M = BK.m, L = BK.FL, LI = BK.LINIE, zz = BK.zz, wahl = BK.wahl;
    function laeuft(info) { return info.lauf !== null && info.lauf !== undefined; }

    // ================================================================ tools
    function stiel(c, x0, x1, farbe, d) {
        d = d || 0.055;
        c.beginPath(); c.moveTo(x0, 0); c.lineTo(x1, 0);
        c.strokeStyle = LI; c.lineWidth = d; c.stroke();
        c.strokeStyle = farbe; c.lineWidth = d - L; c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = d * 0.22; c.beginPath(); c.moveTo(x0 + 0.02, -d * 0.18); c.lineTo(x1 - 0.02, -d * 0.18); c.stroke();
    }
    function knauf(c, x, farbe) { M.rr(c, x - 0.035, -0.035, 0.07, 0.07, 0.022); M.fs(c, farbe, L * 0.7); }
    function metall(c, x0, y0, x1, y1, hell, dunkel) { return M.verlauf(c, x0, y0, x1, y1, [0, hell || '#f1f3f5', 1, dunkel || '#adb5bd']); }
    function blatt(c, x0, farbe1, farbe2) {      // the classic shovel blade
        c.beginPath(); c.moveTo(x0, -0.075); c.lineTo(x0 + 0.14, -0.065); c.quadraticCurveTo(x0 + 0.23, 0, x0 + 0.14, 0.065); c.lineTo(x0, 0.075); c.closePath();
        M.fs(c, M.verlauf(c, x0, -0.075, x0 + 0.1, 0.075, [0, farbe1, 1, farbe2]), L);
    }
    var HOLZ = '#c08a52';

    BK.teil('werkzeug', [
        {
            id: 'loeffel', n: 'Riesen-Löffel', start: true,
            male: function (c) {
                c.beginPath(); c.moveTo(-0.11, -0.028); c.lineTo(0.25, -0.018); c.lineTo(0.25, 0.018); c.lineTo(-0.11, 0.028); c.closePath();
                M.fs(c, metall(c, 0, -0.03, 0, 0.03), L * 0.8);
                M.ellipse(c, 0.35, 0, 0.11, 0.08, 0); M.fs(c, metall(c, 0.25, -0.08, 0.42, 0.08, '#ffffff', '#ced4da'), L);
                M.ellipse(c, 0.355, 0.008, 0.075, 0.052, 0); c.fillStyle = 'rgba(134,142,150,0.35)'; c.fill();
                c.fillStyle = 'rgba(255,255,255,0.9)'; M.ellipse(c, 0.32, -0.03, 0.03, 0.014, -0.3); c.fill();
            }
        },
        {
            id: 'rechen', n: 'Kinder-Rechen', start: true,
            male: function (c) {
                stiel(c, -0.11, 0.3, '#ff6b6b', 0.05);
                for (var i = 0; i < 5; i++) {
                    var y = -0.1 + i * 0.05;
                    c.beginPath(); c.moveTo(0.3, y); c.lineTo(0.39, y); c.strokeStyle = LI; c.lineWidth = 0.034; c.stroke(); c.strokeStyle = '#69db7c'; c.lineWidth = 0.034 - L; c.stroke();
                }
                M.rr(c, 0.27, -0.13, 0.06, 0.26, 0.03); M.fs(c, '#40c057', L * 0.8);
                knauf(c, -0.12, '#ffd43b');
            }
        },
        {
            id: 'strandschaufel', n: 'Strand-Schaufel', preis: 30, geschenk: true,
            male: function (c) {
                stiel(c, -0.08, 0.24, '#22b8cf', 0.05);
                M.rr(c, -0.13, -0.07, 0.05, 0.14, 0.025); M.fs(c, '#15aabf', L * 0.8);
                M.rr(c, 0.21, -0.085, 0.2, 0.17, [0.02, 0.07, 0.07, 0.02]); M.fs(c, M.verlauf(c, 0.2, -0.08, 0.4, 0.08, [0, '#99e9f2', 1, '#3bc9db']), L);
                c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 0.014; c.beginPath(); c.moveTo(0.25, -0.05); c.lineTo(0.36, -0.05); c.stroke();
                M.kreis(c, 0.33, 0.03, 0.018); c.fillStyle = '#ffd43b'; c.fill();
            }
        },
        {
            id: 'pinsel', n: 'Forscher-Pinsel', preis: 35, geschenk: true,
            male: function (c) {
                stiel(c, -0.11, 0.22, '#e8590c', 0.05);
                M.rr(c, 0.2, -0.04, 0.08, 0.08, 0.01); M.fs(c, metall(c, 0, -0.04, 0, 0.04), L * 0.8);
                c.beginPath(); c.moveTo(0.28, -0.04); c.lineTo(0.42, -0.08); c.quadraticCurveTo(0.45, 0, 0.42, 0.08); c.lineTo(0.28, 0.04); c.closePath();
                M.fs(c, M.verlauf(c, 0.28, 0, 0.44, 0, [0, '#a0522d', 1, '#f4d19b']), L);
                c.strokeStyle = 'rgba(42,24,56,0.35)'; c.lineWidth = 0.008;
                for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(0.3, i * 0.012); c.lineTo(0.42, i * 0.03); c.stroke(); }
            }
        },
        {
            id: 'gabel', n: 'Riesen-Gabel', preis: 45, geschenk: true,
            male: function (c) {
                c.beginPath(); c.moveTo(-0.11, -0.028); c.lineTo(0.22, -0.016); c.lineTo(0.22, 0.016); c.lineTo(-0.11, 0.028); c.closePath();
                M.fs(c, metall(c, 0, -0.03, 0, 0.03), L * 0.8);
                for (var i = 0; i < 4; i++) {
                    var y = -0.075 + i * 0.05;
                    c.beginPath(); c.moveTo(0.27, y); c.lineTo(0.43, y); c.strokeStyle = LI; c.lineWidth = 0.034; c.stroke(); c.strokeStyle = '#dee2e6'; c.lineWidth = 0.034 - L; c.stroke();
                }
                M.rr(c, 0.2, -0.1, 0.09, 0.2, 0.05); M.fs(c, metall(c, 0.2, -0.1, 0.29, 0.1), L);
                c.fillStyle = 'rgba(255,255,255,0.8)'; M.ellipse(c, 0.23, -0.05, 0.012, 0.03, 0); c.fill();
            }
        },
        {
            id: 'hammer', n: 'Quietsch-Hammer', preis: 50, geschenk: true,
            male: function (c) {
                stiel(c, -0.11, 0.3, '#ffd43b', 0.055);
                M.rr(c, 0.26, -0.13, 0.14, 0.26, 0.05); M.fs(c, M.verlauf(c, 0.26, -0.13, 0.4, 0.13, [0, '#ff8787', 1, '#e03131']), L);
                M.rr(c, 0.25, -0.15, 0.16, 0.05, 0.025); M.fs(c, '#4dabf7', L * 0.8);
                M.rr(c, 0.25, 0.1, 0.16, 0.05, 0.025); M.fs(c, '#4dabf7', L * 0.8);
                c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, 0.3, -0.05, 0.015, 0.04, 0); c.fill();
            }
        },
        {
            id: 'blumenschaufel', n: 'Blumen-Schaufel', preis: 60, geschenk: true,
            male: function (c, info) {
                stiel(c, -0.11, 0.24, '#51cf66', 0.05);
                c.save(); c.translate(0.08, -0.02); c.rotate(-0.7); M.ellipse(c, 0, -0.04, 0.022, 0.045, 0); M.fs(c, '#69db7c', L * 0.6); c.restore();
                c.save(); c.translate(0.14, 0.02); c.rotate(0.7); M.ellipse(c, 0, 0.04, 0.022, 0.045, 0); M.fs(c, '#69db7c', L * 0.6); c.restore();
                for (var i = 0; i < 3; i++) {
                    var w = (i - 1) * 0.55;
                    c.save(); c.translate(0.24, 0); c.rotate(w);
                    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(0.06, -0.07, 0.15, -0.035); c.quadraticCurveTo(0.2, 0, 0.15, 0.035); c.quadraticCurveTo(0.06, 0.07, 0, 0); c.closePath();
                    M.fs(c, M.verlauf(c, 0, 0, 0.18, 0, [0, '#f06595', 1, '#ffc9de']), L * 0.8);
                    c.restore();
                }
                M.kreis(c, 0.25, 0, 0.035); M.fs(c, '#ffd43b', L * 0.7);
            }
        },
        {
            id: 'spitzhacke', n: 'Spitzhacke', preis: 70, geschenk: true,
            male: function (c) {
                stiel(c, -0.11, 0.36, HOLZ, 0.055);
                c.beginPath(); c.moveTo(0.27, -0.2); c.quadraticCurveTo(0.42, -0.1, 0.42, 0); c.quadraticCurveTo(0.42, 0.1, 0.27, 0.2);
                c.quadraticCurveTo(0.37, 0.06, 0.35, 0); c.quadraticCurveTo(0.37, -0.06, 0.27, -0.2); c.closePath();
                M.fs(c, metall(c, 0.3, -0.2, 0.42, 0.2, '#f1f3f5', '#868e96'), L);
                M.rr(c, 0.33, -0.04, 0.07, 0.08, 0.015); M.fs(c, '#495057', L * 0.7);
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, 0.36, -0.1, 0.012, 0.04, -0.4); c.fill();
                knauf(c, -0.12, '#a0612c');
            }
        },
        {
            id: 'eispickel', n: 'Eis-Pickel', preis: 80, geschenk: true,
            male: function (c, info) {
                stiel(c, -0.11, 0.34, '#4dabf7', 0.052);
                for (var i = 0; i < 3; i++) { c.fillStyle = '#1c7ed6'; c.fillRect(-0.08 + i * 0.05, -0.024, 0.02, 0.048); }
                c.beginPath(); c.moveTo(0.3, -0.04); c.lineTo(0.38, -0.04); c.quadraticCurveTo(0.36, -0.14, 0.28, -0.2); c.quadraticCurveTo(0.32, -0.12, 0.3, -0.04); c.closePath();
                M.fs(c, metall(c, 0.28, -0.2, 0.38, 0, '#e7f5ff', '#74c0fc'), L * 0.9);
                M.rr(c, 0.29, -0.045, 0.1, 0.09, 0.02); M.fs(c, '#d0ebff', L * 0.9);
                c.beginPath(); c.moveTo(0.31, 0.04); c.lineTo(0.37, 0.04); c.lineTo(0.39, 0.15); c.lineTo(0.29, 0.15); c.closePath(); M.fs(c, metall(c, 0.29, 0, 0.39, 0.15, '#e7f5ff', '#74c0fc'), L * 0.9);
                M.funkel(c, 0.43, -0.12, 0.04 * (0.5 + 0.5 * Math.sin(info.t * 4)), '#fff');
            }
        },
        {
            id: 'baggerschaufel', n: 'Bagger-Schaufel', preis: 100, geschenk: true,
            male: function (c) {
                stiel(c, -0.11, 0.25, '#fcc419', 0.06);
                for (var i = 0; i < 3; i++) { c.save(); c.beginPath(); c.rect(-0.08 + i * 0.09, -0.025, 0.035, 0.05); c.clip(); c.fillStyle = '#343a40'; c.fillRect(-0.1, -0.03, 0.4, 0.06); c.restore(); }
                for (i = 0; i < 3; i++) {
                    var y = -0.06 + i * 0.06;
                    c.beginPath(); c.moveTo(0.4, y - 0.022); c.lineTo(0.46, y); c.lineTo(0.4, y + 0.022); c.closePath(); M.fs(c, '#adb5bd', L * 0.6);
                }
                c.beginPath(); c.moveTo(0.21, -0.11); c.lineTo(0.36, -0.1); c.quadraticCurveTo(0.44, -0.02, 0.41, 0.09); c.lineTo(0.21, 0.1); c.closePath();
                M.fs(c, M.verlauf(c, 0.21, -0.1, 0.4, 0.1, [0, '#ffe066', 1, '#f59f00']), L);
                c.beginPath(); c.moveTo(0.25, -0.07); c.lineTo(0.34, -0.065); c.quadraticCurveTo(0.39, 0, 0.36, 0.06); c.lineTo(0.25, 0.065); c.closePath(); c.fillStyle = 'rgba(42,24,56,0.25)'; c.fill();
                M.kreis(c, 0.23, 0, 0.025); M.fs(c, '#495057', L * 0.6);
            }
        },
        {
            id: 'bohrer', n: 'Bohrer', preis: 140, geschenk: true,
            male: function (c, info) {
                var ph = info.t * (info.grab ? 40 : 3);
                // bit with a moving spiral
                c.beginPath(); c.moveTo(0.21, -0.045); c.lineTo(0.47, 0); c.lineTo(0.21, 0.045); c.closePath();
                M.fs(c, metall(c, 0, -0.045, 0, 0.045, '#f8f9fa', '#868e96'), L * 0.8);
                c.save(); c.beginPath(); c.moveTo(0.21, -0.045); c.lineTo(0.47, 0); c.lineTo(0.21, 0.045); c.closePath(); c.clip();
                c.strokeStyle = '#495057'; c.lineWidth = 0.014;
                for (var i = -1; i < 6; i++) { var x = 0.2 + ((i * 0.05 + ph * 0.01) % 0.3 + 0.3) % 0.3; c.beginPath(); c.moveTo(x, -0.05); c.lineTo(x + 0.035, 0.05); c.stroke(); }
                c.restore();
                M.rr(c, 0.16, -0.06, 0.07, 0.12, 0.015); M.fs(c, '#495057', L * 0.8);
                // body
                M.rr(c, -0.11, -0.075, 0.29, 0.15, 0.06); M.fs(c, M.verlauf(c, 0, -0.075, 0, 0.075, [0, '#ffd43b', 1, '#f08c00']), L);
                M.rr(c, -0.06, -0.08, 0.08, 0.16, 0.02); M.fs(c, '#343a40', L * 0.7);
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.rr(c, 0.04, -0.055, 0.1, 0.022, 0.011); c.fill();
                if (info.grab) { for (i = 0; i < 2; i++) { M.funkel(c, 0.48 + zz(0, 0.05), zz(-0.06, 0.06), 0.035, '#ffe066'); } }
            }
        },
        {
            id: 'kristallschaufel', n: 'Kristall-Schaufel', preis: 180, geschenk: true,
            male: function (c, info) {
                stiel(c, -0.11, 0.24, '#9775fa', 0.052);
                knauf(c, -0.12, '#e599f7');
                var g = 0.4 + 0.25 * Math.sin(info.t * 3);
                c.save(); c.globalAlpha *= g; M.kreis(c, 0.34, 0, 0.17); c.fillStyle = M.radial(c, 0.34, 0, 0, 0.17, [0, 'rgba(150,240,255,0.9)', 1, 'rgba(150,240,255,0)']); c.fill(); c.restore();
                c.beginPath(); c.moveTo(0.21, -0.08); c.lineTo(0.34, -0.11); c.lineTo(0.47, 0); c.lineTo(0.34, 0.11); c.lineTo(0.21, 0.08); c.closePath();
                M.fs(c, M.verlauf(c, 0.21, -0.11, 0.45, 0.11, [0, '#e3fafc', 0.5, '#66d9e8', 1, '#1098ad']), L);
                c.beginPath(); c.moveTo(0.21, -0.08); c.lineTo(0.3, 0); c.lineTo(0.21, 0.08); c.moveTo(0.3, 0); c.lineTo(0.47, 0); c.moveTo(0.34, -0.11); c.lineTo(0.3, 0); c.lineTo(0.34, 0.11);
                c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 0.01; c.stroke();
                M.funkel(c, 0.4, -0.06, 0.04 * (0.4 + 0.6 * Math.abs(Math.sin(info.t * 2.5))), '#fff');
            }
        },
        {
            id: 'laserschaufel', n: 'Laser-Schaufel', preis: 250, geschenk: true,
            male: function (c, info) {
                stiel(c, -0.11, 0.22, '#495057', 0.06);
                c.fillStyle = '#3bc9db'; c.fillRect(-0.06, -0.026, 0.02, 0.052); c.fillRect(0.0, -0.026, 0.02, 0.052);
                M.rr(c, 0.17, -0.05, 0.07, 0.1, 0.02); M.fs(c, '#868e96', L * 0.8);
                var p = 0.75 + 0.25 * Math.sin(info.t * 8);
                function form() { c.beginPath(); c.moveTo(0.24, -0.075); c.lineTo(0.38, -0.065); c.quadraticCurveTo(0.47, 0, 0.38, 0.065); c.lineTo(0.24, 0.075); c.closePath(); }
                c.save();
                form(); c.globalAlpha *= 0.3 * p; c.strokeStyle = '#3bc9db'; c.lineWidth = 0.09; c.stroke();
                c.globalAlpha /= 0.3 * p;
                form(); c.fillStyle = 'rgba(59,201,219,' + (0.35 * p).toFixed(2) + ')'; c.fill();
                c.strokeStyle = '#3bc9db'; c.lineWidth = 0.035; c.stroke();
                c.strokeStyle = '#e3fafc'; c.lineWidth = 0.013; c.stroke();
                c.restore();
                M.funkel(c, 0.36, -0.03, 0.035 * p, '#fff');
            }
        },
        // ---------------------------------------------------- gift-only
        {
            id: 'lutscher', n: 'Lutscher-Schaufel', quelle: 'geschenk',
            male: function (c, info) {
                stiel(c, -0.11, 0.27, '#f8f9fa', 0.045);
                var x = 0.37, r = 0.11, farben = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#b197fc', '#ff8cc6'];
                for (var i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x, 0); c.arc(x, 0, r, i * Math.PI / 3 + info.t, (i + 1) * Math.PI / 3 + info.t); c.closePath(); c.fillStyle = farben[i]; c.fill(); }
                c.beginPath();
                for (var w = 0; w < Math.PI * 6; w += 0.2) { var q = w / (Math.PI * 6) * r; c.lineTo(x + Math.cos(w + info.t) * q, Math.sin(w + info.t) * q); }
                c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 0.012; c.stroke();
                M.kreis(c, x, 0, r); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, x - 0.04, -0.05, 0.03, 0.015, -0.6); c.fill();
            }
        },
        {
            id: 'karotte', n: 'Möhren-Schaufel', quelle: 'geschenk',
            male: function (c) {
                for (var i = 0; i < 3; i++) {
                    c.save(); c.translate(-0.07, 0); c.rotate(Math.PI + (i - 1) * 0.45);
                    M.ellipse(c, 0.07, 0, 0.07, 0.022, 0); M.fs(c, i === 1 ? '#51cf66' : '#40c057', L * 0.7); c.restore();
                }
                c.beginPath(); c.moveTo(-0.08, -0.06); c.quadraticCurveTo(0.2, -0.07, 0.45, 0); c.quadraticCurveTo(0.2, 0.07, -0.08, 0.06); c.quadraticCurveTo(-0.1, 0, -0.08, -0.06); c.closePath();
                M.fs(c, M.verlauf(c, 0, -0.06, 0, 0.06, [0, '#ffa94d', 1, '#e8590c']), L);
                c.strokeStyle = 'rgba(160,60,0,0.6)'; c.lineWidth = 0.01;
                for (i = 0; i < 4; i++) { var x = 0.02 + i * 0.09; c.beginPath(); c.moveTo(x, -0.045 + i * 0.008); c.lineTo(x + 0.02, -0.015 + i * 0.004); c.stroke(); }
                c.fillStyle = 'rgba(255,255,255,0.45)'; M.ellipse(c, 0.12, -0.03, 0.08, 0.01, 0); c.fill();
            }
        },
        // ---------------------------------------------------- trophy rewards
        {
            id: 'zauberstab', n: 'Zauberstab', quelle: 'pokal:kraefte',
            male: function (c, info) {
                stiel(c, -0.1, 0.3, '#5f3dc4', 0.045);
                c.beginPath(); c.moveTo(0.25, 0); c.lineTo(0.3, 0); c.strokeStyle = '#fff'; c.lineWidth = 0.045 - L; c.stroke();
                var p = 0.5 + 0.5 * Math.sin(info.t * 4);
                c.save(); c.globalAlpha *= 0.35 + 0.25 * p; M.kreis(c, 0.38, 0, 0.16); c.fillStyle = M.radial(c, 0.38, 0, 0, 0.16, [0, 'rgba(255,236,153,1)', 1, 'rgba(255,236,153,0)']); c.fill(); c.restore();
                c.save(); c.translate(0.38, 0); c.rotate(-info.t * 1.5);
                M.stern(c, 0, 0, 0.09, 0.04, 5); M.fs(c, M.radial(c, -0.02, -0.02, 0, 0.1, [0, '#fff9db', 1, '#fcc419']), L * 0.9);
                c.restore();
                for (var i = 0; i < 3; i++) {
                    var w = info.t * 2.2 + i * 2.1, r = 0.14 + 0.03 * Math.sin(info.t * 3 + i);
                    M.funkel(c, 0.38 + Math.cos(w) * r, Math.sin(w) * r, 0.035 * (0.5 + 0.5 * Math.sin(info.t * 5 + i * 2)), ['#fff', '#ffd8f0', '#d0ebff'][i]);
                }
            }
        },
        {
            id: 'goldschaufel', n: 'Gold-Schaufel', quelle: 'pokal:level60',
            male: function (c, info) {
                stiel(c, -0.1, 0.24, '#fcc419', 0.058);
                knauf(c, -0.13, '#e03131');
                blatt(c, 0.21, '#ffec99', '#e67700');
                c.beginPath(); c.moveTo(0.24, -0.04); c.lineTo(0.33, -0.035); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 0.014; c.stroke();
                var steine = ['#e03131', '#1c7ed6', '#2f9e44'];
                for (var i = 0; i < 3; i++) { M.kreis(c, 0.27 + i * 0.045, 0.025 - Math.abs(i - 1) * 0.012, 0.018); M.fs(c, steine[i], L * 0.45); }
                M.funkel(c, 0.36, -0.05, 0.05 * (0.3 + 0.7 * Math.abs(Math.sin(info.t * 2.2))), '#fff');
                M.funkel(c, 0.06, -0.04, 0.03 * (0.3 + 0.7 * Math.abs(Math.sin(info.t * 2.2 + 1.5))), '#fff');
            }
        }
    ]);

    // ================================================================ trails
    // own particle look: painter(c, x, y, g, q, o) - x/y/g already in pixels; o = the particle (o.w rotation, o.alter age)
    function eigen(fx, o, maler) {
        o.form = 'eigen';
        var p = fx.neu(o);
        p.custom = function (c, x, y, g, q) { maler(c, x, y, g, q, p); };
        return p;
    }
    var BUNT = ['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#b197fc', '#ff8cc6'];
    function maleBlase(c, x, y, g, q, o) {
        M.kreis(c, x, y, g);
        c.fillStyle = M.radial(c, x - g * 0.3, y - g * 0.3, g * 0.1, g, [0, 'rgba(255,255,255,0.1)', 0.7, 'rgba(140,215,255,0.35)', 1, 'rgba(240,140,220,0.6)']);
        c.fill();
        c.strokeStyle = 'rgba(77,171,247,0.85)'; c.lineWidth = g * 0.14; c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.9)'; M.ellipse(c, x - g * 0.38, y - g * 0.38, g * 0.22, g * 0.13, -0.8); c.fill();
    }
    function maleFlocke(c, x, y, g, q, o) {
        c.save(); c.translate(x, y); c.rotate(o.w); c.strokeStyle = o.farbe; c.lineWidth = g * 0.22; c.lineCap = 'round';
        for (var k = 0; k < 6; k++) {
            c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(g, 0);
            c.moveTo(g * 0.55, 0); c.lineTo(g * 0.8, -g * 0.22); c.moveTo(g * 0.55, 0); c.lineTo(g * 0.8, g * 0.22); c.stroke();
        }
        c.restore();
    }
    function maleFlamme(c, x, y, g, q, o) {
        c.save(); c.translate(x, y); c.rotate(Math.sin(o.alter * 14 + o.saat) * 0.15);
        c.beginPath(); c.moveTo(0, -g * 1.5); c.quadraticCurveTo(g * 1.1, -g * 0.2, g * 0.7, g * 0.5); c.quadraticCurveTo(0, g * 1.1, -g * 0.7, g * 0.5); c.quadraticCurveTo(-g * 1.1, -g * 0.2, 0, -g * 1.5); c.closePath();
        c.fillStyle = q < 0.4 ? '#ff922b' : '#ff6b6b'; c.fill();
        c.beginPath(); c.moveTo(0, -g * 0.7); c.quadraticCurveTo(g * 0.55, 0, g * 0.35, g * 0.45); c.quadraticCurveTo(0, g * 0.75, -g * 0.35, g * 0.45); c.quadraticCurveTo(-g * 0.55, 0, 0, -g * 0.7); c.closePath();
        c.fillStyle = '#ffe066'; c.fill();
        c.restore();
    }
    function maleBlume(c, x, y, g, q, o) {
        var s = Math.min(1, o.alter * 6);
        s = s < 1 ? BK.huepf(s) : 1;
        g *= s;
        c.fillStyle = '#40c057'; M.ellipse(c, x - g * 0.9, y + g * 0.5, g * 0.6, g * 0.25, 0.4); c.fill();
        c.fillStyle = o.farbe;
        for (var i = 0; i < 5; i++) { var w = i * Math.PI * 2 / 5 + o.w; M.kreis(c, x + Math.cos(w) * g * 0.6, y + Math.sin(w) * g * 0.6, g * 0.5); c.fill(); }
        c.fillStyle = '#ffe066'; M.kreis(c, x, y, g * 0.38); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.7)'; M.kreis(c, x - g * 0.12, y - g * 0.12, g * 0.12); c.fill();
    }
    function malePfote(c, x, y, g, q, o) {
        c.save(); c.translate(x, y); c.rotate(o.w); c.fillStyle = o.farbe;
        M.ellipse(c, 0, g * 0.25, g * 0.55, g * 0.45, 0); c.fill();
        for (var i = 0; i < 4; i++) { var w = -Math.PI / 2 + (i - 1.5) * 0.55; M.ellipse(c, Math.cos(w) * g * 0.85, Math.sin(w) * g * 0.85 + g * 0.15, g * 0.2, g * 0.25, w + Math.PI / 2); c.fill(); }
        c.restore();
    }
    function maleSplitter(c, x, y, g, q, o) {
        c.save(); c.translate(x, y); c.rotate(o.w);
        c.beginPath(); c.moveTo(0, -g * 1.2); c.lineTo(g * 0.6, 0); c.lineTo(0, g * 1.2); c.lineTo(-g * 0.6, 0); c.closePath();
        c.fillStyle = o.farbe; c.fill();
        c.beginPath(); c.moveTo(0, -g * 1.2); c.lineTo(g * 0.6, 0); c.lineTo(0, 0); c.closePath(); c.fillStyle = 'rgba(255,255,255,0.55)'; c.fill();
        c.restore();
    }
    function maleKrone(c, x, y, g, q, o) {
        c.save(); c.translate(x, y); c.rotate(o.w * 0.2);
        c.beginPath(); c.moveTo(-g, g * 0.55); c.lineTo(-g * 1.1, -g * 0.6); c.lineTo(-g * 0.5, -g * 0.05); c.lineTo(0, -g * 0.85); c.lineTo(g * 0.5, -g * 0.05); c.lineTo(g * 1.1, -g * 0.6); c.lineTo(g, g * 0.55); c.closePath();
        c.fillStyle = '#ffd43b'; c.fill(); c.strokeStyle = '#e8a700'; c.lineWidth = g * 0.16; c.lineJoin = 'round'; c.stroke();
        c.fillStyle = '#ff4d6d'; M.kreis(c, 0, g * 0.15, g * 0.2); c.fill();
        c.fillStyle = '#fff'; M.kreis(c, 0, -g * 0.85, g * 0.14); c.fill();
        c.restore();
    }
    function maleMuenze(c, x, y, g, q, o) {
        var b = Math.abs(Math.cos(o.alter * 9 + o.saat));
        M.ellipse(c, x, y, g * Math.max(0.15, b), g, 0); c.fillStyle = '#f59f00'; c.fill();
        M.ellipse(c, x, y, g * Math.max(0.1, b) * 0.78, g * 0.78, 0); c.fillStyle = '#ffd43b'; c.fill();
        if (b > 0.5) { c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, x - g * 0.25 * b, y - g * 0.3, g * 0.15 * b, g * 0.25, 0); c.fill(); }
    }
    function maleRegenbogen(c, x, y, g, q, o) {
        var farben = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#b197fc'];
        c.lineWidth = g * 0.2; c.lineCap = 'butt';
        for (var k = 0; k < 6; k++) { c.beginPath(); c.arc(x, y + g * 0.4, g * (1.2 - k * 0.19), Math.PI, Math.PI * 2); c.strokeStyle = farben[k]; c.stroke(); }
        c.lineCap = 'round';
    }
    function malePixel(c, x, y, g, q, o) {
        c.fillStyle = o.farbe; c.fillRect(x - g, y - g, g * 2, g * 2);
        c.fillStyle = 'rgba(255,255,255,0.45)'; c.fillRect(x - g, y - g, g * 2, g * 0.6);
    }
    function maleNote(c, x, y, g, q, o) {
        c.save(); c.translate(x, y); c.rotate(Math.sin(o.alter * 6 + o.saat) * 0.3); c.fillStyle = o.farbe; c.strokeStyle = o.farbe; c.lineWidth = g * 0.22;
        M.ellipse(c, 0, 0, g * 0.55, g * 0.42, -0.4); c.fill();
        c.beginPath(); c.moveTo(g * 0.45, -g * 0.1); c.lineTo(g * 0.45, -g * 1.7); c.quadraticCurveTo(g * 1.1, -g * 1.4, g * 1.0, -g * 0.8); c.stroke();
        c.restore();
    }
    function maleKonfetti(c, x, y, g, q, o) {
        c.save(); c.translate(x, y); c.rotate(o.w); c.scale(1, Math.cos(o.alter * 10 + o.saat)); c.fillStyle = o.farbe; c.fillRect(-g, -g * 0.55, g * 2, g * 1.1); c.restore();
    }

    BK.teil('spur', [
        {
            id: 'pfoten', n: 'Pfotenspur', start: true,
            teilchen: function (fx, x, y, an) {
                eigen(fx, { x: x + zz(-0.12, 0.12), y: y + 0.08, leben: 1.6, groesse: 0.09, farbe: 'rgba(120,72,40,0.75)', w: (an.blick || 1) * Math.PI / 2, reib: 1 }, malePfote);
            }
        },
        {
            id: 'blaetter', n: 'Blätterwirbel', start: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 3; i++) { fx.neu({ x: x + zz(-0.3, 0.3), y: y + zz(-0.3, 0), vx: zz(-0.8, 0.8), vy: zz(-1.2, -0.4), ay: 1.2, leben: zz(0.9, 1.4), groesse: zz(0.07, 0.11), form: 'blatt', farbe: wahl(['#51cf66', '#94d82d', '#ffa94d', '#fcc419']), dreh: zz(-3, 3), w: zz(0, 6) }); }
            }
        },
        {
            id: 'herzen', n: 'Herzchen', preis: 30, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 2; i++) { fx.neu({ x: x + zz(-0.25, 0.25), y: y + zz(-0.4, -0.1), vx: zz(-0.3, 0.3), vy: zz(-1, -0.5), ay: -0.2, leben: zz(0.8, 1.2), groesse: zz(0.08, 0.13), form: 'herz', farbe: wahl(['#ff6b8a', '#ff8cc6', '#f03e3e', '#ffa8c5']), dreh: zz(-1.5, 1.5) }); }
            }
        },
        {
            id: 'blasen', n: 'Blubberblasen', preis: 35, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 3; i++) { eigen(fx, { x: x + zz(-0.3, 0.3), y: y + zz(-0.4, 0), vx: zz(-0.2, 0.2), vy: zz(-1.1, -0.5), ay: -0.4, leben: zz(0.8, 1.3), groesse: zz(0.04, 0.08), reib: 0.97 }, maleBlase); }
            }
        },
        {
            id: 'schnee', n: 'Schneeflocken', preis: 40, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 3; i++) { eigen(fx, { x: x + zz(-0.35, 0.35), y: y + zz(-0.6, -0.2), vx: zz(-0.3, 0.3), vy: zz(-0.3, 0.2), ay: 0.35, leben: zz(1, 1.6), groesse: zz(0.06, 0.1), farbe: wahl(['#ffffff', '#a5d8ff', '#74c0fc']), dreh: zz(-2, 2), reib: 0.96 }, maleFlocke); }
            }
        },
        {
            id: 'noten', n: 'Musiknoten', preis: 45, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 2; i++) { eigen(fx, { x: x + zz(-0.25, 0.25), y: y + zz(-0.5, -0.2), vx: zz(-0.4, 0.4), vy: zz(-1, -0.6), ay: -0.1, leben: zz(0.9, 1.3), groesse: zz(0.08, 0.11), farbe: wahl(['#f06595', '#7950f2', '#1c7ed6', '#0ca678', '#f76707']), saat: zz(0, 6) }, maleNote); }
            }
        },
        {
            id: 'pixel', n: 'Pixel-Spur', preis: 50, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 4; i++) { eigen(fx, { x: Math.round((x + zz(-0.35, 0.35)) * 8) / 8, y: Math.round((y + zz(-0.4, 0)) * 8) / 8, vy: wahl([-0.25, -0.5]), leben: zz(0.6, 1.1), groesse: 0.05, farbe: wahl(['#40c057', '#4dabf7', '#ff6b6b', '#ffd43b', '#be4bdb']), reib: 1 }, malePixel); }
            }
        },
        {
            id: 'funken', n: 'Funkenregen', preis: 55, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 5; i++) { var w = -Math.PI / 2 + zz(-1.2, 1.2), v = zz(1.5, 3); fx.neu({ x: x + zz(-0.15, 0.15), y: y - 0.1, vx: Math.cos(w) * v, vy: Math.sin(w) * v, ay: 6, leben: zz(0.35, 0.6), groesse: zz(0.06, 0.1), form: 'funkel', farbe: wahl(['#fff3bf', '#ffd43b', '#ff922b']), reib: 0.92 }); }
            }
        },
        {
            id: 'blumen', n: 'Blumenwiese', preis: 60, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 2; i++) { eigen(fx, { x: x + zz(-0.35, 0.35), y: y + zz(0.02, 0.12), leben: zz(1.4, 2), groesse: zz(0.08, 0.12), farbe: wahl(['#ff8cc6', '#ffffff', '#ffd43b', '#b197fc', '#ff6b6b']), w: zz(0, 1.2), reib: 1 }, maleBlume); }
            }
        },
        {
            id: 'feuer', n: 'Feuerflämmchen', preis: 70, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 3; i++) { eigen(fx, { x: x + zz(-0.25, 0.25), y: y + zz(-0.05, 0.08), vx: zz(-0.2, 0.2), vy: zz(-1.2, -0.6), leben: zz(0.45, 0.7), groesse: zz(0.07, 0.11), saat: zz(0, 6), reib: 0.95 }, maleFlamme); }
            }
        },
        {
            id: 'glitzer', n: 'Glitzer', preis: 75, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 6; i++) { fx.neu({ x: x + zz(-0.4, 0.4), y: y + zz(-0.7, 0.05), vx: zz(-0.2, 0.2), vy: zz(-0.4, 0), leben: zz(0.5, 1), groesse: zz(0.04, 0.09), form: 'funkel', farbe: wahl(['#ffffff', '#ffd43b', '#ff8cc6', '#66d9e8', '#b197fc']), reib: 0.95 }); }
            }
        },
        {
            id: 'kristalle', n: 'Kristallsplitter', preis: 90, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 3; i++) { var w = -Math.PI / 2 + zz(-1, 1), v = zz(1, 2.2); eigen(fx, { x: x + zz(-0.2, 0.2), y: y - 0.1, vx: Math.cos(w) * v, vy: Math.sin(w) * v, ay: 5, leben: zz(0.6, 0.9), groesse: zz(0.065, 0.1), farbe: wahl(['#66d9e8', '#da77f2', '#748ffc', '#63e6be', '#ff8cc6']), dreh: zz(-6, 6), w: zz(0, 6), reib: 0.95 }, maleSplitter); }
            }
        },
        {
            id: 'muenzen', n: 'Goldmünzen', preis: 120, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 2; i++) { eigen(fx, { x: x + zz(-0.2, 0.2), y: y - 0.1, vx: zz(-1, 1), vy: zz(-3, -2), ay: 9, leben: zz(0.6, 0.8), groesse: zz(0.07, 0.09), saat: zz(0, 6), reib: 0.98 }, maleMuenze); }
            }
        },
        {
            id: 'sternenstaub', n: 'Sternenstaub', preis: 150, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 4; i++) {
                    var stern = i % 2 === 0;
                    fx.neu({ x: x + zz(-0.35, 0.35), y: y + zz(-0.6, 0), vx: zz(-0.3, 0.3), vy: zz(-0.6, -0.1), leben: zz(0.8, 1.4), groesse: stern ? zz(0.05, 0.08) : zz(0.03, 0.06), form: stern ? 'stern' : 'kreis', farbe: wahl(['#9775fa', '#748ffc', '#da77f2', '#ffd43b', '#ffffff']), dreh: zz(-3, 3), reib: 0.96 });
                }
                fx.neu({ x: x + zz(-0.2, 0.2), y: y + zz(-0.5, -0.1), leben: 0.7, groesse: 0.09, form: 'funkel', farbe: '#e599f7', reib: 1 });
            }
        },
        // ---------------------------------------------------- gift-only
        {
            id: 'seifenblasen', n: 'Seifenblasen', quelle: 'geschenk',
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 2; i++) { eigen(fx, { x: x + zz(-0.3, 0.3), y: y + zz(-0.5, -0.1), vx: zz(-0.4, 0.4), vy: zz(-0.7, -0.3), ay: -0.15, leben: zz(1.3, 2), groesse: zz(0.09, 0.15), reib: 0.98, wachs: 0.3 }, maleBlase); }
            }
        },
        // ---------------------------------------------------- trophy rewards
        {
            id: 'regenbogen', n: 'Regenbogenspur', quelle: 'pokal:level30',
            teilchen: function (fx, x, y) {
                eigen(fx, { x: x + zz(-0.1, 0.1), y: y - 0.05, vy: -0.25, leben: 0.9, groesse: 0.17, reib: 0.95 }, maleRegenbogen);
                for (var i = 0; i < 2; i++) { fx.neu({ x: x + zz(-0.3, 0.3), y: y + zz(-0.4, -0.1), vy: zz(-0.5, -0.1), leben: zz(0.5, 0.9), groesse: zz(0.05, 0.08), form: 'funkel', farbe: '#ffffff', reib: 0.95 }); }
            }
        },
        {
            id: 'konfetti', n: 'Konfetti-Party', quelle: 'pokal:geschenke10',
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 6; i++) { var w = -Math.PI / 2 + zz(-1.1, 1.1), v = zz(1.6, 3); eigen(fx, { x: x + zz(-0.1, 0.1), y: y - 0.1, vx: Math.cos(w) * v, vy: Math.sin(w) * v, ay: 5, leben: zz(0.8, 1.2), groesse: zz(0.045, 0.065), farbe: wahl(BUNT), dreh: zz(-8, 8), w: zz(0, 6), saat: zz(0, 6), reib: 0.93 }, maleKonfetti); }
            }
        },
        {
            id: 'kronenglanz', n: 'Kronen-Glanz', quelle: 'pokal:sterne40',
            teilchen: function (fx, x, y) {
                eigen(fx, { x: x + zz(-0.25, 0.25), y: y + zz(-0.4, -0.15), vx: zz(-0.2, 0.2), vy: zz(-0.8, -0.4), leben: zz(0.9, 1.3), groesse: zz(0.08, 0.11), dreh: zz(-1, 1), reib: 0.96 }, maleKrone);
                for (var i = 0; i < 3; i++) { fx.neu({ x: x + zz(-0.4, 0.4), y: y + zz(-0.6, 0), vy: zz(-0.4, 0), leben: zz(0.5, 0.9), groesse: zz(0.05, 0.09), form: 'funkel', farbe: wahl(['#fff3bf', '#ffd43b', '#ffffff']), reib: 0.95 }); }
            }
        }
    ]);

    // ================================================================ pets
    function auge(c, x, y, r, zu) {
        if (zu) { c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x, y + r * 0.7, x + r, y); c.strokeStyle = LI; c.lineWidth = L; c.stroke(); return; }
        M.ellipse(c, x, y, r * 0.85, r, 0); c.fillStyle = LI; c.fill();
        c.fillStyle = '#fff'; M.kreis(c, x + r * 0.25, y - r * 0.35, r * 0.36); c.fill();
    }
    function blinzelt(info) { return (info.t % 3.7) < 0.12; }
    function wange(c, x, y, r) { c.fillStyle = 'rgba(255,120,150,0.5)'; M.ellipse(c, x, y, r, r * 0.6, 0); c.fill(); }
    function bein(c, x, y0, y1, farbe, d) {
        c.beginPath(); c.moveTo(x, y0); c.lineTo(x, y1);
        c.strokeStyle = LI; c.lineWidth = d || 0.09; c.stroke(); c.strokeStyle = farbe; c.lineWidth = (d || 0.09) - L * 2; c.stroke();
    }
    // four legs: x positions, swing with info.lauf
    function vierBeine(c, info, xs, y0, farbe, d) {
        var ph = laeuft(info) ? info.lauf : 0, sw = laeuft(info) ? 0.035 : 0;
        for (var i = 0; i < xs.length; i++) {
            var o = Math.sin(ph + (i % 2 ? Math.PI : 0)) * sw;
            bein(c, xs[i] + o, y0, 0.92, farbe, d);
        }
    }
    function lacheln(c, x, y, b) { c.beginPath(); c.moveTo(x - b, y); c.quadraticCurveTo(x, y + b * 0.9, x + b, y); c.strokeStyle = LI; c.lineWidth = L * 0.9; c.stroke(); }
    function schweben(info, h) { return -h + Math.sin(info.t * 3) * 0.035; }
    function flatter(info, schnell) { return Math.sin(info.t * (schnell || (laeuft(info) ? 14 : 7))); }
    var W = L * 1.3;      // outline of pets (they are drawn small)

    BK.teil('begleiter', [
        {
            id: 'hund', n: 'Hündchen', start: true,
            male: function (c, info) {
                var wedel = Math.sin(info.t * (laeuft(info) ? 16 : 8)) * 0.35;
                c.save(); c.translate(0.22, 0.62); c.rotate(-0.8 + wedel); M.ellipse(c, 0, -0.08, 0.04, 0.1, 0); M.fs(c, '#e0a96d', W); c.restore();
                vierBeine(c, info, [0.28, 0.36, 0.52, 0.6], 0.74, '#d4955a');
                M.ellipse(c, 0.44, 0.68, 0.23, 0.15, 0); M.fs(c, M.radial(c, 0.38, 0.6, 0.02, 0.26, [0, '#f3c48f', 1, '#e0a96d']), W);
                M.ellipse(c, 0.36, 0.64, 0.08, 0.06, 0.3); c.fillStyle = '#b07a46'; c.fill();
                M.kreis(c, 0.66, 0.47, 0.19); M.fs(c, M.radial(c, 0.6, 0.4, 0.02, 0.2, [0, '#f3c48f', 1, '#e0a96d']), W);
                M.ellipse(c, 0.8, 0.54, 0.1, 0.075, 0); M.fs(c, '#fff3e0', W * 0.8);
                M.ellipse(c, 0.89, 0.51, 0.04, 0.032, 0); c.fillStyle = LI; c.fill();
                if (laeuft(info)) { M.ellipse(c, 0.83, 0.62, 0.025, 0.04, 0); M.fs(c, '#ff8fa3', W * 0.6); }
                lacheln(c, 0.8, 0.58, 0.035);
                c.save(); c.translate(0.56, 0.36); c.rotate(0.35 + Math.sin(info.t * 3) * 0.08); M.ellipse(c, 0, 0.09, 0.055, 0.11, 0); M.fs(c, '#8b5a2b', W); c.restore();
                auge(c, 0.72, 0.43, 0.035, blinzelt(info));
                wange(c, 0.73, 0.53, 0.03);
            }
        },
        {
            id: 'schnecke', n: 'Schnecke', start: true,
            male: function (c, info) {
                var st = laeuft(info) ? Math.sin(info.lauf * 2) * 0.04 : 0;
                c.beginPath(); c.moveTo(0.12 - st, 0.92); c.quadraticCurveTo(0.12 - st, 0.8, 0.4, 0.8); c.lineTo(0.72, 0.78); c.quadraticCurveTo(0.86 + st, 0.76, 0.88 + st, 0.6);
                c.quadraticCurveTo(0.92 + st, 0.5, 0.82 + st, 0.5); c.quadraticCurveTo(0.74 + st, 0.52, 0.74 + st, 0.66); c.lineTo(0.74, 0.86); c.quadraticCurveTo(0.7, 0.93, 0.6, 0.93); c.closePath();
                M.fs(c, M.verlauf(c, 0, 0.5, 0, 0.93, [0, '#d8f5a2', 1, '#94d82d']), W);
                c.strokeStyle = LI; c.lineWidth = L * 0.8;
                c.beginPath(); c.moveTo(0.8 + st, 0.52); c.lineTo(0.76 + st, 0.36); c.moveTo(0.86 + st, 0.52); c.lineTo(0.9 + st, 0.37); c.stroke();
                auge(c, 0.76 + st, 0.35, 0.033, blinzelt(info)); auge(c, 0.9 + st, 0.36, 0.033, blinzelt(info));
                lacheln(c, 0.86 + st, 0.6, 0.03);
                M.kreis(c, 0.44, 0.6, 0.22); M.fs(c, M.radial(c, 0.38, 0.52, 0.02, 0.24, [0, '#ffc9a0', 1, '#f76707']), W);
                c.beginPath();
                for (var w = 0; w < Math.PI * 4.2; w += 0.2) { var r = 0.18 * (1 - w / (Math.PI * 4.6)); c.lineTo(0.44 + Math.cos(w + 2) * r, 0.6 + Math.sin(w + 2) * r); }
                c.strokeStyle = '#c2410c'; c.lineWidth = 0.022; c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, 0.36, 0.48, 0.05, 0.025, -0.6); c.fill();
            }
        },
        {
            id: 'katze', n: 'Kätzchen', preis: 40, geschenk: true,
            male: function (c, info) {
                var sw = Math.sin(info.t * 2.5) * 0.06;
                c.beginPath(); c.moveTo(0.24, 0.68); c.quadraticCurveTo(0.06, 0.6, 0.12 + sw, 0.38); c.strokeStyle = LI; c.lineWidth = 0.08; c.stroke(); c.strokeStyle = '#ff922b'; c.lineWidth = 0.08 - L * 2; c.stroke();
                vierBeine(c, info, [0.3, 0.38, 0.52, 0.6], 0.74, '#fd7e14', 0.08);
                M.ellipse(c, 0.44, 0.69, 0.22, 0.14, 0); M.fs(c, M.radial(c, 0.38, 0.62, 0.02, 0.25, [0, '#ffc078', 1, '#ff922b']), W);
                c.strokeStyle = '#e8590c'; c.lineWidth = 0.022;
                for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0.34 + i * 0.08, 0.56); c.lineTo(0.33 + i * 0.08, 0.64); c.stroke(); }
                c.beginPath(); c.moveTo(0.54, 0.38); c.lineTo(0.56, 0.2); c.lineTo(0.66, 0.3); c.closePath(); M.fs(c, '#ff922b', W);
                c.beginPath(); c.moveTo(0.74, 0.3); c.lineTo(0.84, 0.19); c.lineTo(0.85, 0.37); c.closePath(); M.fs(c, '#ff922b', W);
                M.kreis(c, 0.69, 0.46, 0.18); M.fs(c, M.radial(c, 0.63, 0.4, 0.02, 0.2, [0, '#ffc078', 1, '#ff922b']), W);
                c.beginPath(); c.moveTo(0.57, 0.33); c.lineTo(0.58, 0.25); c.lineTo(0.63, 0.31); c.closePath(); c.fillStyle = '#ffa8c5'; c.fill();
                c.strokeStyle = '#e8590c'; c.lineWidth = 0.02; c.beginPath(); c.moveTo(0.66, 0.3); c.lineTo(0.67, 0.36); c.moveTo(0.71, 0.29); c.lineTo(0.71, 0.35); c.stroke();
                auge(c, 0.66, 0.46, 0.035, blinzelt(info)); auge(c, 0.79, 0.46, 0.035, blinzelt(info));
                M.ellipse(c, 0.74, 0.53, 0.025, 0.018, 0); c.fillStyle = '#ff6b8a'; c.fill();
                lacheln(c, 0.72, 0.57, 0.025); lacheln(c, 0.77, 0.57, 0.025);
                c.strokeStyle = LI; c.lineWidth = L * 0.5; c.beginPath(); c.moveTo(0.8, 0.54); c.lineTo(0.92, 0.52); c.moveTo(0.8, 0.56); c.lineTo(0.92, 0.58); c.stroke();
            }
        },
        {
            id: 'hase', n: 'Häschen', preis: 45, geschenk: true,
            male: function (c, info) {
                var hop = laeuft(info) ? -Math.abs(Math.sin(info.lauf)) * 0.1 : 0;
                c.save(); c.translate(0, hop);
                M.kreis(c, 0.22, 0.7, 0.06); M.fs(c, '#fff', W);
                M.ellipse(c, 0.62, 0.86, 0.09, 0.05, 0); M.fs(c, '#f1f3f5', W);
                M.ellipse(c, 0.42, 0.7, 0.2, 0.17, 0); M.fs(c, M.radial(c, 0.36, 0.62, 0.02, 0.24, [0, '#ffffff', 1, '#dee2e6']), W);
                M.ellipse(c, 0.34, 0.86, 0.1, 0.05, 0); M.fs(c, '#f1f3f5', W);
                var oh = Math.sin(info.t * 2) * 0.06;
                for (var i = 0; i < 2; i++) {
                    c.save(); c.translate(0.6 + i * 0.1, 0.36); c.rotate(-0.25 + i * 0.35 + oh * (i ? 1 : -1));
                    M.ellipse(c, 0, -0.13, 0.05, 0.14, 0); M.fs(c, '#f8f9fa', W);
                    M.ellipse(c, 0, -0.12, 0.022, 0.09, 0); c.fillStyle = '#ffa8c5'; c.fill(); c.restore();
                }
                M.kreis(c, 0.68, 0.48, 0.16); M.fs(c, M.radial(c, 0.63, 0.42, 0.02, 0.18, [0, '#ffffff', 1, '#e9ecef']), W);
                auge(c, 0.73, 0.45, 0.033, blinzelt(info));
                M.ellipse(c, 0.83, 0.5, 0.025, 0.018, 0); c.fillStyle = '#ff6b8a'; c.fill();
                wange(c, 0.75, 0.54, 0.03); lacheln(c, 0.8, 0.55, 0.025);
                c.restore();
            }
        },
        {
            id: 'schildkroete', n: 'Schildkröte', preis: 50, geschenk: true,
            male: function (c, info) {
                var ph = laeuft(info) ? info.lauf * 0.6 : 0, sw = laeuft(info) ? 0.03 : 0;
                for (var i = 0; i < 4; i++) { M.ellipse(c, 0.26 + i * 0.15 + Math.sin(ph + i * Math.PI) * sw, 0.87, 0.05, 0.06, 0); M.fs(c, '#94d82d', W); }
                var kx = 0.82 + Math.sin(info.t * 1.5) * 0.015;
                M.kreis(c, kx, 0.68, 0.11); M.fs(c, M.radial(c, kx - 0.03, 0.64, 0.01, 0.12, [0, '#d8f5a2', 1, '#94d82d']), W);
                auge(c, kx + 0.03, 0.66, 0.03, blinzelt(info)); lacheln(c, kx + 0.04, 0.72, 0.03); wange(c, kx - 0.01, 0.72, 0.025);
                c.beginPath(); c.moveTo(0.14, 0.82); c.quadraticCurveTo(0.14, 0.42, 0.46, 0.42); c.quadraticCurveTo(0.78, 0.42, 0.78, 0.82); c.closePath();
                M.fs(c, M.radial(c, 0.38, 0.5, 0.02, 0.4, [0, '#69db7c', 1, '#2b8a3e']), W);
                c.fillStyle = '#8ce99a';
                var pl = [[0.46, 0.56], [0.3, 0.66], [0.62, 0.66], [0.46, 0.74]];
                for (i = 0; i < pl.length; i++) { M.ellipse(c, pl[i][0], pl[i][1], 0.07, 0.05, 0); c.fill(); }
                M.rr(c, 0.12, 0.79, 0.68, 0.05, 0.025); M.fs(c, '#ffe066', W * 0.8);
            }
        },
        {
            id: 'pinguin', n: 'Pinguin', preis: 55, geschenk: true,
            male: function (c, info) {
                var wa = laeuft(info) ? Math.sin(info.lauf) * 0.15 : Math.sin(info.t * 2) * 0.03;
                c.save(); c.translate(0.5, 0.92); c.rotate(wa); c.translate(-0.5, -0.92);
                M.ellipse(c, 0.42, 0.9, 0.08, 0.035, 0); M.fs(c, '#ff922b', W); M.ellipse(c, 0.6, 0.9, 0.08, 0.035, 0); M.fs(c, '#ff922b', W);
                M.ellipse(c, 0.5, 0.6, 0.22, 0.31, 0); M.fs(c, M.radial(c, 0.44, 0.45, 0.02, 0.35, [0, '#495057', 1, '#212529']), W);
                M.ellipse(c, 0.55, 0.66, 0.15, 0.23, 0); c.fillStyle = '#fff'; c.fill();
                c.save(); c.translate(0.32, 0.6); c.rotate(0.3 + flatter(info, 6) * 0.15); M.ellipse(c, 0, 0.06, 0.05, 0.13, 0); M.fs(c, '#343a40', W); c.restore();
                auge(c, 0.56, 0.44, 0.032, blinzelt(info)); auge(c, 0.68, 0.44, 0.032, blinzelt(info));
                c.beginPath(); c.moveTo(0.66, 0.5); c.lineTo(0.8, 0.53); c.lineTo(0.66, 0.56); c.closePath(); M.fs(c, '#ffa94d', W * 0.8);
                wange(c, 0.58, 0.53, 0.028); wange(c, 0.72, 0.56, 0.022);
                c.restore();
            }
        },
        {
            id: 'fuchs', n: 'Füchschen', preis: 60, geschenk: true,
            male: function (c, info) {
                var sw = Math.sin(info.t * 2.5) * 0.05;
                c.save(); c.translate(0.24, 0.68); c.rotate(-0.5 + sw);
                M.ellipse(c, -0.1, -0.06, 0.15, 0.08, -0.3); M.fs(c, '#ff8c42', W);
                M.ellipse(c, -0.2, -0.1, 0.06, 0.05, -0.3); c.fillStyle = '#fff'; c.fill();
                c.restore();
                vierBeine(c, info, [0.3, 0.38, 0.52, 0.6], 0.74, '#5c3a21', 0.08);
                M.ellipse(c, 0.44, 0.68, 0.22, 0.14, 0); M.fs(c, M.radial(c, 0.38, 0.6, 0.02, 0.25, [0, '#ffa94d', 1, '#f76707']), W);
                M.ellipse(c, 0.56, 0.72, 0.09, 0.08, 0); c.fillStyle = '#fff4e6'; c.fill();
                c.beginPath(); c.moveTo(0.55, 0.38); c.lineTo(0.56, 0.18); c.lineTo(0.68, 0.32); c.closePath(); M.fs(c, '#f76707', W);
                c.beginPath(); c.moveTo(0.73, 0.32); c.lineTo(0.84, 0.17); c.lineTo(0.85, 0.38); c.closePath(); M.fs(c, '#f76707', W);
                c.beginPath(); c.moveTo(0.52, 0.42); c.quadraticCurveTo(0.55, 0.27, 0.7, 0.28); c.quadraticCurveTo(0.84, 0.3, 0.86, 0.42); c.lineTo(0.96, 0.53); c.quadraticCurveTo(0.8, 0.66, 0.62, 0.6); c.quadraticCurveTo(0.5, 0.55, 0.52, 0.42); c.closePath();
                M.fs(c, M.radial(c, 0.64, 0.38, 0.02, 0.22, [0, '#ffa94d', 1, '#f76707']), W);
                c.beginPath(); c.moveTo(0.62, 0.48); c.quadraticCurveTo(0.8, 0.5, 0.96, 0.53); c.quadraticCurveTo(0.8, 0.66, 0.62, 0.6); c.closePath(); c.fillStyle = '#fff4e6'; c.fill();
                M.kreis(c, 0.95, 0.52, 0.025); c.fillStyle = LI; c.fill();
                auge(c, 0.74, 0.42, 0.032, blinzelt(info));
                wange(c, 0.7, 0.52, 0.025);
            }
        },
        {
            id: 'igel', n: 'Igel', preis: 65, geschenk: true,
            male: function (c, info) {
                vierBeine(c, info, [0.36, 0.6], 0.8, '#8d5524', 0.07);
                c.beginPath(); c.moveTo(0.16, 0.86);
                for (var i = 0; i <= 16; i++) {
                    var w = Math.PI * 0.95 + i * Math.PI * 0.95 / 16, r = i % 2 ? 0.25 : 0.34;
                    c.lineTo(0.44 + Math.cos(w) * r, 0.78 + Math.sin(w) * r * 0.9);
                }
                c.lineTo(0.7, 0.86); c.closePath();
                M.fs(c, M.radial(c, 0.38, 0.58, 0.02, 0.33, [0, '#b07a46', 1, '#5c3a21']), W);
                c.strokeStyle = '#d4a373'; c.lineWidth = 0.014;
                for (i = 0; i < 6; i++) { var sw2 = Math.PI * 1.08 + i * 0.13; c.beginPath(); c.moveTo(0.44 + Math.cos(sw2) * 0.12, 0.78 + Math.sin(sw2) * 0.11); c.lineTo(0.44 + Math.cos(sw2) * 0.22, 0.78 + Math.sin(sw2) * 0.2); c.stroke(); }
                M.kreis(c, 0.4, 0.46, 0.06); M.fs(c, '#ff6b6b', W * 0.8);
                c.strokeStyle = '#5c3a21'; c.lineWidth = 0.015; c.beginPath(); c.moveTo(0.4, 0.4); c.lineTo(0.41, 0.36); c.stroke();
                c.fillStyle = '#51cf66'; M.ellipse(c, 0.43, 0.37, 0.025, 0.012, -0.4); c.fill();
                c.beginPath(); c.moveTo(0.58, 0.55); c.quadraticCurveTo(0.8, 0.58, 0.92, 0.72); c.quadraticCurveTo(0.8, 0.88, 0.6, 0.86); c.closePath();
                M.fs(c, M.radial(c, 0.68, 0.64, 0.02, 0.25, [0, '#fff0db', 1, '#f4d19b']), W);
                M.kreis(c, 0.92, 0.72, 0.03); c.fillStyle = LI; c.fill();
                auge(c, 0.74, 0.68, 0.03, blinzelt(info)); wange(c, 0.72, 0.77, 0.025);
            }
        },
        {
            id: 'panda', n: 'Panda', preis: 80, geschenk: true,
            male: function (c, info) {
                vierBeine(c, info, [0.3, 0.38, 0.52, 0.6], 0.76, '#343a40', 0.1);
                M.ellipse(c, 0.44, 0.69, 0.23, 0.16, 0); M.fs(c, M.radial(c, 0.38, 0.62, 0.02, 0.26, [0, '#ffffff', 1, '#dee2e6']), W);
                M.ellipse(c, 0.5, 0.62, 0.1, 0.08, 0.3); c.fillStyle = '#343a40'; c.fill();
                M.kreis(c, 0.56, 0.3, 0.06); M.fs(c, '#343a40', W); M.kreis(c, 0.8, 0.31, 0.06); M.fs(c, '#343a40', W);
                M.kreis(c, 0.68, 0.46, 0.19); M.fs(c, M.radial(c, 0.62, 0.4, 0.02, 0.21, [0, '#ffffff', 1, '#e9ecef']), W);
                M.ellipse(c, 0.63, 0.45, 0.05, 0.06, 0.4); c.fillStyle = '#343a40'; c.fill();
                M.ellipse(c, 0.77, 0.45, 0.05, 0.06, -0.4); c.fillStyle = '#343a40'; c.fill();
                c.fillStyle = '#fff'; M.kreis(c, 0.64, 0.44, 0.015); c.fill(); M.kreis(c, 0.78, 0.44, 0.015); c.fill();
                M.ellipse(c, 0.72, 0.53, 0.03, 0.02, 0); c.fillStyle = LI; c.fill();
                lacheln(c, 0.72, 0.56, 0.03); wange(c, 0.6, 0.54, 0.025); wange(c, 0.83, 0.54, 0.025);
                c.save(); c.translate(0.86, 0.68); c.rotate(-0.3);
                M.rr(c, -0.02, -0.18, 0.04, 0.26, 0.015); M.fs(c, '#82c91e', W * 0.7);
                c.fillStyle = '#40c057'; M.ellipse(c, 0.04, -0.12, 0.04, 0.014, -0.5); c.fill();
                c.restore();
            }
        },
        {
            id: 'eule', n: 'Eule', preis: 85, geschenk: true,
            male: function (c, info) {
                var y = schweben(info, 0.1), fl = flatter(info);
                c.save(); c.translate(0, y);
                for (var s = -1; s <= 1; s += 2) {
                    c.save(); c.translate(0.5 + s * 0.17, 0.56); c.rotate(s * (0.4 + fl * 0.5));
                    M.ellipse(c, s * 0.09, 0, 0.11, 0.06, 0); M.fs(c, '#8c5a3c', W); c.restore();
                }
                M.ellipse(c, 0.5, 0.58, 0.2, 0.24, 0); M.fs(c, M.radial(c, 0.44, 0.48, 0.02, 0.28, [0, '#b07a54', 1, '#7c4a2d']), W);
                M.ellipse(c, 0.52, 0.66, 0.12, 0.14, 0); c.fillStyle = '#f4d19b'; c.fill();
                c.strokeStyle = '#c08a52'; c.lineWidth = 0.014;
                for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0.47 + i * 0.03, 0.62 + (i % 2) * 0.04); c.lineTo(0.49 + i * 0.03, 0.645 + (i % 2) * 0.04); c.lineTo(0.51 + i * 0.03, 0.62 + (i % 2) * 0.04); c.stroke(); }
                c.beginPath(); c.moveTo(0.36, 0.38); c.lineTo(0.38, 0.28); c.lineTo(0.45, 0.36); c.closePath(); M.fs(c, '#7c4a2d', W);
                c.beginPath(); c.moveTo(0.58, 0.36); c.lineTo(0.66, 0.28); c.lineTo(0.66, 0.39); c.closePath(); M.fs(c, '#7c4a2d', W);
                M.kreis(c, 0.45, 0.47, 0.075); M.fs(c, '#fff', W * 0.7); M.kreis(c, 0.6, 0.47, 0.075); M.fs(c, '#fff', W * 0.7);
                auge(c, 0.47, 0.475, 0.042, blinzelt(info)); auge(c, 0.62, 0.475, 0.042, blinzelt(info));
                c.beginPath(); c.moveTo(0.5, 0.53); c.lineTo(0.56, 0.53); c.lineTo(0.53, 0.59); c.closePath(); M.fs(c, '#ffa94d', W * 0.7);
                c.strokeStyle = '#f08c00'; c.lineWidth = 0.025; c.beginPath(); c.moveTo(0.45, 0.8); c.lineTo(0.45, 0.85); c.moveTo(0.56, 0.8); c.lineTo(0.56, 0.85); c.stroke();
                c.restore();
            }
        },
        {
            id: 'fischglas', n: 'Fisch im Glas', preis: 90, geschenk: true,
            male: function (c, info) {
                var rad = laeuft(info) ? info.lauf * 1.5 : 0;
                M.rr(c, 0.22, 0.8, 0.56, 0.06, 0.03); M.fs(c, '#c08a52', W);
                for (var s = 0; s < 2; s++) {
                    var wx = 0.3 + s * 0.4; M.kreis(c, wx, 0.88, 0.055); M.fs(c, '#495057', W);
                    c.strokeStyle = '#adb5bd'; c.lineWidth = 0.012; c.beginPath(); c.moveTo(wx + Math.cos(rad) * 0.035, 0.88 + Math.sin(rad) * 0.035); c.lineTo(wx - Math.cos(rad) * 0.035, 0.88 - Math.sin(rad) * 0.035); c.stroke();
                }
                var gx = 0.5, gy = 0.56, r = 0.24;
                c.save(); M.kreis(c, gx, gy, r); c.clip();
                c.fillStyle = 'rgba(208,235,255,0.35)'; c.fillRect(0, 0, 1, 1);
                var wl = Math.sin(info.t * 2) * 0.01;
                c.beginPath(); c.moveTo(0, gy - r * 0.45 + wl); c.quadraticCurveTo(gx, gy - r * 0.55 - wl, 1, gy - r * 0.45 + wl); c.lineTo(1, 1); c.lineTo(0, 1); c.closePath();
                c.fillStyle = M.verlauf(c, 0, gy - r * 0.5, 0, gy + r, [0, 'rgba(116,192,252,0.75)', 1, 'rgba(28,126,214,0.85)']); c.fill();
                var fxp = gx + Math.sin(info.t * 1.4) * 0.08, ri = Math.cos(info.t * 1.4) >= 0 ? 1 : -1, fyp = gy + 0.04 + Math.sin(info.t * 2.3) * 0.03;
                c.save(); c.translate(fxp, fyp); c.scale(ri, 1);
                c.beginPath(); c.moveTo(-0.07, 0); c.lineTo(-0.13, -0.05 + Math.sin(info.t * 10) * 0.01); c.lineTo(-0.13, 0.05 + Math.sin(info.t * 10) * 0.01); c.closePath(); M.fs(c, '#ff922b', L);
                M.ellipse(c, 0, 0, 0.08, 0.055, 0); M.fs(c, M.radial(c, -0.02, -0.02, 0, 0.09, [0, '#ffd8a8', 1, '#fd7e14']), L);
                auge(c, 0.035, -0.01, 0.018, false);
                c.restore();
                c.fillStyle = 'rgba(255,255,255,0.8)';
                for (var i = 0; i < 3; i++) { var q = (info.t * 0.6 + i / 3) % 1; M.kreis(c, gx + 0.1 + Math.sin(q * 9 + i) * 0.015, gy + r * 0.8 - q * r * 1.2, 0.012 + i * 0.004); c.fill(); }
                M.ellipse(c, gx, gy + r * 0.95, r * 0.7, 0.05, 0); c.fillStyle = '#ffe066'; c.fill();
                c.restore();
                M.kreis(c, gx, gy, r); c.strokeStyle = LI; c.lineWidth = W; c.stroke();
                M.ellipse(c, gx, gy - r * 0.92, r * 0.48, 0.03, 0); M.fs(c, 'rgba(231,245,255,0.9)', W * 0.8);
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, gx - r * 0.6, gy - r * 0.2, 0.025, 0.07, 0.3); c.fill();
            }
        },
        {
            id: 'biene', n: 'Bienchen', preis: 95, geschenk: true,
            male: function (c, info) {
                var y = schweben(info, 0.15), fl = flatter(info, 40);
                c.save(); c.translate(0, y);
                c.save(); c.globalAlpha *= 0.85;
                M.ellipse(c, 0.44, 0.44 - fl * 0.02, 0.09, 0.13 + fl * 0.03, -0.4); M.fs(c, 'rgba(231,245,255,0.95)', W * 0.7);
                M.ellipse(c, 0.56, 0.43 - fl * 0.02, 0.08, 0.12 + fl * 0.03, 0.4); M.fs(c, 'rgba(208,235,255,0.95)', W * 0.7);
                c.restore();
                c.beginPath(); c.moveTo(0.2, 0.62); c.lineTo(0.28, 0.59); c.lineTo(0.28, 0.66); c.closePath(); M.fs(c, '#343a40', W * 0.6);
                M.ellipse(c, 0.48, 0.62, 0.22, 0.16, 0); M.fs(c, '#ffd43b', W);
                c.save(); M.ellipse(c, 0.48, 0.62, 0.22, 0.16, 0); c.clip(); c.fillStyle = '#343a40';
                c.fillRect(0.36, 0.4, 0.06, 0.5); c.fillRect(0.48, 0.4, 0.06, 0.5); c.restore();
                M.ellipse(c, 0.48, 0.62, 0.22, 0.16, 0); c.strokeStyle = LI; c.lineWidth = W; c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, 0.4, 0.53, 0.06, 0.025, -0.3); c.fill();
                M.kreis(c, 0.72, 0.58, 0.12); M.fs(c, '#ffd43b', W);
                c.strokeStyle = LI; c.lineWidth = L * 0.8; c.beginPath(); c.moveTo(0.72, 0.47); c.quadraticCurveTo(0.72, 0.38, 0.78, 0.36); c.moveTo(0.78, 0.48); c.quadraticCurveTo(0.82, 0.4, 0.88, 0.4); c.stroke();
                M.kreis(c, 0.78, 0.36, 0.018); c.fillStyle = LI; c.fill(); M.kreis(c, 0.88, 0.4, 0.018); c.fill();
                auge(c, 0.76, 0.56, 0.032, blinzelt(info)); wange(c, 0.76, 0.63, 0.025); lacheln(c, 0.8, 0.62, 0.025);
                c.restore();
            }
        },
        {
            id: 'roboterball', n: 'Roboter-Ball', preis: 110, geschenk: true,
            male: function (c, info) {
                var y = schweben(info, 0.1);
                c.save(); c.translate(0, y);
                var fl = 0.7 + Math.random() * 0.3;
                c.beginPath(); c.moveTo(0.44, 0.8); c.quadraticCurveTo(0.5, 0.8 + 0.12 * fl, 0.56, 0.8); c.closePath(); c.fillStyle = '#ffa94d'; c.fill();
                c.beginPath(); c.moveTo(0.47, 0.8); c.quadraticCurveTo(0.5, 0.8 + 0.07 * fl, 0.53, 0.8); c.closePath(); c.fillStyle = '#fff3bf'; c.fill();
                c.strokeStyle = LI; c.lineWidth = L; c.beginPath(); c.moveTo(0.5, 0.34); c.lineTo(0.5, 0.24); c.stroke();
                M.kreis(c, 0.5, 0.22, 0.035); M.fs(c, Math.sin(info.t * 5) > 0 ? '#ff6b6b' : '#a51111', W * 0.7);
                M.kreis(c, 0.5, 0.57, 0.24); M.fs(c, M.radial(c, 0.42, 0.47, 0.02, 0.27, [0, '#ffffff', 1, '#adb5bd']), W);
                c.strokeStyle = '#868e96'; c.lineWidth = 0.014; c.beginPath(); c.arc(0.5, 0.57, 0.24, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
                M.rr(c, 0.44, 0.44, 0.27, 0.17, 0.07); M.fs(c, '#1c3d5a', W * 0.8);
                if (blinzelt(info)) { c.fillStyle = '#3bc9db'; c.fillRect(0.5, 0.52, 0.05, 0.015); c.fillRect(0.6, 0.52, 0.05, 0.015); }
                else { c.fillStyle = '#3bc9db'; M.rr(c, 0.51, 0.48, 0.035, 0.07, 0.017); c.fill(); M.rr(c, 0.61, 0.48, 0.035, 0.07, 0.017); c.fill(); }
                c.fillStyle = 'rgba(255,255,255,0.5)'; M.ellipse(c, 0.38, 0.45, 0.05, 0.03, -0.6); c.fill();
                c.restore();
            }
        },
        {
            id: 'dinobaby', n: 'Dino-Baby', preis: 130, geschenk: true,
            male: function (c, info) {
                c.beginPath(); c.moveTo(0.3, 0.66); c.quadraticCurveTo(0.1, 0.7, 0.06, 0.84); c.quadraticCurveTo(0.2, 0.82, 0.32, 0.8); c.closePath(); M.fs(c, '#38d9a9', W);
                vierBeine(c, info, [0.36, 0.52], 0.78, '#20c997', 0.1);
                M.ellipse(c, 0.44, 0.7, 0.18, 0.15, 0); M.fs(c, M.radial(c, 0.38, 0.62, 0.02, 0.22, [0, '#96f2d7', 1, '#38d9a9']), W);
                M.ellipse(c, 0.5, 0.74, 0.08, 0.08, 0); c.fillStyle = '#fff3bf'; c.fill();
                c.fillStyle = '#20c997'; M.kreis(c, 0.35, 0.64, 0.025); c.fill(); M.kreis(c, 0.42, 0.6, 0.018); c.fill();
                M.ellipse(c, 0.66, 0.5, 0.2, 0.17, 0); M.fs(c, M.radial(c, 0.6, 0.44, 0.02, 0.22, [0, '#96f2d7', 1, '#38d9a9']), W);
                auge(c, 0.72, 0.5, 0.04, blinzelt(info)); wange(c, 0.75, 0.59, 0.03); lacheln(c, 0.8, 0.58, 0.035);
                c.fillStyle = LI; M.kreis(c, 0.83, 0.48, 0.008); c.fill();
                // egg shell on the head
                c.beginPath(); c.moveTo(0.48, 0.42);
                var zp = [[0.53, 0.37], [0.57, 0.42], [0.62, 0.36], [0.67, 0.41], [0.72, 0.35], [0.76, 0.4], [0.82, 0.37], [0.84, 0.42]];
                for (var i = 0; i < zp.length; i++) { c.lineTo(zp[i][0], zp[i][1]); }
                c.quadraticCurveTo(0.84, 0.22, 0.66, 0.21); c.quadraticCurveTo(0.48, 0.22, 0.48, 0.42); c.closePath();
                M.fs(c, M.radial(c, 0.62, 0.26, 0.01, 0.2, [0, '#ffffff', 1, '#f1e3c8']), W);
                c.fillStyle = '#ffc9c9'; M.kreis(c, 0.6, 0.28, 0.018); c.fill(); M.kreis(c, 0.74, 0.3, 0.014); c.fill();
            }
        },
        {
            id: 'einhorn', n: 'Einhorn-Pony', preis: 220, geschenk: true,
            male: function (c, info) {
                var sw = Math.sin(info.t * 2.5) * 0.04, regen = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#b197fc'];
                for (var i = 0; i < 5; i++) { c.beginPath(); c.moveTo(0.24, 0.6 + i * 0.012); c.quadraticCurveTo(0.08, 0.62 + i * 0.03, 0.1 + sw, 0.82 + i * 0.012); c.strokeStyle = regen[i]; c.lineWidth = 0.03; c.stroke(); }
                vierBeine(c, info, [0.3, 0.38, 0.52, 0.6], 0.74, '#f8f9fa', 0.08);
                for (i = 0; i < 4; i++) { var ph = laeuft(info) ? Math.sin(info.lauf + (i % 2 ? Math.PI : 0)) * 0.035 : 0; M.rr(c, [0.3, 0.38, 0.52, 0.6][i] + ph - 0.03, 0.88, 0.06, 0.04, 0.012); M.fs(c, '#f783ac', W * 0.6); }
                M.ellipse(c, 0.44, 0.66, 0.22, 0.14, 0); M.fs(c, M.radial(c, 0.38, 0.6, 0.02, 0.25, [0, '#ffffff', 1, '#e9ecef']), W);
                c.beginPath(); c.moveTo(0.56, 0.62); c.lineTo(0.62, 0.42); c.lineTo(0.74, 0.46); c.lineTo(0.66, 0.68); c.closePath(); M.fs(c, '#f8f9fa', W);
                M.ellipse(c, 0.73, 0.4, 0.14, 0.11, 0.25); M.fs(c, M.radial(c, 0.68, 0.36, 0.02, 0.16, [0, '#ffffff', 1, '#e9ecef']), W);
                M.ellipse(c, 0.83, 0.45, 0.06, 0.05, 0.25); c.fillStyle = '#ffdeeb'; c.fill();
                for (i = 0; i < 5; i++) { M.kreis(c, 0.6 - i * 0.012, 0.32 + i * 0.065, 0.045); c.fillStyle = regen[i]; c.fill(); }
                c.beginPath(); c.moveTo(0.7, 0.3); c.lineTo(0.8, 0.1); c.lineTo(0.79, 0.31); c.closePath(); M.fs(c, M.verlauf(c, 0.7, 0.3, 0.8, 0.1, [0, '#f59f00', 1, '#fff3bf']), W * 0.8);
                c.beginPath(); c.moveTo(0.64, 0.3); c.lineTo(0.66, 0.2); c.lineTo(0.7, 0.29); c.closePath(); M.fs(c, '#f8f9fa', W * 0.8);
                auge(c, 0.75, 0.38, 0.03, blinzelt(info)); wange(c, 0.76, 0.46, 0.025);
                M.funkel(c, 0.86, 0.14, 0.04 * (0.4 + 0.6 * Math.abs(Math.sin(info.t * 3))), '#fff3bf');
            }
        },
        // ---------------------------------------------------- gift-only
        {
            id: 'geist', n: 'Kleiner Geist', quelle: 'geschenk',
            male: function (c, info) {
                var y = schweben(info, 0.08);
                c.save(); c.translate(0, y); c.globalAlpha *= 0.92;
                c.beginPath(); c.moveTo(0.26, 0.82); c.lineTo(0.26, 0.5); c.arc(0.5, 0.5, 0.24, Math.PI, 0); c.lineTo(0.74, 0.82);
                for (var i = 0; i < 4; i++) { var x0 = 0.74 - i * 0.12, ph = Math.sin(info.t * 5 + i) * 0.02; c.quadraticCurveTo(x0 - 0.03, 0.9 + ph, x0 - 0.06, 0.84); c.quadraticCurveTo(x0 - 0.09, 0.78 - ph, x0 - 0.12, 0.82); }
                c.closePath();
                M.fs(c, M.radial(c, 0.42, 0.4, 0.02, 0.4, [0, '#ffffff', 1, '#dbe4ff']), W);
                c.restore();
                c.save(); c.translate(0, y);
                auge(c, 0.52, 0.5, 0.04, blinzelt(info)); auge(c, 0.66, 0.5, 0.04, blinzelt(info));
                M.ellipse(c, 0.6, 0.62, 0.03, 0.035, 0); M.fs(c, '#5f3dc4', W * 0.6);
                wange(c, 0.47, 0.58, 0.03); wange(c, 0.71, 0.58, 0.03);
                c.restore();
            }
        },
        {
            id: 'wolke', n: 'Wölkchen', quelle: 'geschenk',
            male: function (c, info) {
                var y = schweben(info, 0.16);
                c.save(); c.translate(0, y);
                c.fillStyle = '#74c0fc';
                for (var i = 0; i < 3; i++) { var q = (info.t * 1.2 + i / 3) % 1; c.globalAlpha = 1 - q; M.ellipse(c, 0.36 + i * 0.13, 0.7 + q * 0.25, 0.014, 0.024, 0); c.fill(); }
                c.globalAlpha = 1;
                var kr = [[0.3, 0.55, 0.13], [0.46, 0.46, 0.16], [0.63, 0.5, 0.14], [0.74, 0.58, 0.1], [0.5, 0.6, 0.15]];
                for (i = 0; i < kr.length; i++) { M.kreis(c, kr[i][0], kr[i][1], kr[i][2] + L * 0.6); c.fillStyle = LI; c.fill(); }
                for (i = 0; i < kr.length; i++) { M.kreis(c, kr[i][0], kr[i][1], kr[i][2]); c.fillStyle = M.radial(c, kr[i][0] - 0.04, kr[i][1] - 0.05, 0.01, kr[i][2], [0, '#ffffff', 1, '#e7f5ff']); c.fill(); }
                auge(c, 0.5, 0.53, 0.035, blinzelt(info)); auge(c, 0.62, 0.53, 0.035, blinzelt(info));
                lacheln(c, 0.56, 0.6, 0.035); wange(c, 0.45, 0.6, 0.03); wange(c, 0.68, 0.6, 0.03);
                c.restore();
            }
        },
        // ---------------------------------------------------- trophy rewards
        {
            id: 'gluehwuermchen', n: 'Glühwürmchen', quelle: 'pokal:sterne10',
            male: function (c, info) {
                var y = schweben(info, 0.2), fl = flatter(info, 30), p = 0.6 + 0.4 * Math.sin(info.t * 4);
                c.save(); c.translate(0, y);
                c.save(); c.globalAlpha *= 0.45 * p; M.kreis(c, 0.38, 0.62, 0.3); c.fillStyle = M.radial(c, 0.38, 0.62, 0, 0.3, [0, 'rgba(255,240,120,1)', 1, 'rgba(255,240,120,0)']); c.fill(); c.restore();
                c.save(); c.globalAlpha *= 0.8;
                M.ellipse(c, 0.5, 0.45 - fl * 0.02, 0.07, 0.12, -0.4); M.fs(c, 'rgba(231,245,255,0.9)', W * 0.6);
                M.ellipse(c, 0.6, 0.45 - fl * 0.02, 0.06, 0.1, 0.4); M.fs(c, 'rgba(231,245,255,0.9)', W * 0.6);
                c.restore();
                M.ellipse(c, 0.38, 0.62, 0.13, 0.11, 0); M.fs(c, M.radial(c, 0.36, 0.6, 0.01, 0.14, [0, '#ffffff', 0.4, '#fff3a0', 1, '#ffd43b']), W);
                M.ellipse(c, 0.56, 0.58, 0.1, 0.09, 0); M.fs(c, '#5f3dc4', W);
                M.kreis(c, 0.7, 0.52, 0.1); M.fs(c, M.radial(c, 0.67, 0.49, 0.01, 0.11, [0, '#9775fa', 1, '#6741d9']), W);
                c.strokeStyle = LI; c.lineWidth = L * 0.8; c.beginPath(); c.moveTo(0.72, 0.43); c.quadraticCurveTo(0.74, 0.34, 0.8, 0.33); c.moveTo(0.76, 0.44); c.quadraticCurveTo(0.82, 0.38, 0.87, 0.39); c.stroke();
                M.kreis(c, 0.8, 0.33, 0.016); c.fillStyle = '#ffd43b'; c.fill(); M.kreis(c, 0.87, 0.39, 0.016); c.fill();
                auge(c, 0.74, 0.51, 0.03, blinzelt(info)); wange(c, 0.73, 0.57, 0.022);
                M.funkel(c, 0.2, 0.5 + Math.sin(info.t * 2) * 0.05, 0.035 * p, '#fff3bf');
                c.restore();
            }
        },
        {
            id: 'drache', n: 'Mini-Drache', quelle: 'pokal:level100',
            male: function (c, info) {
                var y = schweben(info, 0.1), fl = flatter(info, laeuft(info) ? 12 : 6);
                c.save(); c.translate(0, y);
                // tail with a heart tip
                c.beginPath(); c.moveTo(0.3, 0.66); c.quadraticCurveTo(0.12, 0.76, 0.12, 0.6); c.strokeStyle = LI; c.lineWidth = 0.075; c.stroke(); c.strokeStyle = '#51cf66'; c.lineWidth = 0.075 - L * 2; c.stroke();
                M.herz(c, 0.11, 0.55, 0.05); M.fs(c, '#ff8cc6', W * 0.8);
                // back wing
                c.save(); c.translate(0.44, 0.52); c.rotate(-0.4 - fl * 0.4);
                c.beginPath(); c.moveTo(0, 0); c.lineTo(-0.06, -0.26); c.quadraticCurveTo(-0.12, -0.16, -0.22, -0.18); c.quadraticCurveTo(-0.16, -0.06, -0.2, 0.0); c.closePath(); M.fs(c, '#e599f7', W);
                c.restore();
                vierBeine(c, info, [0.38, 0.54], 0.76, '#40c057', 0.09);
                M.ellipse(c, 0.46, 0.66, 0.19, 0.15, 0); M.fs(c, M.radial(c, 0.4, 0.58, 0.02, 0.22, [0, '#8ce99a', 1, '#40c057']), W);
                M.ellipse(c, 0.52, 0.7, 0.1, 0.1, 0); c.fillStyle = '#ffec99'; c.fill();
                c.strokeStyle = '#f59f00'; c.lineWidth = 0.01; for (var i = 0; i < 3; i++) { c.beginPath(); c.moveTo(0.45, 0.65 + i * 0.04); c.lineTo(0.59, 0.65 + i * 0.04); c.stroke(); }
                // spikes on the back
                for (i = 0; i < 3; i++) { var sx = 0.3 + i * 0.08; c.beginPath(); c.moveTo(sx - 0.03, 0.55 - i * 0.02); c.lineTo(sx, 0.47 - i * 0.02); c.lineTo(sx + 0.03, 0.54 - i * 0.025); c.closePath(); M.fs(c, '#ff922b', W * 0.7); }
                // head
                M.kreis(c, 0.68, 0.46, 0.15); M.fs(c, M.radial(c, 0.63, 0.41, 0.02, 0.17, [0, '#8ce99a', 1, '#40c057']), W);
                M.ellipse(c, 0.8, 0.5, 0.09, 0.07, 0); M.fs(c, '#69db7c', W);
                c.fillStyle = LI; M.kreis(c, 0.85, 0.48, 0.01); c.fill();
                c.beginPath(); c.moveTo(0.6, 0.34); c.lineTo(0.56, 0.24); c.lineTo(0.65, 0.31); c.closePath(); M.fs(c, '#ffe066', W * 0.7);
                c.beginPath(); c.moveTo(0.7, 0.32); c.lineTo(0.72, 0.21); c.lineTo(0.76, 0.33); c.closePath(); M.fs(c, '#ffe066', W * 0.7);
                auge(c, 0.71, 0.44, 0.035, blinzelt(info)); wange(c, 0.72, 0.53, 0.025); lacheln(c, 0.8, 0.54, 0.03);
                // front wing
                c.save(); c.translate(0.48, 0.54); c.rotate(-0.2 - fl * 0.5);
                c.beginPath(); c.moveTo(0, 0); c.lineTo(-0.04, -0.3); c.quadraticCurveTo(-0.11, -0.19, -0.22, -0.21); c.quadraticCurveTo(-0.15, -0.08, -0.21, -0.02); c.closePath(); M.fs(c, '#da77f2', W);
                c.restore();
                // little puffs of smoke now and then
                var q = (info.t * 0.8) % 1;
                if (q < 0.5) { c.save(); c.globalAlpha *= 1 - q * 2; M.kreis(c, 0.92 + q * 0.12, 0.46 - q * 0.1, 0.02 + q * 0.05); c.fillStyle = '#dee2e6'; c.fill(); c.restore(); }
                c.restore();
            }
        }
    ]);

    // ================================================================ victory dances
    var PI = Math.PI;
    // rotation around the middle of the figure (the renderer rotates around the feet)
    function umMitte(w, hoch) { var r = 0.32; return { dx: -r * Math.sin(w), dy: -r + r * Math.cos(w) - (hoch || 0), dreh: w }; }
    BK.teil('jubel', [
        {
            id: 'winken', n: 'Winke-Winke', start: true,
            bewegung: function (p) { return { dreh: Math.sin(p * PI * 4) * 0.18, dy: -Math.abs(Math.sin(p * PI * 4)) * 0.04 }; }
        },
        {
            id: 'hampelmann', n: 'Hampelmann', start: true,
            bewegung: function (p) {
                var q = Math.abs(Math.sin(p * PI * 4));
                return { dy: -q * 0.14, sx: 1 + (q > 0.5 ? 0.18 : -0.05), sy: 1 + (q > 0.5 ? -0.08 : 0.08) };
            }
        },
        {
            id: 'wackeltanz', n: 'Wackeltanz', preis: 40, geschenk: true,
            bewegung: function (p) {
                var s = Math.sin(p * PI * 6);
                return { dx: s * 0.06, dreh: s * 0.22, dy: -Math.abs(Math.cos(p * PI * 6)) * 0.05, sy: 1 + Math.abs(s) * 0.05 };
            }
        },
        {
            id: 'einbein', n: 'Hüpf auf einem Bein', preis: 50, geschenk: true,
            bewegung: function (p) {
                var q = Math.abs(Math.sin(p * PI * 8));
                return { dy: -q * 0.09, dreh: 0.22 + Math.sin(p * PI * 2) * 0.05, dx: Math.sin(p * PI * 2) * 0.05 };
            }
        },
        {
            id: 'moonwalk', n: 'Rutsch-Tanz', preis: 70, geschenk: true,
            bewegung: function (p) {
                var v = Math.cos(p * PI * 2);
                return { dx: Math.sin(p * PI * 2) * 0.15, sx: v > 0 ? -1 : 1, dreh: v > 0 ? 0.06 : -0.06, dy: -Math.abs(Math.sin(p * PI * 8)) * 0.02 };
            }
        },
        {
            id: 'riesensprung', n: 'Riesensprung', preis: 80, geschenk: true,
            bewegung: function (p) {
                if (p < 0.15) { var d = Math.sin(p / 0.15 * PI); return { sx: 1 + d * 0.15, sy: 1 - d * 0.2 }; }
                if (p < 0.85) { var q = (p - 0.15) / 0.7; return { dy: -Math.sin(q * PI) * 0.6, sx: 0.92, sy: 1.1, dreh: Math.sin(q * PI * 2) * 0.1 }; }
                var e = Math.sin((p - 0.85) / 0.15 * PI); return { sx: 1 + e * 0.2, sy: 1 - e * 0.25 };
            }
        },
        {
            id: 'drehwirbel', n: 'Drehwirbel', preis: 100, geschenk: true,
            bewegung: function (p) { return { dy: -Math.sin(p * PI) * 0.3, sx: Math.cos((p - 0.18) * PI * 8), dreh: Math.sin(p * PI * 2) * 0.08 }; }
        },
        {
            id: 'kopfstand', n: 'Kopfstand', preis: 120, geschenk: true,
            bewegung: function (p) {
                var k = p < 0.25 ? BK.weich(p / 0.25) : (p < 0.75 ? 1 : 1 - BK.weich((p - 0.75) / 0.25));
                var m = umMitte(k * PI, k * 0.19 + Math.sin(k * PI) * 0.15);
                m.dy += k * 0.02 + (p > 0.25 && p < 0.75 ? Math.sin((p - 0.25) * PI * 8) * 0.015 : 0);
                return m;
            }
        },
        // ---------------------------------------------------- gift-only
        {
            id: 'flummi', n: 'Flummi', quelle: 'geschenk',
            bewegung: function (p) {
                // three bounces, each lower
                var t = p * 3, n = Math.floor(t), q = t - n, h = [0.34, 0.2, 0.1][n] || 0.1;
                var flug = Math.sin(q * PI), quetsch = q < 0.12 ? (0.12 - q) / 0.12 : (q > 0.88 ? (q - 0.88) / 0.12 : 0);
                return { dy: -flug * h, sx: 1 + quetsch * 0.2, sy: 1 - quetsch * 0.22 };
            }
        },
        // ---------------------------------------------------- trophy rewards
        {
            id: 'salto', n: 'Salto', quelle: 'pokal:level10',
            bewegung: function (p) {
                if (p < 0.12) { var d = Math.sin(p / 0.12 * PI); return { sx: 1 + d * 0.12, sy: 1 - d * 0.18 }; }
                if (p > 0.88) { var e = Math.sin((p - 0.88) / 0.12 * PI); return { sx: 1 + e * 0.15, sy: 1 - e * 0.2 }; }
                var q = (p - 0.12) / 0.76;
                return umMitte(-BK.weich(q) * PI * 2, Math.sin(q * PI) * 0.45);
            }
        }
    ]);
})();
