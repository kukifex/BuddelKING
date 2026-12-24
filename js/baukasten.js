/* BuddelKING - baukasten.js: the workshop. The child paints a level, the solver watches: "Schaffbar!" or what is missing.
   Six places to keep own levels (save game: stand.eigene = [{ thema, karte }]). */
(function () {
    var W = 20, H = 11, PLAETZE = 6, MAX = 6;
    var DINGE = [['.', 'Erde'], [' ', 'Gang'], ['*', 'Kristall'], ['O', 'Stein'], ['#', 'Fels'], ['P', 'Start'], ['E', 'Tor'], ['T', 'Schatz'], ['F', 'Buddelchen'], ['=', 'Mauer'], ['k', 'Krabbler'], ['f', 'Flitzer'], ['^', 'Ballon'],
        ['1', 'Zaubertür'], ['X', 'Kiste'], ['%', 'Lava'], ['M', 'Zauberwand'], ['i', 'Eis'], ['r', 'Schlüssel'], ['R', 'Tür'], ['H', 'Herz'], ['S', 'Schild'], ['B', 'Bombe'], ['D', 'Bohrer'], ['N', 'Magnet'], ['V', 'Turbo'], ['Z', 'Zeitstopp']];
    var b = { platz: 0, g: null, thema: 'garten', ding: '*', undo: [], z: 40, prueft: null, uhr: null, ok: null };

    function leer() { var g = []; for (var y = 0; y < H; y++) { g[y] = []; for (var x = 0; x < W; x++) { g[y][x] = !x || !y || x === W - 1 || y === H - 1 ? '#' : '.'; } } g[1][1] = 'P'; g[H - 2][W - 2] = 'E'; return g; }
    function karte() { return b.g.map(function (z) { return z.join(''); }); }
    function level() { var k = karte(), n = k.join('').split('*').length - 1; return { name: 'Mein Level ' + (b.platz + 1), brauche: Math.max(1, Math.ceil(n * 0.7)), karte: k, tipp: '' }; }
    function sichere() { BK.stand.eigene[b.platz] = { thema: b.thema, karte: karte() }; BK.speichern(); }

    // ---------------------------------------------------------------- shelf with the own levels
    BK.baukasten = function () {
        halt(); BK.ui.zeige('regal');
        var box = BK.$('regal-raster'); box.innerHTML = '';
        for (var i = 0; i < PLAETZE; i++) {
            (function (i) {
                var e = BK.stand.eigene[i], k = BK.el('button', 'regal-karte' + (e ? '' : ' leer')); k.type = 'button';
                if (e) { k.appendChild(BK.karteBild(e.karte, e.thema, 300, 170, BK.stand.figur)); } else { k.appendChild(BK.el('span', 'plus', '+')); }
                k.appendChild(BK.el('b', '', e ? 'Mein Level ' + (i + 1) : 'Neu bauen'));
                k.addEventListener('click', function () { BK.klang.sfx('auf'); bauen(i); });
                box.appendChild(k);
            })(i);
        }
    };

    // ---------------------------------------------------------------- the workbench
    function bauen(i) {
        b.platz = i; var e = BK.stand.eigene[i];
        b.g = e ? e.karte.map(function (z) { return z.split(''); }) : leer(); b.thema = e ? e.thema : 'garten'; b.undo = []; b.ok = null;
        BK.ui.zeige('bau'); knoepfe(); groesse(); pruefen(true);
    }
    function knoepfe() {
        var box = BK.$('bau-dinge'), th = BK.themen[b.thema]; box.innerHTML = '';
        DINGE.forEach(function (d) {
            var k = BK.el('button', 'bau-ding' + (d[0] === b.ding ? ' an' : '')); k.type = 'button'; k.setAttribute('aria-label', d[1]);
            var c = document.createElement('canvas'); c.width = c.height = 104; var x = c.getContext('2d'); x.translate(8, 8);
            if (d[0] === ' ') { x.beginPath(); x.rect(0, 0, 88, 88); x.clip(); BK.maleMit(th, 'rueck')(x, 88, th.farben, 15, 1); }
            else if (d[0] === 'i') { BK.maleMit(th, 'rueck')(x, 88, th.farben, 15, 1); x.fillStyle = 'rgba(200,235,255,0.85)'; x.fillRect(0, 60, 88, 28); }
            else if (d[0] === 'P') { BK.figur.male(x, 0, 0, 88, BK.stand.figur, { t: 0.3, blick: 1 }); }
            else { BK.maleDing(x, th, d[0], 88); }
            k.appendChild(c); k.appendChild(BK.el('span', '', d[1]));
            k.addEventListener('click', function () { b.ding = d[0]; BK.klang.sfx('klick'); [].forEach.call(box.children, function (o) { o.classList.toggle('an', o === k); }); });
            box.appendChild(k);
        });
        var t = BK.$('bau-themen'); t.innerHTML = '';
        BK.welten.slice(0, 10).forEach(function (w, i) {
            if (!BK.weltFrei(i)) { return; }
            var k = BK.el('button', 'bau-thema' + (w.thema === b.thema ? ' an' : '')); k.type = 'button'; k.setAttribute('aria-label', w.name);
            var c = document.createElement('canvas'); c.width = 90; c.height = 60; BK.themen[w.thema].szene(c.getContext('2d'), 90, 60); k.appendChild(c);
            k.addEventListener('click', function () { b.thema = w.thema; BK.klang.sfx('klick'); sichere(); knoepfe(); male(); });
            t.appendChild(k);
        });
    }
    function groesse() {
        var k = BK.$('bau-bild'), r = k.parentNode.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
        b.z = Math.max(12, Math.floor(Math.min(r.width / W, r.height / H) * d)); k.width = W * b.z; k.height = H * b.z;
        k.style.width = k.width / d + 'px'; k.style.height = k.height / d + 'px'; male();
    }
    function male() { BK.maleKarte(BK.$('bau-bild').getContext('2d'), karte(), b.thema, b.z, BK.stand.figur); }
    function feld(ev) { var k = BK.$('bau-bild'), r = k.getBoundingClientRect(); return { x: Math.floor((ev.clientX - r.left) / r.width * W), y: Math.floor((ev.clientY - r.top) / r.height * H) }; }
    function setze(p) {
        var x = p.x, y = p.y, ch = b.ding;
        if (x < 1 || y < 1 || x > W - 2 || y > H - 2 || b.g[y][x] === ch) { return; }
        if ('PE'.indexOf(b.g[y][x]) >= 0) { BK.klang.sfx('zu'); return; }          // start and gate can only be moved
        if ('PETrR'.indexOf(ch) >= 0) { ersetze(ch, '.'); }
        if (ch === '1') { var da = finde('1'); if (da.length >= 2) { b.g[da[0].y][da[0].x] = '.'; } }
        if ('kf'.indexOf(ch) >= 0 && finde('k').concat(finde('f')).length >= MAX) { BK.klang.sfx('zu'); return; }
        b.g[y][x] = ch; b.neu = true; BK.klang.sfx('grab'); male();
    }
    function finde(ch) { var l = []; for (var y = 0; y < H; y++) { for (var x = 0; x < W; x++) { if (b.g[y][x] === ch) { l.push({ x: x, y: y }); } } } return l; }
    function ersetze(ch, d) { finde(ch).forEach(function (p) { b.g[p.y][p.x] = d; }); }
    function halt() { clearTimeout(b.uhr); if (b.prueft) { b.prueft.stop = true; b.prueft = null; } if (b.wuerfel) { b.wuerfel.stopp(); b.wuerfel = null; } }

    // the solver looks at the level while the child builds
    function melde(art, text) { var m = BK.$('bau-melder'); m.className = art; m.textContent = text; b.ok = art === 'gut'; }
    function pruefen(sofort) {
        halt(); var lv = level(), voll = lv.karte.join('');
        if (voll.indexOf('*') < 0) { melde('fehlt', '💎 Es fehlt ein Kristall'); return; }
        if (finde('1').length === 1) { melde('fehlt', '🌀 Die Zaubertür braucht eine zweite'); return; }
        if (voll.indexOf('R') >= 0 && voll.indexOf('r') < 0) { melde('fehlt', '🔑 Die Tür braucht einen Schlüssel'); return; }
        melde('denkt', '🤔 Ich probiere es aus …');
        b.uhr = setTimeout(function () {
            var l = BK.Loeser(lv, 'noetig', 9000), p = b.prueft = { stop: false };
            (function takt() {
                if (p.stop) { return; }
                if (!l.weiter(7)) { setTimeout(takt, 0); return; }
                b.prueft = null;
                if (l.erg.geloest) { melde('gut', '✅ Schaffbar!'); }
                else if (l.erg.voll) { melde('unklar', '🤷 Kniffelig! Probier es selbst'); }
                else { melde('fehlt', '⚠️ So kommt man noch nicht zum Tor'); }
            })();
        }, sofort ? 60 : 500);
    }

    // ---------------------------------------------------------------- wiring
    BK.baukastenInit = function () {
        var k = BK.$('bau-bild'), malt = false;
        k.addEventListener('pointerdown', function (e) { e.preventDefault(); malt = true; b.vorher = JSON.stringify(b.g); b.neu = false; try { k.setPointerCapture(e.pointerId); } catch (x) { } setze(feld(e)); });
        k.addEventListener('pointermove', function (e) { if (malt) { setze(feld(e)); } });
        function ende() { if (!malt) { return; } malt = false; if (b.neu) { b.undo.push(b.vorher); if (b.undo.length > 60) { b.undo.shift(); } sichere(); pruefen(); } }
        k.addEventListener('pointerup', ende); k.addEventListener('pointercancel', ende);
        window.addEventListener('resize', function () { if (BK.ui.aktuell() === 'bau') { groesse(); } });
        BK.$('bau-zurueck').addEventListener('click', function () { if (!b.undo.length) { BK.klang.sfx('zu'); return; } BK.klang.sfx('klick'); b.g = JSON.parse(b.undo.pop()); male(); sichere(); pruefen(); });
        BK.$('bau-fertig').addEventListener('click', function () { BK.klang.sfx('klick'); BK.baukasten(); });
        BK.$('bau-wuerfel').addEventListener('click', function () {
            halt(); BK.klang.sfx('wusch'); melde('denkt', '🎲 Ich denke mir etwas aus …'); b.undo.push(JSON.stringify(b.g));
            b.wuerfel = BK.wuerfeln(Math.floor(Math.random() * 1e9), 2, function (lv) {
                b.wuerfel = null;
                b.g = lv.karte.map(function (z) { return z.split(''); });
                male(); sichere(); pruefen(true);
            });
        });
        BK.$('bau-leer').addEventListener('click', function () { BK.klang.sfx('rueck'); b.undo.push(JSON.stringify(b.g)); b.g = leer(); male(); sichere(); pruefen(); });
        BK.$('bau-spielen').addEventListener('click', function () {
            if (karte().join('').indexOf('*') < 0) { BK.klang.sfx('zu'); BK.ui.toast('Setz zuerst einen Kristall hinein!'); return; }
            halt(); sichere(); BK.klang.sfx('auf'); var i = b.platz;
            BK.spielFrei(level(), b.thema, { art: 'baukasten', titel: 'Mein Level ' + (i + 1), zurueck: function () { bauen(i); },
                fertig: function () { var z = BK.stand.zahl; z.gebaut = (z.gebaut || 0) + 1; BK.pokaleCheck().forEach(function (p) { BK.ui.toast('Pokal: ' + p.n + ' ' + p.ico); }); BK.speichern(); } });
        });
    };
    BK.bauTest = { bauen: bauen, setze: function (ch, x, y) { b.ding = ch; setze({ x: x, y: y }); sichere(); pruefen(true); }, stand: b };
})();
