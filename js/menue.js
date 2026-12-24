/* BuddelKING - menue.js: title screen, world carousel, level path, level start window. */
(function () {
    var M = BK.m;
    BK.menue = {};

    // ------------------------------------------------------------------ title (animated)
    var titel = { k: null, szene: null, t: 0, an: false, steine: [] };
    BK.menue.titel = function () {
        BK.ui.zeige('titel');
        var mf = document.querySelector('#t-figur .mini-figur');
        var c = mf.getContext('2d'); c.clearRect(0, 0, mf.width, mf.height);
        BK.figur.male(c, 6, 4, 108, BK.stand.figur, { t: 0.3, blick: 1 });
        BK.$('t-ton').querySelector('.ico').textContent = BK.stand.ton ? '🔊' : '🔇';
        var neu = Object.keys(BK.stand.neu).length > 0;
        document.querySelector('#t-figur .punkt').hidden = !neu;
        var geuebt = (BK.stand.zahl.level || 0) >= 3 || BK.url.alles;       // workshop, daily and dice level appear once the child knows the game
        ['t-tag', 't-wuerfel', 't-bau'].forEach(function (id) { BK.$(id).hidden = !geuebt; });
        document.querySelector('#t-tag .punkt').hidden = BK.tagFertig();
        if (!titel.an) { titel.an = true; requestAnimationFrame(titelBild); }
    };
    function titelBild(jetzt) {
        if (BK.ui.aktuell() !== 'titel') { titel.an = false; return; }
        requestAnimationFrame(titelBild);
        var k = BK.$('titel-bild'), d = Math.min(2, window.devicePixelRatio || 1);
        var w = k.clientWidth, h = k.clientHeight;
        if (k.width !== Math.round(w * d) || k.height !== Math.round(h * d) || !titel.szene) {
            k.width = Math.round(w * d); k.height = Math.round(h * d);
            titel.szene = document.createElement('canvas'); titel.szene.width = k.width; titel.szene.height = k.height;
            var th = BK.themen.garten;
            th.szene(titel.szene.getContext('2d'), k.width, k.height);
        }
        var dt = titel.letzt ? Math.min(0.05, (jetzt - titel.letzt) / 1000) : 0.016; titel.letzt = jetzt;
        titel.t += dt;
        var c = k.getContext('2d');
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.drawImage(titel.szene, 0, 0);
        c.scale(d, d);
        // a strip of earth at the bottom with a tunnel and the figure digging along
        var th2 = BK.themen.garten, f = th2.farben, s = Math.round(Math.max(56, h / 9)), reihen = 3, y0 = h - s * reihen;
        // earth band: a tunnel in the middle row with gems; the figure stands big on the grass and cheers
        var n = Math.ceil(w / s) + 1, i, r;
        for (r = 0; r < reihen; r++) {
            for (i = 0; i < n; i++) {
                var tunnel = r === 1 && i % 6 > 0 && i % 6 < 4;
                var m;
                if (tunnel) { m = 1 | 4 | ((i % 6 === 1) ? 8 : 0) | ((i % 6 === 3) ? 2 : 0); }
                else {
                    var o = r > 0 && !(r === 2 && i % 6 > 0 && i % 6 < 4), u = r < reihen - 1 && !(r === 0 && i % 6 > 0 && i % 6 < 4);
                    m = (o ? 1 : 0) | 2 | (u ? 4 : 0) | 8;
                    if (r === 1) { if (i % 6 === 0) { m = 1 | 4 | 8 | 0; } if (i % 6 === 4) { m = 1 | 2 | 4; } }
                    if (r === 1 && i % 6 === 0) { m = 1 | 4 | 8; }
                }
                (function (mm, vv, tt) {
                    var sp = BK.sprite(th2, s, (tt ? 'r' + mm : 'e' + mm) + '_' + vv, function (cc, ss) { if (tt) { BK.maleMit(th2, 'rueck')(cc, ss, f, mm, vv); } else { BK.maleMit(th2, 'erde')(cc, ss, f, mm, vv); } });
                    c.drawImage(sp, i * s - sp.pad, y0 + r * s - sp.pad);
                })(m, (i * 7 + r * 3) % 5, tunnel);
                if (tunnel && i % 6 === 2) {
                    c.save(); c.translate(i * s, y0 + r * s + Math.sin(titel.t * 2 + i) * s * 0.03);
                    var sk = BK.sprite(th2, s, 'kristall', function (cc, ss) { BK.maleMit(th2, 'kristall')(cc, ss, f, 0); });
                    c.drawImage(sk, -sk.pad, -sk.pad); c.restore();
                    var ph = (titel.t * 0.5 + i * 0.13) % 1;
                    if (ph < 0.2) { BK.m.funkel(c, i * s + s * 0.35, y0 + r * s + s * 0.3, s * 0.18 * Math.sin(ph / 0.2 * Math.PI), '#fff'); }
                }
            }
        }
        var gs = Math.max(120, h * 0.26), fx2 = w * 0.06;
        var zyklus = titel.t % 4, jub = zyklus > 2.6 ? (zyklus - 2.6) / 1.4 : null;
        BK.figur.male(c, fx2, y0 - gs * 0.93, gs, BK.stand.figur, { t: titel.t, blick: 1, jubel: jub, grab: zyklus < 1.2 ? (zyklus / 0.6) % 1 : 0, blinzel: (titel.t % 3.3) < 0.12 ? 1 : 0 });
        if (BK.stand.figur.begleiter && BK.stand.figur.begleiter !== 'keiner') {
            BK.figur.maleBegleiter(c, fx2 + gs * 0.85, y0 - gs * 0.5, gs * 0.5, BK.stand.figur.begleiter, { t: titel.t, blick: -1 });
        }
        if (Math.random() < dt * 3) { titel.steine.push({ x: Math.random() * w, y: -20, v: 0, r: BK.zz(0.6, 1), f: BK.wahl([172, 330, 50, 200]) }); }
        for (i = titel.steine.length - 1; i >= 0; i--) {
            var st = titel.steine[i];
            st.v += dt * 300; st.y += st.v * dt;
            if (st.y > y0 - s * 0.4) { titel.steine.splice(i, 1); continue; }
            c.save(); c.translate(st.x, st.y); c.rotate(st.y * 0.01); c.scale(s * 0.5 * st.r, s * 0.5 * st.r);
            c.translate(-0.5, -0.5);
            BK.maler.kristall(c, 1, { kristall: st.f }, 0);
            c.restore();
        }
    }

    // ------------------------------------------------------------------ worlds
    var kartenBilder = {};
    BK.menue.welten = function () {
        BK.ui.zeige('welten');
        var band = BK.$('welten-band'), punkte = BK.$('welten-punkte');
        band.innerHTML = ''; punkte.innerHTML = '';
        var ziel = 0;
        BK.welten.forEach(function (w, wi) {
            var th = BK.themen[w.thema] || BK.themen.garten;
            var frei = BK.weltFrei(wi), fertig = BK.weltFertigZahl(w);
            if (frei) { ziel = wi; }
            var b = BK.el('button', 'welt-karte'); b.type = 'button';
            var k = document.createElement('canvas');
            b.appendChild(k);
            b.appendChild(BK.el('div', 'wk-nr', 'Welt ' + w.nr));
            var nm = BK.el('div', 'wk-name', w.name);
            var info = BK.el('div', 'wk-info');
            info.innerHTML = '<span>⭐ ' + BK.weltSterne(w) + '/' + (w.level.length * 3) + '</span><span>✔ ' + fertig + '/' + w.level.length + '</span>';
            nm.appendChild(info); b.appendChild(nm);
            if (fertig === w.level.length) { b.appendChild(BK.el('div', 'wk-pokal', '🏆')); }
            if (!frei) {
                var sl = BK.el('div', 'wk-schloss');
                var vor = BK.welten[wi - 1];
                sl.innerHTML = '<b>🔒</b><span>Schaffe ' + Math.min(BK.WELT_FREI_AB, vor.level.length) + ' Level in<br>„' + vor.name + '“</span><span>(' + BK.weltFertigZahl(vor) + ' geschafft)</span>';
                b.appendChild(sl);
            }
            b.addEventListener('click', function () {
                if (!frei) { BK.klang.sfx('zu'); b.style.animation = 'wackel 0.4s'; setTimeout(function () { b.style.animation = ''; }, 400); return; }
                BK.klang.sfx('auf');
                BK.menue.levels(wi);
            });
            band.appendChild(b);
            punkte.appendChild(BK.el('i'));
            requestAnimationFrame(function () { maleKarte(k, th, w, frei); });
        });
        function markiere() {
            var mitte = band.scrollLeft + band.clientWidth / 2, best = 0, bd = 1e9;
            for (var i = 0; i < band.children.length; i++) {
                var el = band.children[i], d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mitte);
                if (d < bd) { bd = d; best = i; }
            }
            for (i = 0; i < punkte.children.length; i++) { punkte.children[i].classList.toggle('an', i === best); }
        }
        band.onscroll = markiere;
        requestAnimationFrame(function () {
            var el = band.children[BK.menue.letzteWelt !== undefined ? BK.menue.letzteWelt : ziel];
            if (el) { band.scrollLeft = el.offsetLeft - (band.clientWidth - el.offsetWidth) / 2; }
            markiere();
        });
    };
    function maleKarte(k, th, w, frei) {
        var d = Math.min(2, window.devicePixelRatio || 1), cw = k.clientWidth, ch = k.clientHeight;
        if (!cw) { return; }
        k.width = Math.round(cw * d); k.height = Math.round(ch * d);
        var c = k.getContext('2d');
        var key = th.id + k.width + 'x' + k.height;
        if (!kartenBilder[key]) {
            var b = document.createElement('canvas'); b.width = k.width; b.height = k.height;
            var bc = b.getContext('2d');
            th.szene(bc, k.width, k.height);
            // small diorama: a band of earth with a tunnel, a boulder, gems and an enemy
            var s = Math.round(k.width / 6), y = k.height * 0.5, f = th.farben;
            var plan = ['..O...', ' *  k*', '..**..'];
            var sp = BK.Spiel({ karte: ['########'].concat(plan.map(function (z) { return '#' + z + '#'; })).concat(['########']), brauche: 1 });
            for (var r = 0; r < 3; r++) {
                for (var x = 0; x < 6; x++) {
                    var ch2 = plan[r].charAt(x), m = 0;
                    function sol(xx, yy) { if (yy < 0 || yy > 2 || xx < 0 || xx > 5) { return true; } var q = plan[yy].charAt(xx); return q === '.'; }
                    m = (sol(x, r - 1) ? 1 : 0) | (sol(x + 1, r) ? 2 : 0) | (sol(x, r + 1) ? 4 : 0) | (sol(x - 1, r) ? 8 : 0);
                    bc.save(); bc.translate(x * s, y + r * s);
                    BK.maleMit(th, 'rueck')(bc, s, f, m, (x + r) % 4);
                    if (ch2 === '.') { BK.maleMit(th, 'erde')(bc, s, f, m, (x * 3 + r) % 5); }
                    else if (ch2 === 'O') { BK.maleMit(th, 'stein')(bc, s, f, 1); }
                    else if (ch2 === '*') { BK.maleMit(th, 'kristall')(bc, s, f, 0); }
                    else if (ch2 === 'k') { BK.maleMit(th, 'gegner')(bc, s, f, 0.3, 4, 'kaefer'); }
                    bc.restore();
                }
            }
            void sp;
            kartenBilder[key] = b;
        }
        c.drawImage(kartenBilder[key], 0, 0);
        if (frei) {
            var look = BK.stand.figur, s2 = k.width / 6;
            BK.figur.male(c, s2 * 1, k.height * 0.5 + s2 * 1 - s2 * 1.05 + s2 * 0.02, s2 * 1.05, look, { t: 0.3, blick: 1 });
        }
    }

    // ------------------------------------------------------------------ levels of one world
    var lvBild = { an: false, wi: 0, szene: null, t: 0 };
    BK.menue.levels = function (wi) {
        BK.menue.letzteWelt = wi;
        var w = BK.welten[wi], th = BK.themen[w.thema] || BK.themen.garten;
        BK.ui.zeige('levels');
        BK.$('levels-name').textContent = w.name;
        BK.$('levels-sterne').textContent = BK.weltSterne(w) + '/' + w.level.length * 3;
        BK.klang.musikStart(th);
        var k = BK.$('levels-bild'), d = Math.min(2, window.devicePixelRatio || 1);
        k.width = Math.round(k.clientWidth * d); k.height = Math.round(k.clientHeight * d);
        th.szene(k.getContext('2d'), k.width, k.height);
        var c = k.getContext('2d'); c.fillStyle = 'rgba(20,8,35,0.25)'; c.fillRect(0, 0, k.width, k.height);
        // node positions: a winding path in two or three rows
        var W = k.clientWidth, H = k.clientHeight, n = w.level.length, pos = [];
        var hoch = H > W;
        var reihen = hoch ? 4 : 2, proReihe = Math.ceil(n / reihen);
        for (var i = 0; i < n; i++) {
            var r = Math.floor(i / proReihe), j = i % proReihe;
            if (r % 2) { j = proReihe - 1 - j; }
            var x = W * (0.1 + 0.8 * (proReihe === 1 ? 0.5 : j / (proReihe - 1)));
            var y = H * (0.3 + (reihen === 1 ? 0.25 : r * (0.56 / (reihen - 1)))) + Math.sin(i * 1.7) * H * 0.035;
            pos.push({ x: x, y: y });
        }
        // path
        var svg = BK.$('levels-pfad');
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
        var dpath = 'M' + pos[0].x + ' ' + pos[0].y;
        for (i = 1; i < n; i++) {
            var a = pos[i - 1], b = pos[i], mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
            if (Math.abs(a.y - b.y) > H * 0.1) { dpath += ' C' + (a.x + (a.x > W / 2 ? 140 : -140)) + ' ' + a.y + ' ' + (b.x + (b.x > W / 2 ? 140 : -140)) + ' ' + b.y + ' ' + b.x + ' ' + b.y; }
            else { dpath += ' Q' + mx + ' ' + (my - 40) + ' ' + b.x + ' ' + b.y; }
        }
        var ui = th.farben.ui || '#ffe066';
        svg.innerHTML = '<path d="' + dpath + '" stroke="rgba(42,24,56,0.55)" stroke-width="34" stroke-linecap="round"/>' +
            '<path d="' + dpath + '" stroke="#fff6e0" stroke-width="22" stroke-linecap="round"/>' +
            '<path d="' + dpath + '" stroke="' + ui + '" stroke-width="8" stroke-dasharray="2 22" stroke-linecap="round"/>';
        var box = BK.$('levels-knoten'); box.innerHTML = '';
        var aktuell = -1;
        for (i = 0; i < n; i++) {
            (function (i) {
                var frei = BK.levelFrei(wi, i), l = BK.lv(w, i);
                var b = BK.el('button', 'lv-knoten' + (frei ? '' : ' zu') + (i === n - 1 ? ' gross' : ''));
                b.type = 'button';
                b.style.left = pos[i].x + 'px'; b.style.top = pos[i].y + 'px';
                b.style.setProperty('--k1', frei ? BK.ton(ui, 0.35) : '');
                b.style.setProperty('--k2', frei ? BK.ton(ui, -0.15) : '');
                b.textContent = frei ? (i + 1) : '🔒';
                if (frei) {
                    var st = BK.el('div', 'lv-sterne');
                    for (var q = 0; q < 3; q++) { st.appendChild(BK.el('span', l && l.sterne[q] ? '' : 'aus', '⭐')); }
                    b.appendChild(st);
                    if (!l || !l.fertig) { b.classList.add('neu'); if (aktuell < 0) { aktuell = i; } }
                }
                b.addEventListener('click', function () {
                    if (!frei) { BK.klang.sfx('zu'); return; }
                    BK.klang.sfx('auf');
                    BK.menue.levelStart(wi, i);
                });
                box.appendChild(b);
            })(i);
        }
        if (aktuell < 0) { aktuell = BK.menue.letztesLevel !== undefined && BK.menue.letzteWelt === wi ? BK.menue.letztesLevel : n - 1; }
        var fig = BK.ui.figurBild(BK.stand.figur, 110);
        fig.className = 'lv-figur';
        fig.style.left = pos[aktuell].x + 'px'; fig.style.top = pos[aktuell].y + 'px';
        box.appendChild(fig);
    };

    // ------------------------------------------------------------------ level start window
    var AUSR = ['schild', 'herz', 'bombe', 'magnet', 'turbo', 'laterne'];
    BK.AUSR_PREIS = 10;
    BK.menue.levelStart = function (wi, nr) {
        var w = BK.welten[wi], lv = w.level[nr], th = BK.themen[w.thema] || BK.themen.garten;
        var probe = BK.Spiel(lv), l = BK.lv(w, nr);
        var f = BK.el('div', 'level-start');
        f.appendChild(BK.el('h2', '', 'Level ' + (nr + 1)));
        f.appendChild(BK.el('p', '', lv.name));
        if (!lv.dunkel) { var kb = BK.karteBild(lv.karte, w.thema, Math.min(420, window.innerWidth * 0.7), Math.min(190, window.innerHeight * 0.24), BK.stand.figur); kb.className = 'lvs-karte'; f.appendChild(kb); }
        var ziel = BK.el('div', 'lvs-ziel');
        var z1 = BK.el('div'); z1.appendChild(BK.ui.kristallBild(th, 44)); z1.querySelector('canvas').style.width = '44px';
        z1.appendChild(BK.el('span', '', '× ' + probe.brauche));
        ziel.appendChild(z1);
        if (probe.freundeGesamt) { var fz = BK.el('div'), fk = document.createElement('canvas'); fk.width = fk.height = 88; fk.style.width = '44px'; BK.maler.freund(fk.getContext('2d'), 88, 0.5, false, 1); fz.appendChild(fk); fz.appendChild(BK.el('span', '', '× ' + probe.freundeGesamt)); ziel.appendChild(fz); }
        if (probe.schatzDa) { ziel.appendChild(BK.el('div', '', '🧰 Schatz')); }
        if (lv.dunkel) { ziel.appendChild(BK.el('div', '', '🌙 Dunkel')); }
        var st = BK.el('div', '', [0, 1, 2].map(function (q) { return l && l.sterne[q] ? '⭐' : '☆'; }).join(''));
        st.style.fontSize = '30px'; ziel.appendChild(st);
        f.appendChild(ziel);
        if (lv.tipp) {
            var tp = BK.el('div', 'lvs-tipp');
            var fig = BK.ui.figurBild(BK.stand.figur, 70); tp.appendChild(fig);
            tp.appendChild(BK.el('span', '', lv.tipp));
            var vor = BK.el('button', 'knopf rund klein blau', '🔈'); vor.type = 'button'; vor.style.flex = '0 0 auto'; vor.style.fontSize = '24px';
            vor.addEventListener('click', function () { BK.vorlesen(lv.tipp); });
            tp.appendChild(vor);
            f.appendChild(tp);
        }
        // equipment: one helper, costs coins; offered once that power was found in a level
        var ausr = BK.el('div', 'lvs-ausr'), gewaehlt = null;
        var bekannte = AUSR.filter(function (a) { return BK.stand.zahl.kraefte[a]; });
        if (bekannte.length) {
            ausr.appendChild(BK.el('span', '', 'Mitnehmen (' + BK.AUSR_PREIS + ' '));
            ausr.lastChild.appendChild(BK.el('span', 'muenze-ico'));
            ausr.lastChild.appendChild(document.createTextNode('):'));
            bekannte.forEach(function (a) {
                var chip = BK.el('button', 'ausr-chip' + (BK.stand.muenzen < BK.AUSR_PREIS ? ' zu' : '')); chip.type = 'button';
                chip.appendChild(BK.ui.kraftBild(a, 64));
                chip.addEventListener('click', function () {
                    if (BK.stand.muenzen < BK.AUSR_PREIS) { BK.klang.sfx('zu'); return; }
                    BK.klang.sfx('klick');
                    gewaehlt = gewaehlt === a ? null : a;
                    var alle = ausr.querySelectorAll('.ausr-chip');
                    for (var i = 0; i < alle.length; i++) { alle[i].classList.remove('an'); }
                    if (gewaehlt) { chip.classList.add('an'); }
                });
                ausr.appendChild(chip);
            });
            f.appendChild(ausr);
        }
        var reihe = BK.el('div', 'reihe');
        reihe.appendChild(BK.ui.knopf('✕', 'grau', function () { BK.ui.zu(); }, 'rund'));
        reihe.appendChild(BK.ui.knopf('▶ Los!', 'gruen', function () {
            BK.ui.zu();
            if (gewaehlt) { BK.stand.muenzen -= BK.AUSR_PREIS; BK.speichern(); }
            BK.spielStart(wi, nr, gewaehlt);
        }, 'gross'));
        f.appendChild(reihe);
        BK.ui.fenster(f);
    };

    BK.vorlesen = function (text) {
        try {
            if (!window.speechSynthesis) { return; }
            speechSynthesis.cancel();
            var u = new SpeechSynthesisUtterance(text.replace(/💎/g, 'Kristalle'));
            u.lang = 'de-DE'; u.rate = 0.92; u.pitch = 1.1;
            var st = speechSynthesis.getVoices().filter(function (v) { return /^de/i.test(v.lang); });
            if (st.length) { u.voice = st[0]; }
            speechSynthesis.speak(u);
        } catch (e) { }
    };
})();
