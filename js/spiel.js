{
const T = {
  de: { karten:"Karten", reise:"Deine Reise zum Olymp", intro:"Löse an jeder Station die Aufgaben der Götter. Für jede geschaffte Lektion bekommst du eine Götterkarte.",
    lektion:"Lektion", bald:"kommt bald", grammatik:"Grammatik", vokabeln:"Vokabeln dieser Lektion",
    g1:"Vokabel-Orakel", g1d:"Latein → Deutsch", g2:"Hermes' Botschaft", g2d:"Deutsch → Latein",
    g3:"Formen-Schmiede", g3d:"Singular, Plural und Endungen", g4:"Satz-Rätsel", g4d:"Sätze übersetzen",
    was:"Was bedeutet …", wie:"Wie heißt auf Latein …", plural:"Plural von", sing:"Singular von", form:"Welche Form passt?",
    er:"er/sie/es", sie:"sie (Plural)", bed:"Was heißt:", uebers:"Übersetze:", richtig:["Optime!","Recte!","Bene!","Perfekt!"],
    falsch:"Leider nicht. Richtig ist:", weiter:"Weiter", frage:"Frage", von:"von", fertig:"Geschafft!", nochmal:"Nochmal",
    zurueck:"Zur Lektion", punkte:"Punkte", neueKarte:"Neue Götterkarte!", sammlung:"Deine Götterkarten",
    sammlungd:"Schließe alle vier Spiele einer Lektion mit mindestens einem Stern ab, um ihre Karte zu bekommen.",
    gesperrt:"Noch versteckt", vokhinweis:"Neue Wörter aus dem Lektionstext von prima N.",
    karte:"Zur Karte", beenden:"Beenden", musik:"Musik", aus:"Aus", roma:"Rom", graecia:"Griechenland", aegyptus:"Ägypten", toene:"Klänge bei Antworten", musikd:"Tippe auf eine Musik. Bei manchen iPads muss der Lautlos-Schalter aus sein.", sichern:"Fortschritt sichern oder übertragen", sichernd:"Kopiere diesen Code und bewahre ihn auf. Auf einem anderen Gerät fügst du ihn unten ein und tippst auf Laden.", kopieren:"Code kopieren", einfuegen:"Code hier einfügen", laden:"Laden", gesch:"Geschichte", geschd:"Lies zuerst die Geschichte dieser Lektion. Tippe auf ein Wort, um es zu übersetzen.", lesen:"Lesen", uebersetzung:"Übersetzung", gelesen:"Fertig gelesen", zuUebungen:"Zu den Übungen", unbekannt:"(nicht in der Vokabelliste)" },
  en: { karten:"Cards", reise:"Your journey to Olympus", intro:"Solve the gods' tasks at every station. Each lesson you finish earns you a god card.",
    lektion:"Lesson", bald:"coming soon", grammatik:"Grammar", vokabeln:"Words in this lesson",
    g1:"Word Oracle", g1d:"Latin → English", g2:"Hermes' Message", g2d:"English → Latin",
    g3:"Form Forge", g3d:"Singular, plural and endings", g4:"Sentence Riddle", g4d:"Translate sentences",
    was:"What does this mean …", wie:"What is the Latin for …", plural:"Plural of", sing:"Singular of", form:"Which form fits?",
    er:"he/she/it", sie:"they", bed:"What does this mean:", uebers:"Translate:", richtig:["Optime!","Recte!","Well done!","Perfect!"],
    falsch:"Not quite. The answer is:", weiter:"Next", frage:"Question", von:"of", fertig:"Done!", nochmal:"Play again",
    zurueck:"Back to lesson", punkte:"points", neueKarte:"New god card!", sammlung:"Your god cards",
    sammlungd:"Finish all four games of a lesson with at least one star to win its card.",
    gesperrt:"Still hidden", vokhinweis:"New words from the prima N lesson text.",
    karte:"To the map", beenden:"Quit", musik:"Music", aus:"Off", roma:"Rome", graecia:"Greece", aegyptus:"Egypt", toene:"Sounds for answers", musikd:"Tap a style of music. On some iPads the silent switch must be off.", sichern:"Back up or move your progress", sichernd:"Copy this code and keep it safe. On another device, paste it below and tap Load.", kopieren:"Copy code", einfuegen:"Paste code here", laden:"Load", gesch:"Story", geschd:"Read the story of this lesson first. Tap a word to translate it.", lesen:"Read", uebersetzung:"Translation", gelesen:"Finished reading", zuUebungen:"To the exercises", unbekannt:"(not in the word list)" }
};
const KEY = "lateinspiel.v1";
let S = { lang:"de", xp:0, sterne:{}, karten:[] };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const t = k => T[S.lang][k];
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => mix(a).slice(0, n);
const LEK = window.Lateinspiel.daten, lek = nr => LEK[nr];
const STAT = KURS.stationen, stat = nr => STAT.find(x => x.nr === nr);
const bg = nr => { const x = stat(nr) || {}; $("#bg").innerHTML = nr ? szene(x.szene, x.himmel) : ""; document.body.classList.toggle("mitbg", !!nr); };
const sterneVon = (nr, g) => S.sterne[nr + "-" + g] || 0;
const sternText = n => "★".repeat(n) + "☆".repeat(3 - n);

const BILDER = { eule: `<svg viewBox="0 0 200 150" aria-hidden="true"><ellipse cx="100" cy="90" rx="46" ry="52" fill="#b08a5a"/><ellipse cx="100" cy="104" rx="30" ry="36" fill="#e8d3b0"/>
<circle cx="82" cy="72" r="17" fill="#fff"/><circle cx="118" cy="72" r="17" fill="#fff"/><circle cx="84" cy="74" r="8" fill="#10282b"/><circle cx="116" cy="74" r="8" fill="#10282b"/>
<path d="M94 86 L100 98 L106 86Z" fill="#e9b949"/><path d="M60 50 L74 60 L66 40Z M140 50 L126 60 L134 40Z" fill="#8a6a42"/>
<rect x="50" y="138" width="100" height="6" rx="3" fill="#6b4a2b"/></svg>` };

const medaille = n => `<svg viewBox="0 0 200 150" aria-hidden="true"><circle cx="100" cy="75" r="58" fill="#e9b949"/><circle cx="100" cy="75" r="46" fill="#f6d58a"/>
<path d="M58 110 q-20 -40 4 -78 M142 110 q20 -40 -4 -78" stroke="#5f8f5a" stroke-width="8" fill="none" stroke-linecap="round"/>
<text x="100" y="94" text-anchor="middle" font-family="Cinzel,serif" font-size="52" font-weight="800" fill="#07484f">${esc(n[0])}</text></svg>`;

function hud() {
  $("#mus").classList.toggle("an", !!S.musik);
  $("#xp").textContent = S.xp;
  $("#ncards").textContent = S.karten.length;
  $("#lang").textContent = S.lang === "de" ? "EN" : "DE";
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
}

function karte() {
  const done = nr => S.karten.includes(nr);
  bg(0);
  let jahr = 0;
  app.innerHTML = `<section class="scene">${szene("tempel", "tag", t("reise"))}<div class="cap"><h1>${t("reise")}</h1><p>${t("intro")}</p></div></section>
  ${STAT.map(({ nr, de, en, jahr: j }) => {
    const offen = !!lek(nr), kopf = j !== jahr ? `${jahr ? "</div>" : ""}<h3 class="jahr">${esc(KURS.jahre[j]?.[S.lang] || j)}</h3><div class="path">` : "";
    jahr = j;
    return kopf + `<button class="stop ${offen ? "" : "locked"} ${done(nr) ? "done" : ""}" ${offen ? `data-l="${nr}"` : "disabled"}>
      <span class="num">${nr}</span><span><b>${esc(S.lang === "de" ? de : en)}</b><small>${t("lektion")} ${nr}${offen ? "" : " · " + t("bald")}</small></span></button>`;
  }).join("")}</div>`;
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => geh("lektion-" + b.dataset.l));
  hud(); scrollTo(0, 0);
}

