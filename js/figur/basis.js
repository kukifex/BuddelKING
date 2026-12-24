/* BuddelKING - figur/basis.js: the start parts and one reference part per slot.
   Fields of every part: id (unique in its slot), n (German name), and how it is unlocked:
     start: true              free from the beginning
     preis: <coins>           can be bought in the wardrobe
     quelle: 'geschenk'       only from gift boxes (after levels, surprise egg)
     quelle: 'welt:<id>'      reward for finishing all levels of a world
     quelle: 'pokal:<id>'     reward of a trophy
   A part may have preis AND be in gift boxes (geschenk: true). */
(function () {
    var M = BK.m, T = BK.ft, L = BK.FL;

    // ------------------------------------------------------------- bodies
    BK.teil('koerper', [
        {
            id: 'maulwurf', n: 'Maulwurf', start: true,
            anker: { augen: { x: 0.57, y: 0.37, abstand: 0.12, r: 0.05 } },
            male: function (c, f, a, info) {
                T.arm2(c, f, a, info, f.dunkel);
                T.beine(c, f, a, info, f.dunkel, '#ff9eb5');
                T.rumpf(c, a, f.haupt, f.bauch);
                // ears
                M.kreis(c, a.kopf.x - 0.17, a.kopf.y - 0.2, 0.07); M.fs(c, f.dunkel, L);
                M.kreis(c, a.kopf.x + 0.12, a.kopf.y - 0.23, 0.065); M.fs(c, f.dunkel, L);
                T.kopf(c, a, f.haupt);
                T.arm(c, f, a, f.dunkel);
            },
            vorne: function (c, f, a, info) {
                // snout + big pink nose + whiskers
                M.ellipse(c, a.kopf.x + 0.17, a.kopf.y + 0.08, 0.11, 0.08, 0); M.fs(c, f.bauch, L);
                M.ellipse(c, a.kopf.x + 0.25, a.kopf.y + 0.05, 0.06, 0.05, 0); M.fs(c, f.nase, L);
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.kreis(c, a.kopf.x + 0.235, a.kopf.y + 0.03, 0.015); c.fill();
                c.strokeStyle = BK.LINIE; c.lineWidth = L * 0.5;
                c.beginPath(); c.moveTo(a.kopf.x + 0.2, a.kopf.y + 0.1); c.lineTo(a.kopf.x + 0.32, a.kopf.y + 0.12);
                c.moveTo(a.kopf.x + 0.2, a.kopf.y + 0.12); c.lineTo(a.kopf.x + 0.3, a.kopf.y + 0.16); c.stroke();
                T.laecheln(c, a.kopf.x + 0.14, a.kopf.y + 0.14, 0.04, info.jubel !== null && info.jubel !== undefined);
                T.wangen(c, a);
            },
            handFarbe: function (f) { return '#ff9eb5'; }
        },
        {
            id: 'kind', n: 'Kind', start: true,
            male: function (c, f, a, info) {
                var haut = '#ffd2b0';
                T.arm2(c, f, a, info, haut);
                T.beine(c, f, a, info, '#4c6ef5', '#495057');
                T.rumpf(c, a, f.haupt);
                T.kopf(c, a, haut);
                // hair in the main colour
                var K = a.kopf;
                c.beginPath(); c.arc(K.x, K.y, K.r + 0.01, Math.PI * 0.92, Math.PI * 2.08); c.quadraticCurveTo(K.x + 0.12, K.y - 0.12, K.x - 0.05, K.y - 0.1); c.quadraticCurveTo(K.x - 0.2, K.y - 0.05, K.x - K.r, K.y + 0.03); c.closePath();
                M.fs(c, f.dunkel, L);
                T.arm(c, f, a, haut);
            },
            vorne: function (c, f, a, info) {
                M.kreis(c, a.kopf.x + 0.22, a.kopf.y + 0.05, 0.03); c.fillStyle = '#f4a582'; c.fill();
                T.laecheln(c, a.kopf.x + 0.11, a.kopf.y + 0.13, 0.05, info.jubel !== null && info.jubel !== undefined);
                T.wangen(c, a);
            },
            handFarbe: function () { return '#ffd2b0'; }
        }
    ]);

    // ------------------------------------------------------------- colours (fur / skin / main colour)
    BK.teil('farbe', [
        { id: 'braun', n: 'Braun', haupt: '#8b5a3c', bauch: '#f0c9a0', start: true },
        { id: 'grau', n: 'Grau', haupt: '#7d7f93', bauch: '#e3e4ee', start: true },
        { id: 'schwarz', n: 'Schwarz', haupt: '#3d3a4f', bauch: '#a8a4c0', start: true },
        { id: 'rot', n: 'Rot', haupt: '#e8433f', bauch: '#ffd0c4', start: true },
        { id: 'blau', n: 'Blau', haupt: '#3d7cf0', bauch: '#cfe2ff', start: true },
        { id: 'gruen', n: 'Grün', haupt: '#3fb950', bauch: '#d3f9d8', start: true },
        { id: 'gold', n: 'Gold', haupt: '#f2b51d', bauch: '#fff3bf', preis: 120, geschenk: true }
    ]);

    // ------------------------------------------------------------- eyes: male(c, A, info, f) with A = { x, y, abstand, r }
    function auge(c, x, y, r, blinzel, gross) {
        if (blinzel > 0.5) { c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x, y + r * 0.6, x + r, y); c.strokeStyle = BK.LINIE; c.lineWidth = L * 0.8; c.stroke(); return; }
        M.ellipse(c, x, y, r, r * 1.2, 0); M.fs(c, '#fff', L * 0.7);
        M.ellipse(c, x + r * 0.25, y + r * 0.1, r * 0.62, r * 0.78, 0); c.fillStyle = BK.LINIE; c.fill();
        c.fillStyle = '#fff'; M.kreis(c, x + r * 0.42, y - r * 0.25, r * 0.28); c.fill();
        if (gross) { M.kreis(c, x + r * 0.05, y + r * 0.35, r * 0.13); c.fill(); }
    }
    BK.augeMalen = auge;
    BK.teil('augen', [
        {
            id: 'gross', n: 'Kulleraugen', start: true,
            male: function (c, A, info) {
                auge(c, A.x + A.abstand / 2, A.y, A.r * 1.25, info.blinzel, true);
                auge(c, A.x - A.abstand / 2, A.y, A.r * 1.1, info.blinzel, true);
            }
        },
        {
            id: 'punkt', n: 'Knopfaugen', start: true,
            male: function (c, A, info) {
                c.fillStyle = BK.LINIE;
                var h = info.blinzel > 0.5 ? 0.25 : 1;
                M.ellipse(c, A.x + A.abstand / 2, A.y, A.r * 0.6, A.r * 0.8 * h, 0); c.fill();
                M.ellipse(c, A.x - A.abstand / 2, A.y, A.r * 0.55, A.r * 0.75 * h, 0); c.fill();
                if (h === 1) { c.fillStyle = '#fff'; M.kreis(c, A.x + A.abstand / 2 + A.r * 0.2, A.y - A.r * 0.3, A.r * 0.22); c.fill(); M.kreis(c, A.x - A.abstand / 2 + A.r * 0.2, A.y - A.r * 0.3, A.r * 0.2); c.fill(); }
            }
        },
        {
            id: 'sonnenbrille', n: 'Sonnenbrille', preis: 60, geschenk: true,
            male: function (c, A) {
                var r = A.r * 1.35;
                c.strokeStyle = BK.LINIE; c.lineWidth = L; c.beginPath(); c.moveTo(A.x - A.abstand / 2, A.y); c.lineTo(A.x + A.abstand / 2, A.y); c.stroke();
                c.beginPath(); c.moveTo(A.x - A.abstand / 2 - r, A.y - r * 0.2); c.lineTo(A.x - A.abstand - r, A.y - r * 0.5); c.stroke();
                for (var i = -1; i <= 1; i += 2) {
                    M.rr(c, A.x + i * A.abstand / 2 - r, A.y - r * 0.75, r * 2, r * 1.5, r * 0.6);
                    M.fs(c, M.verlauf(c, 0, A.y - r, 0, A.y + r, [0, '#5f3dc4', 1, '#1c1240']), L);
                    c.fillStyle = 'rgba(255,255,255,0.55)'; M.ellipse(c, A.x + i * A.abstand / 2 - r * 0.35, A.y - r * 0.3, r * 0.35, r * 0.18, -0.5); c.fill();
                }
            }
        }
    ]);

    // ------------------------------------------------------------- hats: male(c, K, info, f) with K = head circle { x, y, r }
    BK.teil('hut', [
        { id: 'keiner', n: 'Ohne', start: true },
        {
            id: 'helm', n: 'Grubenhelm', start: true,
            male: function (c, K, info) {
                var top = K.y - K.r - 0.06;
                c.beginPath(); c.arc(K.x, K.y - 0.09, K.r * 0.98, Math.PI * 1.02, Math.PI * 1.98); c.closePath();
                M.fs(c, M.verlauf(c, 0, top, 0, K.y, [0, '#ffe066', 1, '#f59f00']), L);
                M.rr(c, K.x - K.r * 1.2, K.y - 0.125, K.r * 2.4, 0.055, 0.027); M.fs(c, '#f59f00', L);
                c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.025; c.beginPath(); c.arc(K.x, K.y - 0.09, K.r * 0.78, Math.PI * 1.2, Math.PI * 1.45); c.stroke();
                // lamp
                M.rr(c, K.x + 0.04, top + 0.01, 0.1, 0.09, 0.03); M.fs(c, '#868e96', L * 0.8);
                M.kreis(c, K.x + 0.13, top + 0.055, 0.035); M.fs(c, '#fff9db', L * 0.6);
                c.save(); c.globalAlpha = 0.25 + Math.sin(info.t * 3) * 0.05;
                c.fillStyle = M.verlauf(c, K.x + 0.15, 0, K.x + 0.55, 0, [0, '#fff3bf', 1, 'rgba(255,243,191,0)']);
                c.beginPath(); c.moveTo(K.x + 0.15, top + 0.03); c.lineTo(K.x + 0.55, top - 0.05); c.lineTo(K.x + 0.55, top + 0.2); c.closePath(); c.fill();
                c.restore();
            }
        },
        {
            id: 'baumeister', n: 'Baumeister-Helm', quelle: 'pokal:baumeister',
            male: function (c, K, info) {
                var top = K.y - K.r - 0.05;
                c.beginPath(); c.arc(K.x, K.y - 0.09, K.r * 0.98, Math.PI * 1.02, Math.PI * 1.98); c.closePath(); M.fs(c, M.verlauf(c, 0, top, 0, K.y, [0, '#ffffff', 1, '#ced4da']), L);
                M.rr(c, K.x - 0.045, top - 0.015, 0.09, 0.2, 0.035); M.fs(c, '#ff922b', L * 0.8);
                M.rr(c, K.x - K.r * 1.2, K.y - 0.125, K.r * 2.4, 0.055, 0.027); M.fs(c, '#ff922b', L);
                M.stern(c, K.x + 0.14, K.y - 0.2, 0.05, 0.022, 5, Math.sin(info.t * 2) * 0.2); M.fs(c, '#ffd43b', L * 0.5);
            }
        },
        {
            id: 'krone', n: 'BuddelKING-Krone', quelle: 'welt:schloss',
            male: function (c, K, info) {
                var top = K.y - K.r - 0.02, b = K.r * 0.95, x0 = K.x - b, x1 = K.x + b, y1 = top + 0.06, y0 = top - 0.12;
                c.beginPath(); c.moveTo(x0, y1);
                c.lineTo(x0 - 0.01, y0); c.lineTo(K.x - b * 0.5, top - 0.02); c.lineTo(K.x, y0 - 0.04); c.lineTo(K.x + b * 0.5, top - 0.02); c.lineTo(x1 + 0.01, y0); c.lineTo(x1, y1); c.closePath();
                M.fs(c, M.verlauf(c, 0, y0, 0, y1, [0, '#fff3a0', 0.5, '#ffd23f', 1, '#e8a700']), L);
                var steine = ['#ff4d6d', '#4dabf7', '#51cf66'];
                for (var i = 0; i < 3; i++) { M.kreis(c, K.x + (i - 1) * b * 0.6, top + 0.025, 0.022); M.fs(c, steine[i], L * 0.5); }
                M.kreis(c, x0 - 0.01, y0, 0.025); M.fs(c, '#fff', L * 0.5); M.kreis(c, K.x, y0 - 0.04, 0.028); M.fs(c, '#fff', L * 0.5); M.kreis(c, x1 + 0.01, y0, 0.025); M.fs(c, '#fff', L * 0.5);
                M.funkel(c, K.x + b * 0.7, y0 + 0.02, 0.04 * (0.5 + 0.5 * Math.sin(info.t * 4)), '#fff');
            }
        }
    ]);

    // ------------------------------------------------------------- clothes: male(c, f, a, info) over the body; hinten() behind it
    BK.teil('outfit', [
        { id: 'keins', n: 'Ohne', start: true },
        {
            id: 'latzhose', n: 'Latzhose', start: true,
            male: function (c, f, a) {
                var R = a.rumpf;
                c.save(); M.ellipse(c, R.x, R.y, R.w / 2, R.h / 2, 0); c.clip();
                c.fillStyle = '#3b6fd8'; c.fillRect(R.x - R.w, R.y - R.h * 0.05, R.w * 2, R.h);
                M.rr(c, R.x - R.w * 0.22, R.y - R.h * 0.42, R.w * 0.44, R.h * 0.5, 0.02); c.fill();
                c.fillStyle = '#ffd43b'; M.kreis(c, R.x - R.w * 0.14, R.y - R.h * 0.3, 0.017); c.fill(); M.kreis(c, R.x + R.w * 0.14, R.y - R.h * 0.3, 0.017); c.fill();
                c.restore();
                M.ellipse(c, R.x, R.y, R.w / 2, R.h / 2, 0); c.strokeStyle = BK.LINIE; c.lineWidth = L; c.stroke();
                c.strokeStyle = '#2b4fa8'; c.lineWidth = 0.02; c.beginPath(); c.moveTo(R.x - R.w * 0.14, R.y - R.h * 0.42); c.lineTo(R.x - R.w * 0.3, R.y - R.h * 0.5); c.moveTo(R.x + R.w * 0.14, R.y - R.h * 0.42); c.lineTo(R.x + R.w * 0.25, R.y - R.h * 0.52); c.stroke();
            }
        },
        {
            id: 'umhang', n: 'Helden-Umhang', preis: 80, geschenk: true,
            hinten: function (c, f, a, info) {
                var R = a.rumpf, flat = info.lauf !== null && info.lauf !== undefined ? Math.sin(info.lauf * 2) * 0.04 : Math.sin(info.t * 2) * 0.015;
                c.beginPath(); c.moveTo(R.x - 0.06, R.y - R.h * 0.5); c.quadraticCurveTo(R.x - 0.3 + flat, R.y + 0.05, R.x - 0.34 + flat, a.fuss.y - 0.04);
                c.lineTo(R.x + 0.02, a.fuss.y - 0.08); c.lineTo(R.x + 0.08, R.y - R.h * 0.5); c.closePath();
                M.fs(c, M.verlauf(c, R.x - 0.3, 0, R.x, 0, [0, '#c92a2a', 1, '#ff6b6b']), L);
            },
            male: function (c, f, a) {
                var R = a.rumpf;
                M.ellipse(c, R.x + 0.02, R.y - R.h * 0.42, 0.06, 0.03, 0); M.fs(c, '#ffd43b', L * 0.7);
            }
        }
    ]);

    // ------------------------------------------------------------- tools: male(c, info, f) - origin = grip in the hand, tool points along +x
    BK.teil('werkzeug', [
        {
            id: 'schaufel', n: 'Schaufel', start: true,
            male: function (c) {
                c.strokeStyle = BK.LINIE; c.lineWidth = 0.055; c.beginPath(); c.moveTo(-0.1, 0); c.lineTo(0.24, 0); c.stroke();
                c.strokeStyle = '#c08a52'; c.lineWidth = 0.055 - L; c.stroke();
                M.rr(c, -0.15, -0.035, 0.07, 0.07, 0.02); M.fs(c, '#c08a52', L * 0.7);
                c.beginPath(); c.moveTo(0.22, -0.07); c.lineTo(0.36, -0.06); c.quadraticCurveTo(0.44, 0, 0.36, 0.06); c.lineTo(0.22, 0.07); c.closePath();
                M.fs(c, M.verlauf(c, 0.22, -0.07, 0.3, 0.07, [0, '#e9ecef', 1, '#adb5bd']), L);
            }
        }
    ]);

    // ------------------------------------------------------------- trails: teilchen(fx, x, y, an) - x/y = world cells (centre of the feet)
    BK.teil('spur', [
        { id: 'keine', n: 'Ohne', start: true },
        {
            id: 'sterne', n: 'Sternenspur', preis: 40, geschenk: true,
            teilchen: function (fx, x, y) {
                for (var i = 0; i < 2; i++) {
                    fx.neu({ x: x + BK.zz(-0.2, 0.2), y: y + BK.zz(-0.3, 0), vx: BK.zz(-0.4, 0.4), vy: BK.zz(-0.8, -0.2), ay: 0.6, leben: BK.zz(0.6, 1), groesse: BK.zz(0.08, 0.14), form: 'stern', farbe: BK.wahl(['#ffd43b', '#fff3bf', '#ffa94d']), dreh: BK.zz(-4, 4) });
                }
            }
        }
    ]);

    // ------------------------------------------------------------- pets: male(c, info) in a unit box, feet at 0.95, looking right
    BK.teil('begleiter', [
        { id: 'keiner', n: 'Ohne', start: true },
        { id: 'buddelchen', n: 'Buddelchen', quelle: 'pokal:retter', male: function (c, info) { BK.maler.freund(c, 1, info.lauf !== null && info.lauf !== undefined ? info.t : 0.001, true, 1); } },
        {
            id: 'kueken', n: 'Küken', preis: 50, geschenk: true,
            male: function (c, info) {
                var fl = info.lauf !== null && info.lauf !== undefined ? Math.sin(info.lauf * 2) * 0.3 : Math.sin(info.t * 3) * 0.1;
                c.strokeStyle = '#f08c00'; c.lineWidth = 0.05;
                c.beginPath(); c.moveTo(0.45, 0.82); c.lineTo(0.43, 0.94); c.moveTo(0.57, 0.82); c.lineTo(0.59, 0.94); c.stroke();
                M.ellipse(c, 0.5, 0.66, 0.3, 0.27, 0); M.fs(c, M.radial(c, 0.42, 0.55, 0.02, 0.35, [0, '#fff3bf', 1, '#ffd43b']), L * 1.4);
                c.save(); c.translate(0.34, 0.68); c.rotate(-0.4 - fl); M.ellipse(c, 0, 0, 0.12, 0.07, 0); M.fs(c, '#fcc419', L * 1.2); c.restore();
                c.beginPath(); c.moveTo(0.76, 0.6); c.lineTo(0.9, 0.64); c.lineTo(0.76, 0.69); c.closePath(); M.fs(c, '#ff922b', L * 1.2);
                c.fillStyle = BK.LINIE; M.kreis(c, 0.66, 0.56, 0.04); c.fill();
                c.fillStyle = '#fff'; M.kreis(c, 0.675, 0.545, 0.014); c.fill();
                c.beginPath(); c.moveTo(0.48, 0.4); c.quadraticCurveTo(0.5, 0.3, 0.56, 0.34); c.strokeStyle = BK.LINIE; c.lineWidth = L; c.stroke();
            }
        }
    ]);

    // ------------------------------------------------------------- victory dances: bewegung(p, t) -> { dx, dy, dreh, sx, sy }, p runs 0..1 per loop
    BK.teil('jubel', [
        {
            id: 'huepfer', n: 'Hüpfer', start: true,
            bewegung: function (p) { var q = Math.abs(Math.sin(p * Math.PI * 2)); return { dy: -q * 0.25, sx: 1 + (1 - q) * 0.1, sy: 1 - (1 - q) * 0.1 }; }
        },
        {
            id: 'dreher', n: 'Pirouette', preis: 60, geschenk: true,
            bewegung: function (p) { return { dy: -Math.sin(p * Math.PI) * 0.15, sx: Math.cos(p * Math.PI * 4) }; }
        }
    ]);
})();
