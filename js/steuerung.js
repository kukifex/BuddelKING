/* BuddelKING - steuerung.js: input. Keyboard (arrows / WASD, space = bomb), the on-screen cross,
   and "walk towards the finger": touch and hold anywhere on the playing field. */
(function () {
    var tasten = [], kreuz = 0, finger = null, puffer = 0, bombe = false, rueck = false;
    var feld = null;
    var CODES = { ArrowUp: 1, KeyW: 1, ArrowRight: 2, KeyD: 2, ArrowDown: 3, KeyS: 3, ArrowLeft: 4, KeyA: 4 };

    BK.steuer = {
        aktiv: false,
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
                        function an(e) { e.preventDefault(); e.stopPropagation(); BK.klang.entsperren(); kreuz = r; puffer = r; k.classList.add('an'); BK.melde('eingabe'); }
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
        // direction from the figure to the finger (dominant axis)
        zumFinger: function () {
            if (!finger || !BK.spielerSchirm) { return 0; }
            var p = BK.spielerSchirm(), s = BK.grafik.zelle();
            var dx = (finger.x - p.x) / s, dy = (finger.y - p.y) / s;
            if (Math.abs(dx) < 0.55 && Math.abs(dy) < 0.55) { return 0; }
            if (Math.abs(dx) > Math.abs(dy)) { return dx > 0 ? 2 : 4; }
            return dy > 0 ? 3 : 1;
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
