// Das versiegelte Grab: geheime Seite, auf der man die ägyptischen Hieroglyphen freischaltet.
// Ablauf: Tür (3 Götterkarten) → Schreiberschule (Grundkurs) → 4 dunkle Kammern (Zeichen mit der Fackel suchen,
// mit einer Lateinfrage wecken, Königsnamen entziffern) → Goldkammer (eigener Name, Geheimbotschaft als Bild).
// Spielstand: S.grab = { z: geweckte Zeichen, k: gelöste Kammern, schule: 0/1, name }
{
const AB = 3; // so viele Götterkarten öffnen die Tür
// id, Zeichen, Laut, Bild (de/en), lateinisches Wort für das Bild, Aussprache (de/en)
const Z = [
  ["p", "𓊪", "p", "Hocker", "stool", "sella", "p wie Papa. Das schlichte Quadrat zeigt eine Sitzfläche von oben", "p as in pet. The plain square shows a seat from above"],
  ["t", "𓏏", "t", "Brotlaib", "loaf of bread", "panis", "t wie Tag", "t as in top"],
  ["o", "𓍯", "o", "Schlinge aus Seil", "looped rope", "laqueus", "In fremden Namen: o", "In foreign names: o"],
  ["l", "𓃭", "l", "Liegender Löwe", "resting lion", "leo", "l wie Löwe", "l as in lion"],
  ["m2", "𓐝", "m", "Rätselhaftes Zeichen", "mysterious sign", "ignotum", "m – was das Bild zeigt, ist unsicher", "m – nobody is sure what the picture shows"],
  ["y", "𓇌", "y", "Zwei Schilfblätter", "two reed leaves", "harundines", "i oder j", "y as in yes, or ee"],
  ["s", "𓋴", "s", "Gefaltetes Tuch", "folded cloth", "pannus", "s wie Sonne", "s as in sun"],
  ["q", "𓈎", "q", "Hügel", "hill", "collis", "k, tief im Hals", "k, deep in the throat"],
  ["i", "𓇋", "i", "Schilfblatt", "reed leaf", "harundo", "i, manchmal e oder a", "i, sometimes e or a"],
  ["a", "𓄿", "a", "Geier", "vulture", "vultur", "In Namen: a (eigentlich ein Kehllaut)", "In names: a (really a throat sound)"],
  ["d", "𓂧", "d", "Hand", "hand", "manus", "d wie du, in Namen auch t", "d as in dog, in names also t"],
  ["r", "𓂋", "r", "Mund", "mouth", "os", "r wie rot", "r as in red"],
  ["k", "𓎡", "k", "Korb mit Henkel", "basket with a handle", "corbis", "k wie Korb", "k as in king"],
  ["n", "𓈖", "n", "Wasserwellen", "rippling water", "aqua", "n wie Nil", "n as in Nile"],
  ["z", "𓊃", "s", "Türriegel", "door bolt", "claustrum", "auch ein s", "another s"],
  ["b", "𓃀", "b", "Bein mit Fuß", "leg and foot", "pes", "b wie Bein", "b as in boat"],
  ["f", "𓆑", "f", "Hornviper", "horned viper", "vipera", "f wie Feder", "f as in feather"],
  ["h", "𓉔", "h", "Hof eines Hauses", "courtyard", "area", "h wie Haus", "h as in house"],
  ["sch", "𓈙", "sch", "Wasserbecken", "pool", "piscina", "sch wie Schiff", "sh as in ship"],
  ["w", "𓅱", "w", "Wachtelküken", "quail chick", "pullus", "w oder u", "w, or oo"],
  ["g", "𓎼", "g", "Krugständer", "jar stand", "basis", "g wie Gold", "g as in gold"],
  ["hh", "𓎛", "ḥ", "Gedrehter Docht", "twisted wick", "ellychnium", "kräftig gehauchtes h", "a strong, breathy h"],
  ["ch", "𓐍", "ch", "Rundes Sieb?", "round sieve?", "cribrum", "ch wie in Bach", "ch as in Scottish loch"],
  ["aa", "𓂝", "ꜥ", "Unterarm", "forearm", "bracchium", "Kehllaut, den es im Deutschen nicht gibt", "a throat sound English doesn't have"],
  ["dj", "𓆓", "dsch", "Kobra", "cobra", "serpens", "dsch wie Dschungel", "j as in jungle"],
  ["m", "𓅓", "m", "Eule", "owl", "bubo", "m wie Maus", "m as in mouse"]
].map(([id, g, l, de, en, la, sde, sen]) => ({ id, g, l, de, en, la, sde, sen }));
const zvon = id => Z.find(x => x.id === id);
const KAMMERN = [
  { z: ["p", "t", "o", "l", "m2", "y", "s"], wort: ["p", "t", "o", "l", "m2", "y", "s"], name: "PTOLEMAIOS",
    de: "Ptolemaios war ein General Alexanders des Großen, und seine Nachkommen herrschten fast 300 Jahre über Ägypten. Mit genau diesem Namen begann 1822 der Franzose Champollion, die Hieroglyphen zu entziffern. Du bist gerade denselben Weg gegangen wie er!",
    en: "Ptolemy was one of Alexander the Great's generals, and his family ruled Egypt for almost 300 years. In 1822 the Frenchman Champollion used this very name to start deciphering the hieroglyphs. You have just followed in his footsteps!" },
  { z: ["q", "i", "a", "d", "r"], wort: ["q", "l", "i", "o", "p", "a", "d", "r", "a"], name: "KLEOPATRA", ei: 1,
    de: "Champollion verglich diesen Namen mit Ptolemaios: p, o und l standen genau an den richtigen Stellen. Der Code war geknackt! Das kleine Brot und das Ei am Ende werden nicht gesprochen. Sie verraten nur: Hier geht es um eine Frau.",
    en: "Champollion compared this name with Ptolemy: p, o and l were in exactly the right places. The code was cracked! The small loaf and the egg at the end are silent. They only tell you that this is a woman's name." },
  { z: ["k", "n", "z", "b", "f", "h", "sch"], wort: ["a", "l", "k", "s", "i", "n", "d", "r", "z"], name: "ALEXANDROS",
    de: "Alexander der Große eroberte Ägypten 332 v. Chr. und wurde dort Pharao. Ein x hatten die Ägypter nicht, also schrieben sie einfach k und s. Aus dem Lateinunterricht kennst du das: Auch rex, regis ist eigentlich reg-s.",
    en: "Alexander the Great conquered Egypt in 332 BC and became pharaoh. The Egyptians had no x, so they simply wrote k and s. You know this from Latin: rex, regis is really reg-s." },
  { z: ["w", "g", "hh", "ch", "aa", "dj", "m"], wort: ["k", "y", "z", "r", "z"], name: "CAESAR",
    de: "Kysrs – das ist Caesar! So ließen sich römische Kaiser in Ägypten schreiben. Die Zeichen beweisen, dass man das C damals wie K sprach. Aus Caesar wurde unser Wort „Kaiser“.",
    en: "Kysrs – that is Caesar! This is how Roman emperors had their name written in Egypt. The signs prove that the C was pronounced like a K. The German word “Kaiser” comes from Caesar." }
];
const DEKO = "𓂀𓆣𓋹𓇳𓊽𓅃𓃠𓆎𓇼𓉐𓊖𓆛𓅬𓃒𓎟𓄤𓁹𓆄𓇯𓌀".match(/./gu);
const T = {
  de: { titel: "Das versiegelte Grab", tuer: "Hinter dieser Tür schläft eine Schrift, die über 1400 Jahre lang niemand lesen konnte.", siegel: "Für jede Götterkarte bricht ein Siegel: % von " + AB, oeffnen: "Grab betreten", schule: "Schreiberschule", kammer: "Kammer", gold: "Goldkammer", zurueck: "Zur Karte",
    suche: "Es ist stockdunkel. Bewege deine Fackel über die Wand und finde die golden schimmernden Zeichen.", noch: "Schlafende Zeichen: %", waechter: "Das Zeichen erwacht nur, wenn du auf Latein antwortest.", falsch: "Die Fackel flackert … Richtig ist:", schlaeft: "Das Zeichen schläft weiter. Versuch es gleich noch einmal!", zurwand: "Zurück zur Wand", erwacht: "Ein Zeichen ist erwacht!", laut: "Laut", bild: "Bild", latein: "Latein", weiter: "Weiter",
    entziffern: "Alle Zeichen leuchten – und in der Wand erscheint ein Königsname! Tippe die Laute in der richtigen Reihenfolge an.", hilfe: "Laut vergessen? Tippe unten auf das Zeichen.", geloest: "Du hast einen Königsnamen entziffert!", tiefer: "Tiefer ins Grab", zugold: "Die Goldkammer öffnen", zeichen: "Deine Zeichen",
    goldd: "Du kannst jetzt schreiben wie die Schreiber der Pharaonen. Schreibe einen Namen in die Königskartusche und eine geheime Botschaft auf die Wand.", name: "Name", botschaft: "Geheime Botschaft", speichern: "Als Bild sichern", goldh: "Geschrieben wird nach Klang, wie die Ägypter es mit fremden Namen machten. Wer deine Botschaft lesen will, muss erst selbst durchs Grab!", bereit: "Zum Grab", muenzen: "Münzen", nochmal: "Leider nein. Schau noch einmal genau hin!", schulek: "Kurzer Grundkurs in 5 Schritten", von: "von" },
  en: { titel: "The Sealed Tomb", tuer: "Behind this door sleeps a script that nobody could read for more than 1,400 years.", siegel: "Each god card breaks one seal: % of " + AB, oeffnen: "Enter the tomb", schule: "Scribe school", kammer: "Chamber", gold: "Golden chamber", zurueck: "To the map",
    suche: "It is pitch dark. Move your torch across the wall and find the signs that shimmer gold.", noch: "Sleeping signs: %", waechter: "The sign only wakes if you answer in Latin.", falsch: "The torch flickers … The answer is:", schlaeft: "The sign sleeps on. Try again right away!", zurwand: "Back to the wall", erwacht: "A sign has awoken!", laut: "Sound", bild: "Picture", latein: "Latin", weiter: "Next",
    entziffern: "Every sign is glowing – and a royal name appears in the wall! Tap the sounds in the right order.", hilfe: "Forgot a sound? Tap the sign below.", geloest: "You have deciphered a royal name!", tiefer: "Deeper into the tomb", zugold: "Open the golden chamber", zeichen: "Your signs",
    goldd: "You can now write like the pharaohs' scribes. Write a name in the royal cartouche and a secret message on the wall.", name: "Name", botschaft: "Secret message", speichern: "Save as picture", goldh: "It is spelled by sound, the way Egyptians wrote foreign names. Anyone who wants to read your message has to get through the tomb first!", bereit: "To the tomb", muenzen: "coins", nochmal: "Not quite. Take another close look!", schulek: "A short beginner's course in 5 steps", von: "of" }
};
// Grundkurs: Text, großes Beispiel, kleine Frage (erste Antwort ist richtig)
const SCHULE = [
  { g: "𓂋", de: ["Bilder, die klingen", "Hieroglyphen sehen aus wie Bilder, aber die meisten stehen für einen Laut, wie unsere Buchstaben. Dieser Mund hieß „ro“ und steht für den Laut <b>r</b>. Rund 25 Zeichen stehen für genau einen Laut. Sie sind das „Alphabet“, das du im Grab weckst.", "Wofür steht das Bild vom Mund meistens?", "Für den Laut r", "Für das Wort „essen“"],
    en: ["Pictures that make sounds", "Hieroglyphs look like pictures, but most of them stand for a sound, like our letters. This mouth was called “ro” and stands for the sound <b>r</b>. About 25 signs stand for exactly one sound. They are the “alphabet” you will wake in the tomb.", "What does the picture of a mouth usually stand for?", "The sound r", "The word “eat”"] },
  { g: "𓇳𓏤", de: ["Bilder, die meinen, was sie zeigen", "Manchmal ist ein Bild einfach das Wort selbst. Der kleine Strich ist das Signal dafür: Diese Sonne mit Strich heißt wirklich „Sonne“ (<i>ra</i>, wie der Sonnengott Re).", "Was sagt dir der kleine Strich?", "Das Bild ist hier das Wort selbst", "Das Wort steht in der Mehrzahl"],
    en: ["Pictures that mean what they show", "Sometimes a picture simply is the word. The little stroke is the signal: this sun with a stroke really means “sun” (<i>ra</i>, like the sun god).", "What does the little stroke tell you?", "Here the picture is the word itself", "The word is plural"] },
  { g: "𓏇𓇋𓅱𓃠", de: ["Stumme Helfer", "Lies die ersten drei Zeichen: mi-i-u, also „miu“. Und dann sitzt da noch eine Katze! Sie wird nicht gesprochen, sondern zeigt, worum es geht. Solche stummen Zeichen am Wortende heißen Deutzeichen (Determinative). Ja, die Katze hieß auf Ägyptisch wirklich „Miu“.", "Wie sprichst du das letzte Zeichen aus?", "Gar nicht, es zeigt nur die Bedeutung", "Als langes a"],
    en: ["Silent helpers", "Read the first three signs: mi-i-u, so “miu”. And then there is a cat! It isn't pronounced, it shows what the word is about. Silent signs like this at the end of a word are called determinatives. And yes, the Egyptian word for cat really was “miu”.", "How do you pronounce the last sign?", "Not at all, it only shows the meaning", "As a long a"] },
  { g: "𓅓𓃭𓆑", spiegel: 1, de: ["Schau den Tieren ins Gesicht", "Hieroglyphen kann man von links oder von rechts lesen. Der Trick: Tiere und Menschen schauen zum Anfang der Zeile. Du liest ihnen also entgegen. In unserem Grab lesen wir von links nach rechts.", "Oben schauen Eule, Löwe und Schlange nach rechts. Wo fängst du an?", "Rechts", "Links"],
    en: ["Look the animals in the face", "Hieroglyphs can be read from the left or from the right. The trick: animals and people look towards the start of the line, so you read towards their faces. In our tomb we read from left to right.", "Above, the owl, lion and snake look to the right. Where do you start?", "On the right", "On the left"] },
  { k: ["p", "t", "o", "l", "m2", "y", "s"], de: ["Der Ring der Könige", "Vokale schrieben die Ägypter meist gar nicht, deshalb wirken Namen wie Rätsel. Aber Königsnamen erkennst du sofort: Sie stehen in einem Ring aus Seil, der <b>Kartusche</b>. Er sollte den Namen für immer beschützen.", "Wessen Name steht in einer Kartusche?", "Der eines Königs oder einer Königin", "Der eines Tieres"],
    en: ["The ring of kings", "The Egyptians usually didn't write vowels at all, so names look like riddles. But you can spot a royal name at once: it sits in a ring of rope, the <b>cartouche</b>. It was meant to protect the name for ever.", "Whose name is written in a cartouche?", "That of a king or queen", "That of an animal"] }
];

// Text nach Klang in Zeichen-Ids übersetzen; lange Lautgruppen zuerst
const KLANG = [["tsch", "t sch"], ["sch", "sch"], ["chs", "k s"], ["ch", "ch"], ["ck", "k"], ["ph", "f"], ["qu", "q w"], ["sh", "sch"], ["th", "t"], ["dsch", "dj"], ["ie", "i"],
  ["a", "a"], ["ä", "a"], ["b", "b"], ["c", "k"], ["d", "d"], ["e", "i"], ["f", "f"], ["g", "g"], ["h", "h"], ["i", "i"], ["j", "y"], ["k", "k"], ["l", "l"], ["m", "m"], ["n", "n"], ["o", "o"], ["ö", "o"], ["p", "p"], ["q", "q"], ["r", "r"], ["s", "s"], ["ß", "s"], ["t", "t"], ["u", "w"], ["ü", "w"], ["v", "f"], ["w", "w"], ["x", "k s"], ["y", "y"], ["z", "z"]].sort((x, y) => y[0].length - x[0].length);
function schreib(text) {
  let s = text.toLowerCase().normalize("NFC").replace(/[éèêë]/g, "e").replace(/[áàâ]/g, "a").replace(/[íìî]/g, "i").replace(/[óòô]/g, "o").replace(/[úùû]/g, "u").replace(/ç/g, "s"), aus = [];
  while (s) {
    const k = KLANG.find(([a]) => s.startsWith(a));
    if (k) { aus.push(...k[1].split(" ").map(id => zvon(id).g)); s = s.slice(k[0].length); }
    else { if (/^\s/.test(s) && aus[aus.length - 1] !== " ") aus.push(" "); s = s.slice(1); }
  }
  return aus.join("").trim();
}

window.Grab = ({ stand, save, geh, hud, app, esc, mix, frage }) => {
  const t = k => T[stand().lang][k], lg = () => stand().lang;
  const G = () => { const S = stand(); return S.grab = Object.assign({ z: [], k: [] }, S.grab); };
  // ?grabtest in der Adresse öffnet die Tür zum Ausprobieren ohne Götterkarten
  const offen = () => stand().karten.length >= AB || /[?&]grabtest\b/.test(location.search);
  const $ = s => app.querySelector(s);
  const ton = ok => { if (stand().toene !== false) Musik.effekt(ok); };
  const kammerFrei = n => n === 0 || G().k.includes(n - 1);
  const kart = (inhalt, extra = "") => `<div class="kartusche ${extra}">${inhalt}</div>`;
  const zeichen = z => `<span class="hg">${z.g}</span>`;

  // Banner auf der Karte
  function banner() {
    const n = Math.min(AB, stand().karten.length), g = stand().grab || { z: [], k: [] };
    return `<button class="stop grabtor ${offen() ? "offen" : ""}" id="grabtor"><span class="hg auge" aria-hidden="true">𓂀</span><span><b>${t("titel")}</b><small>${offen() ? `${t("zeichen")}: ${g.z.length}/${Z.length}` : t("siegel").replace("%", n)}</small></span><span class="siegel" aria-hidden="true">${Array.from({ length: AB }, (_, i) => `<i class="${i < n ? "auf" : ""}"></i>`).join("")}</span></button>`;
  }

  function rahmen(inhalt, aktiv) {
    const g = G(), punkt = (h, name, frei, an, ok) => `<button class="gnav ${an ? "an" : ""} ${ok ? "ok" : ""}" ${frei ? `data-geh="${h}"` : "disabled"}>${frei ? "" : "🔒 "}${name}</button>`;
    app.innerHTML = `<section class="grab"><nav class="grabnav"><button class="gnav" data-geh="">← ${t("zurueck")}</button>${punkt("grab-schule", t("schule"), true, aktiv === "schule", g.schule)}${offen() ? KAMMERN.map((_, i) => punkt("grab-" + (i + 1), ["I", "II", "III", "IV"][i], kammerFrei(i), aktiv === i, g.k.includes(i))).join("") + punkt("grab-gold", t("gold"), g.k.length === 4, aktiv === "gold") : ""}</nav>${inhalt}</section>`;
    app.querySelectorAll("[data-geh]").forEach(b => b.onclick = () => geh(b.dataset.geh));
    const an = $(".gnav.an"), nav = $(".grabnav"); if (an) nav.scrollLeft = an.offsetLeft - (nav.clientWidth - an.offsetWidth) / 2;
    hud(); scrollTo(0, 0);
  }

  // Steintür, die beim Betreten aufgleitet
  function tuer() {
    const n = Math.min(AB, stand().karten.length);
    rahmen(`<div class="torraum"><div class="licht"></div><div class="fluegel l"><span class="hg">𓋹<br>𓅃<br>𓆣</span></div><div class="fluegel r"><span class="hg">𓋹<br>𓅃<br>𓆣</span></div><div class="siegel gross">${Array.from({ length: AB }, (_, i) => `<i class="${i < n ? "auf" : ""}"></i>`).join("")}</div></div>
      <h2>${t("titel")}</h2><p>${t("tuer")}</p>${offen() ? "" : `<p><b>${t("siegel").replace("%", n)}</b></p>`}
      <div class="row">${offen() ? `<button class="gold" id="rein">${t("oeffnen")}</button>` : `<button class="gold" id="sch">${t("schule")}</button>`}</div><p class="leise">${t("schulek")}</p>`, "tuer");
    if ($("#sch")) $("#sch").onclick = () => geh("grab-schule");
    if ($("#rein")) $("#rein").onclick = e => {
      e.target.disabled = true; $(".torraum").classList.add("auf"); ton(true);
      const raum = $(".torraum"), g = G();
      setTimeout(() => { if (raum.isConnected) geh(!g.schule ? "grab-schule" : g.k.length === 4 ? "grab-gold" : "grab-" + (KAMMERN.findIndex((_, i) => !g.k.includes(i)) + 1)); }, 1900);
    };
  }

  function schule(i = 0) {
    const s = SCHULE[i], x = s[lg()];
    rahmen(`<div class="papyrus"><small>${t("schule")} · ${i + 1} ${t("von")} ${SCHULE.length}</small><h2>${x[0]}</h2>
      <div class="beispiel">${s.k ? kart(s.k.map(id => zeichen(zvon(id))).join("")) : `<span class="hg ${s.spiegel ? "gespiegelt" : ""}">${s.g}</span>`}</div><p>${x[1]}</p>
      <p><b>${x[2]}</b></p><div class="gopts">${mix([[x[3], 1], [x[4], 0]]).map(([a, ok]) => `<button data-ok="${ok}">${a}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p></div>`, "schule");
    app.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
      const ok = b.dataset.ok === "1"; ton(ok);
      if (!ok) { b.disabled = true; b.classList.add("nein"); $(".gfb").textContent = t("nochmal"); return; }
      app.querySelectorAll("[data-ok]").forEach(y => y.disabled = true); b.classList.add("ja"); $(".gfb").textContent = "";
      const w = document.createElement("button"), letzte = i === SCHULE.length - 1; w.className = "gold"; w.textContent = letzte ? t("bereit") : t("weiter");
      if (letzte) { G().schule = 1; save(); }
      w.onclick = () => letzte ? geh(offen() ? "grab-1" : "grab") : schule(i + 1);
      $(".gfb").append(w); w.focus({ preventScroll: true }); w.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  // Dunkle Kammer: Zeichnung der Dunkelheit auf einer Leinwand mit Löchern für Fackel und geweckte Zeichen
  function dunkel(wand, helle) {
    const c = wand.querySelector("canvas"), x = c.getContext("2d"), ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const f = { x: .5, y: .5, frei: true, kraft: 1 }; let px = .5, py = .5;
    const staub = Array.from({ length: 34 }, () => [Math.random(), Math.random(), Math.random()]);
    const pos = e => { const r = wand.getBoundingClientRect(); f.x = (e.clientX - r.left) / r.width; f.y = (e.clientY - r.top) / r.height; f.frei = false; };
    wand.addEventListener("pointermove", pos); wand.addEventListener("pointerdown", pos);
    wand.addEventListener("focusin", e => { if (!e.target.matches(":focus-visible")) return; const r = e.target.getBoundingClientRect(); pos({ clientX: r.left + r.width / 2, clientY: r.top + r.height / 2 }); });
    const loch = (a, b, r, k) => { const g = x.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, `rgba(0,0,0,${k})`); g.addColorStop(.45, `rgba(0,0,0,${k * .8})`); g.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = g; x.fillRect(a - r, b - r, 2 * r, 2 * r); };
    const malen = ms => {
      if (!c.isConnected) return;
      const w = wand.clientWidth, h = wand.clientHeight; if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      if (f.frei && !ruhig) { f.x = .5 + .36 * Math.sin(ms / 2600); f.y = .5 + .3 * Math.sin(ms / 1700); }
      px += (f.x - px) * .22; py += (f.y - py) * .22; f.kraft += (1 - f.kraft) * .03;
      const fl = ruhig ? 1 : 1 + .05 * Math.sin(ms / 90) + .04 * Math.sin(ms / 37), R = Math.max(120, Math.min(w, h) * .36) * fl * f.kraft;
      x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, w, h); x.fillStyle = "rgba(5,3,2,.975)"; x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = "destination-out"; loch(px * w, py * h, R, 1);
      helle().forEach(([a, b]) => loch(a * w, b * h, Math.min(w, h) * .19, .85));
      x.globalCompositeOperation = "source-over";
      const g = x.createRadialGradient(px * w, py * h, 0, px * w, py * h, R * 1.15); g.addColorStop(0, "rgba(255,190,80,.20)"); g.addColorStop(.6, "rgba(255,120,30,.10)"); g.addColorStop(1, "rgba(255,90,0,0)"); x.fillStyle = g; x.fillRect(0, 0, w, h);
      if (!ruhig) staub.forEach(([a, b, v]) => { const sx = ((a + ms * .000012 * (v + .3)) % 1) * w, sy = ((b - ms * .00002 * (v + .3)) % 1 + 1) % 1 * h, d = Math.hypot(sx - px * w, sy - py * h); if (d < R) { x.fillStyle = `rgba(255,225,160,${(1 - d / R) * .8})`; x.fillRect(sx, sy, 1 + v * 2, 1 + v * 2); } });
      wand.querySelectorAll(".schlaf").forEach(b => { const d = Math.hypot((b.dataset.x - px) * w, (b.dataset.y - py) * h); b.style.setProperty("--nah", Math.max(0, 1 - d / (R * .8)).toFixed(2)); });
      if (!ruhig || !f.frei || !c.dataset.da) { c.dataset.da = 1; requestAnimationFrame(malen); } else setTimeout(() => requestAnimationFrame(malen), 200);
    };
    requestAnimationFrame(malen);
    return { schreck: () => { f.kraft = .25; } };
  }

  function kammer(n) {
    const K = KAMMERN[n], schmal = app.clientWidth < 640, sp = schmal ? 6 : 12, ze = schmal ? 9 : 6;
    // feste „Zufallszahlen“ je Kammer, damit die Zeichen beim Neuladen am selben Platz bleiben
    let s = 77 + n * 131; const zz = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const plaetze = Array.from({ length: sp * ze }, (_, i) => [zz(), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
    const ort = {}; K.z.forEach((id, i) => { ort[plaetze[i]] = id; });
    const mitte = i => [((i % sp) + .5) / sp, (Math.floor(i / sp) + .5) / ze];
    const wach = id => G().z.includes(id), alle = () => K.z.every(wach);
    const zellen = Array.from({ length: sp * ze }, (_, i) => {
      const id = ort[i], [x, y] = mitte(i), st = `left:${x * 100}%;top:${y * 100}%`, r = DEKO[Math.floor(zz() * DEKO.length)];
      return id ? `<button class="hg ${wach(id) ? "wach" : "schlaf"}" style="${st}" data-z="${id}" data-x="${x}" data-y="${y}" aria-label="${wach(id) ? esc(zvon(id)[lg()]) : "?"}">${zvon(id).g}</button>` : `<span class="hg deko" style="${st}" aria-hidden="true">${r}</span>`;
    }).join("");
    rahmen(`<h2>${t("kammer")} ${["I", "II", "III", "IV"][n]}</h2><p id="hinweis"></p>
      <div class="wand ${schmal ? "schmal" : ""}"><div class="stein">${zellen}</div><canvas aria-hidden="true"></canvas></div><div id="unten"></div>`, n);
    const wand = $(".wand"), licht = dunkel(wand, () => Object.keys(ort).filter(i => wach(ort[i])).map(i => mitte(+i)));
    const stand1 = () => {
      const rest = K.z.filter(id => !wach(id)).length;
      if (rest) { $("#hinweis").innerHTML = `${t("suche")} <b>${t("noch").replace("%", rest)}</b>`; $("#unten").innerHTML = leiste(); leisteAn(); }
      else { wand.classList.add("hell"); $("#hinweis").textContent = ""; G().k.includes(n) ? geloest(n, false) : raetsel(n); }
    };
    wand.querySelectorAll("[data-z]").forEach(b => b.onclick = () => {
      const id = b.dataset.z;
      if (wach(id)) return karteZeigen(zvon(id));
      waechter(id, () => { b.classList.replace("schlaf", "wach"); b.style.removeProperty("--nah"); b.setAttribute("aria-label", zvon(id)[lg()]); stand1(); if (alle()) $("#unten").scrollIntoView({ block: "center", behavior: "smooth" }); }, licht.schreck);
    });
    stand1();
  }

  function fenster(inhalt) {
    app.querySelectorAll(".gfenster").forEach(x => x.remove());
    const d = document.createElement("div"); d.className = "gfenster"; d.innerHTML = `<div class="gbox" role="dialog" aria-modal="true">${inhalt}</div>`; $(".grab").append(d); return d;
  }
  const steckbrief = z => `<div class="riesig hg">${z.g}</div><h3>${esc(z[lg()])}</h3><p class="lautzeile">${t("laut")}: <b>${esc(z.l)}</b></p><p>${esc(lg() === "de" ? z.sde : z.sen)}</p><p class="leise">${t("latein")}: <i>${esc(z.la)}</i></p>`;
  function karteZeigen(z) { const d = fenster(`${steckbrief(z)}<button class="gold">${t("weiter")}</button>`); d.onclick = e => { if (e.target === d || e.target.tagName === "BUTTON") d.remove(); }; d.querySelector("button").focus(); }

  // Lateinfrage aus einer schon geschafften Lektion
  function waechter(id, gut, schreck) {
    const q = frage(), z = zvon(id);
    const d = fenster(`<p class="leise">${t("waechter")}</p><p>${esc(q.ask)}</p><p class="gross">${esc(q.big)}</p><div class="gopts">${q.opts.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p>`);
    d.onclick = e => { if (e.target === d) d.remove(); };
    d.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === q.ok; ton(ok); q.merke(ok); d.onclick = null;
      if (ok) {
        const g = G(); if (!g.z.includes(id)) { g.z.push(id); stand().xp += 5; } save(); hud();
        d.querySelector(".gbox").innerHTML = `<p class="gfb">${t("erwacht")}</p>${steckbrief(z)}<p class="leise">🪙 +5</p><button class="gold">${t("weiter")}</button>`;
        d.querySelector(".gbox").classList.add("erwacht"); gut();
      } else {
        save(); schreck(); d.querySelectorAll("[data-k]").forEach(y => { y.disabled = true; }); b.classList.add("nein"); d.querySelector(`[data-k="${q.ok}"]`).classList.add("ja");
        d.querySelector(".gfb").innerHTML = `${t("falsch")} <b>${esc(q.opts[q.ok])}</b><br>${t("schlaeft")}<br><button class="gold">${t("zurwand")}</button>`;
      }
      const w = d.querySelector(".gold"); w.onclick = () => d.remove(); w.focus();
    });
  }

  const leiste = () => { const L = Z.filter(z => G().z.includes(z.id)); return L.length ? `<h3>${t("zeichen")} · ${L.length}/${Z.length}</h3><div class="leiste">${L.map(z => `<button class="hg" data-s="${z.id}" aria-label="${esc(z[lg()])}">${z.g}</button>`).join("")}</div>` : ""; };
  const leisteAn = () => app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => karteZeigen(zvon(b.dataset.s)));

  function raetsel(n) {
    const K = KAMMERN[n], W = K.wort.map(zvon); let i = 0;
    const falsche = mix([...new Set(Z.map(z => z.l))].filter(l => !W.some(z => z.l === l))).slice(0, 3);
    $("#unten").innerHTML = `<p>${t("entziffern")}</p>${kart(W.map((z, k) => `<span class="feld" data-f="${k}">${zeichen(z)}<b>?</b></span>`).join("") + (K.ei ? `<span class="feld stumm">${`<span class="hg">𓏏</span>`}<b>–</b></span><span class="feld stumm"><span class="hg">𓆇</span><b>–</b></span>` : ""), "neu")}
      <div class="steine">${mix([...W.map(z => z.l), ...falsche]).map(l => `<button data-l="${esc(l)}">${esc(l)}</button>`).join("")}</div><p class="leise">${t("hilfe")}</p>${leiste()}`;
    leisteAn();
    const felder = $("#unten").querySelectorAll("[data-f]"); felder[0].classList.add("dran");
    app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
      if (b.dataset.l !== W[i].l) { ton(false); b.classList.remove("wackeln"); void b.offsetWidth; b.classList.add("wackeln"); return; }
      felder[i].querySelector("b").textContent = W[i].l; felder[i].classList.remove("dran"); felder[i].classList.add("ok"); b.disabled = true; i++;
      if (i < W.length) return felder[i].classList.add("dran");
      ton(true); const g = G(), neu = !g.k.includes(n); if (neu) { g.k.push(n); stand().xp += 50; } save(); hud();
      const hier = b; setTimeout(() => { if (hier.isConnected) { geloest(n, neu); app.querySelectorAll(".gnav").forEach((x, k) => { if (k === n + 2) x.classList.add("ok"); }); } }, 700);
    });
  }
  function geloest(n, neu) {
    const K = KAMMERN[n], letzte = n === 3;
    $("#unten").innerHTML = `${neu ? `<p class="gfb">${t("geloest")} 🪙 +50</p>` : ""}${kart(K.wort.map(id => zeichen(zvon(id))).join("") + (K.ei ? `<span class="hg">𓏏𓆇</span>` : ""), "strahlt")}<p class="koenig">${K.name}</p><p class="erz">${esc(K[lg()])}</p>
      <div class="row"><button class="gold" id="tiefer">${t(letzte ? "zugold" : "tiefer")}</button></div>${leiste()}`;
    leisteAn(); $("#tiefer").onclick = () => geh(letzte ? "grab-gold" : "grab-" + (n + 2));
  }

  function gold() {
    const S = stand(), g = G(), start = g.name ?? (S.konto ? S.konto.anzeige || S.konto.name : "Scarlett");
    rahmen(`<div class="goldraum"><h2>${t("gold")}</h2><p>${t("goldd")}</p>
      <label>${t("name")}<input id="gn" maxlength="16" autocomplete="off" value="${esc(start)}"></label><div id="gk"></div>
      <label>${t("botschaft")}<textarea id="gb" maxlength="120" rows="2" autocomplete="off"></textarea></label><div id="gt" class="hg botschaft"></div>
      <div class="row"><button class="gold" id="bild">${t("speichern")}</button></div><p class="leise">${t("goldh")}</p></div>${leiste()}`, "gold");
    leisteAn();
    const neu = () => { const k = schreib($("#gn").value).replace(/ /g, ""); $("#gk").innerHTML = k ? kart(`<span class="hg">${k}</span>`, "strahlt") : ""; $("#gt").textContent = schreib($("#gb").value); $("#bild").disabled = !k && !$("#gt").textContent; };
    $("#gn").oninput = neu; $("#gb").oninput = neu; $("#gn").onchange = e => { G().name = e.target.value; save(); }; neu();
    $("#bild").onclick = async () => {
      const c = document.createElement("canvas"), x = c.getContext("2d"), F = px => `${px}px Hieroglyphen`; c.width = 1200;
      await document.fonts.load(F(80), "𓊪").catch(() => {});
      const k = schreib($("#gn").value).replace(/ /g, ""), zeilen = []; let z = "";
      x.font = F(76);
      for (const w of schreib($("#gb").value).split(" ").filter(Boolean)) {
        // zu lange Wörter an Zeichengrenzen umbrechen
        const teile = [""]; for (const ch of w) { if (x.measureText(teile[teile.length - 1] + ch).width > 1000) teile.push(""); teile[teile.length - 1] += ch; }
        for (const u of teile) { if (z && x.measureText(z + "   " + u).width > 1000) { zeilen.push(z); z = u; } else z = z ? z + "   " + u : u; }
      }
      if (z) zeilen.push(z);
      const oben = k ? 330 : 90; c.height = oben + zeilen.length * 120 + 70;
      const v = x.createLinearGradient(0, 0, 1200, c.height); v.addColorStop(0, "#1c120a"); v.addColorStop(.5, "#3a2612"); v.addColorStop(1, "#140c06"); x.fillStyle = v; x.fillRect(0, 0, 1200, c.height);
      x.strokeStyle = "#b8862a"; x.lineWidth = 6; x.strokeRect(24, 24, 1152, c.height - 48);
      x.fillStyle = "#ffd76a"; x.shadowColor = "#e98a1a"; x.shadowBlur = 18; x.textAlign = "center"; x.textBaseline = "middle";
      if (k) {
        let gr = 110; x.font = F(gr); while (x.measureText(k).width > 880) x.font = F(gr -= 4);
        const b = x.measureText(k).width + 130, l = 600 - b / 2; x.strokeStyle = "#ffd76a"; x.lineWidth = 9; x.beginPath(); x.roundRect(l, 95, b, 180, 90); x.moveTo(l + b + 12, 95); x.lineTo(l + b + 12, 275); x.stroke(); x.fillText(k, 600, 188);
      }
      x.font = F(76); zeilen.forEach((r, i) => x.fillText(r, 600, oben + 40 + i * 120));
      c.toBlob(async b => {
        const datei = new File([b], "hieroglyphen.png", { type: "image/png" });
        if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [datei] })) { try { await navigator.share({ files: [datei] }); return; } catch (e) { if (e.name === "AbortError") return; } }
        const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = datei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      });
    };
  }

  return { banner, seite(h) {
    const n = +h.slice(5) - 1;
    if (h === "grab-schule") return schule();
    if (!offen() || h === "grab") return tuer();
    if (h === "grab-gold") return G().k.length === 4 ? gold() : tuer();
    if (KAMMERN[n] && kammerFrei(n)) return kammer(n);
    tuer();
  } };
};
window.Grab.schreib = schreib;
window.Grab.alleZeichen = [...new Set([...(Z.map(z => z.g).join("") + DEKO.join("") + SCHULE.map(s => s.g || "").join("") + "𓆇𓂀𓋹𓅃𓆣")])].join("");
}
