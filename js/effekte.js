/* BuddelKING - effekte.js: particles and floating texts in world coordinates (cells).
   BK.fx.neu({ x, y, vx, vy, ax, ay, leben, groesse, form, farbe, dreh, text, wachs, zu }) */
(function () {
    var liste = [];
    var MAX = 900;
    BK.fx = {
        liste: liste,
        neu: function (o) {
            if (liste.length >= MAX) { liste.shift(); }
            o.alter = 0;
            o.vx = o.vx || 0; o.vy = o.vy || 0; o.ax = o.ax || 0; o.ay = o.ay || 0;
            o.leben = o.leben || 1; o.groesse = o.groesse || 0.1; o.form = o.form || 'kreis';
            o.w = o.w || 0; o.dreh = o.dreh || 0; o.reib = o.reib === undefined ? 0.98 : o.reib;
            liste.push(o);
            return o;
        },
        leeren: function () { liste.length = 0; },
        schritt: function (dt) {
            for (var i = liste.length - 1; i >= 0; i--) {
                var p = liste[i];
                p.alter += dt;
                if (p.alter >= p.leben) { liste.splice(i, 1); continue; }
                if (p.zu) {         // homing to a world point (e.g. gems flying to the figure)
                    var k = Math.min(1, dt * (p.zuKraft || 6));
                    p.x += (p.zu.x - p.x) * k; p.y += (p.zu.y - p.y) * k;
                    continue;
                }
                p.vx += p.ax * dt; p.vy += p.ay * dt;
                var r = Math.pow(p.reib, dt * 60);
                p.vx *= r; p.vy *= r;
                p.x += p.vx * dt; p.y += p.vy * dt;
                p.w += p.dreh * dt;
            }
        },
        // c is translated so that (0,0) is world cell (0,0) and scaled to pixels with s
        male: function (c, s) {
            var M = BK.m;
            for (var i = 0; i < liste.length; i++) {
                var p = liste[i], q = p.alter / p.leben, a = p.alpha === undefined ? 1 : p.alpha;
                var aus = q > 0.7 ? 1 - (q - 0.7) / 0.3 : 1;
                var g = p.groesse * s * (p.wachs ? 1 + q * p.wachs : (p.form === 'ring' ? 1 : 1 - q * 0.3));
                var x = p.x * s, y = p.y * s;
                c.globalAlpha = a * aus;
                if (p.form === 'kreis') { c.fillStyle = p.farbe; M.kreis(c, x, y, g); c.fill(); }
                else if (p.form === 'stern') { c.save(); c.translate(x, y); c.rotate(p.w); M.stern(c, 0, 0, g, g * 0.45, 5); c.fillStyle = p.farbe; c.fill(); c.restore(); }
                else if (p.form === 'funkel') { M.funkel(c, x, y, g, p.farbe, a * aus); }
                else if (p.form === 'herz') { c.save(); c.translate(x, y); c.rotate(p.w); M.herz(c, 0, 0, g); c.fillStyle = p.farbe; c.fill(); c.restore(); }
                else if (p.form === 'brocken') { c.save(); c.translate(x, y); c.rotate(p.w); c.fillStyle = p.farbe; c.fillRect(-g, -g * 0.7, g * 2, g * 1.4); c.restore(); }
                else if (p.form === 'ring') {
                    c.strokeStyle = p.farbe; c.lineWidth = Math.max(1, g * 0.25 * (1 - q));
                    M.kreis(c, x, y, g * (0.2 + q * 1.6)); c.stroke();
                }
                else if (p.form === 'blase') {
                    M.kreis(c, x, y, g); c.strokeStyle = p.farbe; c.lineWidth = Math.max(1, g * 0.2); c.stroke();
                    c.fillStyle = 'rgba(255,255,255,0.6)'; M.kreis(c, x - g * 0.35, y - g * 0.35, g * 0.25); c.fill();
                }
                else if (p.form === 'blatt') {
                    c.save(); c.translate(x, y); c.rotate(p.w + Math.sin(p.alter * 3) * 0.6);
                    M.ellipse(c, 0, 0, g, g * 0.5, 0); c.fillStyle = p.farbe; c.fill(); c.restore();
                }
                else if (p.form === 'flocke') {
                    c.save(); c.translate(x, y); c.rotate(p.w); c.strokeStyle = p.farbe; c.lineWidth = Math.max(1, g * 0.25);
                    for (var k = 0; k < 3; k++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(-g, 0); c.lineTo(g, 0); c.stroke(); }
                    c.restore();
                }
                else if (p.form === 'note') {
                    c.save(); c.translate(x, y); c.fillStyle = p.farbe;
                    M.ellipse(c, 0, 0, g * 0.6, g * 0.45, -0.4); c.fill(); c.fillRect(g * 0.4, -g * 1.8, g * 0.18, g * 1.8); c.restore();
                }
                else if (p.form === 'regenbogen') {
                    var farben = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#b197fc'];
                    for (k = 0; k < 6; k++) { c.fillStyle = farben[k]; c.fillRect(x - g, y - g + k * g / 3, g * 2, g / 3 + 0.5); }
                }
                else if (p.form === 'emoji' || p.form === 'text') {
                    c.save(); c.translate(x, y - (p.steig ? q * p.steig * s : 0));
                    var sk = p.form === 'text' ? BK.huepf(Math.min(1, p.alter * 4)) : 1;
                    c.scale(sk, sk);
                    c.font = (p.fett ? '900 ' : '') + Math.round(g * 2) + 'px ui-rounded, "Arial Rounded MT Bold", "Segoe UI", sans-serif';
                    c.textAlign = 'center'; c.textBaseline = 'middle';
                    if (p.form === 'text') { c.lineWidth = g * 0.35; c.strokeStyle = p.rand || BK.LINIE; c.lineJoin = 'round'; c.strokeText(p.text, 0, 0); }
                    c.fillStyle = p.farbe || '#fff'; c.fillText(p.text, 0, 0);
                    c.restore();
                }
                else if (p.custom) { p.custom(c, x, y, g, q); }
            }
            c.globalAlpha = 1;
        },
        // ---- ready-made bursts
        krumen: function (x, y, farbe, n) {
            for (var i = 0; i < (n || 7); i++) {
                BK.fx.neu({ x: x + BK.zz(-0.35, 0.35), y: y + BK.zz(-0.35, 0.35), vx: BK.zz(-2, 2), vy: BK.zz(-3, 0.5), ay: 12, leben: BK.zz(0.35, 0.7), groesse: BK.zz(0.04, 0.09), form: 'brocken', farbe: farbe, dreh: BK.zz(-8, 8) });
            }
        },
        funken: function (x, y, farben, n, kraft) {
            kraft = kraft || 4;
            for (var i = 0; i < (n || 12); i++) {
                var a = Math.random() * Math.PI * 2, v = BK.zz(0.4, 1) * kraft;
                BK.fx.neu({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, ay: 3, leben: BK.zz(0.4, 0.9), groesse: BK.zz(0.05, 0.12), form: Math.random() < 0.5 ? 'stern' : 'funkel', farbe: BK.wahl(farben), dreh: BK.zz(-6, 6), reib: 0.93 });
            }
        },
        ring: function (x, y, farbe, groesse, leben) { BK.fx.neu({ x: x, y: y, form: 'ring', farbe: farbe, groesse: groesse || 0.8, leben: leben || 0.5 }); },
        staub: function (x, y, farbe, n) {
            for (var i = 0; i < (n || 6); i++) {
                BK.fx.neu({ x: x + BK.zz(-0.4, 0.4), y: y + BK.zz(-0.05, 0.1), vx: BK.zz(-1.5, 1.5), vy: BK.zz(-0.8, -0.1), leben: BK.zz(0.4, 0.8), groesse: BK.zz(0.08, 0.16), form: 'kreis', farbe: farbe, wachs: 1.2, alpha: 0.6, reib: 0.9 });
            }
        },
        text: function (x, y, text, farbe, groesse) {
            for (var i = 0; i < liste.length; i++) {      // stack texts that appear at the same place
                var o = liste[i];
                if (o.form === 'text' && o.alter < 0.6 && Math.abs(o.x - x) < 1.6 && Math.abs(o.y - y) < 0.5) { y = o.y - 0.6; }
            }
            BK.fx.neu({ x: x, y: y, form: 'text', text: text, farbe: farbe || '#fff', groesse: groesse || 0.3, leben: 1.1, steig: 0.9, fett: true });
        },
        konfetti: function (x, y, n) {
            var farben = ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#b197fc', '#ff8cc6'];
            for (var i = 0; i < (n || 40); i++) {
                var a = -Math.PI / 2 + BK.zz(-1.2, 1.2), v = BK.zz(4, 9);
                BK.fx.neu({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, ay: 9, leben: BK.zz(1, 1.8), groesse: BK.zz(0.06, 0.11), form: 'brocken', farbe: BK.wahl(farben), dreh: BK.zz(-10, 10), reib: 0.96 });
            }
        }
    };
})();
