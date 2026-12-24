/* BuddelKING - grafik.js: draws a running level (camera, tiles, objects, figure, effects, darkness). */
(function () {
    var T = BK.T, M = BK.m;
    var leinwand, c, W = 0, H = 0, DPR = 1, S = 64;
    var spiel = null, thema = null, look = null, f = null;
    var szene = null, cam = { x: 0, y: 0 }, wackel = 0, blitz = { a: 0, farbe: '#fff' };
    var quetsch = {}, gleiten = {}, gesehen = null, dunkelK = null, atmo = [], flieger = [], zeitBild = 0;
    var spieler = { lauf: 0, grabZeit: 0, blinzel: 0, naechsterBlinzel: 2, aua: 0, jubel: null, spur: [], wx: 0, wy: 0, letzt: '' };
    var oben = 0;      // reserved height for the HUD (pixels)
    var SOLIDE = {}; SOLIDE[T.ERDE] = 1; SOLIDE[T.FELS] = 1; SOLIDE[T.MAUER] = 1;

    var G = BK.grafik = {
        rueckspul: false,
        init: function (el) { leinwand = el; c = el.getContext('2d'); G.groesse(); },
        groesse: function () {
            if (!leinwand) { return; }
            DPR = Math.min(window.devicePixelRatio || 1, 2);
            W = leinwand.clientWidth || window.innerWidth; H = leinwand.clientHeight || window.innerHeight;
            leinwand.width = Math.round(W * DPR); leinwand.height = Math.round(H * DPR);
            oben = Math.min(70, H * 0.09);
            if (spiel) { G.zelleWaehlen(); G.szeneBauen(); }
        },
        zelleWaehlen: function () {
            var s0 = Math.floor(Math.min(W / 15, (H - oben) / 10.2));
            s0 = BK.klemme(s0, 36, 104);
            var fit = Math.floor(Math.min((W - 16) / spiel.w, (H - oben - 10) / spiel.h));
            S = fit >= s0 * 0.78 || BK.url.ganz ? Math.min(fit, 110) : s0;      // ganz: whole map (developer page tools/karten.html)
            BK.spriteLeeren();
        },
        szeneBauen: function () {
            szene = document.createElement('canvas');
            var sw = Math.round(W * 1.12 * DPR), sh = Math.round(H * 1.12 * DPR);
            szene.width = sw; szene.height = sh;
            var sc = szene.getContext('2d');
            if (thema.szene) { thema.szene(sc, sw, sh); } else { sc.fillStyle = '#223'; sc.fillRect(0, 0, sw, sh); }
            // darken a little so that the level stands out
            sc.fillStyle = 'rgba(10,5,25,0.18)'; sc.fillRect(0, 0, sw, sh);
        },
        start: function (s, th, lk) {
            spiel = s; thema = th; look = lk; f = th.farben;
            BK.fx.leeren(); quetsch = {}; gleiten = {}; flieger = []; atmo = []; wackel = 0; blitz.a = 0;
            gesehen = new Uint8Array(s.w * s.h);
            spieler.spur = []; spieler.aua = 0; spieler.jubel = null; spieler.lauf = 0;
            G.zelleWaehlen(); G.szeneBauen();
            cam.x = s.p.x + 0.5; cam.y = s.p.y + 0.5; G.kameraKlemmen(true);
            spieler.wx = s.p.x; spieler.wy = s.p.y;
        },
        stopp: function () { spiel = null; },
        zelle: function () { return S; },
        // world cell -> screen pixel (CSS)
        aufSchirm: function (x, y) { return { x: (x - cam.x) * S + W / 2, y: (y - cam.y) * S + oben + (H - oben) / 2 }; },
        vomSchirm: function (x, y) { return { x: (x - W / 2) / S + cam.x, y: (y - oben - (H - oben) / 2) / S + cam.y }; },
        wackeln: function (st) { wackel = Math.max(wackel, st); },
        blitzen: function (farbe, a) { blitz.farbe = farbe; blitz.a = a; },
        fliegen: function (wx, wy, ziel, art, farbe) {      // screen-space flyer from a world cell to a HUD element
            var p = G.aufSchirm(wx, wy);
            var r = ziel && ziel.getBoundingClientRect ? ziel.getBoundingClientRect() : { left: 40, top: 20, width: 20, height: 20 };
            flieger.push({ x: p.x, y: p.y, x0: p.x, y0: p.y, tx: r.left + r.width / 2, ty: r.top + r.height / 2, t: 0, dauer: 0.55 + Math.random() * 0.15, art: art, farbe: farbe, ziel: ziel });
        },
        kameraKlemmen: function (sofort) {
            var halbW = W / 2 / S, halbH = (H - oben) / 2 / S;
            var zx = spiel.p.x + 0.5, zy = spiel.p.y + 0.5;
            if (spiel.p.richtung === 2) { zx += 1.2; } else if (spiel.p.richtung === 4) { zx -= 1.2; }
            if (spiel.w <= halbW * 2) { zx = spiel.w / 2; } else { zx = BK.klemme(zx, halbW - 0.3, spiel.w - halbW + 0.3); }
            if (spiel.h <= halbH * 2) { zy = spiel.h / 2; } else { zy = BK.klemme(zy, halbH - 0.3, spiel.h - halbH + 0.3); }
            // the figure never hides behind the on-screen cross
            if (BK.kreuzDa && BK.kreuzDa()) {
                var rand = Math.min(236, H * 0.3), sx = (spiel.p.x + 0.5 - zx) * S + W / 2, sy = (spiel.p.y + 1 - zy) * S + oben + (H - oben) / 2;
                if (sx < rand + 6 && sy > H - rand) { zy += (sy - (H - rand)) / S; }
            }
            // nor behind the help and rewind buttons on the right
            var rx = (spiel.p.x + 1 - zx) * S + W / 2; if (rx > W - 122) { var ry = (spiel.p.y + 1 - zy) * S + oben + (H - oben) / 2; if (ry > H - 235) { zx += (rx - (W - 122)) / S; } }
            if (sofort) { cam.x = zx; cam.y = zy; }
            return { x: zx, y: zy };
        },

        // ------------------------------------------------------------ events of the last tick -> effects
        ereignisse: function (evs, hud) {
            for (var i = 0; i < evs.length; i++) {
                var e = evs[i], x = e.x + 0.5, y = e.y + 0.5;
                if (e.t === 'grab') { BK.fx.krumen(x, y, f.erde2, 6); BK.fx.krumen(x, y, f.erde3, 3); }
                else if (e.t === 'kristall') {
                    BK.fx.funken(x, y, [BK.hsl(f.kristall, 100, 70), '#fff', BK.hsl(f.kristall, 90, 85)], 10, 3.5);
                    BK.fx.ring(x, y, BK.hsl(f.kristall, 100, 80), 0.7, 0.4);
                    if (e.wie === 'magnet') { G.fliegen(e.x + 0.5, e.y + 0.5, hud && hud.kristall, 'kristall', f.kristall); }
                    else { G.fliegen(x, y - 0.2, hud && hud.kristall, 'kristall', f.kristall); }
                }
                else if (e.t === 'schatz') {
                    BK.fx.funken(x, y, ['#ffd43b', '#fff3bf', '#ff922b'], 30, 6); BK.fx.ring(x, y, '#ffe066', 1.6, 0.7);
                    BK.fx.text(x, y - 0.6, 'Schatz!', '#ffd43b', 0.42);
                    for (var k = 0; k < 6; k++) { G.fliegen(x + BK.zz(-0.4, 0.4), y + BK.zz(-0.4, 0.4), hud && hud.muenzen, 'muenze'); }
                    G.blitzen('#fff3bf', 0.35);
                }
                else if (e.t === 'freund') {
                    BK.fx.funken(x, y, ['#ffe066', '#fff', '#ff8fa3'], 24, 5); BK.fx.ring(x, y, '#ffe066', 1.4, 0.6);
                    for (k = 0; k < 5; k++) { BK.fx.neu({ x: x + BK.zz(-0.3, 0.3), y: y, vx: BK.zz(-0.6, 0.6), vy: BK.zz(-1.8, -0.9), leben: BK.zz(0.8, 1.3), groesse: BK.zz(0.1, 0.17), form: 'herz', farbe: BK.wahl(['#ff6b8a', '#ff8fa3', '#ffd43b']) }); }
                    BK.fx.text(x, y - 0.8, 'Gerettet!', '#ffe066', 0.4);
                }
                else if (e.t === 'kraft') {
                    var hu = BK.KRAFT_FARBE[e.art] || 0;
                    BK.fx.funken(x, y, [BK.hsl(hu, 100, 70), '#fff'], 18, 5); BK.fx.ring(x, y, BK.hsl(hu, 100, 75), 1.3, 0.6);
                    BK.fx.text(x, y - 0.7, BK.KRAFT_NAME[e.art] + '!', BK.hsl(hu, 100, 80), 0.36);
                }
                else if (e.t === 'land') {
                    if (e.was === 'stein') { BK.fx.staub(x, y + 0.42, f.staub || BK.ton(f.erde3, 0.2), 5); var nah = Math.abs(e.x - spiel.p.x) + Math.abs(e.y - spiel.p.y); if (nah < 6) { G.wackeln(0.06); } }
                    else if (e.was === 'kristall') { BK.fx.funken(x, y + 0.3, ['#fff', BK.hsl(f.kristall, 100, 80)], 4, 1.5); }
                    quetsch[spiel.idx(e.x, e.y)] = 1;
                }
                else if (e.t === 'schieb') { BK.fx.staub(e.x + 0.5 + (e.x > spiel.p.x ? -0.4 : 0.4), y + 0.4, BK.ton(f.erde3, 0.3), 3); }
                else if (e.t === 'explosion') {
                    var farben = e.art === 'gegner' ? [BK.hsl(f.kristall, 100, 70), '#fff', '#ffe066'] : ['#ffd43b', '#ff922b', '#fa5252', '#fff'];
                    BK.fx.funken(x, y, farben, 36, 8); BK.fx.ring(x, y, '#fff3bf', 2.2, 0.55); BK.fx.ring(x, y, '#ff922b', 1.6, 0.7);
                    BK.fx.krumen(x, y, f.erde2, 10); BK.fx.staub(x, y, 'rgba(120,110,130,0.8)', 10);
                    G.wackeln(0.45); G.blitzen(e.art === 'gegner' ? '#e3fafc' : '#fff4e6', 0.5);
                    if (e.art === 'gegner') { BK.fx.text(x, y - 0.8, 'Juhu!', '#fff', 0.4); }
                }
                else if (e.t === 'autsch') { G.wackeln(0.5); G.blitzen('#ff6b6b', 0.45); BK.fx.text(x, y - 0.9, 'Autsch!', '#ff8787', 0.45); spieler.aua = 0.001; }
                else if (e.t === 'schild') { BK.fx.ring(x, y, '#74c0fc', 1.8, 0.6); BK.fx.funken(x, y, ['#a5d8ff', '#fff'], 20, 5); BK.fx.text(x, y - 0.9, 'Puh!', '#a5d8ff', 0.4); G.wackeln(0.25); }
                else if (e.t === 'offen') {
                    var aus = G.finde(T.AUSGANG);
                    if (aus) { BK.fx.funken(aus.x + 0.5, aus.y + 0.5, ['#ffe066', '#fff', '#69db7c'], 30, 6); BK.fx.ring(aus.x + 0.5, aus.y + 0.5, '#fff3bf', 2.5, 0.8); BK.fx.text(aus.x + 0.5, aus.y - 0.3, 'Tor offen!', '#ffe066', 0.4); }
                }
                else if (e.t === 'zu') {
                    if (e.was === 'ausgang') { BK.fx.text(x, y - 0.7, e.fehlt ? 'Noch ' + e.fehlt + ' 💎' : 'Rette die Buddelchen!', '#fff', 0.34); }
                    else if (e.was === 'tuer') { BK.fx.text(x, y - 0.7, '🔑?', '#fff', 0.34); }
                    G.wackeln(0.05);
                }
                else if (e.t === 'schluessel') { BK.fx.funken(x, y, [BK.SCHL_FARBE[e.farbe], '#fff'], 16, 4); BK.fx.ring(x, y, BK.SCHL_FARBE[e.farbe], 1.2, 0.5); }
                else if (e.t === 'tuer') { BK.fx.funken(x, y, [BK.SCHL_FARBE[e.farbe], '#fff'], 22, 5); BK.fx.krumen(x, y, BK.SCHL_FARBE[e.farbe], 8); }
                else if (e.t === 'tele') { BK.fx.ring(e.vx + 0.5, e.vy + 0.5, '#e599f7', 1.2, 0.5); BK.fx.ring(x, y, '#e599f7', 1.4, 0.6); BK.fx.funken(x, y, ['#f3d9fa', '#fff', '#cc5de8'], 16, 4); }
                else if (e.t === 'zisch') {
                    for (k = 0; k < 10; k++) { BK.fx.neu({ x: x + BK.zz(-0.4, 0.4), y: y - 0.3, vx: BK.zz(-0.3, 0.3), vy: BK.zz(-2, -0.8), leben: BK.zz(0.6, 1.1), groesse: BK.zz(0.12, 0.22), form: 'kreis', farbe: 'rgba(240,240,250,0.8)', wachs: 1.5, alpha: 0.7, reib: 0.95 }); }
                    BK.fx.text(x, y - 0.8, 'Zisch!', '#fff', 0.32);
                }
                else if (e.t === 'zauber') { BK.fx.funken(x, y + 0.5, ['#ff6b6b', '#ffd43b', '#69db7c', '#4dabf7', '#cc5de8'], 14, 4); }
                else if (e.t === 'sieg') { BK.fx.konfetti(x, y, 60); BK.fx.funken(x, y, ['#ffe066', '#fff'], 30, 6); spieler.jubel = 0; }
                else if (e.t === 'rutsch') { BK.fx.funken(spiel.p.x + 0.5, spiel.p.y + 0.9, ['#e7f5ff', '#fff'], 5, 1.5); }
                else if (e.t === 'bohr') { BK.fx.krumen(x, y, f.mauer || '#c0603a', 12); BK.fx.funken(x, y, ['#ffe066', '#fff'], 10, 4); G.wackeln(0.12); }
                else if (e.t === 'heiss') { BK.fx.text(x, y - 0.6, 'Heiß!', '#ffa94d', 0.32); for (k = 0; k < 5; k++) { BK.fx.neu({ x: x + BK.zz(-0.3, 0.3), y: y - 0.4, vy: BK.zz(-1.5, -0.6), leben: 0.8, groesse: 0.12, form: 'kreis', farbe: 'rgba(255,255,255,0.7)', wachs: 1.2 }); } }
            }
        },
        // flight over a big level at the start: gate -> friend / treasure -> figure. Returns false if everything is in view anyway
        flugStart: function () {
            var halbW = W / 2 / S, halbH = (H - oben) / 2 / S, p = spiel.p;
            G.flug = null;
            if (spiel.w <= halbW * 2 + 0.5 && spiel.h <= halbH * 2 + 0.5) { return false; }
            var orte = [G.finde(T.AUSGANG), G.finde(T.FREUND) || G.finde(T.SCHATZ)].filter(Boolean).map(function (o) { return klemmen(o.x + 0.5, o.y + 0.5); });
            orte.push(klemmen(p.x + 0.5, p.y + 0.5));
            var punkte = [orte[0]];
            for (var i = 1; i < orte.length; i++) { var l = punkte[punkte.length - 1]; if (Math.abs(l.x - orte[i].x) + Math.abs(l.y - orte[i].y) > 2 || i === orte.length - 1) { punkte.push(orte[i]); } }
            function klemmen(x, y) {
                return { x: spiel.w <= halbW * 2 ? spiel.w / 2 : BK.klemme(x, halbW - 0.3, spiel.w - halbW + 0.3), y: spiel.h <= halbH * 2 ? spiel.h / 2 : BK.klemme(y, halbH - 0.3, spiel.h - halbH + 0.3) };
            }
            var a = punkte[0], b = punkte[punkte.length - 1];
            if (punkte.length === 2 && Math.abs(a.x - b.x) + Math.abs(a.y - b.y) < 1.5) { return false; }
            G.flug = { punkte: punkte, i: 0, t: -0.7 };       // look at the gate first
            cam.x = a.x; cam.y = a.y;
            return true;
        },
        flugZiel: function (dt) {
            var f = G.flug, a = f.punkte[f.i], b = f.punkte[f.i + 1], weit = Math.sqrt((a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y));
            f.t += dt / BK.klemme(weit / 13, 0.5, 1.5);
            var q = BK.weich(BK.klemme(f.t, 0, 1)), z = { x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q };
            if (f.t >= 1.15) { if (f.i + 2 < f.punkte.length) { f.i++; f.t = 0; } else { G.flug = null; BK.melde('flugEnde'); } }
            return z;
        },
        finde: function (typ) {
            for (var i = 0; i < spiel.g.length; i++) { if (spiel.g[i] === typ) { return { x: i % spiel.w, y: Math.floor(i / spiel.w) }; } }
            return null;
        },

        // ------------------------------------------------------------ one frame
        // alpha: 0..1 progress of the running tick; dt seconds since the last frame
        male: function (dt, alpha) {
            if (!spiel || !c) { return; }
            zeitBild += dt;
            var t = zeitBild, s = spiel, p = s.p;
            c.setTransform(DPR, 0, 0, DPR, 0, 0);
            c.imageSmoothingEnabled = true;
            // camera
            var ziel = G.kameraKlemmen(false), k = Math.min(1, dt * 5);
            if (G.flug) { ziel = G.flugZiel(dt); k = 1; }
            cam.x += (ziel.x - cam.x) * k; cam.y += (ziel.y - cam.y) * k;
            wackel = Math.max(0, wackel - dt * 1.6);
            var wx = wackel > 0 ? (Math.random() - 0.5) * wackel * S * 0.5 : 0, wy = wackel > 0 ? (Math.random() - 0.5) * wackel * S * 0.5 : 0;
            // background
            if (szene) {
                var px = BK.klemme((cam.x / Math.max(1, s.w) - 0.5) * W * 0.1, -W * 0.06, W * 0.06), py = BK.klemme((cam.y / Math.max(1, s.h) - 0.5) * H * 0.1, -H * 0.06, H * 0.06);
                c.drawImage(szene, -W * 0.06 - px, -H * 0.06 - py, W * 1.12, H * 1.12);
            }
            var ox = W / 2 - cam.x * S + wx, oy = oben + (H - oben) / 2 - cam.y * S + wy;
            ox = Math.round(ox * DPR) / DPR; oy = Math.round(oy * DPR) / DPR;
            var x0 = Math.max(0, Math.floor(-ox / S) - 1), x1 = Math.min(s.w - 1, Math.ceil((W - ox) / S) + 1);
            var y0 = Math.max(0, Math.floor(-oy / S) - 1), y1 = Math.min(s.h - 1, Math.ceil((H - oy) / S) + 1);
            c.save(); c.translate(ox, oy);
            // drop shadow of the whole level onto the scene
            c.fillStyle = 'rgba(15,5,30,0.35)'; M.rr(c, -S * 0.1, S * 0.12, s.w * S + S * 0.2, s.h * S, S * 0.4); c.fill();

            var x, y, i, g, sp, v;
            // pass 1: back wall + static blocks
            for (y = y0; y <= y1; y++) {
                for (x = x0; x <= x1; x++) {
                    i = y * s.w + x; g = s.g[i];
                    var m = G.maske(x, y), solid = SOLIDE[g];
                    if (!solid || m !== 15) {
                        var mr = G.maskeRueck(x, y);
                        v = (x * 7 + y * 13) % 4;
                        sp = BK.sprite(thema, S, 'r' + mr + '_' + v, function (cc, ss) { cc.beginPath(); cc.rect(0, 0, ss, ss); cc.clip(); BK.maleMit(thema, 'rueck')(cc, ss, f, mr, v); });   // clip: the pattern must not leak into the neighbours
                        c.drawImage(sp, x * S - sp.pad, y * S - sp.pad);
                        if (s.boden[i]) { G.eis(x, y); }
                    }
                    if (g === T.ERDE) {
                        v = BK.muster(x, y, 8);
                        sp = BK.sprite(thema, S, 'e' + m + '_' + v, function (cc, ss) { BK.maleMit(thema, 'erde')(cc, ss, f, m, v); });
                        c.drawImage(sp, x * S - sp.pad, y * S - sp.pad);
                    } else if (g === T.FELS) {
                        var mf = G.maskeFels(x, y);
                        v = (x * 11 + y * 5) % 4;
                        sp = BK.sprite(thema, S, 'f' + mf + '_' + v, function (cc, ss) { BK.maleMit(thema, 'fels')(cc, ss, f, mf, v); });
                        c.drawImage(sp, x * S - sp.pad, y * S - sp.pad);
                    } else if (g === T.MAUER) {
                        sp = BK.sprite(thema, S, 'm', function (cc, ss) { cc.beginPath(); cc.rect(0, 0, ss, ss); cc.clip(); BK.maleMit(thema, 'mauer')(cc, ss, f, 15, 0); });
                        c.drawImage(sp, x * S - sp.pad, y * S - sp.pad);
                    }
                }
            }
            // pass 2: animated static things
            for (y = y0; y <= y1; y++) {
                for (x = x0; x <= x1; x++) {
                    i = y * s.w + x; g = s.g[i];
                    if (g === T.LEER || g === T.ERDE || g === T.FELS || g === T.MAUER || g === T.STEIN || g === T.KRISTALL || g === T.BALLON || g === T.TNT || BK.istGegner(g)) { continue; }
                    c.save(); c.translate(x * S, y * S);
                    if (g === T.AUSGANG) {
                        spieler.offenAnim = Math.min(1, (spieler.offenAnim || 0) + (s.offen ? dt * 1.5 : -1));
                        BK.maleMit(thema, 'ausgang')(c, S, f, s.offen ? Math.max(0.05, spieler.offenAnim) : 0, t);
                        if (s.offen) { G.leuchten(x, y, t); }
                    }
                    else if (g === T.SCHATZ) { BK.maleMit(thema, 'schatz')(c, S, f, t + x); }
                    else if (g === T.FREUND) { BK.maler.freund(c, S, t + x * 0.7, false, 1); }
                    else if (g >= T.HERZ && g <= T.LATERNE) { G.ausSpeicher('kraft' + g, Math.sin(t * 3 + x * 0.7 + y) * S * 0.04, function (cc, ss) { BK.maler.kraft(cc, ss, BK.KRAFT[g], -ss / 3); }); }
                    else if (g >= T.SCHL_R && g <= T.SCHL_G) { G.ausSpeicher('schl' + g, Math.sin(t * 3 + x) * S * 0.03, function (cc, ss) { BK.maler.schluessel(cc, ss, ['r', 'u', 'y'][g - T.SCHL_R], 0); }); }
                    else if (g >= T.TUER_R && g <= T.TUER_G) { var fa = ['r', 'u', 'y'][g - T.TUER_R]; sp = BK.sprite(thema, S, 'tuer' + fa, function (cc, ss) { BK.maler.tuer(cc, ss, fa); }); c.drawImage(sp, -sp.pad, -sp.pad); }
                    else if (g === T.TELE) { BK.maler.tele(c, S, s.a[i], t); }
                    else if (g === T.LAVA) { BK.maleMit(thema, 'lava')(c, S, t, x, y); }
                    else if (g === T.ZAUBER) { c.beginPath(); c.rect(0, 0, S, S); c.clip(); BK.maleMit(thema, 'zauber')(c, S, f, t, x, y); }
                    c.restore();
                }
            }
            // pass 3: moving objects (interpolated)
            for (y = y0; y <= y1; y++) {
                for (x = x0; x <= x1; x++) {
                    i = y * s.w + x; g = s.g[i];
                    if (g !== T.STEIN && g !== T.KRISTALL && g !== T.BALLON && g !== T.TNT && !BK.istGegner(g)) { continue; }
                    var dx = x, dy = y;
                    if (s.bew[i] === s.tick && s.von[i] >= 0 && !G.rueckspul) {
                        var vx = s.von[i] % s.w, vy = Math.floor(s.von[i] / s.w), a = alpha;
                        if (BK.istGegner(g)) { gleiten[i] = { x: vx, y: vy, tick: s.tick }; a = alpha / 2; }
                        dx = vx + (x - vx) * a; dy = vy + (y - vy) * a;
                    } else if (gleiten[i] && BK.istGegner(g) && gleiten[i].tick === s.tick - 1 && !G.rueckspul) {
                        dx = gleiten[i].x + (x - gleiten[i].x) * (0.5 + alpha / 2); dy = gleiten[i].y + (y - gleiten[i].y) * (0.5 + alpha / 2);
                    }
                    var q = quetsch[i] || 0;
                    c.save(); c.translate(dx * S, dy * S);
                    if (q > 0) { c.translate(S / 2, S); c.scale(1 + q * 0.12, 1 - q * 0.14); c.translate(-S / 2, -S); }
                    if (g === T.STEIN) {
                        sp = BK.sprite(thema, S, 'stein', function (cc, ss) { BK.maleMit(thema, 'stein')(cc, ss, f, 1); });
                        c.translate(S / 2, S / 2); c.rotate(dx * 1.4); c.drawImage(sp, -S / 2 - sp.pad, -S / 2 - sp.pad);
                    } else if (g === T.KRISTALL) {
                        sp = BK.sprite(thema, S, 'kristall', function (cc, ss) { BK.maleMit(thema, 'kristall')(cc, ss, f, 0); });
                        var hp = Math.sin(t * 2 + x + y * 0.7) * S * 0.025;
                        c.drawImage(sp, -sp.pad, -sp.pad + hp);
                        var ph = (t * 0.45 + ((x * 0.618 + y * 0.382) % 1)) % 1;
                        if (ph < 0.18) { M.funkel(c, S * (0.3 + 0.4 * ((x * 3 + y) % 3) / 2), S * 0.3 + hp, S * 0.16 * Math.sin(ph / 0.18 * Math.PI), '#fff'); }
                    } else if (g === T.BALLON) {
                        BK.maleMit(thema, 'ballon')(c, S, f, t + x);
                    } else if (g === T.TNT) {
                        sp = BK.sprite(thema, S, 'tnt', function (cc, ss) { BK.maleMit(thema, 'tnt')(cc, ss); });
                        c.drawImage(sp, -sp.pad, -sp.pad);
                    } else {
                        BK.maleMit(thema, 'gegner')(c, S, f, t + i * 0.37, s.a[i], g === T.KAEFER ? 'kaefer' : 'flitzer');
                    }
                    c.restore();
                    if (q > 0) { quetsch[i] = Math.max(0, q - dt * 5); if (!quetsch[i]) { delete quetsch[i]; } }
                }
            }
            // bombs
            for (k = 0; k < s.bomben.length; k++) {
                var b = s.bomben[k];
                c.save(); c.translate((b.x + 0.5) * S, (b.y + 0.55) * S);
                var puls = 1 + Math.sin(t * (24 - b.zeit * 1.5)) * 0.08;
                c.scale(S * puls * 1.6, S * puls * 1.6);
                BK.kraftIcon(c, 'bombe');
                c.restore();
                if (Math.random() < 0.5) { BK.fx.neu({ x: b.x + 0.5 + 0.32, y: b.y + 0.5 - 0.33, vx: BK.zz(-0.5, 0.5), vy: BK.zz(-1.5, -0.5), leben: 0.3, groesse: 0.05, form: 'funkel', farbe: '#ffd43b' }); }
            }
            // figure
            G.maleSpieler(c, dt, alpha, t);
            // help firefly, particles
            if (BK.hilfe) { BK.hilfe.male(c, S, dt, s); }
            BK.fx.schritt(dt);
            BK.fx.male(c, S);
            c.restore();
            // darkness
            if (s.level.dunkel) { G.dunkel(ox, oy, x0, x1, y0, y1, t); }
            // ambient particles, flyers, flash, rewind tint
            G.atmo(dt, t);
            G.flieger(dt);
            if (blitz.a > 0) { c.globalAlpha = blitz.a; c.fillStyle = blitz.farbe; c.fillRect(0, 0, W, H); c.globalAlpha = 1; blitz.a = Math.max(0, blitz.a - dt * 2.2); }
            if (G.rueckspul) {
                c.fillStyle = 'rgba(60,80,200,0.18)'; c.fillRect(0, 0, W, H);
                c.fillStyle = 'rgba(255,255,255,0.08)';
                for (y = (t * 300) % 8; y < H; y += 8) { c.fillRect(0, y, W, 2); }
            }
        },

        maleSpieler: function (c, dt, alpha, t) {
            var s = spiel, p = s.p;
            var a = p.sprung || G.rueckspul ? 1 : Math.min(1, alpha);
            var x = p.px + (p.x - p.px) * a, y = p.py + (p.y - p.py) * a;
            var bewegt = Math.abs(x - spieler.wx) + Math.abs(y - spieler.wy);
            spieler.wx = x; spieler.wy = y;
            var laeuft = bewegt > 0.001;
            if (laeuft) { spieler.lauf += bewegt * Math.PI; }
            if (p.grab) { spieler.grabZeit = 1; }
            spieler.grabZeit = Math.max(0, spieler.grabZeit - dt * 5);
            spieler.naechsterBlinzel -= dt;
            if (spieler.naechsterBlinzel < 0) { spieler.blinzel = 0.15; spieler.naechsterBlinzel = 2 + Math.random() * 3; }
            spieler.blinzel = Math.max(0, spieler.blinzel - dt);
            if (s.aua) { spieler.aua = Math.min(1, (spieler.aua || 0) + dt * 1.4); } else { spieler.aua = 0; }
            if (spieler.jubel !== null) { spieler.jubel = (spieler.jubel + dt / 1.1) % 1; }
            // pet and rescued friends follow the way of the figure in a row
            var sp = spieler.spur, le = sp[sp.length - 1];
            if (!le || p.sprung || G.rueckspul) { if (!le || Math.abs(le.x - x) + Math.abs(le.y - y) > 1.5) { sp.length = 0; } }
            if (!sp.length || Math.abs(le.x - x) + Math.abs(le.y - y) >= 0.06) { sp.push({ x: x, y: y }); if (sp.length > 400) { sp.shift(); } }
            var folger = [], fi;
            if (look.begleiter && look.begleiter !== 'keiner') { folger.push('tier'); }
            for (fi = 0; fi < s.freunde; fi++) { folger.push('freund'); }
            for (fi = folger.length - 1; fi >= 0; fi--) {
                var o = G.amWeg(0.62 + fi * 0.55, x, y), gr = S * (folger[fi] === 'tier' ? 0.6 : 0.56);
                var bl = o.r || p.blick;
                if (folger[fi] === 'tier') {
                    BK.figur.maleBegleiter(c, (o.x + 0.5) * S - gr / 2, (o.y + 1) * S - gr - S * 0.04, gr, look.begleiter, { t: t, lauf: laeuft ? spieler.lauf * 1.6 : null, blick: bl });
                } else {
                    c.save(); c.translate((o.x + 0.5) * S - gr / 2, (o.y + 1) * S - gr - S * 0.03);
                    BK.maler.freund(c, gr, laeuft || spieler.jubel !== null ? t + fi * 0.13 : Math.floor(t) * 0 + 0.001 + fi, true, bl); c.restore();
                }
            }
            // trail
            var key = p.x + ',' + p.y;
            if (key !== spieler.letzt) {
                spieler.letzt = key;
                var spur = BK.findeTeil('spur', look.spur);
                if (spur && spur.teilchen && !G.rueckspul) { spur.teilchen(BK.fx, x + 0.5, y + 0.85, { t: t, blick: p.blick }); }
            }
            var sz = S * 1.08;
            var blinkt = p.unverw > 0 && Math.floor(t * 12) % 2 === 0;
            if (!blinkt) {
                BK.figur.male(c, (x + 0.5) * S - sz / 2, (y + 1) * S - sz - S * 0.02, sz, look, {
                    t: t, lauf: laeuft ? spieler.lauf : null, grab: spieler.grabZeit > 0 ? 1 - spieler.grabZeit : 0,
                    jubel: spieler.jubel, aua: spieler.aua ? Math.min(1, spieler.aua * 2) : 0, blinzel: spieler.blinzel > 0 ? 1 : 0,
                    blick: p.blick, schild: p.schild
                });
            }
            // power timers as small rings over the head
            var ringe = [];
            if (p.magnet > 0) { ringe.push(['magnet', p.magnet / BK.KRAFT_DAUER.magnet]); }
            if (p.turbo > 0) { ringe.push(['turbo', p.turbo / BK.KRAFT_DAUER.turbo]); }
            if (p.stopp > 0) { ringe.push(['uhr', p.stopp / BK.KRAFT_DAUER.uhr]); }
            if (p.magnet > 0 && Math.random() < 0.3) {
                var an = Math.random() * Math.PI * 2;
                BK.fx.neu({ x: x + 0.5 + Math.cos(an) * 2.5, y: y + 0.5 + Math.sin(an) * 2.5, zu: { x: x + 0.5, y: y + 0.5 }, zuKraft: 3, leben: 0.6, groesse: 0.06, form: 'funkel', farbe: '#ff8787' });
            }
            if (p.turbo > 0 && laeuft) { BK.fx.neu({ x: x + 0.5 - p.blick * 0.3, y: y + 0.8, vx: -p.blick * 1, vy: -0.3, leben: 0.35, groesse: 0.1, form: 'kreis', farbe: 'rgba(255,230,120,0.7)', wachs: 1 }); }
        },

        // the point d cells behind the figure on the way it came; r = direction it looks (1 right, -1 left)
        amWeg: function (d, x, y) {
            var sp = spieler.spur, px = x, py = y, i = sp.length - 1, r = 0;
            for (; i >= 0; i--) {
                var l = Math.abs(sp[i].x - px) + Math.abs(sp[i].y - py);
                if (l >= d) { var q = d / l; if (px > sp[i].x + 0.001) { r = 1; } else if (px < sp[i].x - 0.001) { r = -1; } return { x: px + (sp[i].x - px) * q, y: py + (sp[i].y - py) * q, r: r }; }
                if (px > sp[i].x + 0.001) { r = 1; } else if (px < sp[i].x - 0.001) { r = -1; }
                d -= l; px = sp[i].x; py = sp[i].y;
            }
            // not walked far enough yet: stand beside the figure if there is room
            var b = spiel.p.blick, frei = spiel.zelle(Math.round(px) - b, Math.round(py)) === T.LEER;
            return { x: px - (frei ? b * Math.min(d, 0.9) : b * Math.min(d, 0.34)), y: py, r: r || b };
        },

        eis: function (x, y) {
            c.save(); c.translate(x * S, y * S);
            c.fillStyle = 'rgba(200,235,255,0.55)'; M.rr(c, S * 0.02, S * 0.7, S * 0.96, S * 0.28, S * 0.08); c.fill();
            c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(S * 0.12, S * 0.74, S * 0.3, S * 0.04); c.fillRect(S * 0.55, S * 0.8, S * 0.2, S * 0.03);
            c.restore();
        },
        ausSpeicher: function (key, dy, male) { var sp = BK.sprite(thema, S, key, male); c.drawImage(sp, -sp.pad, -sp.pad + dy); },
        leuchten: function (x, y, t) {
            if (Math.random() < 0.15) { BK.fx.neu({ x: x + BK.zz(0.25, 0.75), y: y + 0.8, vy: BK.zz(-1.2, -0.5), vx: BK.zz(-0.2, 0.2), leben: 1, groesse: 0.07, form: 'funkel', farbe: '#fff3bf' }); }
        },
        // solid neighbours (earth, rock, wall) as a 4-bit mask: 1 up, 2 right, 4 down, 8 left
        maske: function (x, y) {
            var s = spiel, m = 0;
            if (y === 0 || SOLIDE[s.g[(y - 1) * s.w + x]]) { m |= 1; }
            if (x === s.w - 1 || SOLIDE[s.g[y * s.w + x + 1]]) { m |= 2; }
            if (y === s.h - 1 || SOLIDE[s.g[(y + 1) * s.w + x]]) { m |= 4; }
            if (x === 0 || SOLIDE[s.g[y * s.w + x - 1]]) { m |= 8; }
            return m;
        },
        maskeFels: function (x, y) {      // rock connects to rock only; the level edge counts as open (rounded outer corners)
            var s = spiel, m = 0, F = T.FELS;
            if (y > 0 && s.g[(y - 1) * s.w + x] === F) { m |= 1; }
            if (x < s.w - 1 && s.g[y * s.w + x + 1] === F) { m |= 2; }
            if (y < s.h - 1 && s.g[(y + 1) * s.w + x] === F) { m |= 4; }
            if (x > 0 && s.g[y * s.w + x - 1] === F) { m |= 8; }
            return m;
        },
        maskeRueck: function (x, y) { return G.maske(x, y); },

        dunkel: function (ox, oy, x0, x1, y0, y1, t) {
            var s = spiel, p = s.p, cw = x1 - x0 + 3, ch = y1 - y0 + 3, Q = 8;
            if (!dunkelK) { dunkelK = document.createElement('canvas'); }
            if (dunkelK.width !== cw * Q || dunkelK.height !== ch * Q) { dunkelK.width = cw * Q; dunkelK.height = ch * Q; }
            var d = dunkelK.getContext('2d');
            d.globalCompositeOperation = 'source-over';
            d.clearRect(0, 0, dunkelK.width, dunkelK.height);
            var licht = p.licht + (look.hut === 'helm' ? 0.6 : 0);
            var lx = spieler.wx + 0.5, ly = spieler.wy + 0.5;
            for (var y = y0 - 1; y <= y1 + 1; y++) {
                for (var x = x0 - 1; x <= x1 + 1; x++) {
                    var ge = x >= 0 && y >= 0 && x < s.w && y < s.h ? gesehen[y * s.w + x] : 0;
                    if (x >= 0 && y >= 0 && x < s.w && y < s.h && (x + 0.5 - lx) * (x + 0.5 - lx) + (y + 0.5 - ly) * (y + 0.5 - ly) < (licht - 0.6) * (licht - 0.6)) { gesehen[y * s.w + x] = 1; }
                    d.fillStyle = ge ? 'rgba(8,4,20,0.72)' : 'rgba(8,4,20,0.97)';
                    d.fillRect((x - x0 + 1) * Q, (y - y0 + 1) * Q, Q, Q);
                }
            }
            d.globalCompositeOperation = 'destination-out';
            function loch(wx, wy, r, st) {
                var gx = (wx - x0 + 1) * Q, gy = (wy - y0 + 1) * Q;
                var gr = d.createRadialGradient(gx, gy, 0, gx, gy, r * Q);
                gr.addColorStop(0, 'rgba(0,0,0,' + st + ')'); gr.addColorStop(0.6, 'rgba(0,0,0,' + st * 0.85 + ')'); gr.addColorStop(1, 'rgba(0,0,0,0)');
                d.fillStyle = gr; d.fillRect(gx - r * Q, gy - r * Q, r * Q * 2, r * Q * 2);
            }
            loch(lx, ly, licht + Math.sin(t * 3) * 0.08, 1);
            for (y = y0; y <= y1; y++) {
                for (x = x0; x <= x1; x++) {
                    var g = s.g[y * s.w + x];
                    if (g === T.LAVA) { loch(x + 0.5, y + 0.5, 1.6, 0.6); }
                    else if (g === T.AUSGANG && s.offen) { loch(x + 0.5, y + 0.5, 2.2, 0.8); }
                    else if (g === T.TELE) { loch(x + 0.5, y + 0.5, 1.2, 0.45); }
                }
            }
            c.imageSmoothingEnabled = true;
            c.drawImage(dunkelK, ox + (x0 - 1) * S, oy + (y0 - 1) * S, cw * S, ch * S);
            // gems glimmer through the dark
            for (y = y0; y <= y1; y++) {
                for (x = x0; x <= x1; x++) {
                    if (s.g[y * s.w + x] !== T.KRISTALL) { continue; }
                    var ph = (t * 0.6 + ((x * 0.618 + y * 0.382) % 1)) % 1;
                    if (ph < 0.25) { M.funkel(c, ox + (x + 0.5) * S, oy + (y + 0.45) * S, S * 0.18 * Math.sin(ph / 0.25 * Math.PI), BK.hsl(f.kristall, 100, 85), 0.9); }
                }
            }
        },

        atmo: function (dt, t) {
            var at = thema.atmo;
            if (!at || BK.url.ruhig) { return; }
            while (atmo.length < (at.menge || 12)) {
                atmo.push({ x: Math.random() * W, y: Math.random() * H, v: 0.3 + Math.random() * 0.7, ph: Math.random() * 6, g: 0.5 + Math.random() * 0.8 });
            }
            var rauf = at.art === 'blase' || at.art === 'glut' || at.art === 'funke';
            for (var i = 0; i < atmo.length; i++) {
                var a = atmo[i];
                a.ph += dt;
                a.y += (rauf ? -1 : 1) * a.v * dt * 30;
                a.x += Math.sin(a.ph * 0.8) * dt * 12 + (at.art === 'blatt' ? dt * 10 : 0);
                if (a.y > H + 20) { a.y = -20; a.x = Math.random() * W; }
                if (a.y < -20) { a.y = H + 20; a.x = Math.random() * W; }
                if (a.x > W + 20) { a.x = -20; }
                var gr = a.g * Math.max(4, S * 0.08);
                c.globalAlpha = 0.55 + 0.35 * Math.sin(a.ph * 2);
                c.fillStyle = at.farbe || '#fff';
                if (at.art === 'schnee') { M.kreis(c, a.x, a.y, gr * 0.7); c.fill(); }
                else if (at.art === 'blase') { M.kreis(c, a.x, a.y, gr); c.strokeStyle = at.farbe; c.lineWidth = 1.5; c.stroke(); }
                else if (at.art === 'blatt') { c.save(); c.translate(a.x, a.y); c.rotate(a.ph); M.ellipse(c, 0, 0, gr * 1.3, gr * 0.6, 0); c.fill(); c.restore(); }
                else if (at.art === 'stern' || at.art === 'funke') { M.funkel(c, a.x, a.y, gr * (0.6 + 0.4 * Math.sin(a.ph * 3)), at.farbe, c.globalAlpha); }
                else if (at.art === 'glut') { M.kreis(c, a.x, a.y, gr * 0.5); c.fillStyle = at.farbe || '#ff922b'; c.fill(); }
                else if (at.art === 'zucker') { c.save(); c.translate(a.x, a.y); c.rotate(a.ph); c.fillStyle = ['#ff8cc6', '#74c0fc', '#ffe066', '#b2f2bb'][i % 4]; c.fillRect(-gr * 0.6, -gr * 0.25, gr * 1.2, gr * 0.5); c.restore(); }
                else if (at.art === 'staub') { c.globalAlpha *= 0.45; M.kreis(c, a.x, a.y, gr * 0.9); c.fill(); }
                else { M.kreis(c, a.x, a.y, gr * 0.45); c.fill(); }
            }
            c.globalAlpha = 1;
        },

        flieger: function (dt) {
            for (var i = flieger.length - 1; i >= 0; i--) {
                var fl = flieger[i];
                fl.t += dt / fl.dauer;
                if (fl.t >= 1) {
                    flieger.splice(i, 1);
                    if (fl.ziel) { BK.melde('angekommen', fl); }
                    continue;
                }
                var q = BK.weich(fl.t), bogen = Math.sin(fl.t * Math.PI) * 80;
                var x = fl.x0 + (fl.tx - fl.x0) * q, y = fl.y0 + (fl.ty - fl.y0) * q - bogen;
                var g = S * 0.5 * (1 - fl.t * 0.4);
                c.save(); c.translate(x, y); c.scale(g * 1.6, g * 1.6);
                BK.kraftIcon(c, fl.art === 'muenze' ? 'muenze' : 'kristall');
                c.restore();
            }
        }
    };
    BK.KRAFT_NAME = { herz: 'Herz', schild: 'Schild', bombe: 'Bombe', bohrer: 'Bohrer', uhr: 'Zeitstopp', magnet: 'Magnet', turbo: 'Turbo', laterne: 'Laterne' };
})();
