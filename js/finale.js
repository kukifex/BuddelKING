/* BuddelKING - finale.js: the coronation after the last level of the castle. */
(function () {
    BK.finale = function (weiter) {
        var neu = BK.gib('hut', 'krone'); BK.stand.figur.hut = 'krone'; delete BK.stand.neu['hut:krone']; BK.speichern(); void neu;
        var box = BK.el('div', 'finale'), k = document.createElement('canvas'), an = true; box.appendChild(k);
        var tx = BK.el('div', 'finale-text'); tx.innerHTML = '<span>Du bist der</span><b>BuddelKING!</b>'; box.appendChild(tx);
        var kn = BK.ui.knopf('🎉 Juhu!', 'gelb', function () { an = false; box.remove(); BK.fx.leeren(); weiter(); }, 'gross'); kn.style.visibility = 'hidden'; box.appendChild(kn);
        document.body.appendChild(box);
        var d = Math.min(2, window.devicePixelRatio || 1), w = box.clientWidth, h = box.clientHeight, s = Math.min(w * 0.34, h * 0.46), t = 0, letzt = 0, rakete = 0, bg = document.createElement('canvas');
        k.width = bg.width = Math.round(w * d); k.height = bg.height = Math.round(h * d);
        BK.themen.schloss.szene(bg.getContext('2d'), bg.width, bg.height);
        BK.fx.leeren(); BK.klang.sfx('sieg'); BK.vorlesen('Du bist der Buddelking!');
        setTimeout(function () { kn.style.visibility = ''; }, 3600);
        setTimeout(function () { BK.klang.sfx('schatz'); }, 1500);
        var ohne = {}, mit = {}, q; for (q in BK.stand.figur) { ohne[q] = mit[q] = BK.stand.figur[q]; } ohne.hut = 'keiner';
        (function bild(j) {
            if (!an) { return; } requestAnimationFrame(bild);
            var dt = letzt ? Math.min(0.05, (j - letzt) / 1000) : 0.016; letzt = j; t += dt;
            var c = k.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(bg, 0, 0); c.setTransform(d, 0, 0, d, 0, 0);
            c.fillStyle = 'rgba(40,10,60,0.25)'; c.fillRect(0, 0, w, h);
            if ((rakete -= dt) < 0) { rakete = 0.35; BK.fx.funken(BK.zz(0.08, 0.92) * w / 60, BK.zz(0.08, 0.5) * h / 60, BK.wahl([['#ffd43b', '#fff'], ['#ff6b9a', '#ffd6e5'], ['#4dabf7', '#fff'], ['#69db7c', '#fff']]), 34, 9); }
            var bx = w / 2 - s / 2, by = h * 0.93 - s, i, n = 5;
            for (i = 0; i < n; i++) {
                var z = s * 0.42, x = w / 2 + (i < 2 ? -1 : 1) * (s * 0.5 + z * 0.62 * (i < 2 ? 2 - i : i - 2)) - z / 2; if (i === 2) { continue; }
                c.save(); c.translate(x, h * 0.93 - z - Math.abs(Math.sin(t * 5 + i)) * s * 0.12); BK.maler.freund(c, z, t + i, true, i < 2 ? 1 : -1); c.restore();
            }
            var fall = BK.weich((t - 0.6) / 0.9), auf = t > 1.5;
            BK.figur.male(c, bx, by, s, auf ? mit : ohne, { t: t, blick: 1, jubel: auf ? ((t - 1.5) * 0.8) % 1 : null, blinzel: (t % 3) < 0.1 ? 1 : 0 });
            if (!auf) {        // the crown floats down
                var kr = BK.findeTeil('hut', 'krone'); c.save(); c.translate(bx, by - h * 0.45 * (1 - fall)); c.scale(s, s); c.lineJoin = 'round'; kr.male(c, BK.figur.anker(BK.findeTeil('koerper', mit.koerper)).kopf, { t: t }, {}); c.restore();
            }
            BK.fx.schritt(dt); c.save(); BK.fx.male(c, 60); c.restore();
        })(0);
    };
})();
