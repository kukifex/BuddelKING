/* BuddelKING - selbsttest.js: scripted check of the whole app (index.html?selbsttest=1&test=1&bericht=1).
   Loaded by app.js only with ?selbsttest. Posts a JSON report to /_bericht (tools\Test-Seite.ps1). */
(function () {
    var B = { fertig: false, ok: [], fehler: [], zahlen: {} };
    function ok(t) { B.ok.push(t); }
    function fehler(t) { B.fehler.push(t); }
    function pruef(bed, t) { if (bed) { ok(t); } else { fehler(t); } }
    function versuch(name, f) { try { f(); } catch (e) { fehler(name + ': ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' | ')); } }
    window.addEventListener('error', function (e) { fehler('Skriptfehler: ' + e.message + ' @ ' + (e.filename || '').split('/').pop() + ':' + e.lineno); });

    function warte(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
    function ladeSkript(src) { return new Promise(function (r, x) { var s = document.createElement('script'); s.src = src; s.onload = r; s.onerror = x; document.body.appendChild(s); }); }

    async function lauf() {
        // ---- content counts
        B.zahlen.welten = BK.welten.length;
        pruef(BK.welten.length === 10, '10 Welten');
        var ids = {};
        BK.welten.forEach(function (w) {
            pruef(w.level.length === 10, w.id + ': 10 Level (' + w.level.length + ')');
            pruef(!!BK.themen[w.thema], w.id + ': Thema ' + w.thema + ' vorhanden');
            w.level.forEach(function (l, i) { versuch(w.id + '-' + (i + 1) + ' bauen', function () { BK.Spiel(l); }); });
        });
        BK.SLOTS.forEach(function (slot) {
            var l = BK.teile[slot] || [];
            B.zahlen[slot] = l.length;
            l.forEach(function (t) {
                var k = slot + ':' + t.id;
                if (ids[k]) { fehler('doppelte id ' + k); }
                ids[k] = true;
                if (!t.n) { fehler(k + ' ohne Namen'); }
                if (!t.start && !t.preis && !t.quelle && !t.geschenk) { fehler(k + ' nicht freischaltbar'); }
                if (t.quelle && t.quelle.indexOf('welt:') === 0 && !BK.welten.some(function (w) { return 'welt:' + w.id === t.quelle; })) { fehler(k + ' Welt unbekannt: ' + t.quelle); }
                if (t.quelle && t.quelle.indexOf('pokal:') === 0 && !BK.POKALE.some(function (p) { return 'pokal:' + p.id === t.quelle; })) { fehler(k + ' Pokal unbekannt: ' + t.quelle); }
            });
        });
        BK.POKALE.forEach(function (p) { pruef(BK.pokalLohn(p.id).length > 0, 'Pokal ' + p.id + ' hat Lohn'); });
        BK.welten.forEach(function (w) {
            var n = 0; BK.SLOTS.forEach(function (s) { (BK.teile[s] || []).forEach(function (t) { if (t.quelle === 'welt:' + w.id) { n++; } }); });
            pruef(n > 0, 'Welt ' + w.id + ' hat Belohnung (' + n + ')');
        });
        B.zahlen.geschenkPool = BK.geschenkPool().length;

        // ---- every part draws without error, on several bodies
        var k = document.createElement('canvas'); k.width = k.height = 128;
        var c = k.getContext('2d'), koerper = (BK.teile.koerper || []).map(function (t) { return t.id; });
        BK.SLOTS.forEach(function (slot) {
            (BK.teile[slot] || []).forEach(function (t) {
                versuch('Teil ' + slot + ':' + t.id, function () {
                    for (var i = 0; i < koerper.length; i += Math.max(1, Math.floor(koerper.length / 5))) {
                        var look = {}; for (var q in BK.stand.figur) { look[q] = BK.stand.figur[q]; }
                        look.koerper = koerper[i]; look[slot] = t.id;
                        BK.figur.male(c, 0, 0, 128, look, { t: 0.5, lauf: 1, grab: 0.3, jubel: 0.3, aua: 0.2, blick: -1 });
                    }
                    BK.ui.maleTeil(c, t, 128, 0.4);
                });
            });
        });
        ok('alle Teile gezeichnet');

        // ---- every theme: demo level with all tiles + world card scene
        var DEMO = BK.DEMO;
        for (var th in BK.themen) {
            await (async function (id) {
                versuch('Thema ' + id, function () {
                    BK.welten.push({ id: 'demo-' + id, nr: 99, name: 'Demo', thema: id, level: [{ name: 'Demo', brauche: 2, karte: DEMO }] });
                    BK.spielStart(BK.welten.length - 1, 0, null);
                    BK.testZuege('RRRRRDDLL');
                    for (var f = 0; f < 5; f++) { BK.grafik.male(0.05, f / 5); }
                    var sk = document.createElement('canvas'); sk.width = 400; sk.height = 300;
                    BK.themen[id].szene(sk.getContext('2d'), 400, 300);
                    BK.welten.pop();
                });
                BK.ui.zu();
                await warte(20);
            })(th);
        }
        ok('alle Themen gezeichnet');

        // ---- every level renders (first frames)
        for (var wi = 0; wi < BK.welten.length; wi++) {
            for (var li = 0; li < BK.welten[wi].level.length; li++) {
                versuch('Level ' + BK.welten[wi].id + '-' + (li + 1) + ' zeichnen', function () {
                    BK.spielStart(wi, li, null);
                    BK.grafik.male(0.05, 0.5); BK.grafik.male(0.05, 1);
                });
            }
            await warte(5);
        }
        ok('alle Level gezeichnet');

        // ---- a full round: solve garten-1, result, gift, wardrobe
        BK.nurLoeser = true;
        await ladeSkript('js/pruefen.js');
        var lv = BK.welten[0].level[0], los = BK.loese(lv, 'alle');
        pruef(los.geloest, 'garten-1 lösbar (' + los.zuege + ' Züge)');
        var muenzenVor = BK.stand.muenzen;
        BK.spielStart(0, 0, null);
        BK.testZuege(los.weg);
        await warte(6000);
        pruef(!BK.$('schicht').hidden, 'Ergebnisfenster offen');
        pruef(BK.stand.level['garten-1'] && BK.stand.level['garten-1'].fertig, 'garten-1 gespeichert als geschafft');
        pruef(BK.stand.level['garten-1'] && BK.stand.level['garten-1'].sterne.every(Boolean), 'drei Sterne');
        pruef(BK.stand.muenzen > muenzenVor, 'Münzen bekommen (' + (BK.stand.muenzen - muenzenVor) + ')');
        pruef(BK.levelFrei(0, 1), 'Level 2 frei');
        var gk = Array.prototype.filter.call(document.querySelectorAll('#fenster button'), function (b) { return b.textContent.indexOf('Geschenk') >= 0; })[0];
        pruef(!!gk, 'Geschenk-Knopf da');
        if (gk) {
            gk.click(); await warte(200);
            var box = document.querySelector('.geschenk-box');
            pruef(!!box, 'Geschenk-Box da');
            if (box) { box.click(); await warte(200); }
            pruef(BK.stand.zahl.geschenke === 1, 'Geschenk geöffnet');
        }
        BK.ui.zu();
        // rewind: snapshot round trip
        versuch('Zurückspulen', function () {
            var s = BK.Spiel(BK.welten[0].level[1]);
            var k0 = s.kopie();
            s.schritt({ r: 2 }); s.schritt({ r: 3 }); s.schritt({ r: 3 });
            s.zurueck(k0);
            pruef(s.p.x === k0.p.x && s.p.y === k0.p.y && s.tick === k0.tick, 'Zurückspulen stellt den Stand wieder her');
        });
        // wardrobe
        BK.stand.muenzen = 500;
        BK.werkstatt();
        await warte(300);
        BK.SLOTS.forEach(function (slot) {
            var r = Array.prototype.filter.call(document.querySelectorAll('.reiter'), function (b) { return b.textContent.indexOf(BK.SLOT_NAME[slot]) >= 0; })[0];
            if (r) { r.click(); }
        });
        pruef(document.querySelectorAll('.teil').length > 0, 'Kleiderschrank zeigt Teile');
        var kaufbar = null;
        BK.SLOTS.forEach(function (slot) { (BK.teile[slot] || []).forEach(function (t) { if (!kaufbar && t.preis && t.preis <= 500 && !BK.besitzt(slot, t.id)) { kaufbar = t; } }); });
        if (kaufbar) {
            var m0 = BK.stand.muenzen;
            BK.stand.muenzen -= kaufbar.preis; BK.gib(kaufbar.slot, kaufbar.id); BK.anziehen(kaufbar);
            pruef(BK.besitzt(kaufbar.slot, kaufbar.id) && BK.stand.figur[kaufbar.slot] === kaufbar.id && BK.stand.muenzen === m0 - kaufbar.preis, 'Kaufen und Anziehen');
        }
        BK.$('w-ei').click(); await warte(200);
        var ei = document.querySelector('.geschenk-box'); if (ei) { ei.click(); await warte(100); }
        pruef(BK.stand.zahl.geschenke === 2, 'Überraschungs-Ei geöffnet');
        BK.ui.zu();
        BK.pokaleSchirm();
        pruef(document.querySelectorAll('.pokal').length === BK.POKALE.length, 'Pokale angezeigt');
        BK.menue.welten(); await warte(100);
        pruef(document.querySelectorAll('.welt-karte').length === BK.welten.length, 'Weltkarten angezeigt');
        BK.menue.levels(0); await warte(100);
        pruef(document.querySelectorAll('.lv-knoten').length === BK.welten[0].level.length, 'Levelpfad angezeigt');
        BK.menue.levelStart(0, 1); await warte(100);
        pruef(!!document.querySelector('.level-start'), 'Level-Start-Fenster');
        BK.ui.zu();
        BK.menue.titel();

        B.fertig = true;
        B.ergebnis = B.fehler.length ? 'FEHLER' : 'GRÜN';
        if (BK.url.bericht) { var x = new XMLHttpRequest(); x.open('POST', '/_bericht'); x.setRequestHeader('Content-Type', 'application/json'); x.send(JSON.stringify(B)); }
        window.SELBSTTEST = B;
    }
    setTimeout(function () { lauf().catch(function (e) { fehler('Abbruch: ' + e.message); B.fertig = true; if (BK.url.bericht) { var x = new XMLHttpRequest(); x.open('POST', '/_bericht'); x.send(JSON.stringify(B)); } }); }, 300);
})();