const SPIELE = ["g1", "g2", "g3", "g4"];
function lektion(nr) {
  const L = lek(nr); if (!L) return karte();
  bg(nr);
  const st = stat(nr) || {};
  app.innerHTML = `<section class="scene">${szene(st.szene, st.himmel, L.ort[S.lang]).replace(/xMidYMax/, "xMidYMid")}<div class="cap"><h1>${t("lektion")} ${nr}: ${esc(L.titel[S.lang])}</h1><p>${esc(L.ort[S.lang])}</p></div></section><div style="height:22px"></div>
  <div class="gram"><b>${t("grammatik")}:</b> ${L.grammatik[S.lang]}</div>
  ${L.geschichte ? `<button class="story" id="story"><span><h3>${t("gesch")}: ${esc(L.geschichte.titel[S.lang])}</h3><p>${t("geschd")}</p></span><span class="stars">${S.gelesen?.includes(nr) ? "★" : "☆"}</span></button>` : ""}
  <div class="games">${SPIELE.map(g => `<button class="game" data-g="${g}"><h3>${t(g)}</h3><p>${t(g + "d")}</p><span class="stars">${sternText(sterneVon(nr, g))}</span></button>`).join("")}</div>
  <section class="vocab"><h3>${t("vokabeln")}</h3><p class="note">${t("vokhinweis")}</p>
  <div class="scroll"><table>${L.vokabeln.map(v => `<tr><td>${esc(v.la)}${v.pl ? ", Pl. " + esc(v.pl) : ""}</td><td>${esc(v[S.lang])}</td></tr>`).join("")}</table></div></section>`;
  app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => geh(`spiel-${nr}-${b.dataset.g}`));
  if (L.geschichte) $("#story").onclick = () => geh("geschichte-" + nr);
  hud(); scrollTo(0, 0);
}

