/* BuddelKING - steuerung.js: input. Keyboard (arrows / WASD, space = bomb), the on-screen cross,
   and "walk towards the finger": touch and hold anywhere on the playing field. */
(function () {
    var tasten = [], kreuz = 0, finger = null, puffer = 0, bombe = false, rueck = false;
    var feld = null;
    var CODES = { ArrowUp: 1, KeyW: 1, ArrowRight: 2, KeyD: 2, ArrowDown: 3, KeyS: 3, ArrowLeft: 4, KeyA: 4 };

    BK.steuer = {
        aktiv: false,
        mitFinger: 0, mitKreuz: 0,
        init: function (spielfeld, kreuzEl) {
            feld = spielfeld;
            window.addEventListener('keydown', function (e) {
                if (!BK.steuer.aktiv) { return; }
                var r = CODES[e.code];
                if (r) {
                    e.preventDefault();
                    if (tasten.indexOf(r) < 0) { tasten.push(r); puffer = r; }
                } else if (e.code === 'Space' || e.code === 'KeyB') { e.preventDefault(); bombe = true; }
                else if (e.code === 'Backspace' || e.code === 'KeyZ') { rueck = true; }
                else if (e.code === 'Escape' || e.code === 'KeyP') { BK.melde('pause'); }
            });
            window.addEventListener('keyup', function (e) {
                var r = CODES[e.code];
                if (r) { var i = tasten.indexOf(r); if (i >= 0) { tasten.splice(i, 1); } }
                if (e.code === 'Backspace' || e.code === 'KeyZ') { rueck = false; }
            });
            window.addEventListener('blur', function () { tasten = []; kreuz = 0; finger = null; });
            // touch / mouse on the field: walk towards the finger
            function pos(e) { var t = e.touches ? e.touches[0] : e; return { x: t.clientX, y: t.clientY }; }
            function runter(e) {
                if (!BK.steuer.aktiv) { return; }
                e.preventDefault();
                BK.klang.entsperren();
                finger = pos(e); finger.id = e.touches ? e.touches[0].identifier : 'maus';
                var r = BK.steuer.zumFinger(); if (r) { puffer = r; }
                BK.steuer.mitFinger++;
                BK.melde('eingabe');
            }
            function zieh(e) {
                if (!finger) { return; }
                e.preventDefault();
                if (e.touches) {
                    for (var i = 0; i < e.touches.length; i++) { if (e.touches[i].identifier === finger.id) { finger.x = e.touches[i].clientX; finger.y = e.touches[i].clientY; } }
                } else { var p = pos(e); finger.x = p.x; finger.y = p.y; }
            }
            function hoch(e) {
                if (!finger) { return; }
                if (e.touches) { for (var i = 0; i < e.touches.length; i++) { if (e.touches[i].identifier === finger.id) { return; } } }
                finger = null;
            }
            spielfeld.addEventListener('touchstart', runter, { passive: false });
            spielfeld.addEventListener('touchmove', zieh, { passive: false });
            spielfeld.addEventListener('touchend', hoch); spielfeld.addEventListener('touchcancel', hoch);
            spielfeld.addEventListener('mousedown', runter);
            window.addEventListener('mousemove', zieh); window.addEventListener('mouseup', hoch);
            // on-screen cross
            if (kreuzEl) {
                var knoepfe = kreuzEl.querySelectorAll('[data-r]');
                for (var i = 0; i < knoepfe.length; i++) {
                    (function (k) {
                        var r = +k.getAttribute('data-r');
                        function an(e) { e.preventDefault(); e.stopPropagation(); BK.klang.entsperren(); kreuz = r; puffer = r; BK.steuer.mitKreuz++; k.classList.add('an'); BK.melde('eingabe'); }
                        function aus(e) { e.preventDefault(); if (kreuz === r) { kreuz = 0; } k.classList.remove('an'); }
                        k.addEventListener('touchstart', an, { passive: false }); k.addEventListener('touchend', aus); k.addEventListener('touchcancel', aus);
                        k.addEventListener('mousedown', an); k.addEventListener('mouseup', aus); k.addEventListener('mouseleave', aus);
                    })(knoepfe[i]);
                }
                // slide the finger across the cross
                kreuzEl.addEventListener('touchmove', function (e) {
                    e.preventDefault();
                    var t = e.touches[0], el = document.elementFromPoint(t.clientX, t.clientY);
                    var r = el && el.getAttribute && el.getAttribute('data-r');
                    for (var j = 0; j < knoepfe.length; j++) { knoepfe[j].classList.toggle('an', knoepfe[j] === el); }
                    if (r) { kreuz = +r; puffer = kreuz; }
                }, { passive: false });
            }
        },
        // direction from the figure to the finger: through open tunnels along the shortest way; into earth straight on,
        // and if that side is blocked, along the other axis (so the figure does not get stuck at corners)
        zumFinger: function () {
            if (!finger || !BK.lauf || !BK.lauf.spiel) { return 0; }
            var s = BK.lauf.spiel, T = BK.T, px = s.p.x, py = s.p.y, z = BK.grafik.vomSchirm(finger.x, finger.y);
            var dx = z.x - px - 0.5, dy = z.y - py - 0.5, zx = Math.floor(z.x), zy = Math.floor(z.y);
            if (Math.abs(dx) < 0.55 && Math.abs(dy) < 0.55) { return 0; }
            function offenFeld(c) { return c === T.LEER || c === T.KRISTALL || c === T.SCHATZ || c === T.FREUND || (c >= T.HERZ && c <= T.LATERNE) || (c >= T.SCHL_R && c <= T.SCHL_G); }
            if (offenFeld(s.zelle(zx, zy)) || (s.zelle(zx, zy) === T.AUSGANG && s.offen)) {
                var n = s.g.length, von = new Int16Array(n), start = s.idx(px, py), ziel = s.idx(zx, zy), q = [start], k;
                for (k = 0; k < n; k++) { von[k] = -1; }
                von[start] = 0;
                for (k = 0; k < q.length && von[ziel] < 0 && k < 900; k++) {
                    var ix = q[k] % s.w, iy = Math.floor(q[k] / s.w);
                    for (var r = 1; r <= 4; r++) {
                        var nx = ix + BK.DX[r], ny = iy + BK.DY[r], j = s.idx(nx, ny);
                        if (von[j] >= 0 || !(offenFeld(s.zelle(nx, ny)) || j === ziel)) { continue; }
                        von[j] = q[k] === start ? r : von[q[k]]; q.push(j);
                    }
                }
                if (von[ziel] > 0) { return von[ziel]; }
            }
            var a = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 2 : 4) : (dy > 0 ? 3 : 1), b = Math.abs(dx) > Math.abs(dy) ? (dy > 0 ? 3 : 1) : (dx > 0 ? 2 : 4);
            function geht(r) {
                var c = s.zelle(px + BK.DX[r], py + BK.DY[r]), hinter = s.zelle(px + 2 * BK.DX[r], py + 2 * BK.DY[r]);
                if (c === T.ERDE || offenFeld(c) || c === T.TELE) { return true; }
                if (c === T.STEIN || c === T.TNT) { return (r === 2 || r === 4) && hinter === T.LEER; }
                if (c === T.BALLON) { return hinter === T.LEER; }
                if (c === T.MAUER) { return s.p.bohrer > 0; }
                if (c === T.AUSGANG) { return s.offen; }
                if (c >= T.TUER_R && c <= T.TUER_G) { return s.p.schluessel[['r', 'u', 'y'][c - T.TUER_R]]; }
                return false;
            }
            if (geht(a)) { return a; }
            if (Math.min(Math.abs(dx), Math.abs(dy)) >= 0.55 && geht(b)) { return b; }
            return a;
        },
        finger: function () { return finger; },
        // direction for this tick: held key / cross / finger, or one buffered short press
        nimm: function () {
            var r = tasten.length ? tasten[tasten.length - 1] : (kreuz || BK.steuer.zumFinger());
            if (!r && puffer) { r = puffer; }
            puffer = 0;
            return r;
        },
        gedrueckt: function () { return !!(tasten.length || kreuz || finger || puffer); },
        bombe: function () { var b = bombe; bombe = false; return b; },
        bombeDruecken: function () { bombe = true; },
        rueck: function () { return rueck; },
        setzeRueck: function (an) { rueck = an; },
        loslassen: function () { tasten = []; kreuz = 0; finger = null; puffer = 0; bombe = false; rueck = false; }
    };
})();
