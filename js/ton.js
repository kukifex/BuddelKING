/* BuddelKING - ton.js: sound effects and background music, all synthesised with WebAudio (no sound files). */
(function () {
    var ac = null, haupt = null, sfxBus = null, musikBus = null, rausch = null;
    var musik = { an: false, thema: null, naechste: 0, schritt: 0, timer: null, muster: null };

    function init() {
        if (ac) { return true; }
        var AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) { return false; }
        ac = new AC();
        haupt = ac.createDynamicsCompressor(); haupt.connect(ac.destination);
        sfxBus = ac.createGain(); sfxBus.gain.value = 0.55; sfxBus.connect(haupt);
        musikBus = ac.createGain(); musikBus.gain.value = 0.22; musikBus.connect(haupt);
        var n = ac.sampleRate, b = ac.createBuffer(1, n, n), d = b.getChannelData(0);
        for (var i = 0; i < n; i++) { d[i] = Math.random() * 2 - 1; }
        rausch = b;
        return true;
    }
    function hz(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }
    // one tone: type, frequency (or [from, to]), start offset, duration, volume, bus
    function ton(typ, fr, ab, dauer, laut, bus, filter) {
        if (!ac) { return; }
        var t = ac.currentTime + (ab || 0);
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = typ;
        if (fr instanceof Array) { o.frequency.setValueAtTime(fr[0], t); o.frequency.exponentialRampToValueAtTime(Math.max(20, fr[1]), t + dauer); }
        else { o.frequency.setValueAtTime(fr, t); }
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(laut, t + Math.min(0.015, dauer * 0.2));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
        var ende = g;
        o.connect(g);
        if (filter) { var fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = filter; g.connect(fl); ende = fl; }
        ende.connect(bus || sfxBus);
        o.start(t); o.stop(t + dauer + 0.05);
    }
    function krach(ab, dauer, laut, fr, typ, bus, q) {
        if (!ac) { return; }
        var t = ac.currentTime + (ab || 0);
        var s = ac.createBufferSource(); s.buffer = rausch;
        var fl = ac.createBiquadFilter(); fl.type = typ || 'lowpass';
        if (fr instanceof Array) { fl.frequency.setValueAtTime(fr[0], t); fl.frequency.exponentialRampToValueAtTime(fr[1], t + dauer); } else { fl.frequency.value = fr || 1000; }
        fl.Q.value = q || 1;
        var g = ac.createGain();
        g.gain.setValueAtTime(laut, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
        s.connect(fl); fl.connect(g); g.connect(bus || sfxBus);
        s.start(t, Math.random() * 0.5); s.stop(t + dauer + 0.05);
    }

    var kombi = 0, kombiZeit = 0;
    var SFX = {
        grab: function () { krach(0, 0.09, 0.25, [1800, 300], 'lowpass'); ton('sine', [180, 90], 0, 0.08, 0.15); },
        kristall: function () {
            var jetzt = Date.now();
            kombi = jetzt - kombiZeit < 1500 ? Math.min(kombi + 1, 10) : 0; kombiZeit = jetzt;
            var basis = 76 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][kombi];
            ton('triangle', hz(basis), 0, 0.18, 0.3); ton('sine', hz(basis + 7), 0.05, 0.22, 0.22); ton('sine', hz(basis + 12), 0.1, 0.3, 0.15);
        },
        schatz: function () { [72, 76, 79, 84, 88].forEach(function (n, i) { ton('triangle', hz(n), i * 0.07, 0.4, 0.25); ton('sine', hz(n + 12), i * 0.07 + 0.02, 0.4, 0.1); }); },
        kraft: function () { for (var i = 0; i < 6; i++) { ton('square', hz(67 + i * 3), i * 0.04, 0.12, 0.08, null, 2500); } ton('sine', [400, 1600], 0, 0.35, 0.15); },
        land: function () { ton('sine', [140, 45], 0, 0.22, 0.45); krach(0, 0.15, 0.2, 400); },
        kristallLand: function () { ton('sine', hz(96), 0, 0.08, 0.08); },
        schieb: function () { krach(0, 0.18, 0.18, [600, 200], 'lowpass'); ton('sine', [90, 70], 0, 0.15, 0.15); },
        explosion: function () { krach(0, 0.9, 0.8, [3000, 80], 'lowpass'); ton('sine', [120, 30], 0, 0.6, 0.6); ton('square', [80, 30], 0, 0.3, 0.12, null, 400); },
        autsch: function () { ton('square', [600, 150], 0, 0.3, 0.12, null, 1800); ton('sine', [300, 90], 0.05, 0.35, 0.3); },
        schild: function () { ton('sine', [300, 900], 0, 0.25, 0.25); ton('triangle', hz(84), 0.1, 0.3, 0.15); },
        offen: function () { [60, 64, 67, 72].forEach(function (n, i) { ton('square', hz(n), i * 0.11, 0.22, 0.1, null, 3000); ton('triangle', hz(n + 12), i * 0.11, 0.3, 0.15); }); ton('triangle', hz(84), 0.5, 0.6, 0.2); },
        zu: function () { ton('square', [220, 180], 0, 0.12, 0.08, null, 900); ton('square', [180, 150], 0.13, 0.14, 0.08, null, 900); },
        tuer: function () { ton('sawtooth', [200, 400], 0, 0.25, 0.08, null, 1500); ton('triangle', hz(79), 0.2, 0.3, 0.2); },
        schluessel: function () { ton('triangle', hz(88), 0, 0.12, 0.2); ton('triangle', hz(93), 0.08, 0.2, 0.2); },
        tele: function () { ton('sine', [300, 1800], 0, 0.3, 0.2); ton('sine', [1800, 300], 0.15, 0.3, 0.15); },
        zisch: function () { krach(0, 0.6, 0.35, [6000, 2000], 'highpass'); },
        zauber: function () { for (var i = 0; i < 5; i++) { ton('sine', hz(84 + i * 4), i * 0.04, 0.15, 0.1); } },
        sieg: function () { [72, 76, 79, 84, 79, 84, 88].forEach(function (n, i) { ton('square', hz(n), i * 0.1, 0.18, 0.08, null, 3500); ton('triangle', hz(n), i * 0.1, 0.25, 0.2); }); },
        rutsch: function () { krach(0, 0.25, 0.12, [5000, 2500], 'bandpass', null, 3); },
        bohr: function () { ton('sawtooth', [120, 90], 0, 0.25, 0.12, null, 1200); krach(0, 0.25, 0.3, 1500, 'bandpass', null, 2); },
        heiss: function () { krach(0, 0.3, 0.2, [5000, 1500], 'highpass'); },
        klick: function () { ton('sine', [900, 600], 0, 0.06, 0.2); },
        auf: function () { ton('triangle', [500, 900], 0, 0.12, 0.2); },
        stern: function (n) { var b = 72 + (n || 0) * 5; ton('triangle', hz(b), 0, 0.35, 0.3); ton('sine', hz(b + 12), 0.03, 0.5, 0.15); krach(0, 0.3, 0.08, 8000, 'highpass'); },
        muenze: function () { ton('square', hz(88), 0, 0.06, 0.07, null, 4000); ton('square', hz(93), 0.06, 0.12, 0.07, null, 4000); },
        geschenk: function () { krach(0, 0.4, 0.2, [800, 6000], 'bandpass', null, 2); [67, 71, 74, 79, 83, 86].forEach(function (n, i) { ton('triangle', hz(n), 0.25 + i * 0.06, 0.4, 0.2); }); },
        rueck: function () { ton('sawtooth', [800, 200], 0, 0.5, 0.06, null, 1500); ton('sine', [600, 150], 0, 0.5, 0.15); },
        kaufen: function () { [79, 84, 91].forEach(function (n, i) { ton('square', hz(n), i * 0.07, 0.12, 0.08, null, 4000); }); },
        bombeLegen: function () { ton('sine', [400, 300], 0, 0.1, 0.2); krach(0, 0.6, 0.06, 6000, 'highpass'); },
        gegnerWeg: function () { ton('square', [800, 200], 0, 0.25, 0.08, null, 2000); },
        wusch: function () { krach(0, 0.25, 0.15, [400, 3000], 'bandpass', null, 1.5); }
    };

    BK.klang = {
        init: init,
        entsperren: function () {     // call from a touch / click
            if (!init()) { return; }
            if (ac.state === 'suspended') { ac.resume(); }
            // iOS: play one silent buffer inside the gesture
            var s = ac.createBufferSource(); s.buffer = ac.createBuffer(1, 1, 22050); s.connect(ac.destination); s.start(0);
        },
        sfx: function (name, arg) {
            if (!BK.stand.ton || !ac || !SFX[name]) { return; }
            try { SFX[name](arg); } catch (e) { }
        },
        musikStart: function (thema) {
            if (!init()) { return; }
            var mu = (thema && thema.musik) || { tempo: 110, grund: 60, skala: [0, 2, 4, 7, 9], saat: 1 };
            if (musik.an && musik.thema === mu) { return; }
            BK.klang.musikStopp();
            musik.thema = mu; musik.an = true; musik.schritt = 0;
            musik.muster = baueMuster(mu);
            musik.naechste = ac.currentTime + 0.1;
            musik.timer = setInterval(planen, 50);
        },
        musikStopp: function () { musik.an = false; if (musik.timer) { clearInterval(musik.timer); musik.timer = null; } },
        musikLeise: function (leise) { if (musikBus) { musikBus.gain.setTargetAtTime(leise ? 0.06 : 0.22, ac.currentTime, 0.3); } }
    };

    // ---- music: a 4-bar loop (16 steps per bar) generated from the theme's seed
    var FOLGEN = [[0, 5, 3, 4], [0, 3, 4, 0], [0, 4, 5, 3], [5, 3, 0, 4], [0, 0, 3, 4]];
    function baueMuster(mu) {
        var z = BK.saat(mu.saat * 977 + 1), sk = mu.skala, folge = FOLGEN[Math.floor(z() * FOLGEN.length)];
        var melodie = [], bass = [], akkord = [];
        var dur = [0, 2, 4, 5, 7, 9, 11];
        for (var takt = 0; takt < 4; takt++) {
            var stufe = folge[takt], wurzel = dur[stufe % 7];
            akkord.push([wurzel, wurzel + (stufe === 5 || stufe === 2 ? 3 : 4), wurzel + 7]);
            for (var st = 0; st < 16; st++) {
                bass.push(st % 4 === 0 ? wurzel - 12 : (st % 8 === 6 && z() < 0.5 ? wurzel - 5 : null));
                var spiel = st % 2 === 0 ? (st % 4 === 0 ? 0.85 : 0.55) : 0.15;
                if (z() < spiel) {
                    var stufeM = Math.floor(z() * sk.length), okt = z() < 0.25 ? 12 : 0;
                    melodie.push(sk[stufeM] + okt + (st === 0 ? 0 : 0));
                } else { melodie.push(null); }
            }
        }
        // second half answers the first: repeat bars 1-2 with a new ending
        for (var i = 32; i < 56; i++) { melodie[i] = melodie[i - 32]; }
        return { melodie: melodie, bass: bass, akkord: akkord };
    }
    function planen() {
        if (!musik.an || !ac) { return; }
        var mu = musik.thema, st = 60 / mu.tempo / 4;
        if (!BK.stand.musik) { musik.naechste = ac.currentTime + 0.1; return; }
        while (musik.naechste < ac.currentTime + 0.25) {
            var i = musik.schritt % 64, t0 = musik.naechste - ac.currentTime;
            var m = musik.muster, g = mu.grund;
            if (m.melodie[i] !== null) {
                ton(mu.klang === 'weich' ? 'sine' : 'triangle', hz(g + 12 + m.melodie[i]), t0, st * 1.8, 0.16, musikBus);
                if (mu.klang !== 'weich') { ton('square', hz(g + 12 + m.melodie[i]), t0, st * 1.2, 0.025, musikBus, 1800); }
            }
            if (m.bass[i] !== null) { ton('triangle', hz(g + m.bass[i] - 12), t0, st * 3, 0.3, musikBus); }
            if (i % 16 === 0) {
                var a = m.akkord[Math.floor(i / 16)];
                for (var k = 0; k < 3; k++) { ton('sine', hz(g + a[k]), t0, st * 15, 0.045, musikBus); }
            }
            if (i % 4 === 0) { ton('sine', [150, 50], t0, 0.12, i % 8 === 0 ? 0.35 : 0.2, musikBus); }
            if (i % 4 === 2) { krach(t0, 0.05, 0.06, 8000, 'highpass', musikBus); }
            if (i % 8 === 4 && mu.klang === 'froh') { krach(t0, 0.12, 0.08, 1800, 'bandpass', musikBus, 0.8); }
            musik.naechste += st;
            musik.schritt++;
        }
    }
})();