// Fragen bauen: {ask, big, opts:[...], ok:index}
function frage(ask, big, richtig, falsche) {
  const opts = mix([richtig, ...[...new Set(falsche)].filter(x => x && x !== richtig).slice(0, 3)]);
  return { ask, big, opts, ok: opts.indexOf(richtig) };
}
function fragen(L, g) {
  const V = L.vokabeln, lg = S.lang;
  const andere = (v, f) => mix(V.filter(w => w !== v && w[lg] !== v[lg])).sort((a, b) => (b.art === v.art) - (a.art === v.art)).map(f);
  if (g === "g1") return pick(V, 10).map(v => frage(t("was"), v.la, v[lg], andere(v, w => w[lg])));
  if (g === "g2") return pick(V, 10).map(v => frage(t("wie"), v[lg], v.la, andere(v, w => w.la)));
  if (g === "g4") return mix(L.saetze).map(s => frage(t("uebers"), s.la, s[lg][0], s[lg].slice(1)));
  // g3 Formen
  const qs = [];
  const mitPl = L.plural !== false;
  V.filter(v => v.art === "v" && v.pr).forEach(v => {
    const [sg, pl] = v.pr, inf = v.la.split(" ")[0], plural = mitPl && Math.random() < .5, f = plural ? pl : sg;
    const fake = x => x.replace(/(a|e|i|u)(n?t)$/, (m, vok, e) => (vok === "a" ? "e" : "a") + e);
    qs.push(frage(t("form") + " " + (plural ? t("sie") : t("er")), inf, f, [...(mitPl ? [plural ? sg : pl] : []), ...mix([fake(f), inf, f + "s", f.replace(/t$/, "o")])]));
    const bed = v[lg].split(",")[0].replace(/^to /, "");
    qs.push(frage(t("bed"), f, (plural ? t("sie") : t("er")) + ": " + bed,
      [...(mitPl ? [(plural ? t("er") : t("sie")) + ": " + bed] : []), ...andere(v, w => (plural ? t("sie") : t("er")) + ": " + w[lg].split(",")[0].replace(/^to /, "")).slice(0, 3)]));
  });
  V.filter(v => v.art === "n" && v.pl).forEach(v => {
    const stamm = v.la.replace(/(us|a)$/, "");
    const end = v.la.endsWith("or") ? ["i", "ae", "us", "a"] : ["i", "ae", "es", "us", "a"];
    const falsch = mix(end.map(e => (v.la.endsWith("or") ? v.la : stamm) + e).filter(x => x !== v.pl && x !== v.la));
    if (Math.random() < .6 || V.filter(w => w.art === "n" && w.pl).length < 4) qs.push(frage(t("plural"), v.la, v.pl, falsch));
    else qs.push(frage(t("sing"), v.pl, v.la, mix(V.filter(w => w.art === "n" && w !== v && w.pl).map(w => w.la))));
  });
  (L.formen || []).forEach(f => qs.push(frage(f.frage[lg], f.la, f.ok, mix(f.falsch))));
  return pick(qs, 10);
}

