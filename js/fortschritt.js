/* BuddelKING - fortschritt.js: unlocking, stars, coins, gifts and trophies. */
(function () {
    var WELT_FREI_AB = 7;        // levels of the previous world needed to open the next one

    BK.lv = function (welt, nr) { return BK.stand.level[welt.id + '-' + (nr + 1)] || null; };
    BK.weltFrei = function (wi) {
        if (wi === 0 || BK.url.alles) { return true; }
        var vor = BK.welten[wi - 1];
        return BK.weltFertigZahl(vor) >= Math.min(WELT_FREI_AB, vor.level.length);
    };
    BK.weltFertigZahl = function (w) { var n = 0; for (var i = 0; i < w.level.length; i++) { if (BK.lv(w, i) && BK.lv(w, i).fertig) { n++; } } return n; };
    BK.weltSterne = function (w) {
        var n = 0;
        for (var i = 0; i < w.level.length; i++) { var l = BK.lv(w, i); if (l) { n += l.sterne.filter(Boolean).length; } }
        return n;
    };
    BK.levelFrei = function (wi, nr) {
        if (!BK.weltFrei(wi)) { return false; }
        if (nr === 0 || BK.url.alles) { return true; }
        var w = BK.welten[wi];
        // a level opens when the one before is done, or the one two before (so one hard level can be skipped)
        return !!((BK.lv(w, nr - 1) && BK.lv(w, nr - 1).fertig) || (nr > 1 && BK.lv(w, nr - 2) && BK.lv(w, nr - 2).fertig));
    };
    BK.sterneGesamt = function () { var n = 0; BK.welten.forEach(function (w) { n += BK.weltSterne(w); }); return n; };
    WELT_FREI_AB = WELT_FREI_AB;
    BK.WELT_FREI_AB = WELT_FREI_AB;

    // the gift pool: everything with geschenk: true or quelle: 'geschenk' that is not owned yet
    BK.geschenkPool = function () {
        var pool = [];
        BK.SLOTS.forEach(function (slot) {
            (BK.teile[slot] || []).forEach(function (t) {
                if ((t.geschenk || t.quelle === 'geschenk') && !BK.besitzt(slot, t.id) && BK.stand.geschenke.indexOf(slot + ':' + t.id) < 0) { pool.push(t); }
            });
        });
        return pool;
    };
    BK.zufallsGeschenk = function () {
        var pool = BK.geschenkPool();
        if (!pool.length) { return null; }
        // cheaper things more often
        var gew = pool.map(function (t) { return 1 / Math.sqrt(10 + (t.preis || 60)); }), sum = gew.reduce(function (a, b) { return a + b; }, 0), r = Math.random() * sum;
        for (var i = 0; i < pool.length; i++) { r -= gew[i]; if (r <= 0) { return pool[i]; } }
        return pool[pool.length - 1];
    };

    // result of a finished level -> rewards. erg = { kristalle, gesamt, brauche, schatz, schatzDa, autsch }
    BK.levelGeschafft = function (welt, nr, erg) {
        var id = welt.id + '-' + (nr + 1), alt = BK.stand.level[id], erst = !alt || !alt.fertig;
        var sterne = [true, erg.kristalle >= erg.gesamt, erg.schatzDa ? erg.schatz : erg.autsch === 0];
        var vorher = alt ? alt.sterne : [false, false, false];
        var neu = [0, 1, 2].filter(function (i) { return sterne[i] && !vorher[i]; });
        var muenzen = erg.kristalle + (erg.schatz ? 15 : 0) + (erst ? 10 : 0) + neu.length * 5;
        BK.stand.level[id] = { fertig: true, sterne: [0, 1, 2].map(function (i) { return sterne[i] || vorher[i]; }) };
        BK.stand.muenzen += muenzen;
        var z = BK.stand.zahl;
        if (erst) { z.level++; }
        if (BK.stand.level[id].sterne.every(Boolean) && !(alt && alt.sterne.every(Boolean))) { z.sterne3++; }
        var res = { sterne: sterne, neu: neu, muenzen: muenzen, erst: erst, geschenk: null, weltTeile: [], pokale: [] };
        if (erst) {
            var g = BK.zufallsGeschenk();
            if (g) { res.geschenk = g; BK.stand.geschenke.push(g.slot + ':' + g.id); }      // kept until opened, also when the child just taps on
        }
        // world finished for the first time -> its reward parts
        if (erst && BK.weltFertigZahl(welt) === welt.level.length) {
            BK.SLOTS.forEach(function (slot) {
                (BK.teile[slot] || []).forEach(function (t) { if (t.quelle === 'welt:' + welt.id && BK.gib(slot, t.id)) { res.weltTeile.push(t); } });
            });
        }
        res.finale = erst && welt.id === 'schloss' && nr === welt.level.length - 1;
        res.pokale = BK.pokaleCheck();
        BK.speichern();
        return res;
    };

    // ---------------------------------------------------------------- trophies
    // reward: every part with quelle 'pokal:<id>'
    function z(k) { return function () { return BK.stand.zahl[k] || 0; }; }
    BK.POKALE = [
        { id: 'erster', n: 'Erster Kristall', wie: 'Sammle deinen ersten Kristall', ico: '💎', wert: z('kristalle'), ziel: 1 },
        { id: 'kristall100', n: 'Kristall-Fan', wie: 'Sammle 100 Kristalle', ico: '💎', wert: z('kristalle'), ziel: 100 },
        { id: 'kristall500', n: 'Kristall-Profi', wie: 'Sammle 500 Kristalle', ico: '💠', wert: z('kristalle'), ziel: 500 },
        { id: 'kristall1500', n: 'Kristall-König', wie: 'Sammle 1500 Kristalle', ico: '👑', wert: z('kristalle'), ziel: 1500 },
        { id: 'schatz1', n: 'Schatzsucher', wie: 'Finde eine Schatztruhe', ico: '🧰', wert: z('schaetze'), ziel: 1 },
        { id: 'schatz20', n: 'Schatzjäger', wie: 'Finde 20 Schatztruhen', ico: '🗝️', wert: z('schaetze'), ziel: 20 },
        { id: 'schatz60', n: 'Piratenkapitän', wie: 'Finde 60 Schatztruhen', ico: '🏴‍☠️', wert: z('schaetze'), ziel: 60 },
        { id: 'gegner1', n: 'Plumps!', wie: 'Lass einen Stein auf ein Krabbeltier fallen', ico: '🪨', wert: z('gegner'), ziel: 1 },
        { id: 'gegner25', n: 'Krabbel-Profi', wie: 'Verwandle 25 Krabbeltiere in Kristalle', ico: '🐞', wert: z('gegner'), ziel: 25 },
        { id: 'erde500', n: 'Fleißiger Gräber', wie: 'Grabe 500 Felder Erde', ico: '⛏️', wert: z('erde'), ziel: 500 },
        { id: 'erde5000', n: 'Super-Bagger', wie: 'Grabe 5000 Felder Erde', ico: '🚜', wert: z('erde'), ziel: 5000 },
        { id: 'schieben50', n: 'Muskelprotz', wie: 'Schiebe 50 Steine', ico: '💪', wert: z('steine'), ziel: 50 },
        { id: 'level10', n: '10 Level', wie: 'Schaffe 10 Level', ico: '🥉', wert: z('level'), ziel: 10 },
        { id: 'level30', n: '30 Level', wie: 'Schaffe 30 Level', ico: '🥈', wert: z('level'), ziel: 30 },
        { id: 'level60', n: '60 Level', wie: 'Schaffe 60 Level', ico: '🥇', wert: z('level'), ziel: 60 },
        { id: 'level100', n: 'Alle 100!', wie: 'Schaffe alle 100 Level', ico: '🏆', wert: z('level'), ziel: 100 },
        { id: 'sterne10', n: 'Sternensammler', wie: 'Hol in 10 Leveln alle 3 Sterne', ico: '⭐', wert: z('sterne3'), ziel: 10 },
        { id: 'sterne40', n: 'Sternenheld', wie: 'Hol in 40 Leveln alle 3 Sterne', ico: '🌟', wert: z('sterne3'), ziel: 40 },
        { id: 'kraefte', n: 'Alle Kräfte', wie: 'Benutze alle 8 Zauberkräfte', ico: '✨', wert: function () { return Object.keys(BK.stand.zahl.kraefte).length; }, ziel: 8 },
        { id: 'retter', n: 'Buddelchen-Retter', wie: 'Rette 10 Buddelchen', ico: '🫧', wert: z('freunde'), ziel: 10 },
        { id: 'baumeister', n: 'Baumeister', wie: 'Spiel 3 selbst gebaute Level', ico: '🔨', wert: z('gebaut'), ziel: 3 },
        { id: 'geschenke10', n: 'Geschenke-Fan', wie: 'Öffne 10 Geschenke', ico: '🎁', wert: z('geschenke'), ziel: 10 },
        { id: 'kaufen5', n: 'Einkaufsbummel', wie: 'Kaufe 5 Sachen für deine Figur', ico: '🛍️', wert: z('gekauft'), ziel: 5 },
        { id: 'autsch', n: 'Steh wieder auf', wie: 'Spule 10-mal zurück nach einem Autsch', ico: '🩹', wert: z('autsch'), ziel: 10 }
    ];
    BK.pokalLohn = function (pid) {
        var l = [];
        BK.SLOTS.forEach(function (slot) { (BK.teile[slot] || []).forEach(function (t) { if (t.quelle === 'pokal:' + pid) { l.push(t); } }); });
        return l;
    };
    BK.pokaleCheck = function () {
        var neu = [];
        BK.POKALE.forEach(function (p) {
            if (BK.stand.pokale[p.id]) { return; }
            if (p.wert() >= p.ziel) {
                BK.stand.pokale[p.id] = true;
                BK.pokalLohn(p.id).forEach(function (t) { BK.gib(t.slot, t.id); });
                neu.push(p);
            }
        });
        if (neu.length) { BK.speichern(); }
        return neu;
    };
})();

// typical colour of a body (first one the child owns), used in the wardrobe picture and when choosing the body
(function () {
    var TYP = {
        katze: ['orange', 'grau'], hund: ['braun'], hase: ['grau', 'weiss'], fuchs: ['orange', 'rot'], baer: ['braun'], panda: ['schwarz'],
        pinguin: ['schwarz', 'nachtblau'], frosch: ['gruen', 'apfelgruen'], dino: ['gruen', 'minze'], drache: ['gruen', 'lila'], einhorn: ['weiss', 'bonbonrosa'],
        roboter: ['silber', 'grau'], monster: ['lila', 'tuerkis'], alien: ['apfelgruen', 'gruen'], eule: ['braun'], hamster: ['karamell', 'orange'],
        igel: ['braun'], koala: ['grau'], affe: ['braun', 'schoko'], marienkaefer: ['rot'], maulwurf: ['braun']
    };
    BK.typFarbe = function (koerperId) {
        var l = TYP[koerperId] || [];
        for (var i = 0; i < l.length; i++) { if (BK.besitzt('farbe', l[i])) { return l[i]; } }
        return null;
    };
})();
