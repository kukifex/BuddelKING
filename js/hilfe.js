/* BuddelKING - hilfe.js: the firefly. It thinks with the solver (js/loeser.js) from exactly the present situation and
   shows the next steps as glowing dots. If there is provably no way on, it says so and points to the rewind button. */
(function () {
    var h = { denkt: null, punkte: null, i: 0, fx: 0, fy: 0, t: 0, alt: 0 };
    BK.hilfe = {
        // s = the running game. fertig(art): 'weg' | 'fest' (dead end) | 'richtung' (too big to search: only the direction)
        frage: function (s, fertig) {
            var q = BK.Spiel(s.level); q.zurueck(s.kopie());
            var arten = q.offen ? ['ausgang', 'helfer'] : ['kristall', 'helfer'], ai = 0, voll = false;
            function naechste() { return BK.Suche(q, arten[ai], 9000); }
            h.punkte = null; h.fx = s.p.x; h.fy = s.p.y; h.t = 0;
            h.denkt = { su: naechste() };
            h.denkt.schritt = function () {
                if (!h.denkt.su.weiter(7)) { return; }
                var su = h.denkt.su;
                if (su.weg) { q.zurueck(s.kopie()); zeige(q, su.weg); fertig('weg'); return; }
                voll = voll || su.voll;
                if (++ai < arten.length) { h.denkt.su = naechste(); return; }
                h.denkt = null;
                if (!voll) { fertig('fest'); return; }
                var z = naechstes(s); if (z) { h.punkte = [{ x: s.p.x, y: s.p.y }, z]; h.i = 0; h.luft = true; }
                fertig('richtung');
            };
        },
        aus: function () { h.denkt = null; h.punkte = null; },
        aktiv: function () { return !!(h.denkt || h.punkte); },
        // called after every tick: dots behind the figure go out; far from the way = the child goes its own way
        tick: function (s) {
            if (!h.punkte || h.luft) { if (h.luft && ++h.alt > 40) { BK.hilfe.aus(); } return; }
            for (var k = h.punkte.length - 1; k >= 0; k--) { if (h.punkte[k].x === s.p.x && h.punkte[k].y === s.p.y) { h.punkte.splice(0, k); h.alt = 0; break; } }
            if (++h.alt > 25 || h.punkte.length <= 1) { BK.hilfe.aus(); }
        },
        male: function (c, S, dt, s) {
            if (!h.denkt && !h.punkte) { return; }
            h.t += dt;
            if (h.denkt) { h.denkt.schritt(); }
            var zx = s.p.x + 0.5, zy = s.p.y - 0.35, k;
            if (h.punkte) {
                var n = Math.min(h.punkte.length, 16), lauf = (h.t * 5) % (n + 3), v = Math.min(n - 1, Math.floor(lauf)), w = h.punkte[Math.min(n - 1, v + 1)], u = h.punkte[v], a = Math.min(1, lauf - v);
                for (k = 1; k < n && !h.luft; k++) {
                    var p = h.punkte[k], gl = 0.55 + 0.45 * Math.sin(h.t * 6 - k * 0.8);
                    c.globalAlpha = 1 - k / (n + 4); c.fillStyle = 'rgba(255,240,120,0.45)'; BK.m.kreis(c, (p.x + 0.5) * S, (p.y + 0.5) * S, S * (0.24 + 0.05 * gl)); c.fill();
                    BK.m.kreis(c, (p.x + 0.5) * S, (p.y + 0.5) * S, S * 0.12); BK.m.fs(c, '#fff176', S * 0.045); c.globalAlpha = 1;
                    if (p.bombe) { c.save(); c.translate((p.x + 0.5) * S, (p.y + 0.5) * S); c.scale(S * 1.4, S * 1.4); BK.kraftIcon(c, 'bombe'); c.restore(); }
                    if (p.warte) { c.save(); c.translate((p.x + 0.5) * S, (p.y + 0.5) * S); c.scale(S * 1.2, S * 1.2); BK.kraftIcon(c, 'uhr'); c.restore(); }
                }
                zx = u.x + (w.x - u.x) * a + 0.5; zy = u.y + (w.y - u.y) * a + 0.5;
            } else { zx += Math.cos(h.t * 7) * 0.55; zy += Math.sin(h.t * 9) * 0.25; }
            var g = Math.min(1, dt * 14); h.fx += (zx - h.fx) * g; h.fy += (zy - h.fy) * g;
            kaefer(c, h.fx * S, h.fy * S + Math.sin(h.t * 8) * S * 0.05, S, h.t);
        }
    };
    function kaefer(c, x, y, S, t) {
        c.save(); c.translate(x, y); c.scale(S * 0.62, S * 0.62); c.lineJoin = 'round';
        var L = 0.06, gl = 0.75 + 0.25 * Math.sin(t * 9);
        c.fillStyle = BK.m.radial(c, -0.12, 0.08, 0.02, 0.75, [0, 'rgba(255,250,150,' + 0.9 * gl + ')', 0.4, 'rgba(255,235,90,' + 0.35 * gl + ')', 1, 'rgba(255,235,90,0)']); BK.m.kreis(c, -0.12, 0.08, 0.75); c.fill();
        for (var i = -1; i <= 1; i += 2) { c.save(); c.translate(-0.02, -0.12); c.rotate(i * (0.5 + 0.35 * Math.sin(t * 45))); BK.m.ellipse(c, 0, -0.2, 0.1, 0.22, 0); c.fillStyle = 'rgba(220,240,255,0.85)'; c.fill(); c.lineWidth = 0.025; c.strokeStyle = BK.LINIE; c.stroke(); c.restore(); }
        BK.m.ellipse(c, -0.14, 0.07, 0.2, 0.15, -0.3); BK.m.fs(c, '#fff176', L);
        BK.m.ellipse(c, 0.1, -0.02, 0.17, 0.15, 0); BK.m.fs(c, '#7048e8', L);
        BK.m.kreis(c, 0.27, -0.05, 0.13); BK.m.fs(c, '#4a2f8f', L);
        c.fillStyle = '#fff'; BK.m.kreis(c, 0.31, -0.08, 0.055); c.fill(); c.fillStyle = BK.LINIE; BK.m.kreis(c, 0.33, -0.07, 0.028); c.fill();
        c.restore();
    }
    BK.kaeferBild = kaefer;
    function zeige(q, weg) {
        var p = [{ x: q.p.x, y: q.p.y }];
        for (var i = 0; i < weg.length && p.length < 40; i++) {
            q.schritt({ r: weg[i] === 5 ? 0 : weg[i], bombe: weg[i] === 5 });
            var l = p[p.length - 1];
            if (weg[i] === 5) { l.bombe = true; } else if (q.p.x === l.x && q.p.y === l.y) { l.warte = !q.bomben.length; } else { p.push({ x: q.p.x, y: q.p.y }); }
        }
        h.punkte = p; h.i = 0; h.alt = 0; h.luft = false; h.denkt = null; h.t = 0;
    }
    function naechstes(s) {
        var best = null, bd = 1e9, T = BK.T;
        for (var i = 0; i < s.g.length; i++) {
            if (s.offen ? s.g[i] !== T.AUSGANG : (s.g[i] !== T.KRISTALL && s.g[i] !== T.FREUND)) { continue; }
            var x = i % s.w, y = Math.floor(i / s.w), d = Math.abs(x - s.p.x) + Math.abs(y - s.p.y);
            if (d < bd) { bd = d; best = { x: x, y: y }; }
        }
        h.alt = 0; return best;
    }
})();
