/* BuddelKING - figur/kopf.js: more eyes / glasses and more hats / head items.
   Eyes: male(c, A, info, f), A = { x, y, abstand, r }; the front eye (right) is a bit bigger than the back eye.
   Hats: drawn in head-local units through hut(): head centre (0, 0), radius 0.27, top of the head at y = -0.27,
   face to +x. Edges in front of the face stay above y = -0.11 so the eyes stay visible. */
(function () {
    var M = BK.m, L = BK.FL, LI = BK.LINIE, PI = Math.PI;

    // ------------------------------------------------------------- helpers
    function poly(c, p) { c.beginPath(); c.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) { c.lineTo(p[i], p[i + 1]); } c.closePath(); }
    function linie(c, b, farbe) { c.strokeStyle = farbe || LI; c.lineWidth = b; c.stroke(); }
    function rohr(c, farbe, b) { c.strokeStyle = LI; c.lineWidth = b; c.stroke(); c.strokeStyle = farbe; c.lineWidth = b - L * 2; c.stroke(); }
    // the two eye positions: front (bigger) and back
    function paar(A, fn) {
        fn(A.x + A.abstand / 2, A.y, A.r * 1.25, 0);
        fn(A.x - A.abstand / 2, A.y, A.r * 1.1, 1);
    }
    function zu(c, x, y, r) {
        c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x, y + r * 0.6, x + r, y); c.strokeStyle = LI; c.lineWidth = L * 0.8; c.stroke();
    }
    // simple open eye: white, pupil, highlight (no own blink handling)
    function auge(c, x, y, r) {
        M.ellipse(c, x, y, r, r * 1.2, 0); M.fs(c, '#fff', L * 0.7);
        M.ellipse(c, x + r * 0.25, y + r * 0.1, r * 0.62, r * 0.78, 0); c.fillStyle = LI; c.fill();
        c.fillStyle = '#fff'; M.kreis(c, x + r * 0.42, y - r * 0.25, r * 0.28); c.fill();
        M.kreis(c, x + r * 0.05, y + r * 0.35, r * 0.13); c.fill();
    }
    function augeOderZu(c, x, y, r, info) { if (info.blinzel > 0.5) { zu(c, x, y, r); } else { auge(c, x, y, r); } }
    function glas(c, farbe, alpha) { c.save(); c.globalAlpha = alpha; c.fillStyle = farbe; c.fill(); c.restore(); }
    function spiegel(c, x, y, r) {      // white reflection stripe on a lens
        c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, x - r * 0.3, y - r * 0.35, r * 0.35, r * 0.16, -0.5); c.fill();
    }
    // temple arm of glasses towards the back of the head
    function buegel(c, A, r) {
        c.beginPath(); c.moveTo(A.x - A.abstand / 2 - r, A.y - r * 0.2); c.lineTo(A.x - A.abstand - r * 1.2, A.y - r * 0.45);
        c.strokeStyle = LI; c.lineWidth = L; c.stroke();
    }
    function steg(c, A, y, farbe) {
        c.beginPath(); c.moveTo(A.x - A.abstand / 2, y); c.quadraticCurveTo(A.x, y - A.r * 0.4, A.x + A.abstand / 2, y);
        rohr(c, farbe, L * 1.6);
    }

    // hats: wrapper into head-local units
    function hut(fn) {
        return function (c, K, info, f) {
            c.save(); c.translate(K.x, K.y); var s = K.r / 0.27; c.scale(s, s);
            c.lineJoin = 'round'; c.lineCap = 'round';
            fn(c, info, f);
            c.restore();
        };
    }
    // dome over the head with a flat bottom at y = unten (circle centre 0/cy, radius r)
    function kuppe(c, r, cy, unten, dx) {
        var d = Math.asin(BK.klemme((unten - cy) / r, -1, 1));
        c.beginPath(); c.arc(dx || 0, cy, r, PI - d, 2 * PI + d); c.closePath();
    }
    function vl(c, y0, y1, a, b) { return M.verlauf(c, 0, y0, 0, y1, [0, a, 1, b]); }
    function glanzBogen(c, r, cy, a0, a1) {
        c.beginPath(); c.arc(0, cy, r, a0, a1); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 0.022; c.stroke();
    }
    function blume(c, x, y, r, farbe, mitte) {
        for (var i = 0; i < 5; i++) { var w = i * PI * 2 / 5 - PI / 2; M.kreis(c, x + Math.cos(w) * r * 0.85, y + Math.sin(w) * r * 0.85, r * 0.62); M.fs(c, farbe, L * 0.55); }
        M.kreis(c, x, y, r * 0.5); M.fs(c, mitte || '#ffd43b', L * 0.55);
    }
    function blatt(c, x, y, l, w, farbe) {
        c.save(); c.translate(x, y); c.rotate(w);
        c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * 0.5, -l * 0.45, l, 0); c.quadraticCurveTo(l * 0.5, l * 0.45, 0, 0);
        M.fs(c, farbe || '#51cf66', L * 0.55); c.restore();
    }
    function funkeln(c, info, punkte) {
        for (var i = 0; i < punkte.length; i += 3) {
            var q = 0.5 + 0.5 * Math.sin(info.t * 4 + i);
            M.funkel(c, punkte[i], punkte[i + 1], punkte[i + 2] * (0.45 + q * 0.55), '#fff', 0.6 + q * 0.4);
        }
    }
    // a band around the head at height y (front part, follows the head curve)
    function band(c, y, h, farbe) {
        var r = 0.285;
        c.beginPath(); c.moveTo(-r, y + 0.02); c.quadraticCurveTo(0, y - 0.05, r - 0.01, y - 0.03);
        c.lineTo(r - 0.01, y - 0.03 - h); c.quadraticCurveTo(0, y - 0.05 - h, -r, y + 0.02 - h); c.closePath();
        M.fs(c, farbe, L * 0.9);
    }

    // ------------------------------------------------------------- eyes
    BK.teil('augen', [
        {
            id: 'schlaefrig', n: 'Schlafaugen', start: true,
            male: function (c, A, info) {
                paar(A, function (x, y, r) {
                    if (info.blinzel > 0.5) { zu(c, x, y + r * 0.2, r); return; }
                    c.beginPath(); c.moveTo(x - r, y); c.quadraticCurveTo(x - r, y + r * 1.2, x, y + r * 1.15); c.quadraticCurveTo(x + r, y + r * 1.2, x + r, y); c.closePath();
                    M.fs(c, '#fff', L * 0.7);
                    c.save(); c.clip(); M.ellipse(c, x + r * 0.2, y + r * 0.55, r * 0.55, r * 0.6, 0); c.fillStyle = LI; c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, x + r * 0.4, y + r * 0.35, r * 0.18); c.fill(); c.restore();
                    c.beginPath(); c.moveTo(x - r * 1.1, y); c.lineTo(x + r * 1.1, y); c.strokeStyle = LI; c.lineWidth = L * 1.1; c.stroke();
                });
            }
        },
        {
            id: 'froehlich', n: 'Lachaugen', start: true,
            male: function (c, A) {
                paar(A, function (x, y, r) {
                    c.beginPath(); c.moveTo(x - r, y + r * 0.35); c.quadraticCurveTo(x, y - r * 0.9, x + r, y + r * 0.35);
                    c.strokeStyle = LI; c.lineWidth = L * 1.1; c.stroke();
                });
            }
        },
        {
            id: 'wimpern', n: 'Klimperaugen', start: true,
            male: function (c, A, info) {
                paar(A, function (x, y, r, i) {
                    augeOderZu(c, x, y, r, info);
                    var oy = info.blinzel > 0.5 ? y + r * 0.1 : y - r * 0.75, s = i ? -1 : 1;
                    c.strokeStyle = LI; c.lineWidth = L * 0.7; c.beginPath();
                    for (var k = 0; k < 3; k++) {
                        var bx = x + s * r * (0.3 + k * 0.32), by = oy + (info.blinzel > 0.5 ? 0 : k * r * 0.22);
                        c.moveTo(bx, by); c.quadraticCurveTo(bx + s * r * 0.25, by - r * 0.35, bx + s * r * 0.5, by - r * 0.35);
                    }
                    c.stroke();
                });
            }
        },
        {
            id: 'frech', n: 'Frechdachs', preis: 30, geschenk: true,
            male: function (c, A, info) {
                paar(A, function (x, y, r, i) {
                    augeOderZu(c, x, y, r, info);
                    var s = i ? -1 : 1;
                    c.beginPath(); c.moveTo(x - s * r * 1.05, y - r * 1.25); c.lineTo(x + s * r * 0.95, y - r * 1.75);
                    c.strokeStyle = LI; c.lineWidth = L * 1.4; c.stroke();
                });
            }
        },
        {
            id: 'farbig', n: 'Farbaugen', preis: 30, geschenk: true,
            male: function (c, A, info, f) {
                var farbe = f && f.haupt ? f.haupt : '#4dabf7';
                if (BK.hex2rgb(farbe).reduce(function (a, b) { return a + b; }, 0) > 640) { farbe = '#4dabf7'; }   // white fur -> blue eyes
                paar(A, function (x, y, r) {
                    if (info.blinzel > 0.5) { zu(c, x, y, r); return; }
                    M.ellipse(c, x, y, r, r * 1.2, 0); M.fs(c, '#fff', L * 0.7);
                    M.ellipse(c, x + r * 0.22, y + r * 0.1, r * 0.68, r * 0.85, 0);
                    c.fillStyle = M.radial(c, x + r * 0.22, y + r * 0.3, r * 0.1, r * 0.85, [0, BK.ton(farbe, 0.35), 1, BK.ton(farbe, -0.2)]); c.fill();
                    M.ellipse(c, x + r * 0.25, y + r * 0.15, r * 0.35, r * 0.45, 0); c.fillStyle = LI; c.fill();
                    c.fillStyle = '#fff'; M.kreis(c, x + r * 0.45, y - r * 0.25, r * 0.26); c.fill(); M.kreis(c, x + r * 0.05, y + r * 0.45, r * 0.12); c.fill();
                });
            }
        },
        {
            id: 'herz', n: 'Herzaugen', preis: 50, geschenk: true,
            male: function (c, A, info) {
                var puls = 1 + Math.sin(info.t * 6) * 0.06;
                paar(A, function (x, y, r) {
                    if (info.blinzel > 0.5) { zu(c, x, y, r); return; }
                    M.herz(c, x, y + r * 0.1, r * 1.15 * puls); M.fs(c, M.verlauf(c, 0, y - r, 0, y + r, [0, '#ff6b8b', 1, '#e03155']), L * 0.7);
                    c.fillStyle = 'rgba(255,255,255,0.75)'; M.ellipse(c, x - r * 0.4, y - r * 0.3, r * 0.25, r * 0.15, -0.6); c.fill();
                });
            }
        },
        {
            id: 'glitzer', n: 'Glitzeraugen', quelle: 'pokal:erster',
            male: function (c, A, info) {
                paar(A, function (x, y, r, i) {
                    if (info.blinzel > 0.5) { zu(c, x, y, r); return; }
                    M.ellipse(c, x, y, r, r * 1.2, 0); M.fs(c, '#fff', L * 0.7);
                    M.ellipse(c, x + r * 0.2, y + r * 0.1, r * 0.72, r * 0.9, 0);
                    c.fillStyle = M.verlauf(c, 0, y - r, 0, y + r, [0, '#3b2a8a', 0.6, '#7048e8', 1, '#e599f7']); c.fill();
                    M.stern(c, x + r * 0.3, y - r * 0.2, r * 0.42, r * 0.18, 5, Math.sin(info.t * 2 + i) * 0.3); c.fillStyle = '#fff'; c.fill();
                    M.kreis(c, x - r * 0.05, y + r * 0.45, r * 0.13); c.fill();
                });
                var q = 0.5 + 0.5 * Math.sin(info.t * 5);
                M.funkel(c, A.x + A.abstand / 2 + A.r * 1.5, A.y - A.r * 1.4, A.r * (0.35 + q * 0.4), '#fff9db', 0.9);
                M.funkel(c, A.x - A.abstand / 2 - A.r * 1.3, A.y + A.r * 0.9, A.r * (0.3 + (1 - q) * 0.35), '#fff9db', 0.9);
            }
        },
        {
            id: 'zyklop', n: 'Ein-Auge', preis: 60, geschenk: true,
            male: function (c, A, info) {
                var x = A.x + A.abstand * 0.12, y = A.y, r = A.r * 1.9;
                if (info.blinzel > 0.5) { zu(c, x, y, r); return; }
                M.ellipse(c, x, y, r, r * 1.1, 0); M.fs(c, '#fff', L * 0.8);
                M.ellipse(c, x + r * 0.2, y + r * 0.08, r * 0.55, r * 0.62, 0); c.fillStyle = M.radial(c, x + r * 0.2, y, r * 0.1, r * 0.6, [0, '#69db7c', 1, '#2b8a3e']); c.fill();
                M.ellipse(c, x + r * 0.24, y + r * 0.1, r * 0.3, r * 0.36, 0); c.fillStyle = LI; c.fill();
                c.fillStyle = '#fff'; M.kreis(c, x + r * 0.4, y - r * 0.18, r * 0.16); c.fill(); M.kreis(c, x + r * 0.05, y + r * 0.35, r * 0.07); c.fill();
                c.beginPath(); c.moveTo(x - r * 0.8, y - r * 1.25); c.quadraticCurveTo(x, y - r * 1.55, x + r * 0.8, y - r * 1.3); c.strokeStyle = LI; c.lineWidth = L * 1.1; c.stroke();
            }
        },
        {
            id: 'rund', n: 'Runde Brille', preis: 40, geschenk: true,
            male: function (c, A, info) {
                var rr = A.r * 1.6;
                paar(A, function (x, y, r) { augeOderZu(c, x, y, r * 0.85, info); });
                buegel(c, A, rr);
                steg(c, A, A.y - A.r * 0.3, '#c2852f');
                paar(A, function (x, y, r, i) {
                    M.kreis(c, x, y, i ? rr * 0.92 : rr); glas(c, '#a5d8ff', 0.18);
                    c.strokeStyle = LI; c.lineWidth = L * 1.9; c.stroke(); c.strokeStyle = '#d9a441'; c.lineWidth = L * 0.9; c.stroke();
                    c.fillStyle = 'rgba(255,255,255,0.55)'; M.ellipse(c, x - rr * 0.4, y - rr * 0.45, rr * 0.22, rr * 0.1, -0.6); c.fill();
                });
            }
        },
        {
            id: 'sternbrille', n: 'Sternenbrille', preis: 60, geschenk: true,
            male: function (c, A, info) {
                var rr = A.r * 2.1;
                paar(A, function (x, y, r) { augeOderZu(c, x, y, r * 0.85, info); });
                buegel(c, A, rr * 0.8);
                paar(A, function (x, y, r, i) {
                    M.stern(c, x, y + rr * 0.08, i ? rr * 0.9 : rr, (i ? rr * 0.9 : rr) * 0.55, 5);
                    glas(c, '#f783ac', 0.35); c.lineJoin = 'round';
                    c.strokeStyle = LI; c.lineWidth = L * 2; c.stroke(); c.strokeStyle = '#ff4fa3'; c.lineWidth = L; c.stroke();
                    c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, x - rr * 0.3, y - rr * 0.15, rr * 0.15, rr * 0.07, -0.6); c.fill();
                });
                funkeln(c, info, [A.x + A.abstand / 2 + rr, A.y - rr * 0.8, A.r * 0.8]);
            }
        },
        {
            id: 'brille3d', n: '3D-Brille', preis: 50, geschenk: true,
            male: function (c, A, info) {
                var w = A.r * 1.6, h = A.r * 1.35;
                paar(A, function (x, y, r) { augeOderZu(c, x, y, r * 0.85, info); });
                buegel(c, A, w);
                M.rr(c, A.x - A.abstand / 2 - w * 1.05, A.y - h * 0.75, A.abstand + w * 2.1, h * 1.55, h * 0.3); M.fs(c, '#f8f9fa', L);
                paar(A, function (x, y, r, i) {
                    M.rr(c, x - w * 0.85, y - h * 0.5, w * 1.7, h, h * 0.25);
                    c.save(); c.globalAlpha = 0.75; c.fillStyle = i ? '#ff4d4d' : '#22d3ee'; c.fill(); c.restore();
                    c.strokeStyle = LI; c.lineWidth = L * 0.7; c.stroke();
                    if (info.blinzel <= 0.5) { M.ellipse(c, x + r * 0.2, y + r * 0.05, r * 0.45, r * 0.55, 0); c.fillStyle = 'rgba(42,24,56,0.75)'; c.fill(); }
                    spiegel(c, x, y, w * 0.8);
                });
            }
        },
        {
            id: 'herzbrille', n: 'Herzbrille', preis: 70, geschenk: true,
            male: function (c, A) {
                var rr = A.r * 1.75;
                buegel(c, A, rr);
                steg(c, A, A.y - A.r * 0.3, '#ff4fa3');
                paar(A, function (x, y, r, i) {
                    M.herz(c, x, y + rr * 0.1, i ? rr * 0.9 : rr);
                    M.fs(c, M.verlauf(c, 0, y - rr, 0, y + rr, [0, '#ff5c8a', 1, '#a61e4d']), L * 1.3);
                    c.fillStyle = 'rgba(255,255,255,0.6)'; M.ellipse(c, x - rr * 0.35, y - rr * 0.25, rr * 0.25, rr * 0.12, -0.6); c.fill();
                });
            }
        },
        {
            id: 'skibrille', n: 'Skibrille', preis: 80, geschenk: true,
            male: function (c, A, info) {
                var x0 = A.x - A.abstand / 2 - A.r * 1.4, x1 = A.x + A.abstand / 2 + A.r * 1.6, y = A.y, h = A.r * 1.6;
                // strap stubs
                c.beginPath(); c.moveTo(x0 + 0.01, y - h * 0.1); c.lineTo(x0 - A.r * 1.2, y - h * 0.4); rohr(c, '#4c6ef5', L * 2.2);
                M.rr(c, x0, y - h, x1 - x0, h * 2, h * 0.9); M.fs(c, '#ff922b', L);
                M.rr(c, x0 + L * 1.2, y - h + L * 1.2, x1 - x0 - L * 2.4, h * 2 - L * 2.4, h * 0.75);
                c.fillStyle = M.verlauf(c, 0, y - h, 0, y + h, [0, '#5f3dc4', 0.5, '#f06595', 1, '#ffd43b']); c.fill();
                c.save(); c.clip();
                var sch = (info.t * 0.4) % 1.6 - 0.3;
                c.fillStyle = 'rgba(255,255,255,0.45)'; poly(c, [x0 + (x1 - x0) * sch, y - h, x0 + (x1 - x0) * (sch + 0.18), y - h, x0 + (x1 - x0) * (sch - 0.05), y + h, x0 + (x1 - x0) * (sch - 0.23), y + h]); c.fill();
                c.restore();
                c.strokeStyle = LI; c.lineWidth = L * 0.6; M.rr(c, x0 + L * 1.2, y - h + L * 1.2, x1 - x0 - L * 2.4, h * 2 - L * 2.4, h * 0.75); c.stroke();
            }
        },
        {
            id: 'monokel', n: 'Monokel', preis: 60, geschenk: true,
            male: function (c, A, info) {
                paar(A, function (x, y, r) { augeOderZu(c, x, y, r, info); });
                var x = A.x + A.abstand / 2, y = A.y, rr = A.r * 1.7;
                c.beginPath(); c.moveTo(x - rr * 0.3, y + rr * 0.95); c.quadraticCurveTo(x - rr * 0.6, y + rr * 2.5, x - rr * 1.4, y + rr * 2.8);
                c.strokeStyle = '#e8a700'; c.lineWidth = L * 0.6; c.setLineDash([0.012, 0.012]); c.stroke(); c.setLineDash([]);
                M.kreis(c, x, y, rr); glas(c, '#d0ebff', 0.25);
                c.strokeStyle = LI; c.lineWidth = L * 2; c.stroke(); c.strokeStyle = '#fcc419'; c.lineWidth = L; c.stroke();
                spiegel(c, x, y, rr);
                // raised brow over the other eye
                var bx = A.x - A.abstand / 2;
                c.beginPath(); c.moveTo(bx - A.r, y - A.r * 1.7); c.quadraticCurveTo(bx, y - A.r * 2.3, bx + A.r, y - A.r * 1.8); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
            }
        },
        {
            id: 'klappe', n: 'Piraten-Augenklappe', quelle: 'pokal:schatz1',
            male: function (c, A, info) {
                var xv = A.x + A.abstand / 2, xh = A.x - A.abstand / 2, y = A.y, r = A.r * 1.3;
                augeOderZu(c, xv, y, A.r * 1.25, info);
                c.beginPath(); c.moveTo(xh - A.r * 3, y - A.r * 2.3); c.lineTo(xh, y); c.lineTo(xv + A.r * 1.8, y - A.r * 3.1);
                c.strokeStyle = LI; c.lineWidth = L * 1.1; c.stroke();
                M.ellipse(c, xh, y + r * 0.05, r, r * 1.1, 0); M.fs(c, M.radial(c, xh - r * 0.3, y - r * 0.4, 0.005, r * 1.2, [0, '#5c5470', 1, LI]), L * 0.8);
                M.stern(c, xh, y + r * 0.05, r * 0.45, r * 0.2, 5); c.fillStyle = '#ffd43b'; c.fill();
            }
        },
        {
            id: 'diamantbrille', n: 'Diamant-Brille', quelle: 'pokal:kristall100',
            male: function (c, A, info) {
                var rr = A.r * 1.9;
                paar(A, function (x, y, r) { augeOderZu(c, x, y, r * 0.85, info); });
                buegel(c, A, rr * 0.8);
                paar(A, function (x, y, r, i) {
                    var s = i ? 0.9 : 1, w = rr * s * 1.05, h = rr * s;
                    poly(c, [x - w, y - h * 0.25, x - w * 0.55, y - h * 0.8, x + w * 0.55, y - h * 0.8, x + w, y - h * 0.25, x, y + h]);
                    glas(c, '#99e9f2', 0.4);
                    c.strokeStyle = LI; c.lineWidth = L * 1.9; c.stroke(); c.strokeStyle = '#e3fafc'; c.lineWidth = L * 0.8; c.stroke();
                    c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = L * 0.35;
                    c.beginPath(); c.moveTo(x - w, y - h * 0.25); c.lineTo(x + w, y - h * 0.25); c.moveTo(x - w * 0.25, y - h * 0.8); c.lineTo(x, y + h); c.lineTo(x + w * 0.25, y - h * 0.8); c.stroke();
                });
                funkeln(c, info, [A.x + A.abstand / 2 + rr * 0.9, A.y - rr * 0.8, A.r * 0.9, A.x - A.abstand / 2 - rr * 0.7, A.y + rr * 0.6, A.r * 0.7]);
            }
        }
    ]);

    // ------------------------------------------------------------- hats (head-local units, see hut())
    function bauhelm(farbe, hell) {
        return hut(function (c, info) {
            kuppe(c, 0.3, -0.02, -0.12); M.fs(c, vl(c, -0.32, -0.12, hell, farbe), L);
            M.rr(c, -0.035, -0.33, 0.07, 0.21, 0.03); M.fs(c, hell, L * 0.7);
            M.rr(c, -0.31, -0.14, 0.7, 0.045, 0.022); M.fs(c, farbe, L);
            glanzBogen(c, 0.24, -0.02, PI * 1.22, PI * 1.4);
        });
    }
    BK.teil('hut', [
        {
            id: 'kappe', n: 'Kappe', start: true,
            male: hut(function (c) {
                kuppe(c, 0.29, -0.02, -0.12); M.fs(c, vl(c, -0.31, -0.12, '#ff6b6b', '#e03131'), L);
                c.beginPath(); c.moveTo(0, -0.31); c.quadraticCurveTo(0.05, -0.22, 0.04, -0.12); c.strokeStyle = BK.rgba('#a51111', 0.5); c.lineWidth = 0.012; c.stroke();
                M.stern(c, 0.13, -0.2, 0.045, 0.02, 5); M.fs(c, '#fff', L * 0.4);
                c.beginPath(); c.moveTo(0.18, -0.15); c.quadraticCurveTo(0.42, -0.18, 0.47, -0.1); c.quadraticCurveTo(0.34, -0.08, 0.2, -0.1); c.closePath();
                M.fs(c, '#c92a2a', L);
                M.kreis(c, 0, -0.31, 0.025); M.fs(c, '#c92a2a', L * 0.6);
                glanzBogen(c, 0.23, -0.02, PI * 1.25, PI * 1.45);
            })
        },
        {
            id: 'schleife', n: 'Haarschleife', start: true,
            male: hut(function (c, info) {
                c.save(); c.translate(-0.1, -0.26); c.rotate(-0.35 + Math.sin(info.t * 2) * 0.04);
                for (var i = -1; i <= 1; i += 2) {
                    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(i * 0.08, -0.13, i * 0.2, -0.08, i * 0.17, 0.0); c.bezierCurveTo(i * 0.2, 0.08, i * 0.08, 0.12, 0, 0);
                    M.fs(c, vl(c, -0.1, 0.1, '#ff8fc0', '#e64980'), L);
                    c.fillStyle = 'rgba(255,255,255,0.8)'; M.kreis(c, i * 0.1, -0.03, 0.014); c.fill(); M.kreis(c, i * 0.13, 0.03, 0.012); c.fill();
                }
                M.ellipse(c, 0, 0, 0.04, 0.045, 0); M.fs(c, '#f06595', L);
                c.restore();
            })
        },
        {
            id: 'stirnband', n: 'Stirnband', start: true,
            male: hut(function (c, info) {
                var w = Math.sin(info.t * 3) * 0.03;
                c.beginPath(); c.moveTo(-0.27, -0.12); c.quadraticCurveTo(-0.38, -0.12 + w, -0.42, -0.05 + w); rohr(c, '#20c997', 0.05);
                c.beginPath(); c.moveTo(-0.27, -0.12); c.quadraticCurveTo(-0.36, -0.06 - w, -0.37, 0.03 - w); rohr(c, '#20c997', 0.05);
                band(c, -0.11, 0.07, '#20c997');
                c.beginPath(); c.moveTo(-0.28, -0.11); c.quadraticCurveTo(0, -0.18, 0.27, -0.165); c.strokeStyle = '#fff'; c.lineWidth = 0.016; c.stroke();
            })
        },
        {
            id: 'blume', n: 'Blumenspange', start: true,
            male: hut(function (c, info) {
                blatt(c, -0.12, -0.2, 0.13, -2.4, '#51cf66'); blatt(c, -0.12, -0.2, 0.11, -0.6, '#40c057');
                c.save(); c.translate(-0.12, -0.23); c.rotate(info.t * 0.4);
                blume(c, 0, 0, 0.075, '#ffa8d8', '#ffd43b'); c.restore();
            })
        },
        { id: 'bauhelm_blau', n: 'Bauhelm Blau', preis: 30, geschenk: true, male: bauhelm('#1c7ed6', '#74c0fc') },
        { id: 'bauhelm_rot', n: 'Bauhelm Rot', preis: 30, geschenk: true, male: bauhelm('#e03131', '#ff8787') },
        { id: 'bauhelm_pink', n: 'Bauhelm Pink', preis: 30, geschenk: true, male: bauhelm('#d6336c', '#faa2c1') },
        {
            id: 'zauberhut', n: 'Zauberhut', preis: 90, geschenk: true,
            male: hut(function (c, info) {
                var w = Math.sin(info.t * 2) * 0.02;
                c.beginPath(); c.moveTo(-0.2, -0.18); c.quadraticCurveTo(-0.1, -0.32, -0.12 + w, -0.42); c.quadraticCurveTo(-0.2 + w, -0.47, -0.27 + w, -0.44);
                c.quadraticCurveTo(-0.0, -0.5, 0.06, -0.32); c.quadraticCurveTo(0.12, -0.24, 0.2, -0.18); c.closePath();
                M.fs(c, vl(c, -0.46, -0.18, '#7950f2', '#4c2bb0'), L);
                M.ellipse(c, 0.01, -0.17, 0.34, 0.06, 0); M.fs(c, '#5f3dc4', L);
                c.beginPath(); c.moveTo(-0.19, -0.2); c.quadraticCurveTo(0, -0.25, 0.19, -0.2); c.lineTo(0.17, -0.25); c.quadraticCurveTo(0, -0.3, -0.17, -0.25); c.closePath(); M.fs(c, '#fcc419', L * 0.6);
                M.stern(c, -0.04, -0.36, 0.04, 0.018, 5); M.fs(c, '#ffe066', L * 0.4);
                M.kreis(c, 0.06, -0.3, 0.015); c.fillStyle = '#ffe066'; c.fill();
                M.kreis(c, -0.1, -0.31, 0.012); c.fill();
                M.stern(c, -0.27 + w, -0.44, 0.04, 0.018, 5, info.t); M.fs(c, '#ffe066', L * 0.4);
                funkeln(c, info, [0.15, -0.33, 0.035, -0.3, -0.3, 0.03]);
            })
        },
        {
            id: 'cowboy', n: 'Cowboyhut', preis: 60, geschenk: true,
            male: hut(function (c) {
                // crown with dent
                c.beginPath(); c.moveTo(-0.18, -0.17); c.quadraticCurveTo(-0.2, -0.38, -0.08, -0.38); c.quadraticCurveTo(0, -0.33, 0.08, -0.38);
                c.quadraticCurveTo(0.2, -0.38, 0.18, -0.17); c.closePath(); M.fs(c, vl(c, -0.38, -0.17, '#d9a066', '#a9713a'), L);
                M.rr(c, -0.185, -0.23, 0.37, 0.05, 0.01); M.fs(c, '#7c4a1e', L * 0.7);
                M.stern(c, 0.1, -0.205, 0.025, 0.011, 5); c.fillStyle = '#ffd43b'; c.fill();
                // brim, sides curled up
                c.beginPath(); c.moveTo(-0.4, -0.27); c.quadraticCurveTo(-0.36, -0.15, -0.2, -0.14); c.quadraticCurveTo(0, -0.12, 0.22, -0.14);
                c.quadraticCurveTo(0.38, -0.15, 0.42, -0.27); c.quadraticCurveTo(0.36, -0.2, 0.2, -0.19); c.quadraticCurveTo(0, -0.17, -0.2, -0.19);
                c.quadraticCurveTo(-0.34, -0.2, -0.4, -0.27); c.closePath(); M.fs(c, '#c08a52', L);
            })
        },
        {
            id: 'wikinger', n: 'Wikingerhelm', preis: 80, geschenk: true,
            male: hut(function (c) {
                for (var i = -1; i <= 1; i += 2) {
                    c.beginPath(); c.moveTo(i * 0.22, -0.16); c.bezierCurveTo(i * 0.36, -0.18, i * 0.38, -0.3, i * 0.33, -0.43);
                    c.bezierCurveTo(i * 0.3, -0.32, i * 0.24, -0.27, i * 0.18, -0.25); c.closePath();
                    M.fs(c, vl(c, -0.43, -0.16, '#fffaf0', '#e9d8a6'), L);
                    c.strokeStyle = BK.rgba('#a68a4a', 0.6); c.lineWidth = 0.01; c.beginPath(); c.moveTo(i * 0.28, -0.2); c.lineTo(i * 0.25, -0.24); c.moveTo(i * 0.32, -0.27); c.lineTo(i * 0.27, -0.29); c.stroke();
                }
                kuppe(c, 0.29, -0.02, -0.12); M.fs(c, vl(c, -0.31, -0.12, '#dee2e6', '#868e96'), L);
                M.rr(c, -0.03, -0.31, 0.06, 0.19, 0.02); M.fs(c, '#ced4da', L * 0.6);
                M.rr(c, -0.29, -0.16, 0.58, 0.05, 0.02); M.fs(c, '#f2b51d', L * 0.8);
                c.fillStyle = '#fff3bf'; for (i = 0; i < 5; i++) { M.kreis(c, -0.22 + i * 0.11, -0.135, 0.01); c.fill(); }
                glanzBogen(c, 0.23, -0.02, PI * 1.25, PI * 1.42);
            })
        },
        {
            id: 'party', n: 'Partyhut', preis: 40, geschenk: true,
            male: hut(function (c, info) {
                c.save(); c.translate(0.02, -0.22); c.rotate(0.18);
                c.beginPath(); c.moveTo(-0.13, 0.02); c.lineTo(0, -0.24); c.lineTo(0.13, 0.02); c.quadraticCurveTo(0, 0.06, -0.13, 0.02); c.closePath();
                c.fillStyle = '#4dabf7'; c.fill();
                c.save(); c.clip(); c.fillStyle = '#ffd43b';
                for (var i = -3; i < 4; i++) { c.save(); c.translate(i * 0.07, -0.1); c.rotate(0.6); c.fillRect(-0.015, -0.2, 0.03, 0.4); c.restore(); }
                c.fillStyle = '#ff6b9a'; M.kreis(c, -0.03, -0.04, 0.015); c.fill(); M.kreis(c, 0.05, -0.12, 0.012); c.fill(); c.restore();
                c.beginPath(); c.moveTo(-0.13, 0.02); c.lineTo(0, -0.24); c.lineTo(0.13, 0.02); c.quadraticCurveTo(0, 0.06, -0.13, 0.02); c.closePath();
                c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                for (i = 0; i < 6; i++) { var w = i / 6 * PI * 2 + info.t * 2; M.kreis(c, Math.cos(w) * 0.03, -0.25 + Math.sin(w) * 0.03, 0.03); c.fillStyle = '#ff6b9a'; c.fill(); }
                M.kreis(c, 0, -0.25, 0.045); c.strokeStyle = LI; c.lineWidth = L * 0.6; c.stroke();
                c.restore();
            })
        },
        {
            id: 'ritter', n: 'Ritterhelm', preis: 100, geschenk: true,
            male: hut(function (c, info) {
                var w = Math.sin(info.t * 2.5) * 0.03;
                // plume
                c.beginPath(); c.moveTo(-0.02, -0.29); c.bezierCurveTo(-0.1, -0.48, -0.32, -0.42 + w, -0.42, -0.3 + w);
                c.bezierCurveTo(-0.3, -0.34 + w, -0.16, -0.32, -0.08, -0.25); c.closePath(); M.fs(c, vl(c, -0.45, -0.25, '#ff6b6b', '#c92a2a'), L);
                kuppe(c, 0.3, 0.0, -0.11); M.fs(c, vl(c, -0.3, -0.11, '#f1f3f5', '#9aa3ad'), L);
                c.beginPath(); c.moveTo(-0.01, -0.3); c.lineTo(-0.01, -0.12); c.strokeStyle = BK.rgba('#495057', 0.5); c.lineWidth = 0.014; c.stroke();
                // raised visor
                c.beginPath(); c.moveTo(0.02, -0.26); c.quadraticCurveTo(0.22, -0.3, 0.33, -0.2); c.lineTo(0.31, -0.13); c.quadraticCurveTo(0.18, -0.16, 0.03, -0.15); c.closePath();
                M.fs(c, vl(c, -0.3, -0.13, '#dee2e6', '#868e96'), L);
                c.strokeStyle = LI; c.lineWidth = 0.014; c.beginPath();
                for (var i = 0; i < 3; i++) { c.moveTo(0.1 + i * 0.065, -0.235 + i * 0.005); c.lineTo(0.1 + i * 0.065, -0.18 + i * 0.005); } c.stroke();
                M.kreis(c, 0.03, -0.18, 0.018); M.fs(c, '#fcc419', L * 0.5);
                glanzBogen(c, 0.24, 0, PI * 1.25, PI * 1.42);
            })
        },
        {
            id: 'propeller', n: 'Propellermütze', preis: 70, geschenk: true,
            male: hut(function (c, info) {
                var farben = ['#ff6b6b', '#ffd43b', '#4dabf7', '#69db7c'];
                kuppe(c, 0.29, -0.02, -0.12); c.save(); c.clip();
                for (var i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, -0.02); c.arc(0, -0.02, 0.4, PI + i * PI / 4, PI + (i + 1) * PI / 4); c.closePath(); c.fillStyle = farben[i]; c.fill(); }
                c.restore(); kuppe(c, 0.29, -0.02, -0.12); M.fs(c, null, L);
                c.beginPath(); c.moveTo(0.18, -0.15); c.quadraticCurveTo(0.35, -0.16, 0.38, -0.11); c.quadraticCurveTo(0.3, -0.09, 0.2, -0.11); c.closePath(); M.fs(c, '#4dabf7', L * 0.8);
                M.rr(c, -0.012, -0.39, 0.024, 0.09, 0.01); M.fs(c, '#adb5bd', L * 0.6);
                var b = Math.cos(info.t * 14) * 0.17;
                c.beginPath(); c.ellipse(0, -0.39, Math.abs(b) + 0.012, 0.025, 0, 0, PI * 2); M.fs(c, b > 0 ? '#ff6b6b' : '#4dabf7', L * 0.7);
                M.kreis(c, 0, -0.39, 0.02); M.fs(c, '#ffd43b', L * 0.6);
                glanzBogen(c, 0.23, -0.02, PI * 1.25, PI * 1.42);
            })
        },
        {
            id: 'heiligenschein', n: 'Heiligenschein', preis: 90, geschenk: true,
            male: hut(function (c, info) {
                var y = -0.38 + Math.sin(info.t * 2) * 0.015;
                c.save(); c.globalAlpha = 0.35; M.ellipse(c, 0, y, 0.22, 0.075, 0); c.strokeStyle = '#fff3bf'; c.lineWidth = 0.07; c.stroke(); c.restore();
                M.ellipse(c, 0, y, 0.18, 0.05, 0); c.strokeStyle = LI; c.lineWidth = 0.05; c.stroke();
                c.strokeStyle = '#ffd43b'; c.lineWidth = 0.05 - L * 1.6; c.stroke();
                c.beginPath(); c.ellipse(0, y, 0.18, 0.05, 0, PI * 1.1, PI * 1.45); c.strokeStyle = '#fff9db'; c.lineWidth = 0.012; c.stroke();
                funkeln(c, info, [0.19, y - 0.06, 0.035, -0.17, y + 0.04, 0.025]);
            })
        },
        {
            id: 'hasenohren', n: 'Hasenohren', preis: 50, geschenk: true,
            male: hut(function (c, info) {
                var w = Math.sin(info.t * 2.5) * 0.06;
                for (var i = 0; i < 2; i++) {
                    c.save(); c.translate(i ? 0.07 : -0.1, -0.25); c.rotate(i ? 0.25 + w : -0.2 - w * 0.5);
                    M.ellipse(c, 0, -0.1, 0.05, 0.12, 0); M.fs(c, '#fff', L);
                    M.ellipse(c, 0, -0.09, 0.025, 0.085, 0); c.fillStyle = '#ffb3cd'; c.fill();
                    c.restore();
                }
                c.beginPath(); c.arc(0, 0, 0.29, PI * 1.08, PI * 1.92); rohr(c, '#f783ac', 0.045);
            })
        },
        {
            id: 'katzenohren', n: 'Katzenohren', preis: 50, geschenk: true,
            male: hut(function (c) {
                poly(c, [-0.24, -0.15, -0.23, -0.4, -0.06, -0.27]); M.fs(c, '#3d3a4f', L);
                poly(c, [-0.21, -0.2, -0.205, -0.34, -0.1, -0.27]); c.fillStyle = '#ffb3cd'; c.fill();
                poly(c, [0.04, -0.28, 0.2, -0.4, 0.24, -0.15]); M.fs(c, '#3d3a4f', L);
                poly(c, [0.08, -0.27, 0.19, -0.34, 0.2, -0.2]); c.fillStyle = '#ffb3cd'; c.fill();
                c.beginPath(); c.arc(0, 0, 0.29, PI * 1.08, PI * 1.92); rohr(c, '#3d3a4f', 0.04);
            })
        },
        {
            id: 'einhornhorn', n: 'Einhorn-Horn', preis: 80, geschenk: true,
            male: hut(function (c, info) {
                c.beginPath(); c.arc(0, 0, 0.29, PI * 1.08, PI * 1.92); rohr(c, '#e599f7', 0.04);
                c.save(); c.translate(0.07, -0.27); c.rotate(0.3);
                poly(c, [-0.055, 0, 0, -0.2, 0.055, 0]); c.fillStyle = '#fff'; c.fill();
                c.save(); c.clip(); var fa = ['#ff8787', '#ffd43b', '#69db7c', '#74c0fc', '#b197fc'];
                for (var i = 0; i < 5; i++) { c.save(); c.translate(0, -0.03 - i * 0.04); c.rotate(-0.4); c.fillStyle = fa[i]; c.fillRect(-0.1, -0.012, 0.2, 0.024); c.restore(); }
                c.restore();
                poly(c, [-0.055, 0, 0, -0.2, 0.055, 0]); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                c.restore();
                blume(c, -0.06, -0.28, 0.04, '#ffc9de'); blume(c, 0.17, -0.24, 0.035, '#d0bfff');
                funkeln(c, info, [0.2, -0.45, 0.04]);
            })
        },
        {
            id: 'sombrero', n: 'Sombrero', preis: 80, geschenk: true,
            male: hut(function (c, info) {
                M.ellipse(c, 0.01, -0.18, 0.44, 0.08, 0); M.fs(c, vl(c, -0.26, -0.1, '#ffe066', '#f59f00'), L);
                c.beginPath(); c.moveTo(-0.15, -0.19); c.quadraticCurveTo(-0.16, -0.42, 0.01, -0.42); c.quadraticCurveTo(0.17, -0.42, 0.16, -0.19);
                c.quadraticCurveTo(0, -0.15, -0.15, -0.19); c.closePath(); M.fs(c, vl(c, -0.42, -0.18, '#ffe066', '#f08c00'), L);
                // zigzag band
                c.beginPath(); c.moveTo(-0.155, -0.24);
                for (var i = 0; i <= 8; i++) { c.lineTo(-0.155 + i * 0.039, i % 2 ? -0.27 : -0.235); }
                c.strokeStyle = '#e8590c'; c.lineWidth = 0.022; c.stroke();
                c.beginPath(); c.ellipse(0.01, -0.18, 0.4, 0.06, 0, 0.15, PI - 0.15); c.strokeStyle = '#e03131'; c.lineWidth = 0.016; c.stroke();
                var bunt = ['#ff6b6b', '#4dabf7', '#69db7c', '#e599f7'];
                for (i = 0; i < 4; i++) { var x = -0.36 + i * 0.25, sw = Math.sin(info.t * 3 + i) * 0.01; M.kreis(c, x + sw, -0.09 + (i === 1 || i === 2 ? 0.015 : 0), 0.025); M.fs(c, bunt[i], L * 0.5); }
            })
        },
        {
            id: 'dinokapuze', n: 'Dino-Kapuze', preis: 120, geschenk: true,
            male: hut(function (c) {
                // spikes on the back
                var sp = [[-0.29, 0.02], [-0.3, -0.12], [-0.24, -0.25], [-0.12, -0.33], [0.03, -0.34]];
                for (var i = 0; i < sp.length; i++) {
                    var w = Math.atan2(sp[i][1], sp[i][0]);
                    poly(c, [sp[i][0] + Math.cos(w + 1.57) * 0.05, sp[i][1] + Math.sin(w + 1.57) * 0.05, sp[i][0] * 1.32, sp[i][1] * 1.32 + (sp[i][1] > -0.2 ? 0 : -0.01), sp[i][0] - Math.cos(w + 1.57) * 0.05, sp[i][1] - Math.sin(w + 1.57) * 0.05]);
                    M.fs(c, '#ffa94d', L);
                }
                // hood = crescent: outer circle on the back, open towards the face
                var p0 = [0.168, 0.259], k1 = [-0.17, 0.27], k2 = [-0.2, -0.26], p1 = [0.184, -0.246];
                c.beginPath(); c.arc(-0.02, 0, 0.32, -0.28 * PI, 0.3 * PI, true);
                c.bezierCurveTo(k1[0], k1[1], k2[0], k2[1], p1[0], p1[1]); c.closePath();
                M.fs(c, vl(c, -0.32, 0.3, '#8ce99a', '#37b24d'), L);
                // teeth along the upper rim of the opening
                function bz(t, n) { var u = 1 - t; return u * u * u * p0[n] + 3 * u * u * t * k1[n] + 3 * u * t * t * k2[n] + t * t * t * p1[n]; }
                for (i = 0; i < 5; i++) {
                    var t0 = 0.5 + i * 0.1, x = bz(t0, 0), y = bz(t0, 1), dx = bz(t0 + 0.01, 0) - x, dy = bz(t0 + 0.01, 1) - y, d = Math.sqrt(dx * dx + dy * dy);
                    dx /= d; dy /= d;
                    poly(c, [x - dx * 0.025, y - dy * 0.025, x - dy * 0.05, y + dx * 0.05, x + dx * 0.025, y + dy * 0.025]);
                    M.fs(c, '#fff', L * 0.5);
                }
                c.fillStyle = BK.rgba('#2b8a3e', 0.5); M.kreis(c, -0.2, -0.12, 0.03); c.fill(); M.kreis(c, -0.12, -0.24, 0.022); c.fill(); M.kreis(c, -0.24, 0.1, 0.025); c.fill();
            })
        },
        {
            id: 'zylinder', n: 'Schneemann-Zylinder', preis: 70, geschenk: true,
            male: hut(function (c) {
                c.save(); c.rotate(-0.1);
                M.rr(c, -0.16, -0.44, 0.32, 0.27, [0.03, 0.03, 0, 0]); M.fs(c, vl(c, -0.44, -0.17, '#5c5470', '#2a1838'), L);
                M.rr(c, -0.16, -0.25, 0.32, 0.055, 0); M.fs(c, '#e03131', L * 0.8);
                blatt(c, 0.1, -0.23, 0.07, -0.5, '#2f9e44'); blatt(c, 0.1, -0.23, 0.07, -2.0, '#2f9e44');
                M.kreis(c, 0.1, -0.225, 0.02); M.fs(c, '#ff4d4d', L * 0.4);
                M.ellipse(c, 0, -0.17, 0.27, 0.05, 0); M.fs(c, '#3d3550', L);
                c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(-0.12, -0.42, 0.04, 0.16);
                c.restore();
            })
        },
        {
            id: 'kopfhoerer', n: 'Kopfhörer', preis: 60, geschenk: true,
            male: hut(function (c, info) {
                c.beginPath(); c.arc(-0.02, 0.0, 0.3, PI * 0.98, PI * 1.85); rohr(c, '#495057', 0.05);
                M.rr(c, 0.14, -0.31, 0.06, 0.08, 0.025); M.fs(c, '#ff6b9a', L * 0.8);
                M.ellipse(c, -0.28, 0.01, 0.075, 0.105, 0); M.fs(c, '#ff6b9a', L);
                M.ellipse(c, -0.26, 0.01, 0.045, 0.07, 0); M.fs(c, '#ffd43b', L * 0.6);
                // floating notes
                for (var i = 0; i < 2; i++) {
                    var p = (info.t * 0.5 + i * 0.5) % 1, x = -0.38 - p * 0.08, y = -0.08 - p * 0.3;
                    c.save(); c.globalAlpha = Math.sin(p * PI);
                    M.ellipse(c, x, y, 0.025, 0.018, -0.4); c.fillStyle = LI; c.fill();
                    c.beginPath(); c.moveTo(x + 0.02, y - 0.005); c.lineTo(x + 0.02, y - 0.08); c.lineTo(x + 0.05, y - 0.06); c.strokeStyle = LI; c.lineWidth = 0.012; c.stroke();
                    c.restore();
                }
            })
        },
        {
            id: 'skibrille_stirn', n: 'Taucherbrille', preis: 50, geschenk: true,
            male: hut(function (c) {
                band(c, -0.15, 0.05, '#4c6ef5');
                M.rr(c, -0.01, -0.29, 0.27, 0.14, 0.06); M.fs(c, '#ffd43b', L);
                M.rr(c, 0.015, -0.27, 0.22, 0.1, 0.045); c.fillStyle = vl(c, -0.27, -0.17, '#99e9f2', '#1098ad'); c.fill();
                c.strokeStyle = LI; c.lineWidth = L * 0.6; c.stroke();
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, 0.07, -0.245, 0.04, 0.015, -0.3); c.fill();

            })
        },
        {
            id: 'pilz', n: 'Pilzhut', preis: 60, geschenk: true,
            male: hut(function (c) {
                c.beginPath(); c.moveTo(-0.33, -0.12); c.quadraticCurveTo(0, -0.07, 0.35, -0.12); c.lineTo(0.3, -0.16); c.quadraticCurveTo(0, -0.12, -0.28, -0.16); c.closePath();
                M.fs(c, '#fff3e0', L * 0.8);
                kuppe(c, 0.36, 0.03, -0.14, 0.01); M.fs(c, M.radial(c, -0.1, -0.3, 0.02, 0.4, [0, '#ff8787', 0.7, '#f03e3e', 1, '#c92a2a']), L);
                var p = [[-0.18, -0.24, 0.045], [0.02, -0.3, 0.05], [0.2, -0.21, 0.04], [-0.04, -0.19, 0.03], [-0.28, -0.17, 0.025]];
                for (var i = 0; i < p.length; i++) { M.ellipse(c, p[i][0], p[i][1], p[i][2], p[i][2] * 0.8, 0); M.fs(c, '#fff', L * 0.45); }
                glanzBogen(c, 0.29, 0.03, PI * 1.25, PI * 1.38);
            })
        },
        {
            id: 'melone', n: 'Melonenhelm', preis: 60, geschenk: true,
            male: hut(function (c) {
                kuppe(c, 0.31, 0.0, -0.11); M.fs(c, vl(c, -0.31, -0.11, '#69db7c', '#2b8a3e'), L);
                c.save(); kuppe(c, 0.31, 0.0, -0.11); c.clip();
                c.strokeStyle = '#1f6f30'; c.lineWidth = 0.028;
                for (var i = -2; i <= 2; i++) { c.beginPath(); c.moveTo(i * 0.1, -0.31); c.quadraticCurveTo(i * 0.14 + 0.01, -0.22, i * 0.12, -0.1); c.stroke(); }
                c.restore();
                M.rr(c, -0.3, -0.135, 0.6, 0.035, 0.015); M.fs(c, '#fff', L * 0.7);
                M.rr(c, -0.29, -0.11, 0.58, 0.035, 0.015); M.fs(c, '#ff6b6b', L * 0.7);
                c.fillStyle = LI; for (i = 0; i < 5; i++) { M.ellipse(c, -0.22 + i * 0.11, -0.093, 0.008, 0.012, 0); c.fill(); }
                M.rr(c, -0.015, -0.36, 0.03, 0.06, 0.01); M.fs(c, '#8a5a2b', L * 0.6);
                blatt(c, 0.0, -0.34, 0.08, -0.4, '#51cf66');
            })
        },
        {
            id: 'ananas', n: 'Ananas', preis: 70, geschenk: true,
            male: hut(function (c, info) {
                var w = Math.sin(info.t * 2) * 0.04;
                var bl = [[-0.08, -1.9], [0.0, -1.57], [0.08, -1.25], [-0.04, -2.3], [0.05, -0.9]];
                for (var i = 0; i < bl.length; i++) {
                    c.save(); c.translate(bl[i][0] * 0.5, -0.27); c.rotate(bl[i][1] + w * (i % 2 ? 1 : -1));
                    c.beginPath(); c.moveTo(0, -0.03); c.quadraticCurveTo(0.1, -0.045, 0.19, 0); c.quadraticCurveTo(0.1, 0.045, 0, 0.03); c.closePath();
                    M.fs(c, i % 2 ? '#40c057' : '#2f9e44', L * 0.8); c.restore();
                }
                kuppe(c, 0.29, -0.01, -0.12); M.fs(c, vl(c, -0.3, -0.12, '#ffe066', '#f59f00'), L);
                c.save(); kuppe(c, 0.29, -0.01, -0.12); c.clip();
                c.strokeStyle = BK.rgba('#b35c00', 0.7); c.lineWidth = 0.012;
                for (i = -4; i <= 4; i++) { c.beginPath(); c.moveTo(i * 0.08 - 0.15, -0.34); c.lineTo(i * 0.08 + 0.15, -0.1); c.moveTo(i * 0.08 + 0.15, -0.34); c.lineTo(i * 0.08 - 0.15, -0.1); c.stroke(); }
                c.restore();
                kuppe(c, 0.29, -0.01, -0.12); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
            })
        },
        {
            id: 'vogelnest', n: 'Vogelnest', preis: 90, geschenk: true,
            male: hut(function (c, info) {
                var hops = Math.abs(Math.sin(info.t * 3)) * 0.03;
                // chick
                c.save(); c.translate(0.02, -0.33 - hops);
                M.ellipse(c, 0, 0, 0.075, 0.07, 0); M.fs(c, M.radial(c, -0.02, -0.03, 0.01, 0.08, [0, '#fff3bf', 1, '#ffd43b']), L);
                poly(c, [0.06, -0.01, 0.11, 0.005, 0.06, 0.02]); M.fs(c, '#ff922b', L * 0.6);
                c.fillStyle = LI; M.kreis(c, 0.035, -0.015, 0.012); c.fill();
                c.beginPath(); c.moveTo(-0.01, -0.07); c.quadraticCurveTo(0, -0.1, 0.03, -0.09); c.strokeStyle = LI; c.lineWidth = 0.012; c.stroke();
                c.restore();
                M.ellipse(c, -0.09, -0.3, 0.04, 0.05, -0.3); M.fs(c, '#d0ebff', L * 0.7);
                c.fillStyle = '#74c0fc'; M.kreis(c, -0.1, -0.31, 0.008); c.fill(); M.kreis(c, -0.08, -0.28, 0.006); c.fill();
                // nest
                c.beginPath(); c.moveTo(-0.24, -0.27); c.quadraticCurveTo(-0.22, -0.16, 0, -0.16); c.quadraticCurveTo(0.22, -0.16, 0.24, -0.27);
                c.quadraticCurveTo(0, -0.24, -0.24, -0.27); c.closePath(); M.fs(c, vl(c, -0.28, -0.16, '#b07a45', '#7c4a1e'), L);
                c.strokeStyle = '#e0b07a'; c.lineWidth = 0.012;
                for (var i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-0.2 + i * 0.07, -0.25 + (i % 2) * 0.03); c.quadraticCurveTo(-0.16 + i * 0.07, -0.2, -0.1 + i * 0.07, -0.24 + (i % 2) * 0.02); c.stroke(); }
                c.beginPath(); c.moveTo(-0.26, -0.28); c.lineTo(-0.31, -0.31); c.moveTo(0.25, -0.27); c.lineTo(0.31, -0.3); c.strokeStyle = '#7c4a1e'; c.lineWidth = 0.016; c.stroke();
            })
        },
        {
            id: 'kochmuetze', n: 'Kochmütze', preis: 50, geschenk: true,
            male: hut(function (c) {
                var w = [[-0.13, -0.32, 0.1], [0.0, -0.38, 0.11], [0.13, -0.32, 0.1], [-0.07, -0.29, 0.09], [0.07, -0.29, 0.09]];
                for (var p = 0; p < 2; p++) {
                    for (var i = 0; i < w.length; i++) {
                        M.kreis(c, w[i][0], w[i][1], w[i][2]);
                        if (p) { c.fillStyle = '#fff'; c.fill(); } else { c.strokeStyle = LI; c.lineWidth = L * 2; c.stroke(); }
                    }
                }
                c.strokeStyle = '#dee2e6'; c.lineWidth = 0.014;
                c.beginPath(); c.arc(-0.06, -0.36, 0.05, PI * 0.9, PI * 1.5); c.stroke(); c.beginPath(); c.arc(0.08, -0.35, 0.05, PI * 1.3, PI * 1.9); c.stroke();
                M.rr(c, -0.2, -0.27, 0.4, 0.13, 0.03); M.fs(c, vl(c, -0.27, -0.14, '#fff', '#e9ecef'), L);
                c.strokeStyle = '#dee2e6'; c.lineWidth = 0.012; c.beginPath(); c.moveTo(-0.08, -0.25); c.lineTo(-0.08, -0.16); c.moveTo(0.05, -0.25); c.lineTo(0.05, -0.16); c.stroke();
            })
        },
        {
            id: 'baskenmuetze', n: 'Künstlermütze', preis: 40, geschenk: true,
            male: hut(function (c) {
                c.save(); c.rotate(-0.15);
                c.beginPath(); c.moveTo(-0.32, -0.16); c.quadraticCurveTo(-0.36, -0.36, -0.05, -0.36); c.quadraticCurveTo(0.27, -0.34, 0.26, -0.2);
                c.quadraticCurveTo(0.24, -0.15, 0.2, -0.15); c.quadraticCurveTo(0, -0.19, -0.32, -0.16); c.closePath();
                M.fs(c, vl(c, -0.36, -0.15, '#ff6b6b', '#c92a2a'), L);
                M.rr(c, -0.015, -0.41, 0.03, 0.06, 0.012); M.fs(c, '#c92a2a', L * 0.6);
                // paint dots
                c.fillStyle = '#ffd43b'; M.kreis(c, 0.12, -0.27, 0.02); c.fill(); c.fillStyle = '#4dabf7'; M.kreis(c, 0.05, -0.31, 0.015); c.fill(); c.fillStyle = '#69db7c'; M.kreis(c, 0.17, -0.22, 0.013); c.fill();
                c.restore();
            })
        },
        {
            id: 'zipfelmuetze', n: 'Zipfelmütze', preis: 50, geschenk: true,
            male: hut(function (c, info) {
                var w = Math.sin(info.t * 2) * 0.02;
                c.beginPath(); c.moveTo(-0.27, -0.15); c.quadraticCurveTo(-0.2, -0.4, 0.05, -0.36); c.quadraticCurveTo(0.22, -0.32, 0.26, -0.16);
                c.lineTo(-0.27, -0.15); c.closePath(); M.fs(c, vl(c, -0.4, -0.15, '#ff6b6b', '#c92a2a'), L);
                c.beginPath(); c.moveTo(-0.1, -0.33); c.quadraticCurveTo(-0.34, -0.4 + w, -0.42 + w, -0.12 + w); c.lineTo(-0.34 + w, -0.13 + w); c.quadraticCurveTo(-0.3, -0.3, -0.12, -0.28); c.closePath();
                M.fs(c, '#e03131', L);
                c.beginPath(); c.moveTo(-0.29, -0.11); c.quadraticCurveTo(0, -0.2, 0.28, -0.13); c.lineTo(0.27, -0.2); c.quadraticCurveTo(0, -0.27, -0.29, -0.18); c.closePath();
                M.fs(c, '#fff', L);
                var pr = [-0.42 + w, -0.1 + w];
                M.kreis(c, pr[0], pr[1], 0.05); M.fs(c, '#fff', L);
            })
        },
        {
            id: 'eierschale', n: 'Eierschale', quelle: 'geschenk',
            male: hut(function (c) {
                c.beginPath(); c.arc(0, -0.04, 0.3, PI * 1.03, PI * 1.97);
                var z = [0.26, -0.13, 0.2, -0.19, 0.14, -0.12, 0.07, -0.19, 0.0, -0.12, -0.07, -0.19, -0.14, -0.12, -0.21, -0.19, -0.27, -0.12];
                for (var i = 0; i < z.length; i += 2) { c.lineTo(z[i], z[i + 1]); }
                c.closePath(); M.fs(c, vl(c, -0.34, -0.12, '#fffdf5', '#e9e1cf'), L);
                c.fillStyle = '#fcc2d7'; M.kreis(c, -0.1, -0.26, 0.025); c.fill(); c.fillStyle = '#a5d8ff'; M.kreis(c, 0.08, -0.29, 0.02); c.fill(); c.fillStyle = '#b2f2bb'; M.kreis(c, 0.15, -0.22, 0.018); c.fill();
                glanzBogen(c, 0.24, -0.04, PI * 1.25, PI * 1.4);
            })
        },
        {
            id: 'regenbogen', n: 'Regenbogen', quelle: 'geschenk',
            male: hut(function (c, info) {
                var fa = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#9775fa'];
                c.beginPath(); c.arc(0, -0.14, 0.26, PI, PI * 2); c.strokeStyle = LI; c.lineWidth = 0.17; c.stroke();
                for (var i = 0; i < 6; i++) { c.beginPath(); c.arc(0, -0.14, 0.32 - i * 0.025 - 0.0, PI, PI * 2); c.strokeStyle = fa[i]; c.lineWidth = 0.028; c.stroke(); }
                for (var s = -1; s <= 1; s += 2) {
                    var x = s * 0.26, y = -0.13 + Math.sin(info.t * 2 + s) * 0.01;
                    var wk = [[x - 0.05, y, 0.045], [x, y - 0.03, 0.055], [x + 0.05, y, 0.045], [x, y + 0.02, 0.045]];
                    for (var p = 0; p < 2; p++) {
                        for (i = 0; i < wk.length; i++) { M.kreis(c, wk[i][0], wk[i][1], wk[i][2]); if (p) { c.fillStyle = '#fff'; c.fill(); } else { c.strokeStyle = LI; c.lineWidth = L * 2; c.stroke(); } }
                    }
                }
            })
        },
        // ---- world rewards
        {
            id: 'blumenkranz', n: 'Blumenkranz', quelle: 'welt:garten',
            male: hut(function (c, info) {
                c.beginPath(); c.ellipse(0, -0.2, 0.27, 0.08, 0, PI * 0.95, PI * 2.05); rohr(c, '#40c057', 0.035);
                var fa = ['#ff8fab', '#ffd43b', '#fff', '#b197fc', '#ff8fab', '#74c0fc', '#ffd43b'];
                for (var i = 0; i < 7; i++) {
                    var w = PI * (1.0 + i / 6), x = Math.cos(w) * 0.27, y = -0.2 + Math.sin(w) * 0.08 + (i === 3 ? -0.0 : 0);
                    if (i % 2) { blatt(c, x, y, 0.07, w + 1.2, '#51cf66'); }
                    blume(c, x, y - 0.01, i === 3 ? 0.06 : 0.048, fa[i], i === 2 ? '#ffd43b' : '#fff3bf');
                }
                funkeln(c, info, [0.3, -0.33, 0.03]);
            })
        },
        {
            id: 'sonnenhut', n: 'Sonnenhut', quelle: 'welt:strand',
            male: hut(function (c) {
                M.ellipse(c, 0.01, -0.19, 0.43, 0.085, 0); M.fs(c, vl(c, -0.27, -0.1, '#ffec99', '#f2c14e'), L);
                c.save(); M.ellipse(c, 0.01, -0.19, 0.43, 0.085, 0); c.clip();
                c.strokeStyle = BK.rgba('#c28b1b', 0.45); c.lineWidth = 0.008;
                for (var i = 1; i < 4; i++) { c.beginPath(); c.ellipse(0.01, -0.19, 0.43 - i * 0.07, 0.085 - i * 0.014, 0, 0, PI * 2); c.stroke(); }
                c.restore();
                kuppe(c, 0.2, -0.17, -0.19); M.fs(c, vl(c, -0.37, -0.19, '#fff3bf', '#f2c14e'), L);
                c.beginPath(); c.moveTo(-0.195, -0.21); c.quadraticCurveTo(0, -0.24, 0.195, -0.21); c.lineTo(0.19, -0.26); c.quadraticCurveTo(0, -0.29, -0.19, -0.26); c.closePath();
                M.fs(c, '#4dabf7', L * 0.7);
                blume(c, 0.14, -0.245, 0.045, '#ff8fab'); blatt(c, 0.17, -0.25, 0.07, 0.3, '#51cf66');
            })
        },
        {
            id: 'bommel', n: 'Bommelmütze', quelle: 'welt:eis',
            male: hut(function (c) {
                // pompom
                var pk = [];
                for (var i = 0; i < 10; i++) { var w = i / 10 * PI * 2; pk.push([Math.cos(w) * 0.055, -0.36 + Math.sin(w) * 0.05]); }
                c.beginPath(); for (i = 0; i < 10; i++) { c.arc(pk[i][0], pk[i][1], 0.035, 0, PI * 2); } c.strokeStyle = LI; c.lineWidth = L * 2; c.stroke();
                c.fillStyle = '#fff'; c.fill(); M.kreis(c, 0, -0.36, 0.06); c.fill();
                kuppe(c, 0.29, -0.02, -0.15); M.fs(c, vl(c, -0.31, -0.15, '#74c0fc', '#1c7ed6'), L);
                c.save(); kuppe(c, 0.29, -0.02, -0.15); c.clip();
                c.fillStyle = '#fff'; c.fillRect(-0.3, -0.25, 0.6, 0.035);
                c.fillStyle = '#ff8787'; for (i = 0; i < 6; i++) { M.stern(c, -0.22 + i * 0.09, -0.19, 0.022, 0.009, 4); c.fill(); }
                c.restore();
                kuppe(c, 0.29, -0.02, -0.15); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                // cuff
                c.beginPath(); c.moveTo(-0.3, -0.1); c.quadraticCurveTo(0, -0.16, 0.29, -0.12); c.lineTo(0.28, -0.18); c.quadraticCurveTo(0, -0.22, -0.29, -0.16); c.closePath();
                M.fs(c, '#e7f5ff', L);
                c.strokeStyle = '#a5d8ff'; c.lineWidth = 0.012; c.beginPath();
                for (i = 0; i < 9; i++) { var x = -0.26 + i * 0.065; c.moveTo(x, -0.17 + Math.abs(x) * 0.06); c.lineTo(x, -0.12 + Math.abs(x) * 0.04); } c.stroke();
            })
        },
        {
            id: 'entdecker', n: 'Entdeckerhut', quelle: 'welt:dschungel',
            male: hut(function (c) {
                M.ellipse(c, 0.01, -0.16, 0.38, 0.075, 0); M.fs(c, vl(c, -0.24, -0.09, '#e9d8a6', '#c2a36b'), L);
                kuppe(c, 0.24, -0.12, -0.17); M.fs(c, vl(c, -0.36, -0.17, '#f4e7c3', '#c9ab72'), L);
                c.beginPath(); c.moveTo(-0.23, -0.19); c.quadraticCurveTo(0, -0.23, 0.23, -0.19); c.lineTo(0.22, -0.24); c.quadraticCurveTo(0, -0.28, -0.22, -0.24); c.closePath();
                M.fs(c, '#2f9e44', L * 0.7);
                blatt(c, 0.14, -0.25, 0.1, -0.9, '#51cf66'); blatt(c, 0.14, -0.25, 0.08, -0.2, '#40c057');
                M.kreis(c, 0, -0.36, 0.018); M.fs(c, '#c9ab72', L * 0.5);
                glanzBogen(c, 0.19, -0.12, PI * 1.25, PI * 1.45);
            })
        },
        {
            id: 'pharao', n: 'Wüstentuch', quelle: 'welt:wueste',
            hinten: function (c, f, a) {
                var K = a.kopf; c.save(); c.translate(K.x, K.y); c.scale(K.r / 0.27, K.r / 0.27);
                c.beginPath(); c.moveTo(-0.2, -0.05); c.lineTo(-0.34, 0.3); c.lineTo(-0.12, 0.32); c.lineTo(-0.04, 0.05); c.closePath();
                M.fs(c, '#1c7ed6', L); c.save(); c.clip();
                c.fillStyle = '#ffd43b'; for (var i = 0; i < 6; i++) { c.fillRect(-0.4, -0.02 + i * 0.06, 0.4, 0.025); }
                c.restore(); c.beginPath(); c.moveTo(-0.2, -0.05); c.lineTo(-0.34, 0.3); c.lineTo(-0.12, 0.32); c.lineTo(-0.04, 0.05); c.closePath(); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                c.restore();
            },
            male: hut(function (c, info) {
                c.beginPath(); c.moveTo(-0.29, 0.06); c.quadraticCurveTo(-0.36, -0.36, 0.02, -0.34); c.quadraticCurveTo(0.3, -0.32, 0.27, -0.13);
                c.quadraticCurveTo(0, -0.2, -0.17, -0.13); c.lineTo(-0.2, 0.08); c.closePath();
                M.fs(c, '#ffd43b', L);
                c.save(); c.clip(); c.fillStyle = '#1c7ed6';
                for (var i = 0; i < 7; i++) { c.beginPath(); c.ellipse(0, -0.06, 0.4 - i * 0.055, 0.32 - i * 0.04, 0, 0, PI * 2); c.lineWidth = 0.024; c.strokeStyle = '#1c7ed6'; c.stroke(); }
                c.restore();
                c.beginPath(); c.moveTo(-0.29, 0.06); c.quadraticCurveTo(-0.36, -0.36, 0.02, -0.34); c.quadraticCurveTo(0.3, -0.32, 0.27, -0.13);
                c.quadraticCurveTo(0, -0.2, -0.17, -0.13); c.lineTo(-0.2, 0.08); c.closePath(); c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                c.beginPath(); c.moveTo(-0.17, -0.12); c.quadraticCurveTo(0, -0.19, 0.27, -0.12); c.lineTo(0.27, -0.17); c.quadraticCurveTo(0, -0.24, -0.18, -0.17); c.closePath();
                M.fs(c, '#f2b51d', L * 0.8);
                M.kreis(c, 0.16, -0.2, 0.04); M.fs(c, M.radial(c, 0.15, -0.21, 0.005, 0.04, [0, '#ffc9c9', 1, '#e03131']), L * 0.6);
                funkeln(c, info, [0.19, -0.23, 0.03]);
            })
        },
        {
            id: 'taucher', n: 'Taucherhelm', quelle: 'welt:meer',
            male: hut(function (c, info) {
                // bubbles
                for (var i = 0; i < 3; i++) {
                    var p = (info.t * 0.6 + i / 3) % 1;
                    c.save(); c.globalAlpha = 1 - p; M.kreis(c, -0.2 - Math.sin(p * 6 + i) * 0.03, -0.38 - p * 0.15, 0.02 + i * 0.01); c.strokeStyle = '#d0ebff'; c.lineWidth = 0.012; c.stroke(); c.restore();
                }
                c.beginPath(); c.arc(-0.01, 0.0, 0.34, 0, PI * 2); c.ellipse(0.1, 0.03, 0.225, 0.22, 0, PI * 2, 0, true);
                c.fillStyle = M.radial(c, -0.12, -0.2, 0.02, 0.4, [0, '#ffe8a3', 0.6, '#e0a530', 1, '#a86b10']); c.fill('evenodd');
                c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                // glass
                M.ellipse(c, 0.1, 0.03, 0.225, 0.22, 0); c.fillStyle = 'rgba(165,216,255,0.18)'; c.fill();
                c.strokeStyle = '#ffe8a3'; c.lineWidth = 0.02; M.ellipse(c, 0.1, 0.03, 0.235, 0.23, 0); c.stroke();
                c.beginPath(); c.ellipse(0.1, 0.03, 0.18, 0.175, 0, PI * 1.15, PI * 1.4); c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 0.022; c.stroke();
                // bolts + hose stub
                c.fillStyle = '#fff3bf';
                for (i = 0; i < 4; i++) { var w = PI * (0.65 + i * 0.27); M.kreis(c, -0.01 + Math.cos(w) * 0.31, Math.sin(w) * 0.31, 0.017); M.fs(c, '#fff3bf', L * 0.4); }
                M.rr(c, -0.38, -0.06, 0.08, 0.1, 0.03); M.fs(c, '#a86b10', L * 0.8);
            })
        },
        {
            id: 'cupcake', n: 'Cupcake-Hut', quelle: 'welt:zucker',
            male: hut(function (c, info) {
                // frosting swirl with drips
                c.beginPath(); c.moveTo(-0.3, -0.12);
                c.quadraticCurveTo(-0.34, -0.3, -0.16, -0.3); c.quadraticCurveTo(-0.14, -0.42, 0.02, -0.4); c.quadraticCurveTo(0.18, -0.4, 0.17, -0.3);
                c.quadraticCurveTo(0.33, -0.28, 0.29, -0.13);
                var d = [[0.22, -0.09], [0.15, -0.14], [0.08, -0.08], [0.0, -0.15], [-0.08, -0.1], [-0.16, -0.15], [-0.24, -0.07]];
                for (var i = 0; i < d.length; i++) { c.quadraticCurveTo(d[i][0] + 0.03, d[i][1] + (i % 2 ? 0 : 0.03), d[i][0], d[i][1]); }
                c.closePath(); M.fs(c, vl(c, -0.42, -0.08, '#ffd8e8', '#f783ac'), L);
                c.beginPath(); c.moveTo(-0.22, -0.24); c.quadraticCurveTo(0, -0.3, 0.2, -0.22); c.moveTo(-0.1, -0.33); c.quadraticCurveTo(0.03, -0.37, 0.12, -0.32);
                c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.018; c.stroke();
                var st = ['#4dabf7', '#ffd43b', '#69db7c', '#fff', '#9775fa', '#ff6b6b'];
                for (i = 0; i < 9; i++) { c.save(); c.translate(-0.2 + (i * 0.053), -0.2 - (i % 3) * 0.05); c.rotate(i * 1.3); c.fillStyle = st[i % 6]; c.fillRect(-0.018, -0.006, 0.036, 0.012); c.restore(); }
                // cherry
                c.beginPath(); c.moveTo(0.03, -0.46); c.quadraticCurveTo(0.06, -0.52, 0.1, -0.53); c.strokeStyle = '#2f9e44'; c.lineWidth = 0.014; c.stroke();
                M.kreis(c, 0.03, -0.43, 0.045); M.fs(c, M.radial(c, 0.015, -0.445, 0.005, 0.05, [0, '#ff8787', 1, '#c92a2a']), L * 0.8);
                c.fillStyle = 'rgba(255,255,255,0.7)'; M.kreis(c, 0.015, -0.445, 0.012); c.fill();
            })
        },
        {
            id: 'feuerwehr', n: 'Feuerwehrhelm', quelle: 'welt:vulkan',
            male: hut(function (c, info) {
                c.beginPath(); c.moveTo(-0.42, -0.04); c.quadraticCurveTo(-0.35, -0.16, -0.1, -0.15); c.lineTo(0.3, -0.14); c.quadraticCurveTo(0.38, -0.13, 0.36, -0.1);
                c.quadraticCurveTo(0, -0.08, -0.25, -0.06); c.quadraticCurveTo(-0.36, -0.04, -0.42, -0.04); c.closePath();
                M.fs(c, '#c92a2a', L);
                kuppe(c, 0.28, -0.02, -0.13); M.fs(c, vl(c, -0.3, -0.13, '#ff6b6b', '#e03131'), L);
                c.beginPath(); c.moveTo(-0.22, -0.18); c.quadraticCurveTo(-0.05, -0.38, 0.17, -0.27); c.strokeStyle = LI; c.lineWidth = 0.06; c.stroke(); c.strokeStyle = '#ffd43b'; c.lineWidth = 0.06 - L * 1.6; c.stroke();
                // badge
                c.save(); c.translate(0.17, -0.19);
                M.stern(c, 0, 0, 0.07, 0.04, 6, info.t * 0.0); M.fs(c, vl(c, -0.07, 0.07, '#fff3bf', '#f2b51d'), L * 0.7);
                M.kreis(c, 0, 0, 0.026); M.fs(c, '#e03131', L * 0.4);
                c.restore();
                glanzBogen(c, 0.22, -0.02, PI * 1.25, PI * 1.38);
            })
        },
        {
            id: 'astronaut', n: 'Astronautenhelm', quelle: 'welt:weltall',
            hinten: function (c, f, a) {
                var K = a.kopf; c.save(); c.translate(K.x, K.y); c.scale(K.r / 0.27, K.r / 0.27);
                M.rr(c, -0.4, 0.1, 0.16, 0.3, 0.05); M.fs(c, vl(c, 0.1, 0.4, '#f8f9fa', '#adb5bd'), L);
                c.fillStyle = '#ff6b6b'; M.kreis(c, -0.32, 0.18, 0.018); c.fill(); c.fillStyle = '#69db7c'; M.kreis(c, -0.32, 0.24, 0.018); c.fill();
                c.restore();
            },
            male: hut(function (c, info) {
                M.rr(c, -0.24, 0.22, 0.5, 0.09, 0.04); M.fs(c, vl(c, 0.22, 0.31, '#f8f9fa', '#ced4da'), L);
                M.kreis(c, 0.01, 0.0, 0.355);
                c.fillStyle = M.radial(c, -0.1, -0.12, 0.05, 0.38, [0, 'rgba(208,235,255,0.05)', 0.75, 'rgba(165,216,255,0.22)', 1, 'rgba(116,192,252,0.5)']); c.fill();
                c.strokeStyle = LI; c.lineWidth = L; c.stroke();
                c.beginPath(); c.arc(0.01, 0, 0.3, PI * 1.15, PI * 1.42); c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 0.03; c.stroke();
                c.beginPath(); c.arc(0.01, 0, 0.3, PI * 1.48, PI * 1.53); c.stroke();
                // antenna
                c.beginPath(); c.moveTo(0.2, -0.28); c.lineTo(0.24, -0.4); c.strokeStyle = LI; c.lineWidth = 0.016; c.stroke();
                M.kreis(c, 0.24, -0.41, 0.025); M.fs(c, (info.t % 1) < 0.5 ? '#ff6b6b' : '#ffc9c9', L * 0.5);
                M.stern(c, -0.22, 0.27, 0.03, 0.013, 5); c.fillStyle = '#4dabf7'; c.fill();
            })
        },
        // ---- trophy rewards
        {
            id: 'diadem', n: 'Diamant-Diadem', quelle: 'pokal:kristall1500',
            male: hut(function (c, info) {
                c.beginPath(); c.moveTo(-0.26, -0.11); c.quadraticCurveTo(-0.2, -0.24, 0.0, -0.25); c.quadraticCurveTo(0.2, -0.24, 0.26, -0.12);
                c.lineTo(0.22, -0.11); c.quadraticCurveTo(0.15, -0.2, 0.0, -0.2); c.quadraticCurveTo(-0.17, -0.2, -0.22, -0.1); c.closePath();
                M.fs(c, vl(c, -0.25, -0.1, '#f8f9fa', '#adb5bd'), L * 0.8);
                // arches + diamonds
                c.beginPath(); c.moveTo(-0.17, -0.22); c.quadraticCurveTo(-0.1, -0.33, 0.0, -0.37); c.quadraticCurveTo(0.1, -0.33, 0.17, -0.22);
                c.strokeStyle = LI; c.lineWidth = 0.03; c.stroke(); c.strokeStyle = '#e9ecef'; c.lineWidth = 0.03 - L; c.stroke();
                function diamant(x, y, s) {
                    poly(c, [x, y - s, x + s * 0.8, y - s * 0.2, x, y + s, x - s * 0.8, y - s * 0.2]);
                    M.fs(c, M.verlauf(c, x - s, y - s, x + s, y + s, [0, '#e3fafc', 0.5, '#66d9e8', 1, '#3bc9db']), L * 0.6);
                    c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 0.006; c.beginPath(); c.moveTo(x - s * 0.8, y - s * 0.2); c.lineTo(x + s * 0.8, y - s * 0.2); c.stroke();
                }
                diamant(0, -0.36, 0.07); diamant(-0.13, -0.25, 0.04); diamant(0.13, -0.25, 0.04);
                c.fillStyle = '#ffc9de'; M.kreis(c, -0.2, -0.17, 0.015); c.fill(); M.kreis(c, 0.2, -0.17, 0.015); c.fill();
                funkeln(c, info, [0.03, -0.42, 0.05, -0.16, -0.3, 0.03, 0.16, -0.31, 0.03]);
            })
        },
        {
            id: 'kopftuch', n: 'Piraten-Kopftuch', quelle: 'pokal:schatz20',
            hinten: function (c, f, a, info) {
                var K = a.kopf, w = Math.sin(info.t * 3) * 0.03; c.save(); c.translate(K.x, K.y); c.scale(K.r / 0.27, K.r / 0.27);
                c.beginPath(); c.moveTo(-0.26, -0.08); c.quadraticCurveTo(-0.38, -0.02 + w, -0.44, 0.1 + w); c.lineTo(-0.36, 0.12 + w); c.quadraticCurveTo(-0.32, 0.02, -0.24, -0.02); c.closePath(); M.fs(c, '#e03131', L);
                c.beginPath(); c.moveTo(-0.26, -0.08); c.quadraticCurveTo(-0.4, -0.12 - w, -0.47, -0.04 - w); c.lineTo(-0.42, 0.02 - w); c.quadraticCurveTo(-0.36, -0.06, -0.25, -0.03); c.closePath(); M.fs(c, '#c92a2a', L);
                c.restore();
            },
            male: hut(function (c) {
                kuppe(c, 0.3, -0.01, -0.12); c.lineTo(-0.28, -0.04); c.closePath();
                M.fs(c, vl(c, -0.31, -0.05, '#ff6b6b', '#e03131'), L);
                c.fillStyle = '#fff';
                var p = [[-0.15, -0.25], [0.02, -0.28], [0.17, -0.2], [-0.05, -0.18], [-0.21, -0.12], [0.1, -0.15]];
                for (var i = 0; i < p.length; i++) { M.kreis(c, p[i][0], p[i][1], 0.018); c.fill(); }
                M.kreis(c, -0.27, -0.07, 0.04); M.fs(c, '#c92a2a', L * 0.8);
            })
        },
        {
            id: 'kapitaen', n: 'Kapitänshut', quelle: 'pokal:schatz60',
            male: hut(function (c, info) {
                c.beginPath(); c.moveTo(-0.38, -0.2); c.quadraticCurveTo(-0.3, -0.4, 0.01, -0.42); c.quadraticCurveTo(0.32, -0.4, 0.4, -0.2);
                c.quadraticCurveTo(0.3, -0.27, 0.2, -0.17); c.quadraticCurveTo(0, -0.11, -0.2, -0.17); c.quadraticCurveTo(-0.3, -0.27, -0.38, -0.2); c.closePath();
                M.fs(c, vl(c, -0.42, -0.14, '#4a4560', '#231a33'), L);
                c.beginPath(); c.moveTo(-0.35, -0.22); c.quadraticCurveTo(-0.28, -0.37, 0.01, -0.39); c.quadraticCurveTo(0.3, -0.37, 0.37, -0.22);
                c.strokeStyle = '#fcc419'; c.lineWidth = 0.018; c.stroke();
                c.beginPath(); c.moveTo(-0.33, -0.21); c.quadraticCurveTo(-0.28, -0.25, -0.2, -0.19); c.quadraticCurveTo(0, -0.14, 0.2, -0.19); c.quadraticCurveTo(0.3, -0.25, 0.37, -0.21); c.stroke();
                // anchor emblem
                c.save(); c.translate(0.02, -0.29);
                c.strokeStyle = '#fff3bf'; c.lineWidth = 0.016; c.beginPath(); c.moveTo(0, -0.05); c.lineTo(0, 0.05); c.moveTo(-0.035, -0.025); c.lineTo(0.035, -0.025);
                c.moveTo(-0.045, 0.02); c.quadraticCurveTo(0, 0.08, 0.045, 0.02); c.stroke();
                M.kreis(c, 0, -0.06, 0.015); c.stroke();
                c.restore();
                // feather
                c.beginPath(); c.moveTo(-0.15, -0.36); c.bezierCurveTo(-0.25, -0.5, -0.38, -0.46, -0.42, -0.4); c.bezierCurveTo(-0.33, -0.42, -0.24, -0.4, -0.15, -0.36); c.closePath();
                M.fs(c, '#fff', L * 0.7);
                funkeln(c, info, [0.08, -0.35, 0.03]);
            })
        },
        {
            id: 'fuehler', n: 'Krabbel-Fühler', quelle: 'pokal:gegner1',
            male: hut(function (c, info) {
                for (var i = 0; i < 2; i++) {
                    var s = i ? 1 : -1, w = Math.sin(info.t * 4 + i) * 0.03, bx = s * 0.1 - 0.01, ex = s * 0.2 + w, ey = -0.47;
                    c.beginPath(); c.moveTo(bx, -0.26); c.bezierCurveTo(bx + s * 0.01, -0.36, ex - s * 0.08, -0.42, ex, ey); rohr(c, '#3d3a4f', 0.03);
                    M.kreis(c, ex, ey, 0.04); M.fs(c, M.radial(c, ex - 0.012, ey - 0.012, 0.004, 0.045, [0, '#ffa8a8', 1, '#f03e3e']), L * 0.8);
                    c.fillStyle = '#fff'; M.kreis(c, ex - 0.013, ey - 0.013, 0.01); c.fill();
                }
                c.beginPath(); c.arc(0, 0, 0.29, PI * 1.08, PI * 1.92); rohr(c, '#f03e3e', 0.04);
                c.fillStyle = LI; M.kreis(c, -0.15, -0.245, 0.01); c.fill(); M.kreis(c, 0.15, -0.245, 0.01); c.fill(); M.kreis(c, 0.0, -0.29, 0.01); c.fill();
            })
        },
        {
            id: 'goldhelm', n: 'Goldener Grubenhelm', quelle: 'pokal:erde500',
            male: hut(function (c, info) {
                kuppe(c, 0.285, -0.02, -0.11); M.fs(c, vl(c, -0.31, -0.11, '#fff3a0', '#e8a700'), L);
                M.rr(c, -0.32, -0.13, 0.66, 0.05, 0.025); M.fs(c, '#d99800', L);
                glanzBogen(c, 0.22, -0.02, PI * 1.22, PI * 1.45);
                M.rr(c, 0.03, -0.31, 0.11, 0.1, 0.03); M.fs(c, '#f2b51d', L * 0.8);
                // diamond lamp
                poly(c, [0.15, -0.31, 0.2, -0.26, 0.15, -0.21, 0.1, -0.26]); M.fs(c, M.verlauf(c, 0.1, -0.31, 0.2, -0.21, [0, '#e3fafc', 1, '#3bc9db']), L * 0.6);
                c.save(); c.globalAlpha = 0.25 + Math.sin(info.t * 3) * 0.05;
                c.fillStyle = M.verlauf(c, 0.18, 0, 0.6, 0, [0, '#c5f6fa', 1, 'rgba(197,246,250,0)']);
                c.beginPath(); c.moveTo(0.18, -0.27); c.lineTo(0.6, -0.36); c.lineTo(0.6, -0.12); c.closePath(); c.fill(); c.restore();
                funkeln(c, info, [-0.12, -0.24, 0.04, 0.2, -0.33, 0.03]);
            })
        }
    ]);
})();
