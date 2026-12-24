/* BuddelKING - werkstatt.js: the wardrobe (choose and buy parts, dice, surprise egg) and the trophy screen. */
(function () {
    var reiter = BK.url.reiter || 'koerper', vorschau = { an: false, t: 0, jubel: null, jubelBis: 0 };
    BK.EI_PREIS = 40;

    BK.anziehen = function (teil) {
        if (teil.slot === 'koerper' && BK.typFarbe(teil.id)) { BK.stand.figur.farbe = BK.typFarbe(teil.id); }
        BK.stand.figur[teil.slot] = teil.id;
        BK.speichern();
    };

    var nachher = 'titel';
    BK.werkstatt = function (ziel) {
        nachher = ziel || 'titel';
        BK.$('w-fertig').hidden = !ziel;
        BK.ui.zeige('werkstatt');
        baueReiter();
        baueRaster();
        if (!vorschau.an) { vorschau.an = true; requestAnimationFrame(maleVorschau); }
    };
    function baueReiter() {
        var box = BK.$('w-reiter'); box.innerHTML = '';
        BK.SLOTS.forEach(function (slot) {
            var b = BK.el('button', 'reiter' + (slot === reiter ? ' an' : '')); b.type = 'button';
            var liste = BK.teile[slot] || [];
            var akt = BK.findeTeil(slot, BK.stand.figur[slot]) || liste[0];
            if (akt) { b.appendChild(BK.ui.teilBild(akt, 44)); }
            b.appendChild(BK.el('span', '', BK.SLOT_NAME[slot]));
            if (liste.some(function (t) { return BK.stand.neu[slot + ':' + t.id]; })) { b.appendChild(BK.el('i')); }
            b.addEventListener('click', function () { BK.klang.sfx('klick'); reiter = slot; baueReiter(); baueRaster(); });
            box.appendChild(b);
        });
    }
    function wieFrei(t) {
        if (t.start) { return ''; }
        if (t.preis) { return 'preis'; }
        if (t.quelle === 'geschenk' || t.geschenk) { return '🎁'; }
        if (t.quelle && t.quelle.indexOf('welt:') === 0) {
            var w = BK.welten.filter(function (x) { return 'welt:' + x.id === t.quelle; })[0];
            return w ? '🌍 ' + w.nr : '🌍';
        }
        if (t.quelle && t.quelle.indexOf('pokal:') === 0) { return '🏆'; }
        return '🔒';
    }
    function baueRaster() {
        var box = BK.$('w-raster'); box.innerHTML = '';
        var liste = (BK.teile[reiter] || []).slice();
        // owned first, then by price
        liste.sort(function (a, b) {
            var ha = BK.besitzt(reiter, a.id) ? 0 : 1, hb = BK.besitzt(reiter, b.id) ? 0 : 1;
            if (ha !== hb) { return ha - hb; }
            var pa = a.start ? (a.teilchen || a.male || a.bewegung || a.haupt ? 1 : 0) : (a.preis || 9999), pb = b.start ? (b.teilchen || b.male || b.bewegung || b.haupt ? 1 : 0) : (b.preis || 9999);
            return pa - pb;
        });
        liste.forEach(function (t) {
            var hat = BK.besitzt(reiter, t.id), an = BK.stand.figur[reiter] === t.id;
            var b = BK.el('button', 'teil' + (an ? ' an' : '') + (hat ? '' : ' zu')); b.type = 'button';
            var bild = BK.ui.teilBild(t, 120);
            b.appendChild(bild);
            b.appendChild(BK.el('span', 'tn', t.n));
            if (!hat) {
                var wf = wieFrei(t);
                var sch = BK.el('span', 'schild' + (wf === 'preis' ? ' kauf' : ''));
                if (wf === 'preis') { sch.appendChild(BK.el('span', 'muenze-ico')); sch.appendChild(document.createTextNode(t.preis)); }
                else { sch.textContent = wf; }
                b.appendChild(sch);
            }
            if (BK.stand.neu[reiter + ':' + t.id]) { b.appendChild(BK.el('span', 'neu-mark', 'NEU')); }
            b.addEventListener('click', function () { waehle(t); });
            box.appendChild(b);
        });
        // drop the NEW marks of this tab once seen
        setTimeout(function () {
            var w = false;
            liste.forEach(function (t) { if (BK.stand.neu[reiter + ':' + t.id]) { delete BK.stand.neu[reiter + ':' + t.id]; w = true; } });
            if (w) { BK.speichern(); }
        }, 1500);
    }
    function waehle(t) {
        if (BK.besitzt(t.slot, t.id)) {
            BK.klang.sfx('auf');
            BK.anziehen(t);
            vorschau.jubelBis = vorschau.t + 1.2;
            baueReiter(); baueRaster();
            return;
        }
        if (t.preis) {
            var f = BK.el('div');
            f.appendChild(BK.el('h2', '', t.n));
            var bild = BK.ui.teilBild(t, 200); bild.style.width = '200px'; f.appendChild(bild);
            var genug = BK.stand.muenzen >= t.preis;
            var p = BK.el('p'); p.appendChild(BK.el('span', 'muenze-ico')); p.appendChild(document.createTextNode(' ' + t.preis + (genug ? '' : '  –  noch ' + (t.preis - BK.stand.muenzen) + ' fehlen')));
            f.appendChild(p);
            var r = BK.el('div', 'reihe');
            r.appendChild(BK.ui.knopf('✕', 'grau', function () { BK.ui.zu(); }, 'rund'));
            if (genug) {
                r.appendChild(BK.ui.knopf('Kaufen!', 'gruen', function () {
                    BK.stand.muenzen -= t.preis; BK.stand.zahl.gekauft++; if (window.NUTZUNG) { NUTZUNG.ereignis('teil', t.slot + ':' + t.id, 'gekauft', BK.SLOT_NAME[t.slot] + ': ' + t.n); }
                    BK.gib(t.slot, t.id); delete BK.stand.neu[t.slot + ':' + t.id];
                    BK.anziehen(t);
                    BK.klang.sfx('kaufen');
                    BK.ui.zu(); BK.ui.muenzen(true);
                    var neu = BK.pokaleCheck();
                    neu.forEach(function (pk) { BK.ui.toast('Pokal: ' + pk.n + ' ' + pk.ico); });
                    vorschau.jubelBis = vorschau.t + 1.5;
                    baueReiter(); baueRaster();
                }, 'gross'));
            }
            f.appendChild(r);
            BK.ui.fenster(f);
            return;
        }
        BK.klang.sfx('zu');
        var wf = wieFrei(t), text = 'Gibt es in Geschenken!';
        if (wf.indexOf('🌍') === 0) { text = 'Belohnung für alle Level von Welt ' + wf.replace('🌍 ', '') + '!'; }
        if (wf === '🏆') {
            var pk = BK.POKALE.filter(function (p) { return t.quelle === 'pokal:' + p.id; })[0];
            text = pk ? 'Pokal „' + pk.n + '“: ' + pk.wie : 'Belohnung für einen Pokal!';
        }
        BK.ui.toast(text, t);
    }
    function maleVorschau(jetzt) {
        if (BK.ui.aktuell() !== 'werkstatt') { vorschau.an = false; return; }
        requestAnimationFrame(maleVorschau);
        var k = BK.$('w-vorschau'), d = Math.min(2, window.devicePixelRatio || 1);
        var w = k.clientWidth, h = k.clientHeight;
        if (k.width !== Math.round(w * d) || k.height !== Math.round(h * d)) { k.width = Math.round(w * d); k.height = Math.round(h * d); }
        var dt = vorschau.letzt ? Math.min(0.05, (jetzt - vorschau.letzt) / 1000) : 0.016; vorschau.letzt = jetzt;
        vorschau.t += dt;
        var c = k.getContext('2d');
        c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, k.width, k.height);
        var s = Math.min(k.width * 0.72, k.height * 0.9);
        // podium
        c.fillStyle = 'rgba(255,255,255,0.18)'; BK.m.ellipse(c, k.width / 2, k.height * 0.9, s * 0.42, s * 0.08, 0); c.fill();
        c.fillStyle = 'rgba(255,255,255,0.25)'; BK.m.ellipse(c, k.width / 2, k.height * 0.9, s * 0.3, s * 0.05, 0); c.fill();
        var jub = vorschau.t < vorschau.jubelBis ? (vorschau.t * 0.9) % 1 : null;
        var x = k.width / 2 - s * 0.6, y = k.height * 0.9 - s * 0.96;
        var look = BK.stand.figur;
        if (look.begleiter && look.begleiter !== 'keiner') {
            BK.figur.maleBegleiter(c, x - s * 0.18, k.height * 0.9 - s * 0.45, s * 0.45, look.begleiter, { t: vorschau.t, blick: 1 });
        }
        BK.figur.male(c, x + s * 0.06, y, s, look, { t: vorschau.t, blick: 1, jubel: jub, blinzel: (vorschau.t % 3.2) < 0.12 ? 1 : 0 });
        var spur = BK.findeTeil('spur', look.spur);
        if (spur && spur.teilchen && Math.random() < dt * 8) {
            spur.teilchen(BK.fx, BK.zz(0.3, 0.7), 0.9, { t: vorschau.t, blick: 1 });
        }
        BK.fx.schritt(dt);
        c.save(); c.translate(x, y); BK.fx.male(c, s); c.restore();
    }
    BK.$('w-fertig').addEventListener('click', function () { BK.klang.sfx('auf'); BK.oeffne(nachher); });
    BK.$('w-vorschau').addEventListener('click', function () { vorschau.jubelBis = vorschau.t + 1.3; BK.klang.sfx('auf'); });
    BK.$('w-zufall').addEventListener('click', function () {
        BK.klang.sfx('wusch');
        BK.SLOTS.forEach(function (slot) {
            var l = (BK.teile[slot] || []).filter(function (t) { return BK.besitzt(slot, t.id); });
            if (l.length) { BK.stand.figur[slot] = BK.wahl(l).id; }
        });
        BK.speichern(); vorschau.jubelBis = vorschau.t + 1;
        baueReiter(); baueRaster();
    });
    BK.$('w-ei').addEventListener('click', function () {
        if (BK.stand.muenzen < BK.EI_PREIS) { BK.klang.sfx('zu'); BK.ui.toast('Noch ' + (BK.EI_PREIS - BK.stand.muenzen) + ' Münzen sammeln!'); return; }
        var g = BK.zufallsGeschenk();
        if (!g) { BK.ui.toast('Du hast schon alle Geschenke!'); return; }
        BK.stand.muenzen -= BK.EI_PREIS; BK.speichern(); BK.ui.muenzen(true);
        BK.geschenkZeigen(g, function () { baueReiter(); baueRaster(); });
    });

    // gifts that were won but not opened yet: shown as a badge on the menus
    BK.geschenkeOeffnen = function (nachher) {
        var k = BK.stand.geschenke[0]; if (!k) { if (nachher) { nachher(); } return; }
        var t = BK.findeTeil(k.split(':')[0], k.split(':')[1]);
        if (!t) { BK.stand.geschenke.shift(); BK.geschenkeOeffnen(nachher); return; }
        BK.geschenkZeigen(t, function () { BK.geschenkeOeffnen(nachher); });
    };
    // gift reveal (used by the wardrobe egg and after levels)
    BK.geschenkZeigen = function (teil, weiter) {
        var f = BK.el('div');
        f.appendChild(BK.el('h2', '', 'Geschenk!'));
        var box = BK.el('div', 'geschenk-box', '🎁');
        f.appendChild(box);
        f.appendChild(BK.el('p', '', 'Tippe drauf!'));
        BK.ui.fenster(f);
        BK.klang.sfx('auf');
        box.addEventListener('click', function () {
            BK.klang.sfx('geschenk');
            BK.gib(teil.slot, teil.id);
            var gi = BK.stand.geschenke.indexOf(teil.slot + ':' + teil.id); if (gi >= 0) { BK.stand.geschenke.splice(gi, 1); }
            BK.stand.zahl.geschenke++;
            if (window.NUTZUNG) { NUTZUNG.ereignis('teil', teil.slot + ':' + teil.id, 'geschenkt', BK.SLOT_NAME[teil.slot] + ': ' + teil.n); }
            BK.pokaleCheck().forEach(function (pk) { BK.ui.toast('Pokal: ' + pk.n + ' ' + pk.ico); });
            BK.speichern();
            f.innerHTML = '';
            var h = BK.el('div', 'geschenk-teil'); h.style.position = 'relative';
            h.appendChild(BK.el('div', 'strahlen'));
            h.appendChild(BK.ui.teilBild(teil, 240));
            f.appendChild(BK.el('h2', '', teil.n));
            f.appendChild(h);
            f.appendChild(BK.el('p', '', 'Neu: ' + BK.SLOT_NAME[teil.slot]));
            var r = BK.el('div', 'reihe');
            r.appendChild(BK.ui.knopf('Anziehen!', 'pink', function () { BK.anziehen(teil); delete BK.stand.neu[teil.slot + ':' + teil.id]; BK.ui.zu(); if (weiter) { weiter(true); } }, 'mittel'));
            r.appendChild(BK.ui.knopf('Weiter ▶', 'gruen', function () { BK.ui.zu(); if (weiter) { weiter(false); } }, 'mittel'));
            f.appendChild(r);
        });
    };

    // ---------------------------------------------------------------- trophies screen
    BK.pokaleSchirm = function () {
        BK.ui.zeige('pokale');
        var box = BK.$('pokale-raster'); box.innerHTML = '';
        var n = 0;
        BK.POKALE.forEach(function (p) {
            var fertig = !!BK.stand.pokale[p.id]; if (fertig) { n++; }
            var el = BK.el('div', 'pokal' + (fertig ? ' fertig' : ' zu'));
            el.appendChild(BK.el('div', 'p-ico', p.ico));
            var tx = BK.el('div', 'p-text');
            tx.appendChild(BK.el('div', 'p-name', p.n));
            tx.appendChild(BK.el('div', 'p-wie', p.wie));
            var bal = BK.el('div', 'p-balken'), i = BK.el('i');
            i.style.width = Math.min(100, p.wert() / p.ziel * 100) + '%';
            bal.appendChild(i); tx.appendChild(bal);
            el.appendChild(tx);
            var lohn = BK.pokalLohn(p.id)[0];
            if (lohn) { var lb = BK.el('div', 'p-lohn'); lb.appendChild(BK.ui.teilBild(lohn, 64)); el.appendChild(lb); }
            box.appendChild(el);
        });
        BK.$('pokale-zahl').textContent = n + '/' + BK.POKALE.length;
    };
})();
