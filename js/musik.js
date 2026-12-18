// Hintergrundmusik, live im Browser erzeugt (Web Audio, keine Audiodateien).
// Stile: roma (Leier, dorisch), graecia (Aulos-Flöte, phrygisch), aegyptus (Harfe, Sistrum, Trommel).
{
const STILE = {
  roma: { root: 146.83, skala: [0, 2, 3, 5, 7, 9, 10], tempo: 84, stimme: "leier", trommel: false },
  graecia: { root: 164.81, skala: [0, 1, 3, 5, 7, 8, 10], tempo: 66, stimme: "aulos", trommel: false },
  aegyptus: { root: 146.83, skala: [0, 1, 4, 5, 7, 8, 11], tempo: 96, stimme: "leier", trommel: true }
};
let ctx = null, master = null, timer = null, stil = null, naechste = 0, schritt = 0, grad = 0, drone = [];
const hz = (st, n) => st.root * 2 ** ((st.skala[((n % 7) + 7) % 7] + 12 * Math.floor(n / 7)) / 12);

function start() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600;
    master.connect(lp); lp.connect(ctx.destination);
  }
  ctx.resume?.();
  return true;
}
function ton(f, t, dauer, art, laut = .5) {
  const g = ctx.createGain(); g.connect(master);
  if (art === "aulos") {
    const o = ctx.createOscillator(), vib = ctx.createOscillator(), vg = ctx.createGain(), fl = ctx.createBiquadFilter();
    o.type = "sawtooth"; o.frequency.value = f * 2; fl.type = "lowpass"; fl.frequency.value = f * 5; fl.Q.value = 2;
    vib.frequency.value = 5; vg.gain.value = f * .012; vib.connect(vg); vg.connect(o.frequency);
    o.connect(fl); fl.connect(g);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut * .22, t + .08); g.gain.setValueAtTime(laut * .22, t + dauer * .7); g.gain.linearRampToValueAtTime(0, t + dauer);
    o.start(t); vib.start(t); o.stop(t + dauer + .05); vib.stop(t + dauer + .05);
  } else {
    [1, 2, 3].forEach((h, i) => {
      const o = ctx.createOscillator(), gg = ctx.createGain(); o.type = i ? "sine" : "triangle"; o.frequency.value = f * h;
      gg.gain.value = [1, .35, .15][i]; o.connect(gg); gg.connect(g); o.start(t); o.stop(t + dauer * 2.5);
    });
    g.gain.setValueAtTime(laut * .4, t); g.gain.exponentialRampToValueAtTime(.001, t + dauer * 2.4);
  }
}
function rauschen(t, laut, dauer, freq) {
  const b = ctx.createBuffer(1, ctx.sampleRate * dauer, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = b; f.type = "bandpass"; f.frequency.value = freq; g.gain.value = laut; s.connect(f); f.connect(g); g.connect(master); s.start(t);
}
function trommel(t) {
  const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(55, t + .25);
  g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .35); o.connect(g); g.connect(master); o.start(t); o.stop(t + .4);
}
function droneStart(st) {
  drone.forEach(o => { try { o.stop(); } catch (e) {} }); drone = [];
  [st.root / 2, st.root * .75].forEach((f, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = "sine"; o.frequency.value = f; g.gain.value = i ? .05 : .08;
    lfo.frequency.value = .07 + i * .05; lg.gain.value = .03; lfo.connect(lg); lg.connect(g.gain);
    o.connect(g); g.connect(master); o.start(); lfo.start(); drone.push(o, lfo);
  });
}
function planen() {
  const st = STILE[stil], takt = 60 / st.tempo / 2;
  while (naechste < ctx.currentTime + .3) {
    const pos = schritt % 16, t = naechste;
    const spielt = st.stimme === "aulos" ? pos % 4 === 0 || (pos % 2 === 0 && Math.random() < .3) : Math.random() < (pos % 2 ? .35 : .75);
    if (pos === 0 && schritt % 64 === 48) { /* Atempause am Ende einer Phrase */ }
    else if (spielt) {
      grad += [-2, -1, -1, 0, 1, 1, 2][Math.random() * 7 | 0]; grad = Math.max(0, Math.min(11, grad));
      if (pos === 0 && Math.random() < .5) grad = [0, 4, 7][Math.random() * 3 | 0];
      ton(hz(st, grad + 7), t, st.stimme === "aulos" ? takt * (2 + (Math.random() * 3 | 0)) : takt * 1.6, st.stimme, .5 + Math.random() * .3);
      if (st.stimme === "leier" && pos % 8 === 0) ton(hz(st, grad + 3), t + .02, takt * 2, "leier", .3);
    }
    if (st.trommel) { if (pos === 0 || pos === 6 || pos === 10) trommel(t); if (pos % 4 === 2) rauschen(t, .25, .12, 7000); }
    naechste += takt; schritt++;
  }
}
window.Musik = {
  stile: Object.keys(STILE),
  spielen(name) {
    if (!STILE[name]) return this.aus();
    if (!start()) return;
    stil = name; schritt = 0; grad = 0; naechste = ctx.currentTime + .1;
    master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(.35, ctx.currentTime, .6);
    droneStart(STILE[name]);
    clearInterval(timer); timer = setInterval(planen, 100);
  },
  aus() {
    clearInterval(timer); timer = null; stil = null;
    if (ctx) { master.gain.setTargetAtTime(0, ctx.currentTime, .3); setTimeout(() => { if (!stil) { drone.forEach(o => { try { o.stop(); } catch (e) {} }); drone = []; } }, 1200); }
  },
  // kleine Klänge für richtig / falsch
  effekt(ok) {
    if (!start()) return; const t = ctx.currentTime, g = master.gain.value;
    if (g < .05) { master.gain.cancelScheduledValues(t); master.gain.setValueAtTime(.35, t); master.gain.setTargetAtTime(0, t + .6, .2); }
    if (ok) { ton(659, t, .15, "leier", .7); ton(988, t + .1, .25, "leier", .7); } else ton(196, t, .3, "leier", .6);
  }
};
document.addEventListener("visibilitychange", () => { if (!ctx) return; document.hidden ? ctx.suspend() : stil && ctx.resume(); });
}