function quiz(nr, g) {
  const L = lek(nr); if (!L) return karte();
  const Q = fragen(L, g); bg(nr);
  let i = 0, richtig = 0, serie = 0, punkte = 0;
  const zeig = () => {
    const q = Q[i];
    app.innerHTML = `<div class="quiz"><div class="bar"><i style="width:${i / Q.length * 100}%"></i></div>
    <div class="meta"><button class="exit" id="exit">✕ ${t("beenden")}</button><span>${t(g)}</span><span>${t("frage")} ${i + 1} ${t("von")} ${Q.length}</span></div>
    <div class="q"><p class="ask">${esc(q.ask)}</p><p class="big">${esc(q.big)}</p>
    <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
    <p class="fb" id="fb" aria-live="polite"></p></div></div>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => antwort(+b.dataset.k));
    $("#exit").onclick = () => geh("lektion-" + nr);
    scrollTo(0, 0);
  };
  const antwort = k => {
    const q = Q[i], bs = app.querySelectorAll(".opt");
    bs.forEach(b => b.disabled = true);
    bs[q.ok].classList.add("right");
    const fb = $("#fb");
    if (S.toene !== false) Musik.effekt(k === q.ok);
    if (k === q.ok) { richtig++; serie++; const p = 10 + Math.min(serie - 1, 5) * 2; punkte += p;
      fb.textContent = mix(t("richtig"))[0] + "  +" + p; fb.style.color = "var(--ok)"; }
    else { serie = 0; bs[k].classList.add("wrong"); fb.textContent = t("falsch") + " " + q.opts[q.ok]; fb.style.color = "var(--red)"; }
    const n = document.createElement("button"); n.className = "next"; n.textContent = t("weiter");
    n.onclick = () => { i++; i < Q.length ? zeig() : ende(); };
    fb.after(n); n.focus();
  };
  const ende = () => {
    const quote = richtig / Q.length, st = quote >= .9 ? 3 : quote >= .7 ? 2 : quote >= .5 ? 1 : 0;
    const k = nr + "-" + g; S.sterne[k] = Math.max(S.sterne[k] || 0, st); S.xp += punkte;
    let neu = false;
    if (!S.karten.includes(nr) && SPIELE.every(x => sterneVon(nr, x) > 0)) { S.karten.push(nr); neu = true; }
    save(); hud();
    app.innerHTML = `<div class="result"><h2>${t("fertig")}</h2><p class="stars pop">${sternText(st)}</p>
    <p>${richtig} / ${Q.length} · +${punkte} ${t("punkte")}</p>
    ${neu ? `<h3 class="pop">${t("neueKarte")} ${esc(L.gott.name)}</h3>` : ""}
    <div class="row"><button class="next" id="again">${t("nochmal")}</button><button class="next ghost" id="back">${t("zurueck")}</button>
    ${neu ? `<button class="next ghost" id="show">${t("karten")}</button>` : ""}</div></div>`;
    $("#again").onclick = () => quiz(nr, g); $("#back").onclick = () => geh("lektion-" + nr);
    if (neu) $("#show").onclick = () => geh("karten");
  };
  zeig();
}

function sammlung() {
  app.innerHTML = `<div class="lesson-head"><h2>${t("sammlung")}</h2><p>${t("sammlungd")}</p></div>
  <div class="deck">${STAT.map(({ nr }) => {
    const L = lek(nr);
    if (L && S.karten.includes(nr)) return `<div class="gcard">${BILDER[L.gott.bild] || medaille(L.gott.name)}<h3>${esc(L.gott.name)}</h3><p>${esc(L.gott[S.lang])}</p><small>${t("lektion")} ${nr}</small></div>`;
    return `<div class="gcard locked"><h3>?</h3><p>${t("gesperrt")}</p><small>${t("lektion")} ${nr}</small></div>`;
  }).join("")}</div><div class="row"><button class="next" id="tomap">${t("karte")}</button></div>
  <details class="backup"><summary>${t("sichern")}</summary><p class="note">${t("sichernd")}</p>
  <textarea id="code" rows="3" readonly>${esc(btoa(unescape(encodeURIComponent(JSON.stringify(S)))))}</textarea>
  <div class="row"><button class="next ghost" id="copy">${t("kopieren")}</button></div>
  <textarea id="imp" rows="3" placeholder="${t("einfuegen")}"></textarea>
  <div class="row"><button class="next ghost" id="load">${t("laden")}</button></div></details>`;
  $("#tomap").onclick = () => geh("");
  $("#copy").onclick = () => { const c = $("#code"); c.select(); navigator.clipboard?.writeText(c.value).catch(() => {}); };
  $("#load").onclick = () => { try { const d = JSON.parse(decodeURIComponent(escape(atob($("#imp").value.trim())))); if (d && d.sterne) { S = Object.assign({ lang: "de", xp: 0, sterne: {}, karten: [] }, d); save(); sammlung(); } } catch (e) { $("#imp").value = "?"; } }; bg(0); hud(); scrollTo(0, 0);
}

// Ansichten über den Hash: #lektion-3, #spiel-3-g2, #karten. Zurück-Taste im Browser funktioniert.
// Wörterbuch aus allen Lektionen bis nr (Grundform, Plural, Verbformen) + glossar der Geschichte
function woerterbuch(nr) {
  const W = {}, rein = x => x.toLowerCase().replace(/\(.*?\)|[?!.,;:„“"…–]/g, "").trim();
  Object.values(LEK).filter(L => L.nr <= nr).forEach(L => L.vokabeln.forEach(v => {
    const keys = [...(v.la.match(/\((.*?)\)/)?.[1] || "").split(/[\/,\s]+/), ...rein(v.la).split(/[\/,\s]+/), v.pl, ...(v.pr || [])].filter(Boolean).map(rein);
    const adj = v.la.match(/^(\w+?)(us|er), (-a|\w+a), (-um|\w+um)/);
    if (adj) { const st = adj[2] === "er" && !adj[3].startsWith("-") ? adj[3].slice(0, -1) : adj[1] + (adj[2] === "er" ? "er" : ""); ["us", "a", "um", "i", "ae", "o", "os", "as", "am", "is", "orum", "arum", "e"].forEach(e => keys.push(st + e)); }
    keys.forEach(k => k && !W[k] && (W[k] = v));
  }));
  return { W, rein };
}
function geschichte(nr) {
  const L = lek(nr); if (!L || !L.geschichte) return karte();
  const G = L.geschichte, { W, rein } = woerterbuch(nr), gl = Object.assign({}, KURS.glossar, G.glossar);
  bg(nr);
  const finde = w => {
    let k = rein(w); if (!k) return null;
    if (!gl[k] && !W[k] && k.endsWith("que") && k.length > 5) k = k.slice(0, -3);
    if (gl[k]) return { la: k, de: gl[k].de, en: gl[k].en };
    if (W[k]) return W[k];
    let best = null, bl = 0;
    for (const x in W) { let i = 0; while (i < x.length && x[i] === k[i]) i++; if ((i >= 4 || (i >= 3 && x.length <= 4 && k.length - i <= 2)) && i > bl && x.length - i <= 4 && k.length - i <= 5) { best = W[x]; bl = i; } }
    return best;
  };
  app.innerHTML = `<div class="quiz"><div class="meta"><button class="exit" id="exit">✕ ${t("beenden")}</button><span>${t("gesch")}</span></div>
  <article class="q story-text"><h2>${esc(G.titel[S.lang])}</h2><p class="ask">${esc(G.einleitung[S.lang])}</p>
  ${G.saetze.map((z, i) => `<p class="satz">${z.la.split(/\s+/).map(w => `<button class="wort">${esc(w)}</button>`).join(" ")}
   <button class="tr" data-i="${i}" aria-label="${t("uebersetzung")}">⇄</button><span class="trans" hidden>${esc(z[S.lang])}</span></p>`).join("")}
  <div class="pop-wort" id="pw" aria-live="polite">${t("geschd")}</div>
  <div class="row"><button class="next" id="done">${t("gelesen")}</button></div></article></div>`;
  app.querySelectorAll(".wort").forEach(b => b.onclick = () => {
    app.querySelectorAll(".wort.on").forEach(x => x.classList.remove("on")); b.classList.add("on");
    const v = finde(b.textContent);
    $("#pw").innerHTML = v ? `<b>${esc(v.la)}</b>${v.pl ? ", Pl. " + esc(v.pl) : ""}: ${esc(v[S.lang])}` : `<b>${esc(rein(b.textContent))}</b> ${t("unbekannt")}`;
  });
  app.querySelectorAll(".tr").forEach(b => b.onclick = () => { const s = b.nextElementSibling; s.hidden = !s.hidden; });
  $("#exit").onclick = () => geh("lektion-" + nr);
  $("#done").onclick = () => { S.gelesen = S.gelesen || []; if (!S.gelesen.includes(nr)) { S.gelesen.push(nr); S.xp += 20; save(); } geh("lektion-" + nr); };
  hud(); scrollTo(0, 0);
}

function route() {
  const h = location.hash.slice(1), m = h.match(/^(lektion|spiel|geschichte)-(\d+)(?:-(g\d))?$/);
  if (h === "karten") sammlung();
  else if (m && m[1] === "spiel") quiz(+m[2], m[3]);
  else if (m && m[1] === "geschichte") geschichte(+m[2]);
  else if (m) lektion(+m[2]);
  else karte();
}
function geh(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
addEventListener("hashchange", route);
// Musikmenü
function musikmenu() {
  const m = $("#musikmenu"), an = S.musik || "aus";
  m.innerHTML = `<b>${t("musik")}</b>${["aus", ...Musik.stile].map(x => `<button class="mopt ${x === an ? "on" : ""}" data-m="${x}">${t(x)}</button>`).join("")}
  <label class="mtoene"><input type="checkbox" id="toene" ${S.toene !== false ? "checked" : ""}> ${t("toene")}</label><p class="note">${t("musikd")}</p>`;
  m.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { S.musik = b.dataset.m === "aus" ? null : b.dataset.m; save(); S.musik ? Musik.spielen(S.musik) : Musik.aus(); musikmenu(); hud(); });
  $("#toene").onchange = e => { S.toene = e.target.checked; save(); };
}
$("#mus").onclick = e => { e.stopPropagation(); const m = $("#musikmenu"); m.hidden = !m.hidden; $("#mus").setAttribute("aria-expanded", !m.hidden); if (!m.hidden) musikmenu(); };
document.addEventListener("click", e => { const m = $("#musikmenu"); if (!m.hidden && !m.contains(e.target)) { m.hidden = true; $("#mus").setAttribute("aria-expanded", "false"); } });
// Browser erlauben Ton erst nach einer Berührung: gespeicherte Musik beim ersten Tippen starten
addEventListener("pointerdown", function erst() { removeEventListener("pointerdown", erst); if (S.musik) Musik.spielen(S.musik); }, { once: true });
$("#home").onclick = () => geh("");
$("#cards").onclick = () => geh("karten");
$("#lang").onclick = () => { S.lang = S.lang === "de" ? "en" : "de"; save(); route(); };
// Lektionsdateien laden (nur die in plan.js mit datei: true)
Promise.all(STAT.filter(x => x.datei).map(x => new Promise(ok => {
  const el = document.createElement("script"); el.src = `lektionen/L${String(x.nr).padStart(2, "0")}.js`;
  el.onload = el.onerror = ok; document.body.append(el);
}))).then(route);
}
