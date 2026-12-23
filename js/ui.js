/* BuddelKING - ui.js: screens, the overlay window, toasts, and small picture helpers for menus. */
(function () {
    var aktuell = null;
    BK.ui = {
        zeige: function (id) {
            var s = document.querySelectorAll('.schirm');
            for (var i = 0; i < s.length; i++) { s[i].hidden = s[i].id !== id; }
            aktuell = id;
            BK.ui.muenzen();
            BK.melde('schirm', id);
        },
        aktuell: function () { return aktuell; },
        muenzen: function (hops) {
            var l = document.querySelectorAll('.muenzen-zahl');
            for (var i = 0; i < l.length; i++) {
                l[i].textContent = BK.stand.muenzen;
                if (hops) { l[i].classList.remove('hops'); void l[i].offsetWidth; l[i].classList.add('hops'); }
            }
        },
        // overlay window. inhalt = element or html string; returns the window element
        fenster: function (inhalt, klasse) {
            var f = BK.$('fenster');
            f.className = 'fenster ' + (klasse || '');
            f.innerHTML = '';
            if (typeof inhalt === 'string') { f.innerHTML = inhalt; } else { f.appendChild(inhalt); }
            BK.$('schicht').hidden = false;
            return f;
        },
        zu: function () { BK.$('schicht').hidden = true; BK.$('fenster').innerHTML = ''; },
        offen: function () { return !BK.$('schicht').hidden; },
        toast: function (text, teil) {
            var t = BK.$('toast');
            t.innerHTML = '';
            if (teil) { t.appendChild(BK.ui.teilBild(teil, 96)); }
            t.appendChild(BK.el('span', '', text));
            t.hidden = false;
            clearTimeout(BK.ui.toastZeit);
            BK.ui.toastZeit = setTimeout(function () { t.hidden = true; }, 2600);
        },
        knopf: function (text, farbe, klick, klasse) {
            var b = BK.el('button', 'knopf ' + (farbe || 'gelb') + ' ' + (klasse || ''));
            b.type = 'button';
            b.innerHTML = text;
            b.addEventListener('click', function (e) { BK.klang.sfx('klick'); klick(e); });
            return b;
        },
        // a canvas (CSS size px) with the figure in the given look
        figurBild: function (look, px, an) {
            var k = document.createElement('canvas'), d = Math.min(2, window.devicePixelRatio || 1);
            k.width = k.height = Math.round(px * d);
            BK.figur.male(k.getContext('2d'), k.width * 0.05, k.height * 0.02, k.width * 0.9, look, an || { t: 0.3, blick: 1 });
            return k;
        },
        // picture of a part: the figure wearing it (or the pet / colour swatch / trail sample)
        teilBild: function (teil, px) {
            var k = document.createElement('canvas'), d = Math.min(2, window.devicePixelRatio || 1);
            k.width = k.height = Math.round(px * d);
            BK.ui.maleTeil(k.getContext('2d'), teil, k.width, 0.4);
            return k;
        },
        maleTeil: function (c, teil, w, t) {
            c.clearRect(0, 0, w, w);
            var look = {}, k;
            for (k in BK.stand.figur) { look[k] = BK.stand.figur[k]; }
            var slot = teil.slot;
            if (slot === 'begleiter') {
                if (teil.id === 'keiner') { BK.ui.maleOhne(c, w); return; }
                BK.figur.maleBegleiter(c, w * 0.05, w * 0.02, w * 0.9, teil.id, { t: t, blick: 1 });
                return;
            }
            if (slot === 'spur') {
                if (!teil.teilchen) { BK.ui.maleOhne(c, w); return; }
                BK.ui.maleSpur(c, teil, w, t);
                return;
            }
            look[slot] = teil.id;
            if (slot === 'koerper' || slot === 'farbe') { look.hut = 'keiner'; look.outfit = 'keins'; }      // show the animal itself
            if (slot === 'koerper' && BK.typFarbe && BK.typFarbe(teil.id)) { look.farbe = BK.typFarbe(teil.id); }
            var an = { t: t, blick: 1 };
            if (slot === 'jubel') { an.jubel = 0.18; }
            if (slot === 'hut' || slot === 'augen') {      // zoom on the head
                BK.figur.male(c, -w * 0.17, w * 0.13, w * 1.35, look, an);
            } else if (slot === 'outfit') {      // zoom on the body
                BK.figur.male(c, -w * 0.22, -w * 0.42, w * 1.44, look, an);
            } else if (slot === 'werkzeug') {
                BK.figur.male(c, -w * 0.12, -w * 0.06, w * 1.2, look, { t: t, blick: 1, grab: 0.25 });
            } else {
                BK.figur.male(c, w * 0.02, w * 0.0, w * 0.96, look, an);
            }
        },
        maleOhne: function (c, w) {
            c.strokeStyle = '#c5b6f0'; c.lineWidth = w * 0.06; c.lineCap = 'round';
            BK.m.kreis(c, w / 2, w / 2, w * 0.28); c.stroke();
            c.beginPath(); c.moveTo(w * 0.31, w * 0.69); c.lineTo(w * 0.69, w * 0.31); c.stroke();
        },
        // trail sample: run its emitter a few times and draw the particles
        maleSpur: function (c, teil, w, t) {
            var alt = BK.fx.liste.slice();
            BK.fx.leeren();
            for (var i = 0; i < 7; i++) {
                teil.teilchen(BK.fx, 0.25 + i * 0.1, 0.72 - i * 0.02, { t: t + i * 0.1, blick: 1 });
                BK.fx.schritt(0.06);
            }
            c.save();
            BK.fx.male(c, w);
            c.restore();
            BK.fx.leeren();
            for (i = 0; i < alt.length; i++) { BK.fx.liste.push(alt[i]); }
        },
        kraftBild: function (art, px) {
            var k = document.createElement('canvas'), d = Math.min(2, window.devicePixelRatio || 1);
            k.width = k.height = Math.round(px * d);
            var c = k.getContext('2d');
            BK.maler.kraft(c, k.width, art, 0.3);
            return k;
        },
        kristallBild: function (thema, px) {
            var k = document.createElement('canvas'), d = Math.min(2, window.devicePixelRatio || 1);
            k.width = k.height = Math.round(px * d);
            BK.maleMit(thema, 'kristall')(k.getContext('2d'), k.width, thema.farben, 0);
            return k;
        }
    };
    // the close/back buttons of every screen
    document.addEventListener('click', function (e) {
        var z = e.target.closest && e.target.closest('[data-zu]');
        if (z) { BK.klang.sfx('klick'); BK.oeffne(z.getAttribute('data-zu')); }
    });
})();
