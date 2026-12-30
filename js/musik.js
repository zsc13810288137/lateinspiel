// Hintergrundmusik aus Audiodateien im Ordner musik/ (freie Lizenzen, siehe musik/LIZENZEN.md).
// Neue Musik: Datei in musik/ legen und unten in STILE eintragen.
{
const STILE = {
  roma: "musik/roma.mp3",
  graecia: "musik/graecia.mp3",
  aegyptus: "musik/aegyptus.mp3"
};
let audio = null, stil = null, fade = null, ctx = null, master = null;
const lautstaerke = .45;
function blende(ziel, ms, fertig) {
  clearInterval(fade); if (!audio) return fertig?.();
  const start = audio.volume, schritte = 20; let i = 0;
  fade = setInterval(() => { i++; audio.volume = Math.max(0, Math.min(1, start + (ziel - start) * i / schritte)); if (i >= schritte) { clearInterval(fade); fertig?.(); } }, ms / schritte);
}
function tief(n, spiel) {
  try {
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); master = ctx.createGain(); master.gain.value = .25; master.connect(ctx.destination); }
    ctx.resume?.(); spiel(ctx.currentTime, master);
  } catch (e) {}
}
function rauschen(t, aus, dauer, f0, f1, laut) {
  const b = ctx.createBuffer(1, ctx.sampleRate * dauer, ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const q = ctx.createBufferSource(), l = ctx.createBiquadFilter(), g = ctx.createGain(); q.buffer = b; l.type = "lowpass"; l.frequency.setValueAtTime(f0, t); l.frequency.exponentialRampToValueAtTime(f1, t + dauer);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + .1); g.gain.exponentialRampToValueAtTime(.0001, t + dauer); q.connect(l); l.connect(g); g.connect(aus); q.start(t);
}
window.Musik = {
  stile: Object.keys(STILE),
  spielen(name) {
    if (!STILE[name]) return this.aus();
    if (stil === name && audio && !audio.paused) return;
    const neu = () => {
      audio = new Audio(STILE[name]); audio.loop = true; audio.volume = 0; stil = name;
      audio.play().then(() => blende(lautstaerke, 1500)).catch(() => {});
    };
    if (audio) blende(0, 600, () => { audio.pause(); neu(); }); else neu();
  },
  aus() { stil = null; if (audio) { const a = audio; blende(0, 800, () => a.pause()); } },
  // leiser Klick beim Tippen auf Knöpfe
  klick() {
    try {
      if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); master = ctx.createGain(); master.gain.value = .25; master.connect(ctx.destination); }
      ctx.resume?.(); const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle"; o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(990, t + .05);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.25, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + .08);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + .1);
    } catch (e) {}
  },
  // Geräusche im Labyrinth: Herzschlag (0–1 = Nähe), schwere Steintür, Brüllen
  herz(n) { tief(n, (t, aus) => { for (const [s, f] of [[0, 62], [.2, 50]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f * 1.7, t + s); o.frequency.exponentialRampToValueAtTime(f, t + s + .08); g.gain.setValueAtTime(.0001, t + s); g.gain.exponentialRampToValueAtTime(1.2 + n * 2.4, t + s + .02); g.gain.exponentialRampToValueAtTime(.0001, t + s + .2); o.connect(g); g.connect(aus); o.start(t + s); o.stop(t + s + .25); } }); },
  stein() { tief(1, (t, aus) => rauschen(t, aus, 1.5, 260, 120, 1.6)); },
  bruell() { tief(1, (t, aus) => { rauschen(t, aus, 1.1, 700, 180, 1.2); const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sawtooth"; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(48, t + 1); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.7, t + .08); g.gain.exponentialRampToValueAtTime(.0001, t + 1.1); o.connect(g); g.connect(aus); o.start(t); o.stop(t + 1.2); }); },
  // kurze Klänge für richtig / falsch (Web Audio)
  effekt(ok) {
    try {
      if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; ctx = new AC(); master = ctx.createGain(); master.gain.value = .25; master.connect(ctx.destination); }
      ctx.resume?.(); const t = ctx.currentTime;
      const ton = (f, s, d) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + s); g.gain.exponentialRampToValueAtTime(.6, t + s + .01); g.gain.exponentialRampToValueAtTime(.0001, t + s + d); o.connect(g); g.connect(master); o.start(t + s); o.stop(t + s + d + .05); };
      if (ok) { ton(880, 0, .25); ton(1318.5, .09, .35); } else { ton(220, 0, .25); ton(196, .12, .3); }
    } catch (e) {}
  }
};
document.addEventListener("visibilitychange", () => { if (!audio) return; if (document.hidden) audio.pause(); else if (stil) audio.play().catch(() => {}); });
}
