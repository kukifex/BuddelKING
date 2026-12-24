/* BuddelKING - app.js: start-up, the game loop, HUD, rewinding, the result window. */
(function () {
    var T = BK.T;
    BK.TICK = 0.155;          // seconds per game tick
    var lauf = {
        spiel: null, welt: null, wi: 0, nr: 0, thema: null, zustand: 'aus', acc: 0, zeit: 0,
        verlauf: [], autsch: 0, spulen: 0, spulZiel: 0, zustandZeit: 0, ausr: null, start: 0, letztHerzen: 3
    };
    var hud = {};

    // ------------------------------------------------------------------ start a level
    BK.spielStart = function (wi, nr, ausr) {
        var w = BK.welten[wi], lv = w.level[nr];
        lauf.wi = wi; lauf.nr = nr; lauf.welt = w; lauf.frei = null;
        BK.menue.letzteWelt = wi; BK.menue.letztesLevel = nr;
        if (window.NUTZUNG) { NUTZUNG.aktiv('level', w.id + '-' + (nr + 1), w.name + ' ' + (nr + 1) + ': ' + lv.name); }
        los(lv, w.thema, ausr, 'Level ' + (nr + 1));
    };
    // a level outside the worlds: daily level, surprise level, own level of the workshop.
    // frei = { art, titel, zurueck: function, fertig: function(result window element, spiel) }
    BK.spielFrei = function (lv, thema, frei) {
        lauf.frei = frei; lauf.freiLevel = lv; lauf.freiThema = thema;
        if (window.NUTZUNG) { NUTZUNG.aktiv('spiel', frei.art, frei.titel); }
        los(lv, thema, null, frei.titel);
    };
    function nochmal(hilfe) {
        if (lauf.frei) { los(lauf.freiLevel, lauf.freiThema, hilfe, lauf.frei.titel); } else { BK.spielStart(lauf.wi, lauf.nr, hilfe); }
    }
    function zurKarte() { BK.ui.zu(); BK.steuer.aktiv = false; BK.hilfe.aus(); if (lauf.frei) { lauf.frei.zurueck(); } else { BK.menue.levels(lauf.wi); } }
    function los(lv, thema, ausr, titel) {
        lauf.ausr = ausr || null;
        lauf.thema = BK.themen[thema] || BK.themen.garten;
        lauf.spiel = BK.Spiel(lv);
        if (lauf.ausr) { lauf.spiel.gibKraft(lauf.ausr); }
        lauf.verlauf = []; lauf.autsch = 0; lauf.acc = 0; lauf.start = Date.now();
        BK.ui.zeige('spiel');
        BK.grafik.groesse();
        BK.grafik.start(lauf.spiel, lauf.thema, BK.stand.figur);
        hudStart();
        BK.steuer.loslassen(); BK.steuer.aktiv = true;
        BK.grafik.rueckspul = false; BK.hilfe.aus(); lauf.stau = 0; hilfeWinkt(false); kreuzZeigen();
        zustand(BK.grafik.flugStart() && !BK.url.zug ? 'flug' : 'wartet');
        if (lauf.zustand !== 'flug') { BK.grafik.flug = null; }
        BK.$('ansage').classList.toggle('hoch', lauf.zustand === 'flug');      // do not cover the gate during the flight
        ansage(titel, lv.name, 1.8);
        BK.klang.musikStart(lauf.thema); BK.klang.musikLeise(false);
    }
    BK.an('flugEnde', function () { if (lauf.zustand === 'flug') { zustand('wartet'); } });

    // ------------------------------------------------------------------ on-screen cross: goes away for children who steer with the finger
    BK.kreuzDa = function () { return BK.stand.kreuz && BK.ui.aktuell() === 'spiel'; };
    function kreuzZeigen() { BK.$('kreuz').hidden = !BK.stand.kreuz; BK.$('kreuz-an').hidden = !!BK.stand.kreuz; BK.steuer.mitFinger = 0; BK.steuer.mitKreuz = 0; }
    function kreuzSetzen(an) { BK.stand.kreuz = an; BK.speichern(); kreuzZeigen(); }

    // ------------------------------------------------------------------ help: the firefly shows the next steps
    function hilfeWinkt(an) { BK.$('a-hilfe').classList.toggle('winkt', an); }
    function hilfe() {
        if (['laeuft', 'wartet'].indexOf(lauf.zustand) < 0 || BK.hilfe.aktiv()) { return; }
        BK.steuer.loslassen(); zustand('wartet'); hilfeWinkt(false); lauf.stau = 0;
        BK.klang.sfx('hilfe');
        if (window.NUTZUNG) { NUTZUNG.ereignis('hilfe', 'gluehwuermchen', 'gefragt', 'Glühwürmchen'); }
        BK.hilfe.frage(lauf.spiel, function (art) {
            if (art !== 'fest') { return; }
            ansage('Hier geht es nicht weiter', 'Halte den Knopf zum Zurückspulen', 3.2);
            BK.vorlesen('Hier geht es nicht weiter. Spul ein Stück zurück!');
            var r = BK.$('a-rueck'); r.classList.add('winkt'); setTimeout(function () { r.classList.remove('winkt'); }, 5000);
        });
    }
    BK.spielerSchirm = function () {
        var p = lauf.spiel.p;
        var q = BK.grafik.aufSchirm(p.x + 0.5, p.y + 0.5);
        return q;
    };
    function zustand(z) { lauf.zustand = z; lauf.zustandZeit = 0; }

    // ------------------------------------------------------------------ HUD
    function hudStart() {
        hud.kristall = BK.$('h-kristall');
        hud.muenzen = BK.$('h-muenzen');
        var ik = BK.$('h-kristall-ico'), c = ik.getContext('2d');
        c.clearRect(0, 0, 80, 80);
        BK.maleMit(lauf.thema, 'kristall')(c, 80, lauf.thema.farben, 0);
        hud.alt = {};
        hudAktuell(true);
    }
    function hudAktuell(alles) {
        var s = lauf.spiel, p = s.p, a = hud.alt;
        if (alles || a.herzen !== p.herzen) {
            var h = BK.$('h-herzen'); h.innerHTML = '';
            for (var i = 0; i < Math.max(3, p.herzen); i++) { h.appendChild(BK.el('span', i < p.herzen ? (a.herzen !== undefined && i >= a.herzen ? 'hops' : '') : 'weg', '❤️')); }
            a.herzen = p.herzen;
        }
        if (alles || a.ges !== s.gesammelt) {
            BK.$('h-kristall-zahl').textContent = s.gesammelt + '/' + s.brauche;
            hud.kristall.classList.toggle('fertig', s.offen);
            a.ges = s.gesammelt;
        }
        if (alles || a.offen !== s.offen) { BK.$('h-tor').className = s.offen ? 'tor-auf' : 'tor-zu'; a.offen = s.offen; }
        var mz = BK.stand.muenzen + s.gesammelt;
        if (alles || a.mz !== mz) { BK.$('h-muenzen-zahl').textContent = mz; a.mz = mz; }
        // power chips
        var chips = [];
        if (p.schild) { chips.push(['schild', '']); }
        if (p.bohrer) { chips.push(['bohrer', p.bohrer]); }
        if (p.licht > 3) { chips.push(['laterne', '']); }
        if (p.magnet) { chips.push(['magnet', Math.ceil(p.magnet * BK.TICK)]); }
        if (p.turbo) { chips.push(['turbo', Math.ceil(p.turbo * BK.TICK)]); }
        if (p.stopp) { chips.push(['uhr', Math.ceil(p.stopp * BK.TICK)]); }
        if (s.freundeGesamt) { chips.push(['freund', s.freunde + '/' + s.freundeGesamt]); }
        ['r', 'u', 'y'].forEach(function (fs) { if (p.schluessel[fs]) { chips.push(['schl_' + fs, '']); } });
        var key = chips.map(function (x) { return x[0] + x[1]; }).join(',');
        if (alles || a.chips !== key) {
            var box = BK.$('h-kraefte'), alteArten = (a.chips || '');
            box.innerHTML = '';
            chips.forEach(function (ch) {
                var d = BK.el('div', 'kraft-chip' + (alteArten.indexOf(ch[0]) < 0 ? ' neu' : ''));
                var k = document.createElement('canvas'); k.width = k.height = 100;
                var cc = k.getContext('2d');
                if (ch[0].indexOf('schl_') === 0) { BK.maler.schluessel(cc, 100, ch[0].substr(5), 0); }
                else if (ch[0] === 'freund') { BK.maler.freund(cc, 100, 0.5, true, 1); }
                else { cc.translate(50, 50); cc.scale(140, 140); BK.kraftIcon(cc, ch[0]); }
                d.appendChild(k);
                if (ch[1] !== '') { d.appendChild(BK.el('b', '', ch[1])); }
                box.appendChild(d);
            });
            a.chips = key;
        }
        var bb = BK.$('a-bombe');
        if (alles || a.bomben !== p.bomben) {
            bb.hidden = p.bomben <= 0;
            bb.querySelector('b').textContent = p.bomben;
            var bc = bb.querySelector('canvas').getContext('2d'); bc.setTransform(1, 0, 0, 1, 0, 0); bc.clearRect(0, 0, 100, 100); bc.translate(50, 52); bc.scale(170, 170); BK.kraftIcon(bc, 'bombe');
            a.bomben = p.bomben;
        }
    }
    function hops(el) { el.classList.remove('hops'); void el.offsetWidth; el.classList.add('hops'); }
    BK.an('angekommen', function (fl) {
        if (fl.ziel === hud.kristall) { hops(hud.kristall); }
        if (fl.ziel === hud.muenzen) { hops(hud.muenzen); BK.klang.sfx('muenze'); }
    });
    function ansage(text, klein, dauer) {
        var a = BK.$('ansage');
        a.innerHTML = '';
        a.appendChild(document.createTextNode(text));
        if (klein) { a.appendChild(BK.el('small', '', klein)); }
        a.hidden = false;
        a.style.animation = 'none'; void a.offsetWidth; a.style.animation = '';
        clearTimeout(ansage.zeit);
        ansage.zeit = setTimeout(function () { a.hidden = true; }, (dauer || 1.4) * 1000);
    }

    // ------------------------------------------------------------------ events of one tick: sound, stats
    function verarbeite(evs) {
        var z = BK.stand.zahl, ton = BK.klang.sfx;
        var hatGrab = false, hatLand = false;
        for (var i = 0; i < evs.length; i++) {
            var e = evs[i];
            switch (e.t) {
                case 'grab': z.erde++; hatGrab = true; break;
                case 'kristall': z.kristalle++; ton('kristall'); break;
                case 'schatz': z.schaetze++; ton('schatz'); break;
                case 'freund': z.freunde = (z.freunde || 0) + 1; ton('freund'); break;
                case 'kraft': z.kraefte[e.art] = (z.kraefte[e.art] || 0) + 1; ton('kraft'); break;
                case 'land': if (e.was === 'stein' || e.was === 'rutsch') { hatLand = true; } else if (e.was === 'kristall') { ton('kristallLand'); } break;
                case 'schieb': z.steine++; ton('schieb'); break;
                case 'explosion': ton('explosion'); if (e.art === 'gegner') { z.gegner++; } break;
                case 'autsch': ton('autsch'); break;
                case 'schild': ton('schild'); break;
                case 'offen': ton('offen'); ansage('Tor offen!', null, 1.2); break;
                case 'zu': ton('zu'); break;
                case 'tuer': ton('tuer'); break;
                case 'schluessel': ton('schluessel'); break;
                case 'tele': ton('tele'); break;
                case 'zisch': ton('zisch'); break;
                case 'zauber': ton('zauber'); break;
                case 'rutsch': ton('rutsch'); break;
                case 'bohr': ton('bohr'); break;
                case 'heiss': ton('heiss'); break;
                case 'bombeLegen': ton('bombeLegen'); break;
            }
        }
        if (hatGrab) { ton('grab'); }
        if (hatLand) { ton('land'); }
        BK.grafik.ereignisse(evs, hud);
    }

    // ------------------------------------------------------------------ the loop
    var letzt = 0;
    function bild(jetzt) {
        requestAnimationFrame(bild);
        var dt = letzt ? Math.min(0.1, (jetzt - letzt) / 1000) : 0.016;
        letzt = jetzt;
        if (BK.ui.aktuell() !== 'spiel' || !lauf.spiel) { return; }
        var s = lauf.spiel;
        lauf.zustandZeit += dt;
        var alpha = 1;
        if (BK.ui.offen()) { BK.grafik.male(0, 1); return; }
        if (lauf.zustand === 'flug' && (BK.steuer.gedrueckt() || BK.steuer.rueck())) { BK.grafik.flug = null; zustand('wartet'); }
        if (lauf.zustand === 'wartet') {
            if (BK.steuer.gedrueckt() || BK.steuer.rueck()) { zustand(BK.steuer.rueck() ? 'handSpulen' : 'laeuft'); lauf.acc = BK.TICK; BK.$('ansage').hidden = true; }
        }
        if (lauf.zustand === 'laeuft') {
            lauf.acc += dt;
            if (BK.steuer.rueck()) { zustand('handSpulen'); }
            while (lauf.acc >= BK.TICK && lauf.zustand === 'laeuft') {
                lauf.acc -= BK.TICK;
                lauf.verlauf.push(s.kopie());
                if (lauf.verlauf.length > 2500) { lauf.verlauf.shift(); }      // about 6 minutes: a stuck child can always go back
                s.schritt({ r: BK.steuer.nimm(), bombe: BK.steuer.bombe() });
                verarbeite(s.ereignisse);
                hudAktuell();
                BK.hilfe.tick(s);
                // no progress for a while: the help button waves
                lauf.stau = s.ereignisse.some(function (e) { return e.t === 'kristall' || e.t === 'freund' || e.t === 'offen' || e.t === 'schluessel'; }) ? 0 : lauf.stau + 1;
                if (lauf.stau === 260) { hilfeWinkt(true); }
                if (BK.stand.kreuz && BK.steuer.mitFinger >= 30 && !BK.steuer.mitKreuz) { kreuzSetzen(false); }
                if (s.ende === 'sieg') { BK.hilfe.aus(); zustand('sieg'); BK.klang.sfx('sieg'); BK.klang.musikLeise(true); BK.steuer.aktiv = false; break; }
                if (s.aua) { zustand('aua'); lauf.autsch++; BK.hilfe.aus(); if (lauf.autsch >= 2) { hilfeWinkt(true); } break; }
            }
            alpha = lauf.zustand === 'laeuft' ? lauf.acc / BK.TICK : 1;
        }
        else if (lauf.zustand === 'aua') {
            if (lauf.zustandZeit > 1.0) {
                // rewind about two seconds
                lauf.spulZiel = Math.max(0, lauf.verlauf.length - 14);
                BK.grafik.rueckspul = true; BK.klang.sfx('rueck');
                zustand('spulen');
            }
        }
        else if (lauf.zustand === 'spulen') {
            if (lauf.zustandZeit > 0.045) {
                lauf.zustandZeit = 0;
                var herzen = s.p.herzen;
                if (lauf.verlauf.length > lauf.spulZiel && lauf.verlauf.length > 0) {
                    s.zurueck(lauf.verlauf.pop()); s.p.herzen = herzen;
                } else {
                    BK.grafik.rueckspul = false;
                    s.p.herzen = herzen - 1;
                    BK.stand.zahl.autsch++;
                    hudAktuell();
                    if (s.p.herzen <= 0) {
                        BK.ui.toast('Nochmal! Diesmal mit einem Schild.');
                        nochmal('schild');
                        return;
                    }
                    s.p.unverw = 6;
                    BK.steuer.loslassen();
                    zustand('wartet');
                    ansage('Weiter!', 'Noch ' + s.p.herzen + ' ❤️', 1.4);
                }
            }
        }
        else if (lauf.zustand === 'handSpulen') {
            BK.grafik.rueckspul = true; BK.hilfe.aus();
            lauf.spulLang = (lauf.spulLang || 0) + dt;      // the longer it is held, the faster it goes
            if (lauf.zustandZeit > (lauf.spulLang > 5 ? 0.02 : lauf.spulLang > 2 ? 0.04 : 0.07)) {
                lauf.zustandZeit = 0;
                var hz = s.p.herzen;
                if (lauf.verlauf.length) { s.zurueck(lauf.verlauf.pop()); s.p.herzen = hz; hudAktuell(); }
            }
            if (!BK.steuer.rueck()) { BK.grafik.rueckspul = false; lauf.spulLang = 0; BK.steuer.loslassen(); zustand('wartet'); }
        }
        else if (lauf.zustand === 'sieg') {
            if (lauf.zustandZeit > 1.9) { zustand('ergebnis'); ergebnis(); }
        }
        BK.grafik.male(dt, alpha);
        // finger ring
        var fi = BK.steuer.finger(), fr = BK.$('finger-ring');
        if (fi && lauf.zustand === 'laeuft') { fr.hidden = false; fr.style.left = fi.x + 'px'; fr.style.top = fi.y + 'px'; } else { fr.hidden = true; }
    }

    // ------------------------------------------------------------------ result
    function ergebnis() {
        var s = lauf.spiel;
        if (lauf.frei) { ergebnisFrei(s); return; }
        var erg = { kristalle: s.gesammelt, gesamt: s.gesamt, brauche: s.brauche, schatz: s.schatz, schatzDa: s.schatzDa, autsch: lauf.autsch };
        var res = BK.levelGeschafft(lauf.welt, lauf.nr, erg);
        if (window.NUTZUNG) { NUTZUNG.ereignis('level', lauf.welt.id + '-' + (lauf.nr + 1), 'geschafft ' + res.sterne.filter(Boolean).length + '★'); }
        var f = BK.el('div');
        var titel = res.sterne.every(Boolean) ? 'Super-Spitze!' : (res.sterne.filter(Boolean).length === 2 ? 'Klasse!' : 'Geschafft!');
        f.appendChild(BK.el('h2', '', titel));
        var st = BK.el('div', 'gross-sterne');
        for (var i = 0; i < 3; i++) { st.appendChild(BK.el('span', '', '⭐')); }
        f.appendChild(st);
        var gr = BK.el('div', 'stern-gruende');
        var g3 = s.schatzDa ? '🧰 Schatz' : '❤️ Ohne Autsch';
        ['🚪 Ziel', '💎 Alle ' + s.gesammelt + '/' + s.gesamt, g3].forEach(function (t, i) { gr.appendChild(BK.el('div', res.sterne[i] ? 'an' : '', t)); });
        f.appendChild(gr);
        var beute = BK.el('div', 'beute');
        var b1 = BK.el('div'); var kb = BK.ui.kristallBild(lauf.thema, 36); kb.style.width = '36px'; b1.appendChild(kb); b1.appendChild(BK.el('span', '', s.gesammelt + '/' + s.gesamt));
        var b2 = BK.el('div'); b2.appendChild(BK.el('span', 'muenze-ico')); var mz = BK.el('span', '', '+0'); b2.appendChild(mz);
        beute.appendChild(b1); beute.appendChild(b2);
        f.appendChild(beute);
        var reihe = BK.el('div', 'reihe');
        var w = lauf.welt, naechst = lauf.nr + 1 < w.level.length ? { wi: lauf.wi, nr: lauf.nr + 1 } : (lauf.wi + 1 < BK.welten.length && BK.weltFrei(lauf.wi + 1) ? { wi: lauf.wi + 1, nr: 0 } : null);
        reihe.appendChild(BK.ui.knopf('🗺️', 'blau', zurKarte, 'rund'));
        reihe.appendChild(BK.ui.knopf('↻', 'orange', function () { BK.ui.zu(); nochmal(null); }, 'rund'));
        if (naechst) { reihe.appendChild(BK.ui.knopf('Weiter ▶', 'gruen', function () { BK.ui.zu(); BK.menue.levelStart(naechst.wi, naechst.nr); }, 'gross')); }
        reihe.style.visibility = 'hidden';
        f.appendChild(reihe);
        BK.ui.fenster(f, 'ergebnis');
        // stars one by one, then coins counting up, then gifts
        var schritt = 0;
        function naechsterStern() {
            if (schritt < 3) {
                if (res.sterne[schritt]) { st.children[schritt].classList.add('an'); BK.klang.sfx('stern', schritt); }
                schritt++;
                setTimeout(naechsterStern, 300);
                return;
            }
            var n = 0, ziel = res.muenzen, step = Math.max(1, Math.ceil(ziel / 16));
            var iv = setInterval(function () {
                n = Math.min(ziel, n + step); mz.textContent = '+' + n; BK.klang.sfx('muenze');
                if (n >= ziel) { clearInterval(iv); BK.ui.muenzen(true); setTimeout(belohnungen, 150); }
            }, 45);
        }
        // buttons at once - trophies and world rewards are announced beside them, nobody has to wait for them
        function belohnungen() {
            if (res.finale) { res.finale = false; BK.finale(function () { BK.ui.fenster(f, 'ergebnis'); belohnungen(); }); return; }
            reihe.style.visibility = '';
            if (res.geschenk) {
                var gb = BK.ui.knopf('🎁 Geschenk öffnen!', 'pink', function () {
                    BK.geschenkZeigen(res.geschenk, function () { BK.ui.fenster(f, 'ergebnis'); gb.remove(); });
                }, 'mittel');
                gb.style.animation = 'puls 1s infinite';
                reihe.insertBefore(gb, reihe.firstChild);
            }
            var liste = [];
            res.weltTeile.forEach(function (t) { liste.push(function () { BK.ui.toast('Welt geschafft! Neu: ' + t.n, t); BK.klang.sfx('schatz'); }); });
            res.pokale.forEach(function (p) { liste.push(function () { BK.ui.toast('Pokal: ' + p.n + ' ' + p.ico, BK.pokalLohn(p.id)[0]); BK.klang.sfx('offen'); }); });
            (function melde() { if (liste.length) { liste.shift()(); setTimeout(melde, 1900); } })();
        }        setTimeout(naechsterStern, 450);
    }

    // end of a free level (daily, surprise, own): coins once, then the owner adds its buttons
    function ergebnisFrei(s) {
        var fr = lauf.frei, m = fr.muenzen ? fr.muenzen(s) : 0;
        if (m) { BK.stand.muenzen += m; BK.speichern(); }
        if (window.NUTZUNG) { NUTZUNG.ereignis('spiel', fr.art, 'geschafft', fr.titel); }
        var f = BK.el('div');
        f.appendChild(BK.el('h2', '', 'Geschafft!'));
        f.appendChild(BK.ui.figurBild(BK.stand.figur, 170, { t: 0.5, blick: 1, jubel: 0.2 })).style.width = '170px';
        var beute = BK.el('div', 'beute'), b1 = BK.el('div'), kb = BK.ui.kristallBild(lauf.thema, 36); kb.style.width = '36px';
        b1.appendChild(kb); b1.appendChild(BK.el('span', '', s.gesammelt + '/' + s.gesamt)); beute.appendChild(b1);
        if (m) { var b2 = BK.el('div'); b2.appendChild(BK.el('span', 'muenze-ico')); b2.appendChild(BK.el('span', '', '+' + m)); beute.appendChild(b2); }
        f.appendChild(beute);
        var reihe = BK.el('div', 'reihe');
        reihe.appendChild(BK.ui.knopf('🏠', 'blau', zurKarte, 'rund'));
        reihe.appendChild(BK.ui.knopf('↻', 'orange', function () { BK.ui.zu(); nochmal(null); }, 'rund'));
        f.appendChild(reihe);
        BK.ui.fenster(f, 'ergebnis'); BK.klang.sfx('schatz'); BK.ui.muenzen(true);
        if (fr.fertig) { fr.fertig(f, reihe, s); }
    }

    // ------------------------------------------------------------------ pause
    function pause() {
        if (BK.ui.aktuell() !== 'spiel' || BK.ui.offen() || ['ergebnis', 'sieg', 'spulen'].indexOf(lauf.zustand) >= 0) { return; }
        BK.grafik.flug = null; BK.grafik.rueckspul = false;
        BK.klang.musikLeise(true);
        var f = BK.el('div');
        f.appendChild(BK.el('h2', '', 'Pause'));
        f.appendChild(BK.el('p', '', lauf.frei ? lauf.frei.titel : lauf.welt.name + ' · Level ' + (lauf.nr + 1)));
        var k = BK.el('div', 'pause-knoepfe');
        k.appendChild(BK.ui.knopf('▶ Weiter', 'gruen', function () { BK.ui.zu(); BK.klang.musikLeise(false); BK.steuer.loslassen(); zustand('wartet'); }, 'gross'));
        k.appendChild(BK.ui.knopf('↻ Neu starten', 'orange', function () { BK.ui.zu(); nochmal(null); }));
        k.appendChild(BK.ui.knopf('🗺️ Zur Karte', 'blau', zurKarte));
        var tn = BK.ui.knopf(BK.stand.musik ? '🎵 Musik an' : '🎵 Musik aus', 'lila', function () {
            BK.stand.musik = !BK.stand.musik; BK.speichern(); tn.innerHTML = BK.stand.musik ? '🎵 Musik an' : '🎵 Musik aus';
        });
        k.appendChild(tn);
        f.appendChild(k);
        BK.ui.fenster(f);
    }
    BK.an('pause', pause);

    // ------------------------------------------------------------------ start-up
    function start() {
        BK.laden();
        // usage statistics on this device (js/nutzung.js); parents' view: hold the logo 3 s, or ?nutzung=1
        if (window.NUTZUNG) {
            NUTZUNG.start('BuddelKING', { farbe: '#7048e8' });
            var SCHIRM_NAME = { titel: 'Titelbild', welten: 'Weltenkarte', levels: 'Levelauswahl', werkstatt: 'Kleiderschrank', pokale: 'Pokale', regal: 'Meine Level', bau: 'Baukasten' };
            BK.an('schirm', function (id) { if (SCHIRM_NAME[id]) { NUTZUNG.aktiv('schirm', id, SCHIRM_NAME[id]); } });
            NUTZUNG.knopf(BK.$('logo'));
            NUTZUNG.ecke('oben-rechts');
        }
        BK.grafik.init(BK.$('spielbild'));
        BK.steuer.init(BK.$('spielbild'), BK.$('kreuz'));
        window.addEventListener('resize', function () { BK.grafik.groesse(); if (BK.ui.aktuell() === 'levels') { BK.menue.levels(BK.menue.letzteWelt || 0); } });
        BK.$('h-pause').addEventListener('click', function () { BK.klang.sfx('klick'); pause(); });
        var ab = BK.$('a-bombe');
        function bombe(e) { e.preventDefault(); e.stopPropagation(); BK.steuer.bombeDruecken(); BK.melde('eingabe'); if (lauf.zustand === 'wartet') { zustand('laeuft'); lauf.acc = BK.TICK; } }
        ab.addEventListener('touchstart', bombe, { passive: false }); ab.addEventListener('mousedown', bombe);
        var rk = BK.$('a-rueck');
        function rAn(e) { e.preventDefault(); e.stopPropagation(); BK.steuer.setzeRueck(true); }
        function rAus(e) { e.preventDefault(); BK.steuer.setzeRueck(false); }
        rk.addEventListener('touchstart', rAn, { passive: false }); rk.addEventListener('touchend', rAus); rk.addEventListener('touchcancel', rAus);
        rk.addEventListener('mousedown', rAn); rk.addEventListener('mouseup', rAus); rk.addEventListener('mouseleave', rAus);
        BK.$('t-spielen').addEventListener('click', function () {
            BK.klang.entsperren(); BK.klang.sfx('auf');
            if (BK.stand.erstesMal) { BK.stand.erstesMal = false; BK.speichern(); BK.werkstatt('welten'); BK.ui.toast('Such dir deine Figur aus!'); BK.vorlesen('Such dir deine Figur aus!'); return; }
            BK.menue.welten();
        });
        BK.$('t-figur').addEventListener('click', function () { BK.klang.entsperren(); BK.klang.sfx('auf'); BK.werkstatt(); });
        BK.$('t-pokale').addEventListener('click', function () { BK.klang.entsperren(); BK.klang.sfx('auf'); BK.pokaleSchirm(); });
        BK.$('t-ton').addEventListener('click', function () {
            BK.klang.entsperren();
            BK.stand.ton = !BK.stand.ton; BK.stand.musik = BK.stand.ton; BK.speichern();
            BK.$('t-ton').querySelector('.ico').textContent = BK.stand.ton ? '🔊' : '🔇';
            if (BK.stand.ton) { BK.klang.sfx('auf'); }
        });
        document.addEventListener('visibilitychange', function () { if (document.hidden) { pause(); BK.klang.musikStopp(); BK.speichern(); } else { BK.klang.wieder(); } });
        document.addEventListener('pointerdown', function () { BK.klang.entsperren(); }, { passive: true, capture: true });
        // ask the browser to keep the save game (Safari may clear the storage of pages that are not used for a while)
        if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function () { }); }
        BK.$('a-hilfe').addEventListener('click', hilfe);
        BK.kaeferBild(BK.$('a-hilfe').querySelector('canvas').getContext('2d'), 72, 78, 205, 0.17);
        BK.$('kreuz-an').addEventListener('click', function () { BK.klang.sfx('klick'); kreuzSetzen(true); });
        document.querySelector('#kreuz .k-mitte').addEventListener('click', function () { BK.klang.sfx('klick'); kreuzSetzen(false); });
        BK.an('schirm', function (id) {
            if (id === 'titel' || id === 'welten' || id === 'regal') { BK.klang.musikStart(BK.themen.garten); BK.klang.musikLeise(false); }
            if (id !== 'spiel') { BK.steuer.aktiv = false; }
        });
        BK.$('t-tag').addEventListener('click', function () { BK.klang.entsperren(); BK.klang.sfx('auf'); BK.tagesLevel(); });
        BK.$('t-wuerfel').addEventListener('click', function () { BK.klang.entsperren(); BK.klang.sfx('wusch'); BK.wuerfelLevel(); });
        BK.$('t-bau').addEventListener('click', function () { BK.klang.entsperren(); BK.klang.sfx('auf'); BK.baukasten(); });
        BK.baukastenInit();
        BK.$('geschenke').addEventListener('click', function () { BK.klang.sfx('auf'); BK.geschenkeOeffnen(function () { geschenkKnopf(); if (BK.ui.aktuell() === 'titel') { BK.menue.titel(); } }); });
        function geschenkKnopf() { var n = BK.stand.geschenke.length, g = BK.$('geschenke'); g.hidden = !n || ['titel', 'welten', 'levels'].indexOf(BK.ui.aktuell()) < 0; g.querySelector('b').textContent = n; }
        BK.an('schirm', geschenkKnopf);
        // URL switches for testing: ?level=garten-3  ?schirm=werkstatt
        if (BK.url.demo) {
            // ?demo=<theme>: a test level with every kind of tile, in that theme (developer switch)
            BK.welten.push({ id: 'demo', nr: 99, name: 'Demo', thema: BK.url.demo, level: [{ name: 'Alles auf einmal', brauche: 2, karte: BK.DEMO }] });
            BK.spielStart(BK.welten.length - 1, 0, null);
        } else if (BK.url.level) {
            var l = BK.levelById(BK.url.level);
            if (l) { BK.spielStart(BK.welten.indexOf(l.welt), l.nr, BK.url.ausr || null); }
        } else if (BK.url.schirm === 'werkstatt') { BK.werkstatt(); }
        else if (BK.url.schirm === 'welten') { if (BK.url.welt) { BK.menue.letzteWelt = +BK.url.welt; } BK.menue.welten(); }
        else if (BK.url.schirm === 'pokale') { BK.pokaleSchirm(); }
        else if (BK.url.schirm === 'regal') { BK.baukasten(); }
        else if (BK.url.schirm === 'bau') { BK.baukasten(); BK.bauTest.bauen(0); }
        else if (BK.url.schirm === 'tag') { BK.tagesLevel(); }
        else if (BK.url.schirm === 'finale') { BK.finale(BK.menue.titel); }
        else if (BK.url.schirm === 'levels') { BK.menue.levels(+(BK.url.welt || 0)); if (BK.url.levelstart) { BK.stand.zahl.kraefte = { schild: 1, magnet: 1, bombe: 1 }; BK.stand.muenzen = 50; BK.menue.levelStart(+(BK.url.welt || 0), +BK.url.levelstart - 1); } }
        else { BK.menue.titel(); }
        requestAnimationFrame(bild);
        // offline store and always the newest version (js/frisch.js, same file in all apps); the sign is on the title screen
        if (window.FRISCH && !BK.url.selbsttest) {
            FRISCH.start({ version: BK.VERSION, aktiv: location.protocol === 'https:' || !!BK.url.sw, ruhig: function () { return BK.ui.aktuell() === 'titel' && !BK.ui.offen(); } });
        }
        if (BK.url.zug) { BK.testZuege(BK.url.zug); }
        if (BK.url.hilfe) { setTimeout(hilfe, 300); }
        if (BK.url.selbsttest) { var st = document.createElement('script'); st.src = 'js/selbsttest.js'; document.body.appendChild(st); }
    }
    // test switch ?zug=RRRDD.. : feeds moves so screenshots show a game in progress
    BK.testZuege = function (folge) {
        var map = { U: 1, R: 2, D: 3, L: 4, '.': 0, B: 0 };
        var s = lauf.spiel; if (!s) { return; }
        zustand('laeuft');
        for (var i = 0; i < folge.length; i++) {
            lauf.verlauf.push(s.kopie());
            s.schritt({ r: map[folge[i]] || 0, bombe: folge[i] === 'B' });
            verarbeite(s.ereignisse);
            if (s.aua || s.ende) { break; }
        }
        hudAktuell(true);
        BK.steuer.aktiv = false;
        zustand(s.ende ? 'ergebnis' : 'wartet');
        if (s.ende) { ergebnis(); }
    };
    BK.DEMO = [
        '######################',
        '#P..F..O..*..^..X.FT.#',
        '#....... ....... ....#',
        '#.==. k  .1.1..iiii..#',
        '#.MM.    .r.R.u.U.y.Y#',
        '#..... f ......%%%...#',
        '#F.HSBDZNVL.*....E...#',
        '######################'
    ];
    BK.oeffne = function (id) {
        if (id === 'titel') { BK.menue.titel(); } else if (id === 'welten') { BK.menue.welten(); } else if (id === 'levels') { BK.menue.levels(BK.menue.letzteWelt || 0); } else { BK.ui.zeige(id); }
    };
    BK.lauf = lauf;
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
