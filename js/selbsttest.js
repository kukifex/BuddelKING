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
        await ladeSkript('js/loeser.js');
        var lv = BK.welten[0].level[0], los = BK.loese(lv, 'alle');
        pruef(los.geloest, 'garten-1 lösbar (' + los.zuege + ' Züge)');
        var muenzenVor = BK.stand.muenzen;
        BK.spielStart(0, 0, null);
        BK.testZuege(los.weg);
        await warte(3800);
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
            pruef(BK.stand.zahl.geschenke === 1 && BK.stand.geschenke.length === 0, 'Geschenk geöffnet');
        }
        BK.ui.zu();
        // a save game of version 1.0.2 goes on
        versuch('Alter Spielstand', function () {
            var merk = BK.stand, alt = localStorage.getItem('buddelking-1'), fr = BK.url.frisch; BK.url.frisch = '';
            localStorage.setItem('buddelking-1', JSON.stringify({ muenzen: 77, level: { 'garten-1': { fertig: true, sterne: [true, true, false] } }, besitz: { 'hut:kappe': true }, neu: {}, figur: { koerper: 'fuchs', farbe: 'orange', augen: 'gross', hut: 'helm', outfit: 'latzhose', werkzeug: 'schaufel', spur: 'keine', begleiter: 'keiner', jubel: 'huepfer' }, ausruestung: 'nichts', pokale: { erster: true }, zahl: { kristalle: 9, level: 1, kraefte: {} }, ton: true, musik: true, erstesMal: false }));
            BK.laden(); var s = BK.stand;
            pruef(s.muenzen === 77 && s.level['garten-1'].sterne[1] && s.figur.koerper === 'fuchs' && s.pokale.erster && s.zahl.freunde === 0 && Array.isArray(s.geschenke) && Array.isArray(s.eigene) && s.kreuz === true && !!s.tag, 'Spielstand aus 1.0.2 bleibt erhalten');
            if (alt === null) { localStorage.removeItem('buddelking-1'); } else { localStorage.setItem('buddelking-1', alt); }
            BK.url.frisch = fr; BK.stand = merk;
        });
        // report for the next development session (js/nutzung.js): version, usage and progress, no field "name"
        var lsAlt = localStorage.getItem('buddelking-1'); localStorage.setItem('buddelking-1', JSON.stringify({ muenzen: 5, name: 'geheim', level: { 'garten-1': { fertig: true } } }));
        var ber = await NUTZUNG.bericht(); if (lsAlt === null) { localStorage.removeItem('buddelking-1'); } else { localStorage.setItem('buddelking-1', lsAlt); }
        pruef(ber.app === 'BuddelKING' && ber.version === BK.VERSION && ber.stand['buddelking-1'].level['garten-1'].fertig && ber.uebersicht['30'].dinge.length > 0, 'Bericht enthält Fassung, Nutzung und Fortschritt');
        pruef(JSON.stringify(ber).indexOf('geheim') < 0, 'Bericht ohne Namen');
        NUTZUNG.ansicht(true); pruef(!!document.querySelector('[data-bericht]') && !!document.querySelector('[data-kurz]'), 'Eltern-Ansicht mit Bericht-Knöpfen'); document.querySelector('.nz-x').click();
        // a gift that is not opened is kept
        versuch('Geschenk bleibt', function () {
            var lv2 = BK.levelGeschafft(BK.welten[0], 1, { kristalle: 5, gesamt: 7, brauche: 5, schatz: false, schatzDa: true, autsch: 0 });
            pruef(lv2.geschenk && BK.stand.geschenke.length === 1, 'nicht geöffnetes Geschenk wird aufgehoben');
            pruef(BK.geschenkPool().indexOf(lv2.geschenk) < 0, 'aufgehobenes Geschenk nicht doppelt im Topf');
        });
        BK.menue.titel(); pruef(!BK.$('geschenke').hidden, 'Geschenke-Knopf auf dem Titelbild');
        BK.$('geschenke').click(); await warte(150); var b2 = document.querySelector('.geschenk-box'); if (b2) { b2.click(); await warte(150); }
        pruef(BK.stand.geschenke.length === 0, 'aufgehobenes Geschenk geöffnet'); BK.ui.zu();
        // the friend that has to be rescued
        versuch('Buddelchen', function () {
            var s = BK.Spiel({ brauche: 1, karte: ['#######', '#P*F.E#', '#######'] });
            s.schritt({ r: 2 }); pruef(!s.offen, 'Tor bleibt zu ohne Buddelchen'); s.schritt({ r: 2 }); pruef(s.offen && s.freunde === 1, 'Tor offen mit Buddelchen');
        });
        pruef(BK.loese({ brauche: 1, karte: ['##########', '#r......P#', '########*#', '#E.R.....#', '##########'] }, 'noetig', 4000).geloest, 'Löser holt den Schlüssel für die Tür vor dem Tor');
        // help firefly: a way in every first level, and a proven dead end
        for (var hw = 0; hw < 10; hw++) {
            var antwort = null, hs = BK.Spiel(BK.welten[hw].level[0]), hc = document.createElement('canvas').getContext('2d');
            BK.hilfe.frage(hs, function (a) { antwort = a; });
            for (var hi = 0; hi < 400 && !antwort; hi++) { BK.hilfe.male(hc, 40, 0.016, hs); if (hi % 40 === 39) { await warte(0); } }
            pruef(antwort === 'weg', 'Glühwürmchen findet einen Weg in ' + BK.welten[hw].id + '-1 (' + antwort + ')');
        }
        var fest = null, fs = BK.Spiel({ brauche: 1, karte: ['#######', '#P.#*E#', '#######'] }); BK.hilfe.frage(fs, function (a) { fest = a; });
        for (hi = 0; hi < 50 && !fest; hi++) { BK.hilfe.male(document.createElement('canvas').getContext('2d'), 40, 0.016, fs); } pruef(fest === 'fest', 'Glühwürmchen erkennt die Sackgasse'); BK.hilfe.aus();
        // finger control: round a corner through a tunnel, straight into earth, along the wall when blocked
        versuch('Finger', function () {
            function richtung(karte, zx, zy) {
                BK.spielFrei({ name: 'x', brauche: 1, karte: karte }, 'garten', { art: 'test', titel: 'Test', zurueck: function () { } });
                BK.grafik.flug = null; var q = BK.grafik.aufSchirm(zx + 0.5, zy + 0.5), f = BK.$('spielbild');
                f.dispatchEvent(new MouseEvent('mousedown', { clientX: q.x, clientY: q.y, bubbles: true })); var r = BK.steuer.zumFinger();
                window.dispatchEvent(new MouseEvent('mouseup', {})); BK.steuer.loslassen(); return r;
            }
            pruef(richtung(['#######', '#P#  *#', '# # #.#', '#   #E#', '#######'], 5, 1) === 3, 'Finger: durch den Gang um die Ecke');
            pruef(richtung(['#######', '#P....#', '#..*.E#', '#######'], 4, 1) === 2, 'Finger: gerade in die Erde');
            pruef(richtung(['#######', '#P#...#', '#..*.E#', '#######'], 5, 2) === 3, 'Finger: an der Wand entlang statt hängen bleiben');
        });
        // workshop
        BK.baukasten(); BK.bauTest.bauen(0); BK.bauTest.setze('*', 5, 5); await warte(900);
        pruef(BK.$('bau-melder').className === 'gut', 'Baukasten: schaffbar erkannt (' + BK.$('bau-melder').textContent + ')');
        [9, 10, 11].forEach(function (y) { for (var x = 1; x < 19; x++) { if (y < 10) { BK.bauTest.setze('#', x, 8); } } }); await warte(1200);
        pruef(BK.$('bau-melder').className === 'fehlt', 'Baukasten: versperrtes Tor erkannt (' + BK.$('bau-melder').textContent + ')');
        pruef(BK.stand.eigene[0] && BK.stand.eigene[0].karte.length === 11, 'Baukasten: Level gespeichert');
        BK.baukasten(); pruef(document.querySelectorAll('.regal-karte').length === 6, 'Regal mit 6 Plätzen');
        // level generator: every difficulty, time and quality; daily level is the same for the same day
        B.zahlen.wuerfeln = [];
        for (var stf = 1; stf <= 5; stf++) {
            var t0 = performance.now(), lvz = await new Promise(function (r) { BK.wuerfeln(1000 + stf, stf, function (l, th, v) { r({ l: l, th: th, v: v }); }, ['garten', 'meer']); });
            B.zahlen.wuerfeln.push({ stufe: stf, versuche: lvz.v, ms: Math.round(performance.now() - t0) });
            pruef(BK.loese(lvz.l, 'alle', 20000).geloest, 'Würfel-Level Stufe ' + stf + ' lösbar');
        }
        var gl1 = await new Promise(function (r) { BK.wuerfeln(20261224, 2, r, ['garten']); }), gl2 = await new Promise(function (r) { BK.wuerfeln(20261224, 2, r, ['garten']); });
        pruef(JSON.stringify(gl1) === JSON.stringify(gl2), 'Tages-Level ist am selben Tag gleich');
        // music: singable (few big jumps), different per world
        var weisen = {}; Object.keys(BK.themen).forEach(function (id) { var p = BK.klang.probe(BK.themen[id].musik); weisen[JSON.stringify(p.melodie)] = 1; if (p.noten < 40 || p.spruenge > p.noten * 0.12) { fehler('Musik ' + id + ': ' + p.noten + ' Noten, ' + p.spruenge + ' Sprünge'); } });
        pruef(Object.keys(weisen).length === Object.keys(BK.themen).length, 'jede Welt hat ihre eigene Melodie');
        // coronation
        BK.finale(function () { }); await warte(1700); pruef(!!document.querySelector('.finale') && BK.stand.figur.hut === 'krone' && BK.besitzt('hut', 'krone'), 'Krönung mit Krone');
        document.querySelector('.finale .knopf').click(); await warte(50); pruef(!document.querySelector('.finale'), 'Krönung schließt');
        BK.stand.zahl.geschenke = 1;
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
