/* BuddelKING - themen.js: drawing helpers, the generic tile painters and the sprite cache.
   A theme (js/themen/<id>.js) gives colours and may replace any painter; see README "Theme contract".
   All painters draw one cell at (0,0) with size s (pixels) into a 2D context. */
(function () {
    var LINIE = BK.LINIE = '#2a1838';      // the one outline colour of the whole game

    // ---------------------------------------------------------------- drawing helpers
    var M = BK.m = {};
    M.rr = function (c, x, y, w, h, r) {     // rounded rect path; r = number or [tl, tr, br, bl]
        var a = typeof r === 'number' ? [r, r, r, r] : r;
        c.beginPath();
        c.moveTo(x + a[0], y);
        c.lineTo(x + w - a[1], y); if (a[1]) { c.arcTo(x + w, y, x + w, y + a[1], a[1]); } else { c.lineTo(x + w, y); }
        c.lineTo(x + w, y + h - a[2]); if (a[2]) { c.arcTo(x + w, y + h, x + w - a[2], y + h, a[2]); } else { c.lineTo(x + w, y + h); }
        c.lineTo(x + a[3], y + h); if (a[3]) { c.arcTo(x, y + h, x, y + h - a[3], a[3]); } else { c.lineTo(x, y + h); }
        c.lineTo(x, y + a[0]); if (a[0]) { c.arcTo(x, y, x + a[0], y, a[0]); } else { c.lineTo(x, y); }
        c.closePath();
    };
    M.kreis = function (c, x, y, r) { c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, Math.PI * 2); };
    M.ellipse = function (c, x, y, rx, ry, rot) { c.beginPath(); c.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot || 0, 0, Math.PI * 2); };
    M.stern = function (c, x, y, r1, r2, n, rot) {
        c.beginPath();
        for (var i = 0; i < n * 2; i++) {
            var r = i % 2 ? r2 : r1, a = (rot || 0) - Math.PI / 2 + i * Math.PI / n;
            if (i) { c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } else { c.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
        }
        c.closePath();
    };
    M.herz = function (c, x, y, r) {
        c.beginPath();
        c.moveTo(x, y + r * 0.9);
        c.bezierCurveTo(x - r * 1.5, y - r * 0.1, x - r * 0.75, y - r * 1.15, x, y - r * 0.45);
        c.bezierCurveTo(x + r * 0.75, y - r * 1.15, x + r * 1.5, y - r * 0.1, x, y + r * 0.9);
        c.closePath();
    };
    M.funkel = function (c, x, y, r, farbe, alpha) {   // 4-point twinkle
        c.save(); c.globalAlpha = alpha === undefined ? 1 : alpha; c.fillStyle = farbe || '#fff';
        c.beginPath();
        c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r);
        c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r);
        c.fill(); c.restore();
    };
    // fill + outline in one go
    M.fs = function (c, fill, lw, linie) {
        if (fill) { c.fillStyle = fill; c.fill(); }
        if (lw) { c.lineWidth = lw; c.strokeStyle = linie || LINIE; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
    };
    M.verlauf = function (c, x0, y0, x1, y1, stops) {
        var g = c.createLinearGradient(x0, y0, x1, y1);
        for (var i = 0; i < stops.length; i += 2) { g.addColorStop(stops[i], stops[i + 1]); }
        return g;
    };
    M.radial = function (c, x, y, r0, r1, stops, x1, y1) {
        var g = c.createRadialGradient(x, y, r0, x1 === undefined ? x : x1, y1 === undefined ? y : y1, r1);
        for (var i = 0; i < stops.length; i += 2) { g.addColorStop(stops[i], stops[i + 1]); }
        return g;
    };
    // corners of a block: which are rounded depends on the solid neighbours (mask bits 1 up, 2 right, 4 down, 8 left)
    M.ecken = function (m, r) {
        return [(m & 1) || (m & 8) ? 0 : r, (m & 1) || (m & 2) ? 0 : r, (m & 4) || (m & 2) ? 0 : r, (m & 4) || (m & 8) ? 0 : r];
    };

    // ---------------------------------------------------------------- generic painters
    var G = BK.maler = {};

    // tunnel background. m = solid neighbours; shadow falls from solid sides (strongest from above)
    G.rueck = function (c, s, f, m, v) {
        var z = BK.saat(v * 7919 + 13);
        c.fillStyle = f.rueck; c.fillRect(0, 0, s, s);
        // soft pattern
        c.fillStyle = f.rueck2 || BK.ton(f.rueck, -0.12);
        for (var k = 0; k < 4; k++) {
            M.ellipse(c, z() * s, z() * s, s * (0.06 + z() * 0.1), s * (0.04 + z() * 0.06), z() * 3); c.fill();
        }
        c.fillStyle = BK.ton(f.rueck, 0.08);
        for (k = 0; k < 3; k++) { M.kreis(c, z() * s, z() * s, s * (0.015 + z() * 0.025)); c.fill(); }
        // ambient occlusion
        var sch = f.schatten || 'rgba(20,8,30,';
        if (m & 1) { c.fillStyle = M.verlauf(c, 0, 0, 0, s * 0.45, [0, sch + '0.55)', 1, sch + '0)']); c.fillRect(0, 0, s, s * 0.45); }
        if (m & 8) { c.fillStyle = M.verlauf(c, 0, 0, s * 0.3, 0, [0, sch + '0.35)', 1, sch + '0)']); c.fillRect(0, 0, s * 0.3, s); }
        if (m & 2) { c.fillStyle = M.verlauf(c, s, 0, s * 0.7, 0, [0, sch + '0.35)', 1, sch + '0)']); c.fillRect(s * 0.7, 0, s * 0.3, s); }
        if (m & 4) { c.fillStyle = M.verlauf(c, 0, s, 0, s * 0.8, [0, sch + '0.25)', 1, sch + '0)']); c.fillRect(0, s * 0.8, s, s * 0.2); }
    };

    // outline only on the open sides: connected sides are pushed outside the cell, so their line is clipped away
    G.randLinie = function (c, s, m, e, farbe, breite) {
        var ex = s * 0.4, x0 = (m & 8) ? -ex : 0, y0 = (m & 1) ? -ex : 0, x1 = (m & 2) ? s + ex : s, y1 = (m & 4) ? s + ex : s;
        c.save(); c.beginPath(); c.rect(0, 0, s, s); c.clip();
        M.rr(c, x0, y0, x1 - x0, y1 - y0, e); c.lineWidth = s * breite; c.strokeStyle = farbe; c.stroke();
        c.restore();
    };

    // diggable earth
    G.erde = function (c, s, f, m, v) {
        var z = BK.saat(v * 104729 + 7), r = s * 0.3, e = M.ecken(m, r), u = 0.6;
        M.rr(c, -((m & 8) ? u : 0), -((m & 1) ? u : 0), s + ((m & 8) ? u : 0) + ((m & 2) ? u : 0), s + ((m & 1) ? u : 0) + ((m & 4) ? u : 0), e);
        c.fillStyle = f.erde;
        c.fill();
        c.save(); c.clip();
        // clods
        for (var k = 0; k < 5; k++) {
            var x = z() * s, y = z() * s, rr = s * (0.06 + z() * 0.08);
            c.fillStyle = BK.rgba(f.erde2, 0.55); M.ellipse(c, x, y, rr * 1.3, rr, z() * 3); c.fill();
            c.fillStyle = BK.rgba(f.erde3, 0.45); M.ellipse(c, x - rr * 0.3, y - rr * 0.35, rr * 0.55, rr * 0.35, 0); c.fill();
        }
        for (k = 0; k < 4; k++) { c.fillStyle = BK.rgba(z() < 0.5 ? f.erde3 : f.erde2, 0.8); M.kreis(c, z() * s, z() * s, s * (0.018 + z() * 0.02)); c.fill(); }
        if (f.kiesel && z() < 0.45) {        // a little pebble now and then
            var px = s * (0.2 + z() * 0.6), py = s * (0.25 + z() * 0.55);
            M.ellipse(c, px, py, s * 0.07, s * 0.05, 0); M.fs(c, f.kiesel, s * 0.02, BK.ton(f.kiesel, -0.45));
            c.fillStyle = 'rgba(255,255,255,0.5)'; M.kreis(c, px - s * 0.02, py - s * 0.015, s * 0.015); c.fill();
        }
        // light rim on top, shadow at the bottom
        if (!(m & 1)) { c.fillStyle = M.verlauf(c, 0, 0, 0, s * 0.22, [0, BK.rgba(f.erde3, 0.9), 1, BK.rgba(f.erde3, 0)]); c.fillRect(0, 0, s, s * 0.22); }
        if (!(m & 4)) { c.fillStyle = M.verlauf(c, 0, s, 0, s * 0.75, [0, BK.rgba(f.erde2, 0.85), 1, BK.rgba(f.erde2, 0)]); c.fillRect(0, s * 0.75, s, s * 0.25); }
        c.restore();
        G.randLinie(c, s, m, e, BK.ton(f.erde2, -0.25), 0.09);
        if (f.kante && !(m & 1)) { G.grasKante(c, s, f, m, z); }
    };
    G.grasKante = function (c, s, f, m, z) {       // grass (or snow, sugar ...) on the top side of earth
        var l = (m & 8) ? 0 : s * 0.12, rgt = (m & 2) ? s : s * 0.88;
        c.fillStyle = f.kante;
        c.beginPath(); c.moveTo(l, s * 0.2);
        var n = 6;
        for (var i = 0; i <= n; i++) {
            var x = l + (rgt - l) * i / n;
            c.lineTo(x, s * (0.14 + 0.05 * Math.sin(i * 2.3 + z() * 2)));
        }
        c.lineTo(rgt, s * 0.04); c.lineTo(l, s * 0.04); c.closePath();
        M.rr(c, l, -s * 0.02, rgt - l, s * 0.2, [(m & 8) ? 0 : s * 0.1, (m & 2) ? 0 : s * 0.1, s * 0.06, s * 0.06]);
        c.fill();
        c.fillStyle = BK.ton(f.kante, 0.35);
        for (i = 0; i < 4; i++) { M.ellipse(c, l + (rgt - l) * (0.15 + i * 0.23), s * 0.05, s * 0.06, s * 0.025, 0); c.fill(); }
        if (f.kanteBlume && z() < 0.5) {
            var bx = l + (rgt - l) * (0.2 + z() * 0.6), by = s * 0.02;
            c.fillStyle = f.kanteBlume;
            for (i = 0; i < 5; i++) { var a = i * Math.PI * 2 / 5; M.kreis(c, bx + Math.cos(a) * s * 0.035, by + Math.sin(a) * s * 0.035, s * 0.028); c.fill(); }
            c.fillStyle = '#ffe14d'; M.kreis(c, bx, by, s * 0.025); c.fill();
        }
    };

    // hard rock: cobbles that never break
    G.fels = function (c, s, f, m, v) {
        var z = BK.saat(v * 15485863 + 3), r = s * 0.22, e = M.ecken(m, r), u = 0.6;
        M.rr(c, -((m & 8) ? u : 0), -((m & 1) ? u : 0), s + ((m & 8) ? u : 0) + ((m & 2) ? u : 0), s + ((m & 1) ? u : 0) + ((m & 4) ? u : 0), e);
        c.fillStyle = f.fels2; c.fill();
        c.save(); c.clip();
        var lagen = [[0.28, 0.27, 0.3], [0.74, 0.3, 0.27], [0.3, 0.76, 0.27], [0.77, 0.77, 0.3], [0.52, 0.52, 0.16]];
        for (var k = 0; k < lagen.length; k++) {
            var L = lagen[k], x = (L[0] + (z() - 0.5) * 0.1) * s, y = (L[1] + (z() - 0.5) * 0.1) * s, rr = L[2] * s * (0.9 + z() * 0.2);
            M.ellipse(c, x, y, rr, rr * 0.86, z());
            c.fillStyle = M.radial(c, x - rr * 0.35, y - rr * 0.4, rr * 0.1, rr * 1.2, [0, f.fels3, 0.55, f.fels, 1, BK.ton(f.fels, -0.2)]);
            c.fill();
            c.lineWidth = s * 0.03; c.strokeStyle = BK.ton(f.fels2, -0.35); c.stroke();
        }
        if (!(m & 1)) { c.fillStyle = 'rgba(255,255,255,0.18)'; c.fillRect(0, 0, s, s * 0.08); }
        c.restore();
        G.randLinie(c, s, m, e, BK.ton(f.fels2, -0.45), 0.09);
    };

    // breakable brick wall (bombs and the drill break it)
    G.mauer = function (c, s, f, m, v) {
        var fm = f.mauer, fu = f.mauer2 || BK.ton(f.mauer, -0.35);
        c.fillStyle = fu; c.fillRect(0, 0, s, s);
        var h = s / 3, g = s * 0.035;
        for (var r = 0; r < 3; r++) {
            var off = (r % 2) ? -s / 4 : 0;
            for (var k = -1; k < 3; k++) {
                var x = off + k * s / 2 + g, y = r * h + g, bw = s / 2 - g * 2, bh = h - g * 2;
                if (x + bw < 0 || x > s) { continue; }
                M.rr(c, x, y, bw, bh, s * 0.04);
                c.fillStyle = M.verlauf(c, 0, y, 0, y + bh, [0, BK.ton(fm, 0.18), 1, BK.ton(fm, -0.1)]); c.fill();
                c.fillStyle = 'rgba(255,255,255,0.22)'; c.fillRect(x + s * 0.03, y + s * 0.025, bw - s * 0.06, s * 0.03);
            }
        }
        c.strokeStyle = BK.ton(fu, -0.3); c.lineWidth = s * 0.05; c.strokeRect(s * 0.025, s * 0.025, s * 0.95, s * 0.95);
    };

    // falling boulder. d = { quetsch: 0..1 landing squash }
    G.stein = function (c, s, f, v) {
        var z = BK.saat(v * 31 + 5), cx = s / 2, cy = s * 0.53, rx = s * 0.43, ry = s * 0.41;
        c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.93, rx * 0.8, s * 0.06, 0); c.fill();
        c.beginPath();
        var n = 9;
        for (var i = 0; i <= n; i++) {          // slightly lumpy outline
            var a = i / n * Math.PI * 2, rr = 1 + (z() - 0.5) * 0.08;
            var x = cx + Math.cos(a) * rx * rr, y = cy + Math.sin(a) * ry * rr;
            if (i === 0) { c.moveTo(x, y); } else { c.lineTo(x, y); }
        }
        c.closePath();
        c.fillStyle = M.radial(c, cx - rx * 0.35, cy - ry * 0.45, s * 0.03, s * 0.55, [0, f.stein3, 0.45, f.stein, 1, f.stein2]);
        c.fill();
        c.lineWidth = s * 0.05; c.strokeStyle = LINIE; c.lineJoin = 'round'; c.stroke();
        c.save(); c.clip();
        c.fillStyle = BK.rgba(f.stein2, 0.6);
        for (i = 0; i < 4; i++) { M.ellipse(c, cx + (z() - 0.5) * rx * 1.3, cy + (z() - 0.3) * ry * 1.2, s * (0.04 + z() * 0.05), s * (0.03 + z() * 0.03), z() * 3); c.fill(); }
        c.strokeStyle = BK.rgba(f.stein2, 0.9); c.lineWidth = s * 0.025;
        c.beginPath(); var sx = cx + rx * 0.2, sy = cy + ry * 0.1; c.moveTo(sx, sy); c.lineTo(sx + s * 0.08, sy + s * 0.06); c.lineTo(sx + s * 0.06, sy + s * 0.14); c.stroke();
        c.restore();
        c.fillStyle = 'rgba(255,255,255,0.55)'; M.ellipse(c, cx - rx * 0.4, cy - ry * 0.5, rx * 0.25, ry * 0.13, -0.6); c.fill();
    };

    // gem: faceted crystal in the theme's hue
    G.kristall = function (c, s, f, v) {
        var hu = f.kristall, cx = s / 2, top = s * 0.16, mid = s * 0.4, bot = s * 0.88, wd = s * 0.38, tw = s * 0.2;
        c.fillStyle = 'rgba(0,0,0,0.2)'; M.ellipse(c, cx, s * 0.93, s * 0.22, s * 0.05, 0); c.fill();
        c.save();
        c.shadowColor = BK.hsl(hu, 100, 60, 0.8); c.shadowBlur = s * 0.18;
        c.beginPath(); c.moveTo(cx - tw, top); c.lineTo(cx + tw, top); c.lineTo(cx + wd, mid); c.lineTo(cx, bot); c.lineTo(cx - wd, mid); c.closePath();
        c.fillStyle = BK.hsl(hu, 85, 55); c.fill();
        c.restore();
        // facets
        function fl(pts, col) { c.beginPath(); c.moveTo(pts[0], pts[1]); for (var i = 2; i < pts.length; i += 2) { c.lineTo(pts[i], pts[i + 1]); } c.closePath(); c.fillStyle = col; c.fill(); }
        fl([cx - tw, top, cx + tw, top, cx + tw * 0.55, mid, cx - tw * 0.55, mid], BK.hsl(hu, 90, 78));
        fl([cx - tw, top, cx - tw * 0.55, mid, cx - wd, mid], BK.hsl(hu, 85, 66));
        fl([cx + tw, top, cx + wd, mid, cx + tw * 0.55, mid], BK.hsl(hu, 80, 48));
        fl([cx - wd, mid, cx - tw * 0.55, mid, cx, bot], BK.hsl(hu, 85, 52));
        fl([cx - tw * 0.55, mid, cx + tw * 0.55, mid, cx, bot], BK.hsl(hu, 90, 62));
        fl([cx + tw * 0.55, mid, cx + wd, mid, cx, bot], BK.hsl(hu, 85, 38));
        c.beginPath(); c.moveTo(cx - tw, top); c.lineTo(cx + tw, top); c.lineTo(cx + wd, mid); c.lineTo(cx, bot); c.lineTo(cx - wd, mid); c.closePath();
        c.lineWidth = s * 0.045; c.strokeStyle = BK.hsl(hu, 70, 18); c.lineJoin = 'round'; c.stroke();
        c.fillStyle = 'rgba(255,255,255,0.85)';
        c.beginPath(); c.moveTo(cx - tw * 0.75, top + s * 0.04); c.lineTo(cx - tw * 0.1, top + s * 0.04); c.lineTo(cx - tw * 0.5, mid - s * 0.03); c.closePath(); c.fill();
    };

    // exit. offen: 0 closed .. 1 open (animated, drawn live); t = time
    G.ausgang = function (c, s, f, offen, t) {
        var cx = s / 2;
        // stone arch
        M.rr(c, s * 0.06, s * 0.08, s * 0.88, s * 0.9, [s * 0.44, s * 0.44, s * 0.06, s * 0.06]);
        M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, BK.ton(f.fels, 0.25), 1, f.fels2]), s * 0.05);
        M.rr(c, s * 0.18, s * 0.2, s * 0.64, s * 0.76, [s * 0.32, s * 0.32, 0, 0]);
        if (offen < 1) {
            c.fillStyle = '#8a5a34'; c.fill();
            c.save(); c.clip();
            c.fillStyle = '#6d4426';
            for (var k = 0; k < 4; k++) { c.fillRect(s * (0.18 + k * 0.16), s * 0.2, s * 0.02, s * 0.8); }
            c.fillStyle = '#4a2e18'; c.fillRect(s * 0.18, s * 0.5, s * 0.64, s * 0.06); c.fillRect(s * 0.18, s * 0.78, s * 0.64, s * 0.06);
            c.restore();
            c.lineWidth = s * 0.04; c.strokeStyle = LINIE; c.stroke();
            // padlock
            var ly = s * 0.62 + Math.sin(t * 3) * s * 0.01;
            c.lineWidth = s * 0.045; c.strokeStyle = '#7a7f8a'; c.beginPath(); c.arc(cx, ly - s * 0.03, s * 0.08, Math.PI, 0); c.stroke();
            M.rr(c, cx - s * 0.12, ly - s * 0.04, s * 0.24, s * 0.18, s * 0.04); M.fs(c, '#ffc93c', s * 0.035);
            c.fillStyle = LINIE; M.kreis(c, cx, ly + s * 0.04, s * 0.025); c.fill();
        }
        if (offen > 0) {
            c.save();
            c.globalAlpha = offen;
            M.rr(c, s * 0.18, s * 0.2, s * 0.64, s * 0.76, [s * 0.32, s * 0.32, 0, 0]);
            c.clip();
            c.fillStyle = M.radial(c, cx, s * 0.6, 0, s * 0.5, [0, '#ffffff', 0.25, BK.hsl(f.portal || 50, 100, 75), 1, BK.hsl((f.portal || 50) + 40, 90, 45)]);
            c.fillRect(0, 0, s, s);
            c.translate(cx, s * 0.6);
            for (k = 0; k < 6; k++) {
                c.rotate(t * 1.6 + k);
                c.fillStyle = 'rgba(255,255,255,0.35)';
                c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, s * 0.6, 0, 0.35); c.closePath(); c.fill();
            }
            c.restore();
            for (k = 0; k < 4; k++) {
                var a = t * 2 + k * 1.57, rr = s * (0.25 + 0.08 * Math.sin(t * 3 + k));
                M.funkel(c, cx + Math.cos(a) * rr, s * 0.58 + Math.sin(a) * rr * 0.9, s * 0.07, '#fff', 0.9 * offen);
            }
        }
    };

    // little friend to rescue ("Buddelchen"): a baby mole with a tiny helmet. frei = false: inside a glowing bubble; true: running along
    G.freund = function (c, s, t, frei, blick) {
        var cx = s / 2, u = frei ? s * 1.75 : s * 1.32, hop = frei ? -Math.abs(Math.sin(t * 9)) * s * 0.05 : Math.sin(t * 2.4) * s * 0.03;
        c.save(); c.translate(cx, s * (frei ? 0.96 : 0.82) + hop); c.scale(blick === -1 ? -u : u, u);
        c.lineJoin = 'round'; c.lineCap = 'round';
        var L = 0.045;
        M.ellipse(c, -0.09, -0.03, 0.07, 0.035, 0); M.fs(c, '#ff9eb5', L * 0.8); M.ellipse(c, 0.09, -0.03, 0.07, 0.035, 0); M.fs(c, '#ff9eb5', L * 0.8);
        M.ellipse(c, 0, -0.2, 0.2, 0.19, 0); M.fs(c, M.radial(c, -0.06, -0.28, 0.02, 0.26, [0, '#b98563', 1, '#8b5a3c']), L);
        M.ellipse(c, 0.02, -0.14, 0.11, 0.09, 0); c.fillStyle = '#f0c9a0'; c.fill();
        var arm = frei ? -0.24 : -0.3 - Math.abs(Math.sin(t * 5)) * 0.08;       // waves for help
        c.beginPath(); c.moveTo(0.16, -0.2); c.lineTo(0.25, arm); c.moveTo(-0.16, -0.2); c.lineTo(-0.25, arm); c.strokeStyle = LINIE; c.lineWidth = 0.075; c.stroke(); c.strokeStyle = '#8b5a3c'; c.lineWidth = 0.035; c.stroke();
        c.beginPath(); c.arc(0, -0.29, 0.17, Math.PI, 0); c.closePath(); M.fs(c, '#ffd43b', L); M.rr(c, -0.2, -0.31, 0.4, 0.045, 0.02); M.fs(c, '#f59f00', L * 0.8);
        c.fillStyle = '#fff'; M.kreis(c, 0.02, -0.225, 0.042); c.fill(); M.kreis(c, 0.12, -0.225, 0.042); c.fill();
        c.fillStyle = LINIE; var bz = (t % 3) < 0.12 ? 0.006 : 0.026; M.ellipse(c, 0.03, -0.222, 0.024, bz, 0); c.fill(); M.ellipse(c, 0.128, -0.222, 0.024, bz, 0); c.fill();
        M.ellipse(c, 0.085, -0.165, 0.035, 0.026, 0); M.fs(c, '#ff8fa3', L * 0.6);
        c.restore();
        if (!frei) {
            M.kreis(c, cx, s * 0.5, s * 0.44);
            c.fillStyle = M.radial(c, cx - s * 0.14, s * 0.34, s * 0.03, s * 0.48, [0, 'rgba(255,255,255,0.35)', 0.6, 'rgba(255,220,130,0.12)', 1, 'rgba(255,214,90,0.5)']); c.fill();
            c.lineWidth = s * 0.03; c.strokeStyle = 'rgba(255,240,180,' + (0.7 + 0.25 * Math.sin(t * 3)) + ')'; c.stroke();
            c.fillStyle = 'rgba(255,255,255,0.85)'; M.ellipse(c, cx - s * 0.2, s * 0.27, s * 0.08, s * 0.04, -0.7); c.fill();
        }
    };

    G.schatz = function (c, s, f, t) {
        var b = Math.sin(t * 2.5) * s * 0.03, cx = s / 2;
        c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.32, s * 0.06, 0); c.fill();
        c.save(); c.translate(0, b);
        c.save(); c.shadowColor = 'rgba(255,215,80,0.9)'; c.shadowBlur = s * (0.2 + 0.1 * Math.sin(t * 4));
        M.rr(c, s * 0.14, s * 0.44, s * 0.72, s * 0.42, s * 0.06); M.fs(c, '#b8692e'); c.restore();
        M.rr(c, s * 0.14, s * 0.44, s * 0.72, s * 0.42, s * 0.06); M.fs(c, M.verlauf(c, 0, s * 0.44, 0, s * 0.86, [0, '#c97a3a', 1, '#8a4a20']), s * 0.045);
        M.rr(c, s * 0.12, s * 0.24, s * 0.76, s * 0.26, [s * 0.3, s * 0.3, s * 0.04, s * 0.04]); M.fs(c, M.verlauf(c, 0, s * 0.24, 0, s * 0.5, [0, '#e08f4a', 1, '#a85a28']), s * 0.045);
        c.fillStyle = '#ffd23f'; c.strokeStyle = LINIE; c.lineWidth = s * 0.03;
        c.fillRect(s * 0.2, s * 0.24, s * 0.08, s * 0.62); c.strokeRect(s * 0.2, s * 0.24, s * 0.08, s * 0.62);
        c.fillRect(s * 0.72, s * 0.24, s * 0.08, s * 0.62); c.strokeRect(s * 0.72, s * 0.24, s * 0.08, s * 0.62);
        M.rr(c, cx - s * 0.08, s * 0.42, s * 0.16, s * 0.18, s * 0.04); M.fs(c, '#ffd23f', s * 0.035);
        c.fillStyle = LINIE; M.kreis(c, cx, s * 0.5, s * 0.025); c.fill();
        c.restore();
        M.funkel(c, s * 0.25, s * 0.22 + b, s * 0.08 * (0.6 + 0.4 * Math.sin(t * 5)), '#fff8c0');
        M.funkel(c, s * 0.8, s * 0.36 + b, s * 0.06 * (0.6 + 0.4 * Math.sin(t * 5 + 2)), '#fff8c0');
    };

    // power-up orb with an icon; art = herz | schild | bombe | bohrer | uhr | magnet | turbo | laterne
    var KRAFT_FARBE = BK.KRAFT_FARBE = { herz: 350, schild: 200, bombe: 15, bohrer: 35, uhr: 265, magnet: 0, turbo: 50, laterne: 45 };
    G.kraft = function (c, s, art, t) {
        var b = Math.sin(t * 3 + s) * s * 0.04, cx = s / 2, cy = s * 0.48 + b, hu = KRAFT_FARBE[art] || 0;
        c.save();
        c.shadowColor = BK.hsl(hu, 100, 60, 0.9); c.shadowBlur = s * 0.25;
        M.kreis(c, cx, cy, s * 0.36);
        c.fillStyle = M.radial(c, cx - s * 0.1, cy - s * 0.12, s * 0.02, s * 0.4, [0, BK.hsl(hu, 100, 92), 0.6, BK.hsl(hu, 85, 62), 1, BK.hsl(hu, 80, 42)]);
        c.fill();
        c.restore();
        M.kreis(c, cx, cy, s * 0.36); c.lineWidth = s * 0.04; c.strokeStyle = LINIE; c.stroke();
        c.save(); c.translate(cx, cy); c.scale(s, s);
        BK.kraftIcon(c, art);
        c.restore();
        c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, cx - s * 0.13, cy - s * 0.18, s * 0.1, s * 0.05, -0.6); c.fill();
    };
    // icon in unit coordinates centred on 0,0 (about 0.45 wide) - also used by the HUD
    BK.kraftIcon = function (c, art) {
        var L = 0.035;
        c.lineJoin = 'round'; c.lineCap = 'round';
        if (art === 'herz') { M.herz(c, 0, 0.02, 0.17); M.fs(c, '#ff4d6d', L); c.fillStyle = 'rgba(255,255,255,0.7)'; M.kreis(c, -0.08, -0.05, 0.035); c.fill(); }
        else if (art === 'schild') {
            c.beginPath(); c.moveTo(0, -0.2); c.quadraticCurveTo(0.12, -0.13, 0.19, -0.15); c.quadraticCurveTo(0.2, 0.1, 0, 0.21); c.quadraticCurveTo(-0.2, 0.1, -0.19, -0.15); c.quadraticCurveTo(-0.12, -0.13, 0, -0.2); c.closePath();
            M.fs(c, '#4dabf7', L); c.beginPath(); c.moveTo(0, -0.14); c.lineTo(0, 0.14); c.moveTo(-0.12, -0.04); c.lineTo(0.12, -0.04); c.strokeStyle = '#fff'; c.lineWidth = 0.04; c.stroke();
        }
        else if (art === 'bombe') {
            M.kreis(c, -0.02, 0.04, 0.15); M.fs(c, '#343a52', L);
            M.rr(c, 0.02, -0.16, 0.09, 0.07, 0.015); M.fs(c, '#868e96', 0.025);
            c.beginPath(); c.moveTo(0.08, -0.15); c.quadraticCurveTo(0.14, -0.24, 0.2, -0.2); c.strokeStyle = '#c69c6d'; c.lineWidth = 0.03; c.stroke();
            M.funkel(c, 0.2, -0.21, 0.06, '#ffd43b'); c.fillStyle = 'rgba(255,255,255,0.5)'; M.kreis(c, -0.07, -0.02, 0.04); c.fill();
        }
        else if (art === 'bohrer') {
            c.beginPath(); c.moveTo(-0.05, -0.12); c.lineTo(0.05, -0.12); c.lineTo(0, 0.22); c.closePath(); M.fs(c, '#ced4da', L);
            c.strokeStyle = '#868e96'; c.lineWidth = 0.025; c.beginPath(); c.moveTo(-0.04, -0.04); c.lineTo(0.04, -0.08); c.moveTo(-0.03, 0.04); c.lineTo(0.03, 0.0); c.moveTo(-0.02, 0.11); c.lineTo(0.02, 0.08); c.stroke();
            M.rr(c, -0.11, -0.22, 0.22, 0.11, 0.03); M.fs(c, '#ffa94d', L);
        }
        else if (art === 'uhr') {
            M.kreis(c, 0, 0.02, 0.17); M.fs(c, '#fff', L);
            c.strokeStyle = LINIE; c.lineWidth = 0.035; c.beginPath(); c.moveTo(0, 0.02); c.lineTo(0, -0.09); c.moveTo(0, 0.02); c.lineTo(0.07, 0.06); c.stroke();
            M.rr(c, -0.05, -0.22, 0.1, 0.06, 0.02); M.fs(c, '#b197fc', 0.025);
        }
        else if (art === 'magnet') {
            c.beginPath(); c.arc(0, -0.02, 0.13, Math.PI, 0); c.lineWidth = 0.11; c.strokeStyle = LINIE; c.stroke();
            c.lineWidth = 0.07; c.strokeStyle = '#ff6b6b'; c.stroke();
            c.fillStyle = LINIE; c.fillRect(-0.185, -0.03, 0.11, 0.2); c.fillRect(0.075, -0.03, 0.11, 0.2);
            c.fillStyle = '#e9ecef'; c.fillRect(-0.165, 0.07, 0.07, 0.08); c.fillRect(0.095, 0.07, 0.07, 0.08);
            c.fillStyle = '#ff6b6b'; c.fillRect(-0.165, -0.02, 0.07, 0.09); c.fillRect(0.095, -0.02, 0.07, 0.09);
        }
        else if (art === 'turbo') {
            c.beginPath(); c.moveTo(0.04, -0.22); c.lineTo(-0.12, 0.03); c.lineTo(0.0, 0.03); c.lineTo(-0.05, 0.22); c.lineTo(0.13, -0.05); c.lineTo(0.01, -0.05); c.closePath();
            M.fs(c, '#ffd43b', L);
        }
        else if (art === 'laterne') {
            M.rr(c, -0.1, -0.1, 0.2, 0.24, 0.04); M.fs(c, '#ffe066', L);
            c.fillStyle = 'rgba(255,255,255,0.8)'; M.ellipse(c, 0, 0.02, 0.05, 0.07, 0); c.fill();
            M.rr(c, -0.12, -0.15, 0.24, 0.06, 0.02); M.fs(c, '#495057', 0.03); M.rr(c, -0.12, 0.13, 0.24, 0.05, 0.02); M.fs(c, '#495057', 0.03);
            c.beginPath(); c.arc(0, -0.17, 0.06, Math.PI, 0); c.strokeStyle = LINIE; c.lineWidth = 0.03; c.stroke();
        }
        else if (art === 'kristall') {
            c.beginPath(); c.moveTo(-0.09, -0.15); c.lineTo(0.09, -0.15); c.lineTo(0.17, -0.04); c.lineTo(0, 0.19); c.lineTo(-0.17, -0.04); c.closePath();
            M.fs(c, '#3bc9db', L); c.fillStyle = 'rgba(255,255,255,0.6)'; c.beginPath(); c.moveTo(-0.07, -0.12); c.lineTo(0, -0.12); c.lineTo(-0.05, -0.03); c.closePath(); c.fill();
        }
        else if (art === 'muenze') {
            M.kreis(c, 0, 0, 0.18); M.fs(c, '#ffd23f', L); M.kreis(c, 0, 0, 0.12); c.strokeStyle = '#e8a700'; c.lineWidth = 0.03; c.stroke();
            M.stern(c, 0, 0.005, 0.07, 0.03, 5); c.fillStyle = '#e8a700'; c.fill();
        }
    };

    var SCHL_FARBE = BK.SCHL_FARBE = { r: '#ff5c5c', u: '#4dabf7', y: '#ffd43b' };
    G.schluessel = function (c, s, farbe, t) {
        var b = Math.sin(t * 3) * s * 0.03, fc = SCHL_FARBE[farbe];
        c.save(); c.translate(s / 2, s / 2 + b); c.rotate(-0.6);
        c.shadowColor = fc; c.shadowBlur = s * 0.2;
        M.kreis(c, -s * 0.15, 0, s * 0.14); M.fs(c, fc, s * 0.045);
        c.shadowBlur = 0;
        c.fillStyle = BK.ton(fc, -0.5); M.kreis(c, -s * 0.15, 0, s * 0.05); c.fill();
        M.rr(c, -s * 0.03, -s * 0.045, s * 0.36, s * 0.09, s * 0.03); M.fs(c, fc, s * 0.04);
        M.rr(c, s * 0.18, s * 0.02, s * 0.06, s * 0.1, s * 0.015); M.fs(c, fc, s * 0.035);
        M.rr(c, s * 0.27, s * 0.02, s * 0.05, s * 0.08, s * 0.015); M.fs(c, fc, s * 0.035);
        c.restore();
    };
    G.tuer = function (c, s, farbe) {
        var fc = SCHL_FARBE[farbe];
        M.rr(c, s * 0.03, s * 0.03, s * 0.94, s * 0.94, s * 0.12); M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, BK.ton(fc, 0.25), 1, BK.ton(fc, -0.3)]), s * 0.05);
        c.strokeStyle = BK.ton(fc, -0.45); c.lineWidth = s * 0.03;
        M.rr(c, s * 0.14, s * 0.14, s * 0.72, s * 0.72, s * 0.07); c.stroke();
        c.fillStyle = BK.ton(fc, -0.6);
        M.kreis(c, s / 2, s * 0.43, s * 0.09); c.fill();
        c.beginPath(); c.moveTo(s * 0.45, s * 0.45); c.lineTo(s * 0.55, s * 0.45); c.lineTo(s * 0.58, s * 0.66); c.lineTo(s * 0.42, s * 0.66); c.closePath(); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.3)'; M.rr(c, s * 0.1, s * 0.08, s * 0.8, s * 0.1, s * 0.05); c.fill();
    };

    var TELE_FARBE = [0, 290, 180, 30, 120, 330, 210, 60, 0, 250];
    G.tele = function (c, s, nr, t) {
        var hu = TELE_FARBE[nr % 10], cx = s / 2, cy = s / 2;
        M.kreis(c, cx, cy, s * 0.44); M.fs(c, BK.hsl(hu, 50, 25), s * 0.05);
        c.save(); M.kreis(c, cx, cy, s * 0.4); c.clip();
        for (var k = 0; k < 7; k++) {
            var r = s * 0.4 * ((k / 7 + t * 0.5) % 1);
            c.strokeStyle = BK.hsl(hu, 95, 60 + k * 4, 1 - r / (s * 0.4)); c.lineWidth = s * 0.05;
            M.kreis(c, cx, cy, r); c.stroke();
        }
        c.translate(cx, cy); c.rotate(t * 2);
        for (k = 0; k < 3; k++) {
            c.rotate(Math.PI * 2 / 3);
            c.fillStyle = BK.hsl(hu, 100, 80, 0.5);
            c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(s * 0.3, -s * 0.1, s * 0.4, s * 0.15); c.quadraticCurveTo(s * 0.2, 0, 0, 0); c.fill();
        }
        c.restore();
        M.kreis(c, cx, cy, s * 0.1); c.fillStyle = '#fff'; c.fill();
    };

    G.lava = function (c, s, t, x, y) {
        var gr = M.verlauf(c, 0, 0, 0, s, [0, '#ffd43b', 0.35, '#ff7b00', 1, '#d6336c']);
        c.fillStyle = gr; c.fillRect(0, 0, s, s);
        c.fillStyle = 'rgba(255,240,150,0.6)';
        for (var k = 0; k < 3; k++) {
            var ph = (t * 0.6 + k * 0.33 + (x * 0.37 + y * 0.71) % 1) % 1;
            M.kreis(c, s * (0.2 + k * 0.3), s * (0.9 - ph * 0.8), s * 0.07 * Math.sin(ph * Math.PI)); c.fill();
        }
        c.beginPath(); c.moveTo(0, s * 0.12);
        for (var i = 0; i <= 8; i++) { c.lineTo(s * i / 8, s * (0.1 + 0.05 * Math.sin(t * 3 + i + x))); }
        c.lineTo(s, 0); c.lineTo(0, 0); c.closePath();
        c.fillStyle = 'rgba(255,255,210,0.7)'; c.fill();
    };

    G.zauber = function (c, s, f, t, x, y) {
        G.mauer(c, s, { mauer: '#9775fa', mauer2: '#5f3dc4' }, 0, 0);
        c.save(); c.globalCompositeOperation = 'lighter';
        var hu = (t * 60 + x * 30 + y * 20) % 360;
        c.fillStyle = BK.hsl(hu, 100, 60, 0.35); c.fillRect(0, 0, s, s);
        c.restore();
        for (var k = 0; k < 2; k++) {
            var ph = (t * 0.8 + k * 0.5 + x * 0.3) % 1;
            M.funkel(c, s * (0.25 + k * 0.5), s * (0.2 + ph * 0.6), s * 0.09 * Math.sin(ph * Math.PI), '#fff');
        }
    };

    G.tnt = function (c, s) {
        M.rr(c, s * 0.06, s * 0.1, s * 0.88, s * 0.86, s * 0.06); M.fs(c, M.verlauf(c, 0, 0, 0, s, [0, '#e8590c', 1, '#c92a2a']), s * 0.05);
        c.strokeStyle = 'rgba(80,20,10,0.6)'; c.lineWidth = s * 0.035;
        c.beginPath(); c.moveTo(s * 0.06, s * 0.1); c.lineTo(s * 0.94, s * 0.96); c.moveTo(s * 0.94, s * 0.1); c.lineTo(s * 0.06, s * 0.96); c.stroke();
        M.rr(c, s * 0.16, s * 0.38, s * 0.68, s * 0.3, s * 0.05); M.fs(c, '#fff4e6', s * 0.035);
        c.fillStyle = '#c92a2a'; c.font = 'bold ' + Math.round(s * 0.22) + 'px ui-rounded, "Arial Rounded MT Bold", Arial, sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('BUMM', s / 2, s * 0.54);
    };

    G.ballon = function (c, s, f, t) {
        var b = Math.sin(t * 2) * s * 0.02, cx = s / 2, hu = f.ballon === undefined ? 350 : f.ballon;
        if (f.blase) {                     // under water: big air bubble
            M.kreis(c, cx, s * 0.5 + b, s * 0.42);
            c.fillStyle = M.radial(c, cx - s * 0.12, s * 0.38, s * 0.02, s * 0.45, [0, 'rgba(255,255,255,0.75)', 0.6, 'rgba(180,240,255,0.35)', 1, 'rgba(120,220,255,0.55)']);
            c.fill(); c.lineWidth = s * 0.04; c.strokeStyle = 'rgba(230,250,255,0.95)'; c.stroke();
            c.fillStyle = '#fff'; M.ellipse(c, cx - s * 0.16, s * 0.32 + b, s * 0.09, s * 0.05, -0.7); c.fill();
            M.kreis(c, cx + s * 0.18, s * 0.66 + b, s * 0.035); c.fill();
            return;
        }
        c.strokeStyle = LINIE; c.lineWidth = s * 0.025;
        c.beginPath(); c.moveTo(cx, s * 0.78 + b); c.quadraticCurveTo(cx + s * 0.08, s * 0.88, cx - s * 0.02, s * 0.98); c.stroke();
        M.ellipse(c, cx, s * 0.42 + b, s * 0.33, s * 0.38, 0);
        M.fs(c, M.radial(c, cx - s * 0.1, s * 0.3, s * 0.02, s * 0.45, [0, BK.hsl(hu, 100, 80), 0.6, BK.hsl(hu, 85, 58), 1, BK.hsl(hu, 80, 40)]), s * 0.045);
        c.beginPath(); c.moveTo(cx - s * 0.05, s * 0.84 + b); c.lineTo(cx + s * 0.05, s * 0.84 + b); c.lineTo(cx, s * 0.79 + b); c.closePath(); M.fs(c, BK.hsl(hu, 80, 45), s * 0.025);
        c.fillStyle = 'rgba(255,255,255,0.7)'; M.ellipse(c, cx - s * 0.13, s * 0.27 + b, s * 0.07, s * 0.12, 0.4); c.fill();
    };

    // generic enemy: round bug. dir 1..4, t time, art 'kaefer' | 'flitzer'
    G.gegner = function (c, s, f, t, dir, art) {
        var hu = art === 'flitzer' ? (f.flitzer === undefined ? 200 : f.flitzer) : (f.kaefer === undefined ? 0 : f.kaefer);
        var cx = s / 2, cy = s * 0.55, w = Math.sin(t * 12) * 0.12, bl = dir === 4 ? -1 : 1;
        c.fillStyle = 'rgba(0,0,0,0.25)'; M.ellipse(c, cx, s * 0.92, s * 0.3, s * 0.05, 0); c.fill();
        c.save(); c.translate(cx, cy); c.scale(bl, 1);
        c.strokeStyle = LINIE; c.lineWidth = s * 0.04; c.lineCap = 'round';
        for (var k = -1; k <= 1; k++) {
            c.beginPath(); c.moveTo(k * s * 0.14, s * 0.1); c.lineTo(k * s * 0.2 + Math.sin(t * 14 + k) * s * 0.05, s * 0.34); c.stroke();
        }
        M.ellipse(c, 0, 0, s * 0.34, s * 0.28, w * 0.3);
        M.fs(c, M.radial(c, -s * 0.1, -s * 0.12, s * 0.02, s * 0.4, [0, BK.hsl(hu, 90, 70), 1, BK.hsl(hu, 80, 42)]), s * 0.045);
        c.beginPath(); c.moveTo(0, -s * 0.28); c.lineTo(0, s * 0.28); c.strokeStyle = BK.hsl(hu, 70, 25); c.lineWidth = s * 0.03; c.stroke();
        c.fillStyle = BK.hsl(hu, 70, 25);
        M.kreis(c, -s * 0.15, -s * 0.05, s * 0.05); c.fill(); M.kreis(c, s * 0.12, s * 0.1, s * 0.04); c.fill();
        // head with eyes
        M.kreis(c, s * 0.28, -s * 0.08, s * 0.15); M.fs(c, '#3b2a4a', s * 0.04);
        c.fillStyle = '#fff'; M.kreis(c, s * 0.27, -s * 0.12, s * 0.06); c.fill(); M.kreis(c, s * 0.38, -s * 0.1, s * 0.05); c.fill();
        c.fillStyle = LINIE; M.kreis(c, s * 0.29, -s * 0.11, s * 0.03); c.fill(); M.kreis(c, s * 0.39, -s * 0.09, s * 0.025); c.fill();
        c.strokeStyle = LINIE; c.lineWidth = s * 0.03;
        c.beginPath(); c.moveTo(s * 0.3, -s * 0.2); c.quadraticCurveTo(s * 0.32, -s * 0.34, s * 0.42, -s * 0.36); c.stroke();
        c.restore();
    };

    // ---------------------------------------------------------------- sprite cache
    // key -> canvas. Cleared when the cell size or theme changes.
    var cache = {}, cacheS = 0, cacheThema = '';
    BK.sprite = function (thema, s, key, male) {
        if (s !== cacheS || thema.id !== cacheThema) { cache = {}; cacheS = s; cacheThema = thema.id; }
        var k = cache[key];
        if (!k) {
            var pad = Math.ceil(s * 0.25);
            k = document.createElement('canvas');
            k.width = s + pad * 2; k.height = s + pad * 2;
            var c = k.getContext('2d');
            c.translate(pad, pad);
            male(c, s);
            k.pad = pad;
            cache[key] = k;
        }
        return k;
    };
    BK.spriteLeeren = function () { cache = {}; };

    // painter lookup: theme override first, generic painter otherwise
    BK.maleMit = function (thema, name) { return (thema.male && thema.male[name]) || G[name]; };
})();
