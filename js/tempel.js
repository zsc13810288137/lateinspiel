// Der Tempel des Jaguars: geheime Seite, auf der man Maya-Schrift, Maya-Zahlen und den Maya-Kalender freischaltet.
// Ablauf: Pyramide (für alle offen) → Grundkurs → 4 Terrassen (Blätter von der Steintafel wischen, Zeichen mit einer
// Lateinfrage wecken, Silben zu Wörtern bzw. ein Datum lesen) → Kalenderraum (Geburtstag als Stele, als Bild zu sichern).
// Spielstand: S.tempel = { z: geweckte Zeichen, k: geschaffte Terrassen, schule: 0/1, name }. Das Geburtsdatum wird nicht gespeichert.
{
// id, Zeichen in schrift/maya.woff2 (siehe schrift/LIZENZ.md), Art (silbe/wort/zahl), Lesung, Bedeutung oder Merkhilfe (de/en),
// Latein: Wort, das genauso beginnt (Silben), oder die Übersetzung
const Z = [
  ["ba", "\uF56F", "silbe", "ba", "Merkhilfe: ein Gesicht mit Punkten und Barthaaren", "Memory aid: a face with dots and whiskers", "basilica"],
  ["la", "\uF59A", "silbe", "la", "Merkhilfe: ein Gesicht, das auf dem Kopf steht", "Memory aid: a face turned upside down", "laurus"],
  ["ma", "\uF570", "silbe", "ma", "Merkhilfe: sieht fast aus wie ba, hat oben aber ein kleines Dreieck", "Memory aid: looks almost like ba, but has a little triangle at the top", "mare"],
  ["BALAM", "\uF6B4", "wort", "balam", "Jaguar. Ein ganzes Wort in einem Bild: Ohr, Schnauze und Flecken", "Jaguar. A whole word in one picture: ear, snout and spots", "panthera"],
  ["ku", "\uF594", "silbe", "ku", "Merkhilfe: oben hängt eine kleine Traube", "Memory aid: a little bunch of grapes hangs at the top", "cupa"],
  ["tzu", "\uF5B5", "silbe", "tzu", "Merkhilfe: ein Bäumchen mit einer dicken Frucht. Sprich „zu“", "Memory aid: a little tree with one fat fruit. Say “tsoo”", ""],
  ["lu", "\uF5C7", "silbe", "lu", "Merkhilfe: ein grinsendes Gesicht mit Schlaufe", "Memory aid: a grinning face with a loop", "luna"],
  ["KIN", "\uF5A5", "wort", "k'in", "Sonne und Tag: eine Blüte mit vier Blättern", "Sun and day: a flower with four petals", "sol, dies"],
  ["pa", "\uF5DE", "silbe", "pa", "Merkhilfe: ein geflochtenes Netz", "Memory aid: a woven net", "pater"],
  ["ka", "\uF21B", "silbe", "ka", "Merkhilfe: ein Kamm mit Zinken", "Memory aid: a comb with teeth", "caput"],
  ["wa", "\uF26C", "silbe", "wa", "Merkhilfe: links rollt sich eine Welle ein, rechts steht eine Schale", "Memory aid: a wave curls up on the left, a bowl stands on the right", "vallis"],
  ["AJAW", "\uF7E3", "wort", "ajaw", "König, Herrscher: ein kleines Gesicht. So heißt auch der 20. Tag im Kalender", "King, ruler: a little face. The 20th day of the calendar has the same name", "rex"],
  ["n1", "", "zahl", "1", "Ein Punkt ist eins", "A dot is one", "unus"],
  ["n5", "", "zahl", "5", "Ein Balken ist fünf", "A bar is five", "quinque"],
  ["n0", "", "zahl", "0", "Eine Muschel ist null. Die Römer hatten dafür gar keine Ziffer!", "A shell is zero. The Romans had no numeral for it at all!", "nihil"],
  ["EK", "\uF579", "wort", "ek'", "Stern. Die Maya beobachteten vor allem die Venus ganz genau", "Star. The Maya watched Venus with special care", "stella"]
].map(([id, g, art, l, de, en, la]) => ({ id, g, art, l, de, en, la }));
const zvon = id => Z.find(x => x.id === id);
const TERRASSEN = [
  { z: ["ba", "la", "ma", "BALAM"], w: [{ s: ["ba", "la", "ma"], name: "BALAM", bild: "🐆", de: "der Jaguar", en: "the jaguar", la: "panthera" }],
    de: "Balam, der Jaguar! Der letzte Vokal wird beim Lesen einfach verschluckt: ba-la-m(a). Ein Maya-Schreiber konnte frei wählen: drei Silben oder nur den Jaguarkopf. Beides heißt dasselbe. Viele Könige trugen den Jaguar im Namen.",
    en: "Balam, the jaguar! The last vowel is simply swallowed when you read: ba-la-m(a). A Maya scribe was free to choose: three syllables or just the jaguar's head. Both mean the same. Many kings had the jaguar in their name." },
  { z: ["ku", "tzu", "lu", "KIN"], w: [{ s: ["ku", "tzu"], name: "KUTZ", bild: "🦃", de: "der Truthahn", en: "the turkey", la: "gallus Indicus" }, { s: ["tzu", "lu"], name: "TZUL", bild: "🐕", de: "der Hund", en: "the dog", la: "canis" }],
    de: "Genau mit diesen beiden Wörtern knackte Juri Knorosow um 1952 den Code! In einem alten Maya-Buch stand das eine neben einem Truthahn, das andere neben einem Hund. Das Zeichen tzu kommt in beiden vor. Also mussten es Silben sein. Knorosow saß dabei an seinem Schreibtisch in Leningrad und hatte noch nie eine Maya-Stadt gesehen.",
    en: "These are the very two words with which Yuri Knorozov cracked the code around 1952! In an old Maya book one stood next to a turkey, the other next to a dog. The sign tzu appears in both, so the signs had to be syllables. Knorozov did this at his desk in Leningrad and had never seen a Maya city." },
  { z: ["pa", "ka", "wa", "AJAW"], w: [{ s: ["ka", "ka", "wa"], name: "KAKAW", bild: "🍫", de: "der Kakao", en: "the cocoa", la: "cacao" }, { s: ["pa", "ka", "la"], name: "PAKAL", bild: "🛡️", de: "der Schild, zugleich ein Königsname", en: "the shield, and also a king's name", la: "scutum" }],
    de: "Kakaw! Dein Kakao trägt bis heute einen uralten Namen. Und Pakal heißt „Schild“. So hieß der berühmteste König von Palenque. Als er 615 n. Chr. auf den Thron kam, war er erst zwölf Jahre alt. Er regierte 68 Jahre lang, länger als jeder römische Kaiser.",
    en: "Kakaw! Your cocoa still carries an ancient name. And Pakal means “shield”. It was the name of the most famous king of Palenque. When he came to the throne in AD 615 he was only twelve years old. He ruled for 68 years, longer than any emperor of Rome." },
  { z: ["n1", "n5", "n0", "EK"], datum: [9, 9, 2, 4, 8],
    de: "Es ist der 27. Juli 615: Der zwölfjährige Pakal wird König von Palenque! Die Maya zählten einfach alle Tage seit einem Anfangstag im Jahr 3114 v. Chr. Darum wissen wir den Tag bis heute genau. In Rom gab es da schon seit über 100 Jahren keinen Kaiser mehr, aber in den Klöstern schrieb man weiter Latein.",
    en: "It is 27 July 615: twelve-year-old Pakal becomes king of Palenque! The Maya simply counted every day since a starting day in 3114 BC. That is why we still know the exact day. By then there had been no emperor in Rome for more than 100 years, but people in the monasteries kept writing Latin." }
];
const ROEM = ["I", "II", "III", "IV"];
const TAGE = ["Imix'", "Ik'", "Ak'bal", "K'an", "Chikchan", "Kimi", "Manik'", "Lamat", "Muluk", "Ok", "Chuwen", "Eb", "Ben", "Ix", "Men", "K'ib", "Kaban", "Etz'nab", "Kawak", "Ajaw"];
const MONATE = ["Pop", "Wo", "Sip", "Sotz'", "Sek", "Xul", "Yaxk'in", "Mol", "Ch'en", "Yax", "Sak", "Keh", "Mak", "K'ank'in", "Muwan", "Pax", "K'ayab", "Kumk'u", "Wayeb"];
const tagG = i => String.fromCharCode(0xF7D0 + i), monatG = i => String.fromCharCode(0xF7E4 + i), MUSCHEL = "\uF7FB";
const EINHEIT = [["B'ak'tun", 144000], ["K'atun", 7200], ["Tun", 360], ["Winal", 20], ["K'in", 1]];
// Umrechnung mit der üblichen GMT-Korrelation (Julianischer Tag 584283 = 0.0.0.0.0, 4 Ajaw 8 Kumk'u)
function maya(j, m, t) {
  const u = new Date(0); u.setUTCFullYear(j, m - 1, t); u.setUTCHours(0, 0, 0, 0);
  const n = Math.round(u / 864e5) + 2440588 - 584283; let r = n; const lang = EINHEIT.map(([, w]) => { const q = Math.floor(r / w); r %= w; return q; });
  const h = (n + 348) % 365; return { n, lang, zahl: (n + 3) % 13 + 1, tag: (n + 19) % 20, h, monat: Math.floor(h / 20), mt: h % 20 };
}
// Zahl 0–19 aus Punkten, Balken und Muschel (Breite 60, Höhe wächst mit den Balken)
function zahlTeile(n) { const b = Math.floor(n / 5), p = n % 5, H = Math.max(1, b * 12 + (p ? 14 : 0)); return { b, p, H }; }
function zahl(n, extra = "") {
  if (n === 0) return `<span class="mg mz ${extra}" role="img" aria-label="0">${MUSCHEL}</span>`;
  const { b, p, H } = zahlTeile(n);
  return `<svg class="mz ${extra}" viewBox="0 0 60 ${H}" style="--h:${H}" role="img" aria-label="${n}">${Array.from({ length: p }, (_, i) => `<circle cx="${30 + (i - (p - 1) / 2) * 14}" cy="6" r="5"/>`).join("")}${Array.from({ length: b }, (_, i) => `<rect x="1" y="${(p ? 14 : 0) + i * 12 + 1}" width="58" height="8.500" rx="3"/>`).join("")}</svg>`;
}

const T = {
  de: { titel: "Der Tempel des Jaguars", tuer: "Als in Rom Kaiser herrschten, bauten auf der anderen Seite des Ozeans die Maya ihre Städte in den Regenwald. Ihre Schrift blieb jahrhundertelang ein Rätsel. Zwischen den Lianen leuchten zwei Augen …", oeffnen: "Die Stufen hinauf", schule: "Schreiberschule", kal: "Kalenderraum", zurueck: "Zur Karte", schulek: "Maya lesen in 5 kurzen Schritten", terrasse: "Terrasse",
    wische: "Der Dschungel hat die Steintafel überwuchert. Wische die Blätter weg und tippe auf leuchtende Zeichen.", noch: "Verborgene Zeichen: %", frag: "Jaguar fragen", fragd: "Die Augen des Jaguars zeigen, wo du suchen musst.", waechter: "Das Zeichen erwacht nur, wenn du die Lateinfrage löst.", falsch: "Das Zeichen bleibt aus Stein. Richtig ist:", nochmal: "Leider nein. Schau noch einmal genau hin!", zurwand: "Zurück zur Tafel", erwacht: "Ein Zeichen ist erwacht!", weiter: "Weiter",
    silbe: "Silbe", wort: "Ganzes Wort", zahl: "Zahl", latein: "Latein", selbeSilbe: "Klingt wie der Anfang von", keinLaut: "Diese Silbe gibt es im Lateinischen nicht.", deine: "Deine Zeichen", von: "von", bereit: "Zum Tempel",
    lies: "Alle Zeichen sind wach! Lies das Wort: Tippe die Silben in der richtigen Reihenfolge an.", hilfe: "Vergessen? Tippe unten auf das Zeichen.", liesd: "Auf der Tafel steht ein Datum. Lies jede Zahl: Punkt ist 1, Balken ist 5, Muschel ist 0.", geschafft: "Die Terrasse ist geschafft!", hoeher: "Höher hinauf", zukal: "In den Kalenderraum",
    kald: "Du bist ganz oben! Hier drehen sich die Räder der Zeit. Stell deinen Geburtstag ein und schau, an welchem Maya-Tag du geboren bist.", geb: "Geburtstag", name: "Name", dreh: "Räder drehen", dein: "Dein Maya-Geburtstag", bild: "Stele als Bild sichern", alt: "Seit diesem Tag sind % Tage vergangen.", naechster: "Das kleine Kalenderjahr der Maya hatte 260 Tage. Dein nächster Maya-Geburtstag ist am %.", heute: "Heute ist dein Maya-Geburtstag!", noten: "Umgerechnet wie in den meisten Museen (GMT-Korrelation). Dein Geburtstag wird nicht gespeichert.", stele: "Deine Stele", monat20: "Monat" , wahl: "Bitte wähle ein Datum zwischen 1900 und 2100." },
  en: { titel: "The Temple of the Jaguar", tuer: "While emperors ruled in Rome, the Maya on the other side of the ocean were building their cities in the rainforest. For centuries nobody could read their writing. Two eyes are glowing among the vines …", oeffnen: "Climb the steps", schule: "Scribe school", kal: "Calendar room", zurueck: "To the map", schulek: "Read Maya in 5 short steps", terrasse: "Terrace",
    wische: "The jungle has grown over the stone tablet. Wipe the leaves away and tap the glowing signs.", noch: "Hidden signs: %", frag: "Ask the jaguar", fragd: "The jaguar's eyes show you where to look.", waechter: "The sign only wakes if you solve the Latin question.", falsch: "The sign stays stone. The answer is:", nochmal: "Not quite. Take another close look!", zurwand: "Back to the tablet", erwacht: "A sign has awoken!", weiter: "Next",
    silbe: "Syllable", wort: "Whole word", zahl: "Number", latein: "Latin", selbeSilbe: "Sounds like the start of", keinLaut: "Latin does not have this syllable.", deine: "Your signs", von: "of", bereit: "To the temple",
    lies: "All the signs are awake! Read the word: tap the syllables in the right order.", hilfe: "Forgotten? Tap the sign below.", liesd: "There is a date on the tablet. Read each number: a dot is 1, a bar is 5, a shell is 0.", geschafft: "You have cleared the terrace!", hoeher: "Climb higher", zukal: "Into the calendar room",
    kald: "You are at the very top! This is where the wheels of time turn. Set your birthday and see which Maya day you were born on.", geb: "Birthday", name: "Name", dreh: "Turn the wheels", dein: "Your Maya birthday", bild: "Save the stela as a picture", alt: "% days have passed since that day.", naechster: "The small Maya calendar year had 260 days. Your next Maya birthday is on %.", heute: "Today is your Maya birthday!", noten: "Converted the way most museums do it (GMT correlation). Your birthday is not saved.", stele: "Your stela", monat20: "month", wahl: "Please choose a date between 1900 and 2100." }
};
// Grundkurs: Beispiel (HTML), Titel, Text, Frage, richtige und falsche Antwort
const mg = id => `<span class="mg">${zvon(id).g}</span>`;
const SCHULE = [
  { g: () => mg("BALAM"), de: ["Ein Bild, ein Wort", "Manche Maya-Zeichen stehen für ein ganzes Wort. Dieser Kopf mit Flecken und Ohr ist ein Jaguar, auf Maya <b>balam</b>. Solche Zeichen schreiben Forscher in Großbuchstaben: BALAM.", "Was bedeutet das Zeichen?", "Jaguar", "Der Laut b"],
    en: ["One picture, one word", "Some Maya signs stand for a whole word. This head with spots and an ear is a jaguar, <b>balam</b> in Maya. Researchers write signs like this in capitals: BALAM.", "What does the sign mean?", "Jaguar", "The sound b"] },
  { g: () => mg("ba") + mg("la") + mg("ma"), de: ["Silben statt Buchstaben", "Andere Zeichen stehen für eine Silbe, immer ein Konsonant plus ein Vokal. Hier steht <b>ba-la-ma</b>. Der letzte Vokal wird nicht gesprochen, also liest du „balam“. Das ist wieder der Jaguar!", "Wie liest du pa-ka-la?", "Pakal", "Pakala"],
    en: ["Syllables instead of letters", "Other signs stand for a syllable, always one consonant plus one vowel. This says <b>ba-la-ma</b>. The last vowel is not spoken, so you read “balam”. It is the jaguar again!", "How do you read pa-ka-la?", "Pakal", "Pakala"] },
  { g: () => `<span class="zick"><i>1</i><i>2</i><i>5</i><i>6</i><i>3</i><i>4</i><i>7</i><i>8</i></span>`, de: ["Immer zu zweit", "Lange Inschriften liest man in Doppelspalten: zwei Blöcke nebeneinander, dann eine Zeile tiefer wieder zwei. Erst wenn du unten bist, geht es oben rechts weiter.", "Du hast Block 2 gelesen. Wo geht es weiter?", "Eine Zeile tiefer, links", "Gleich rechts daneben"],
    en: ["Always in pairs", "Long inscriptions are read in double columns: two blocks side by side, then two more one line down. Only when you reach the bottom do you carry on at the top right.", "You have read block 2. Where do you go next?", "One line down, on the left", "Straight on to the right"] },
  { g: () => zahl(1, "gz") + zahl(5, "gz") + zahl(7, "gz") + zahl(0, "gz"), de: ["Rechnen mit drei Zeichen", "Ein Punkt ist 1, ein Balken ist 5, eine Muschel ist 0. Mehr brauchten die Maya nicht! Oben siehst du 1, 5, 7 und 0. Sie zählten in Zwanzigern, nicht in Zehnern.", "Zwei Balken und drei Punkte sind …", "13", "23"],
    en: ["Maths with three signs", "A dot is 1, a bar is 5, a shell is 0. The Maya needed nothing else! Above you can see 1, 5, 7 and 0. They counted in twenties, not in tens.", "Two bars and three dots make …", "13", "23"] },
  { g: () => mg("ku") + mg("tzu"), de: ["Wer hat den Code geknackt?", "Um 1952 merkte Juri Knorosow, dass viele Zeichen Silben sind. Seitdem haben viele weitergerätselt. David Stuart war erst zwölf, als er seinen ersten Vortrag über Maya-Schrift hielt! Heute kann man die meisten Texte lesen, aber einige Zeichen sind bis heute ein Rätsel.", "Was fand Knorosow heraus?", "Viele Zeichen sind Silben", "Alle Zeichen sind nur Schmuck"],
    en: ["Who cracked the code?", "Around 1952 Yuri Knorozov noticed that many signs are syllables. Many people have worked on the puzzle since. David Stuart was only twelve when he gave his first talk on Maya writing! Today most texts can be read, but some signs are still a mystery.", "What did Knorozov find out?", "Many signs are syllables", "All the signs are just decoration"] }
];

window.Tempel = ({ stand, save, geh, hud, app, esc, mix, frage }) => {
  const lg = () => stand().lang, t = k => T[lg()][k], $ = s => app.querySelector(s);
  const G = () => { const S = stand(); return S.tempel = Object.assign({ z: [], k: [] }, S.tempel); };
  const klang = () => stand().toene !== false, ton = ok => { if (klang()) Musik.effekt(ok); };
  const frei = n => n === 0 || G().k.includes(n - 1), kann = id => G().z.includes(id), ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const zeichen = z => z.art === "zahl" ? zahl(+z.l) : `<span class="mg">${z.g}</span>`;
  const naechste = g => !g.schule ? "tempel-schule" : g.k.length === 4 ? "tempel-kalender" : "tempel-" + (TERRASSEN.findIndex((_, i) => !g.k.includes(i)) + 1);

  // Stufenpyramide; stufe = erleuchtete Terrassen
  const pyramide = stufe => {
    const st = Array.from({ length: 5 }, (_, i) => { const b = 300 - i * 48, y = 250 - i * 34; return `<path d="M${200 - b / 2} ${y} L${200 - b / 2 + 14} ${y - 34} H${200 + b / 2 - 14} L${200 + b / 2} ${y} Z" fill="${i < stufe ? "#c9a45c" : "#5d6f5c"}" stroke="#1c2b22" stroke-width="2"/>`; }).join("");
    const tr = Array.from({ length: 17 }, (_, i) => `<path d="M${178 - (16 - i) * .9} ${250 - i * 10} H${222 + (16 - i) * .9}" stroke="#1c2b22" stroke-width="2.500"/>`).join("");
    const blatt = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 C30 -26 80 -26 120 0 C80 22 30 22 0 0Z" fill="#0d3a26"/><path d="M0 0 H112" stroke="#1d6b45" stroke-width="2"/></g>`;
    return `<svg class="pyr" viewBox="0 0 400 280" aria-hidden="true"><defs><radialGradient id="mond"><stop offset="0" stop-color="#fdf6d0"/><stop offset=".7" stop-color="#e9dd9a"/><stop offset="1" stop-color="#e9dd9a" stop-opacity="0"/></radialGradient><linearGradient id="nacht" x2="0" y2="1"><stop offset="0" stop-color="#04131a"/><stop offset="1" stop-color="#12503f"/></linearGradient></defs><rect width="400" height="280" fill="url(#nacht)"/><circle cx="318" cy="52" r="34" fill="url(#mond)"/>${[[40, 30], [90, 62], [140, 22], [235, 34], [270, 90], [370, 110], [28, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.500" fill="#fff" class="stern"/>`).join("")}${st}<path d="M172 250 L186 80 H214 L228 250Z" fill="#8d9a80"/>${tr}<rect x="160" y="46" width="80" height="34" fill="#7c8a72" stroke="#1c2b22" stroke-width="2"/><path d="M152 46 H248 L238 30 H162Z" fill="#a3ad8c" stroke="#1c2b22" stroke-width="2"/><rect x="188" y="54" width="24" height="26" fill="#ffc04a" class="schein"/><path d="M0 280 V236 Q40 214 80 240 T170 250 H230 Q290 220 330 242 T400 230 V280Z" fill="#072418"/>${blatt(-20, 262, -24, 1.1)}${blatt(-10, 240, -52, .9)}${blatt(420, 262, 204, 1.1)}${blatt(410, 236, 232, .9)}<g class="katze" fill="#ffd64a"><ellipse cx="66" cy="256" rx="7" ry="5"/><ellipse cx="90" cy="256" rx="7" ry="5"/><g fill="#041009"><ellipse cx="66" cy="256" rx="1.800" ry="4.500"/><ellipse cx="90" cy="256" rx="1.800" ry="4.500"/></g></g></svg>`;
  };

  function banner() {
    const g = stand().tempel || { z: [] };
    return `<button class="stop grabtor tempeltor" id="tempeltor"><span class="mg auge" aria-hidden="true">${zvon("BALAM").g}</span><span><b>${t("titel")}</b><small>${t("deine")}: ${g.z.length}/${Z.length}</small></span></button>`;
  }

  function rahmen(inhalt, aktiv) {
    const g = G(), punkt = (h, name, offen, an, ok) => `<button class="gnav ${an ? "an" : ""} ${ok ? "ok" : ""}" ${offen ? `data-geh="${h}"` : "disabled"}>${offen ? "" : "🔒 "}${name}</button>`;
    app.innerHTML = `<section class="grab tempel"><nav class="grabnav"><button class="gnav" data-geh="">← ${t("zurueck")}</button>${punkt("tempel-schule", t("schule"), true, aktiv === "schule", g.schule)}${TERRASSEN.map((_, i) => punkt("tempel-" + (i + 1), ROEM[i], frei(i), aktiv === i, g.k.includes(i))).join("") + punkt("tempel-kalender", t("kal"), g.k.length === 4, aktiv === "kal")}</nav>${inhalt}</section>`;
    app.querySelectorAll("[data-geh]").forEach(b => b.onclick = () => geh(b.dataset.geh));
    const an = $(".gnav.an"), nav = $(".grabnav"); if (an) nav.scrollLeft = an.offsetLeft - (nav.clientWidth - an.offsetWidth) / 2;
    hud(); scrollTo(0, 0);
  }

  function eingang() {
    rahmen(`<div class="pyrraum">${pyramide(G().k.length + 1)}</div><h2>${t("titel")}</h2><p>${t("tuer")}</p>
      <div class="row"><button class="gold" id="rein">${t("oeffnen")}</button></div><p class="leise">${t("schulek")}</p>`, "tuer");
    $("#rein").onclick = e => {
      e.target.disabled = true; const raum = $(".pyrraum"); raum.classList.add("auf"); if (klang()) Musik.stein();
      setTimeout(() => { if (raum.isConnected) geh(naechste(G())); }, ruhig() ? 300 : 2000);
    };
  }

  function schule(i = 0) {
    const s = SCHULE[i], x = s[lg()];
    rahmen(`<div class="papyrus"><small>${t("schule")} · ${i + 1} ${t("von")} ${SCHULE.length}</small><h2>${x[0]}</h2><div class="beispiel">${s.g()}</div><p>${x[1]}</p>
      <p><b>${x[2]}</b></p><div class="gopts">${mix([[x[3], 1], [x[4], 0]]).map(([a, ok]) => `<button data-ok="${ok}">${a}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p></div>`, "schule");
    app.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
      const ok = b.dataset.ok === "1"; ton(ok);
      if (!ok) { b.disabled = true; b.classList.add("nein"); $(".gfb").textContent = t("nochmal"); return; }
      app.querySelectorAll("[data-ok]").forEach(y => y.disabled = true); b.classList.add("ja"); $(".gfb").textContent = "";
      const w = document.createElement("button"), letzte = i === SCHULE.length - 1; w.className = "gold"; w.textContent = t(letzte ? "bereit" : "weiter");
      if (letzte) { G().schule = 1; save(); }
      w.onclick = () => letzte ? geh("tempel-1") : schule(i + 1);
      $(".gfb").append(w); w.focus({ preventScroll: true }); w.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  // ---- Fenster und Zeichenkarten ----
  function fenster(inhalt) {
    app.querySelectorAll(".gfenster").forEach(x => x.remove());
    const d = document.createElement("div"); d.className = "gfenster"; d.innerHTML = `<div class="gbox" role="dialog" aria-modal="true">${inhalt}</div>`; $(".grab").append(d); return d;
  }
  const steckbrief = z => `<div class="riesig">${zeichen(z)}</div><p class="leise">${t(z.art)}</p><p class="lautzeile"><b>${esc(z.l)}</b></p><p>${esc(z[lg()])}</p><p class="leise">${z.art !== "silbe" ? `${t("latein")}: <i>${z.la}</i>` : z.la ? `${t("selbeSilbe")} <i>${z.la}</i>` : t("keinLaut")}</p>`;
  function karteZeigen(z) { const d = fenster(`${steckbrief(z)}<button class="gold">${t("weiter")}</button>`); d.onclick = e => { if (e.target === d || e.target.className === "gold") d.remove(); }; d.querySelector(".gold").focus(); }
  function waechter(id, gut) {
    const q = frage(), z = zvon(id), d = fenster(`<p class="leise">${t("waechter")}</p><p>${esc(q.ask)}</p><p class="gross">${esc(q.big)}</p><div class="gopts">${q.opts.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p>`);
    d.onclick = e => { if (e.target === d) d.remove(); };
    d.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === q.ok; ton(ok); q.merke(ok); d.onclick = null; let zu = () => d.remove();
      if (ok) {
        const g = G(); if (!g.z.includes(id)) { g.z.push(id); stand().xp += 5; } save(); hud();
        d.querySelector(".gbox").innerHTML = `<p class="gfb">${t("erwacht")}</p>${steckbrief(z)}<p class="leise">🪙 +5</p><button class="gold">${t("weiter")}</button>`;
        d.querySelector(".gbox").classList.add("erwacht"); zu = () => { d.remove(); gut(); };
      } else {
        save(); d.querySelectorAll("[data-k]").forEach(y => { y.disabled = true; }); b.classList.add("nein"); d.querySelector(`[data-k="${q.ok}"]`).classList.add("ja");
        d.querySelector(".gfb").innerHTML = `${t("falsch")} <b>${esc(q.opts[q.ok])}</b><br><button class="gold">${t("zurwand")}</button>`;
      }
      const w = d.querySelector(".gold"); w.onclick = zu; w.focus();
    });
  }
  const leiste = () => { const L = Z.filter(z => kann(z.id)); return L.length ? `<h3>${t("deine")} · ${L.length}/${Z.length}</h3><div class="leiste">${L.map(z => `<button data-s="${z.id}" aria-label="${esc(z.l)}">${zeichen(z)}</button>`).join("")}</div>` : ""; };
  const leisteAn = () => app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => karteZeigen(zvon(b.dataset.s)));

  // ---- Überwucherte Steintafel ----
  const FARBEN = ["#0c3b22", "#13522f", "#1b6a3b", "#0a2f20", "#2a7f42", "#3b9150", "#155a45"];
  function blatt(x, g, w, f) { x.save(); x.rotate(w); x.fillStyle = f; x.beginPath(); x.moveTo(-g, 0); x.quadraticCurveTo(0, -g * .62, g, 0); x.quadraticCurveTo(0, g * .62, -g, 0); x.fill(); x.strokeStyle = "rgba(190,255,180,.22)"; x.lineWidth = Math.max(1, g * .05); x.beginPath(); x.moveTo(-g, 0); x.lineTo(g * .8, 0); x.stroke(); x.restore(); }
  function dschungel(wand, zellen, freigelegt) {
    const [c, o] = wand.querySelectorAll("canvas"), x = c.getContext("2d"), y = o.getContext("2d"), still = ruhig();
    const spur = []; let B = 0, H = 0, D = 1, flug = [], augen = null, letzte = null;
    const radius = () => Math.max(26, Math.min(B, H) * .075);
    const loch = (a, b, r) => { x.globalCompositeOperation = "destination-out"; for (let i = 0; i < 5; i++) { const w = i * 1.26; x.beginPath(); x.arc(a * B + Math.cos(w) * r * .3, b * H + Math.sin(w) * r * .3, r * .78, 0, 7); x.fill(); } x.globalCompositeOperation = "source-over"; };
    function malen() {
      D = Math.min(2, devicePixelRatio || 1); B = wand.clientWidth; H = wand.clientHeight; for (const k of [c, o]) { k.width = B * D; k.height = H * D; } x.setTransform(D, 0, 0, D, 0, 0); y.setTransform(D, 0, 0, D, 0, 0);
      let s = 4711; const zz = () => (s = (s * 16807) % 2147483647) / 2147483647, g = Math.max(20, Math.min(B, H) * .075);
      x.fillStyle = "#08261a"; x.fillRect(0, 0, B, H);
      for (let i = 0; i < 780; i++) { x.save(); x.translate(zz() * B, zz() * H); blatt(x, g * (.6 + zz() * .9), zz() * 6.3, FARBEN[Math.floor(zz() * FARBEN.length)]); x.restore(); }
      for (let i = 0; i < 7; i++) { x.strokeStyle = "#2f5a2a"; x.lineWidth = 5; x.beginPath(); const a = zz() * B; x.moveTo(a, 0); x.bezierCurveTo(a + 80 * (zz() - .5), H * .3, a + 160 * (zz() - .5), H * .6, a + 90 * (zz() - .5), H); x.stroke(); }
      for (let i = 0; i < 9; i++) { const a = zz() * B, b = zz() * H; x.fillStyle = zz() < .5 ? "#ff5d8f" : "#ffb03a"; for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(a + Math.cos(k * 1.257) * g * .22, b + Math.sin(k * 1.257) * g * .22, g * .17, 0, 7); x.fill(); } x.fillStyle = "#fff3b0"; x.beginPath(); x.arc(a, b, g * .1, 0, 7); x.fill(); }
      spur.forEach(([a, b]) => loch(a, b, radius())); zellen.filter(z => z.offen).forEach(z => loch(z.x, z.y, z.r * B));
    }
    // jede Zelle mit Zeichen hat ein kleines Punktraster; sind genug Punkte frei, erscheint das Zeichen
    zellen.forEach(z => { z.punkte = []; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) z.punkte.push([i / 2 * .7, j / 2 * .7, 0]); });
    const oeffnen = z => { if (z.offen) return; z.offen = true; loch(z.x, z.y, z.r * B); if (klang()) Musik.klick(); freigelegt(z); };
    function wisch(a, b) {
      spur.push([a, b]); const r = radius(); loch(a, b, r);
      if (!still && flug.length < 90) for (let i = 0; i < 2; i++) flug.push({ x: a * B, y: b * H, vx: (Math.random() - .5) * 5, vy: -Math.random() * 4 - 1, w: Math.random() * 6, dw: (Math.random() - .5) * .3, g: 8 + Math.random() * 12, f: FARBEN[Math.floor(Math.random() * FARBEN.length)], n: 0 });
      zellen.forEach(z => { if (z.offen) return; z.punkte.forEach(p => { if (Math.hypot((z.x - a) * B + p[0] * z.r * B, (z.y - b) * H + p[1] * z.r * B) < r) p[2] = 1; }); if (z.punkte.filter(p => p[2]).length >= 15) oeffnen(z); });
    }
    const ort = e => { const r = wand.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
    c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId); } catch (_) {} letzte = ort(e); wisch(...letzte); };
    c.onpointermove = e => { if (!letzte) return; const p = ort(e), n = Math.max(1, Math.ceil(Math.hypot((p[0] - letzte[0]) * B, (p[1] - letzte[1]) * H) / (radius() * .7))); for (let i = 1; i <= n; i++) wisch(letzte[0] + (p[0] - letzte[0]) * i / n, letzte[1] + (p[1] - letzte[1]) * i / n); letzte = p; };
    c.onpointerup = c.onpointercancel = () => { letzte = null; };
    const kaefer = Array.from({ length: 16 }, () => [Math.random(), Math.random(), Math.random() * 6]);
    const lauf = ms => {
      if (!o.isConnected) return; if (wand.clientWidth !== B || wand.clientHeight !== H) malen();
      y.clearRect(0, 0, B, H);
      flug = flug.filter(f => f.y < H + 30 && f.n < 140); flug.forEach(f => { f.n++; f.vy += .22; f.x += f.vx; f.y += f.vy; f.w += f.dw; y.save(); y.translate(f.x, f.y); blatt(y, f.g, f.w, f.f); y.restore(); });
      if (!still) kaefer.forEach(([a, b, v]) => { const kx = (a + .05 * Math.sin(ms / 2300 + v)) * B, ky = (b + .06 * Math.cos(ms / 1900 + v * 2)) * H, h = .35 + .65 * Math.max(0, Math.sin(ms / 700 + v * 3)), gr = y.createRadialGradient(kx, ky, 0, kx, ky, 11); gr.addColorStop(0, `rgba(215,255,130,${h})`); gr.addColorStop(1, "rgba(160,255,90,0)"); y.fillStyle = gr; y.fillRect(kx - 11, ky - 11, 22, 22); });
      if (augen) {
        const n = (ms - (augen.t0 ??= ms)) / 3200; if (n > 1) augen = null; else {
          const auf = Math.min(1, n * 6, (1 - n) * 5) * (n > .45 && n < .5 ? .1 : 1), r = Math.max(9, B * .014); y.shadowColor = "#ffd23a"; y.shadowBlur = 24;
          for (const s of [-1, 1]) { y.fillStyle = "#ffdc4a"; y.beginPath(); y.ellipse(augen.x * B + s * r * 1.9, augen.y * H, r, Math.max(.5, r * .72 * auf), s * .2, 0, 7); y.fill(); } y.shadowBlur = 0; y.fillStyle = "#120c02";
          for (const s of [-1, 1]) { y.beginPath(); y.ellipse(augen.x * B + s * r * 1.9, augen.y * H, r * .22, Math.max(.3, r * .66 * auf), 0, 0, 7); y.fill(); }
        }
      }
      if (still && !augen && !flug.length) setTimeout(() => requestAnimationFrame(lauf), 200); else requestAnimationFrame(lauf);
    };
    malen(); requestAnimationFrame(lauf);
    return { oeffnen, zeigen() { const z = mix(zellen.filter(z => !z.offen))[0]; if (z) augen = { x: z.x, y: z.y }; } };
  }

  function terrasse(n) {
    const K = TERRASSEN[n], schmal = app.clientWidth < 640, sp = schmal ? 3 : 6, ze = schmal ? 5 : 3;
    let s = 91 + n * 173; const zz = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) zz();
    const platz = Array.from({ length: sp * ze }, (_, i) => [zz(), i]).sort((a, b) => a[0] - b[0]).map(p => p[1]), ort = {}; K.z.forEach((id, i) => { ort[platz[i]] = id; });
    const zellen = K.z.map((id, i) => { const p = platz[i]; return { id, x: (p % sp + .5) / sp, y: (Math.floor(p / sp) + .5) / ze, r: .4 / sp, offen: kann(id) }; });
    const knopf = z => `<button class="${kann(z.id) ? "wach" : z.offen ? "schlaf" : "zu"}" style="left:${z.x * 100}%;top:${z.y * 100}%;width:${92 / sp}%;height:${92 / ze}%" data-z="${z.id}" aria-label="${kann(z.id) ? esc(zvon(z.id).l) : "?"}">${zeichen(zvon(z.id))}</button>`;
    const deko = Array.from({ length: sp * ze }, (_, i) => ort[i] ? "" : `<span class="mg deko" style="left:${(i % sp + .5) / sp * 100}%;top:${(Math.floor(i / sp) + .5) / ze * 100}%" aria-hidden="true">${monatG(Math.floor(zz() * 18))}</span>`).join("");
    rahmen(`<h2>${t("terrasse")} ${ROEM[n]}</h2><p id="hinweis"></p><div class="tafel ${schmal ? "schmal" : ""}"><div class="kalk">${deko}</div><canvas class="laub"></canvas>${zellen.map(knopf).join("")}<canvas class="luft" aria-hidden="true"></canvas></div>
      <div class="row" id="hilfe"><button class="gnav" id="balam">🐆 ${t("frag")}</button></div><div id="unten"></div>`, n);
    const wand = $(".tafel"), kn = id => wand.querySelector(`[data-z="${id}"]`);
    const wald = dschungel(wand, zellen, z => { const b = kn(z.id); b.classList.replace("zu", "schlaf"); });
    $("#balam").onclick = () => { wald.zeigen(); };
    const lage = () => {
      const rest = K.z.filter(id => !kann(id)).length;
      if (rest) { $("#hinweis").innerHTML = `${t("wische")} <b>${t("noch").replace("%", rest)}</b>`; $("#unten").innerHTML = leiste(); leisteAn(); return; }
      wand.classList.add("hell"); $("#hilfe").remove(); $("#hinweis").textContent = ""; G().k.includes(n) ? geloest(n, false) : K.datum ? datumLesen(n) : wortLesen(n, 0);
    };
    zellen.forEach(z => { kn(z.id).onclick = () => {
      // Tastatur: der erste Druck räumt die Blätter weg
      if (!z.offen) return wald.oeffnen(z);
      if (kann(z.id)) return karteZeigen(zvon(z.id));
      waechter(z.id, () => { const b = kn(z.id); b.className = "wach"; b.setAttribute("aria-label", zvon(z.id).l); lage(); if (K.z.every(kann)) $("#unten").scrollIntoView({ block: "center", behavior: ruhig() ? "auto" : "smooth" }); });
    }; });
    lage();
  }

  function schaffen(n) { const g = G(), neu = !g.k.includes(n); if (neu) { g.k.push(n); stand().xp += 50; } save(); hud(); app.querySelectorAll(".gnav").forEach((x, k) => { if (k === n + 2) x.classList.add("ok"); }); return neu; }
  const wackel = b => { ton(false); b.classList.remove("wackeln"); void b.offsetWidth; b.classList.add("wackeln"); };

  function wortLesen(n, nr) {
    const K = TERRASSEN[n], w = K.w[nr], W = w.s.map(zvon); let i = 0;
    const falsche = mix(Z.filter(z => z.art === "silbe" && !w.s.includes(z.id)).map(z => z.l)).slice(0, 3);
    $("#unten").innerHTML = `<p>${t("lies")}</p><div class="block">${W.map((z, k) => `<span class="feld" data-f="${k}">${zeichen(z)}<b>?</b></span>`).join("")}</div>
      <div class="steine">${mix([...W.map(z => z.l), ...falsche]).map(l => `<button data-l="${l}">${l}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p><p class="leise">${t("hilfe")}</p>${leiste()}`;
    leisteAn(); const felder = $("#unten").querySelectorAll("[data-f]"); felder[0].classList.add("dran");
    app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
      if (b.dataset.l !== W[i].l) return wackel(b);
      felder[i].querySelector("b").textContent = W[i].l; felder[i].classList.replace("dran", "ok"); b.disabled = true; i++;
      if (i < W.length) return felder[i].classList.add("dran");
      ton(true); const letzte = nr === K.w.length - 1, neu = letzte && schaffen(n);
      $(".steine").innerHTML = `<div class="fund"><span class="fbild">${w.bild}</span><p class="koenig">${w.name}</p><p>${w[lg()]} · ${t("latein")}: <i>${w.la}</i></p></div>`;
      $("#unten .gfb").innerHTML = `<button class="gold">${t("weiter")}</button>`; const v = $("#unten .gfb .gold"); v.focus({ preventScroll: true }); v.onclick = () => letzte ? geloest(n, neu) : wortLesen(n, nr + 1);
    });
  }

  const langHtml = (L, leer) => `<div class="lang">${L.map((z, k) => `<span class="feld" data-f="${k}">${zahl(z)}<b>${leer ? "?" : z}</b><small>${EINHEIT[k][0]}</small></span>`).join("")}</div>`;
  function datumLesen(n) {
    const D = TERRASSEN[n].datum; let i = 0;
    $("#unten").innerHTML = `<p>${t("liesd")}</p>${langHtml(D, true)}<div class="steine"></div><p class="gfb" aria-live="polite"></p>${leiste()}`; leisteAn();
    const felder = $("#unten").querySelectorAll("[data-f]");
    const runde = () => {
      felder[i].classList.add("dran"); const r = D[i];
      $(".steine").innerHTML = mix([r, ...mix([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14].filter(q => q !== r)).slice(0, 4)]).map(q => `<button data-l="${q}">${q}</button>`).join("");
      app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
        if (+b.dataset.l !== r) return wackel(b);
        felder[i].querySelector("b").textContent = r; felder[i].classList.replace("dran", "ok"); i++;
        if (i < D.length) { if (klang()) Musik.klick(); return runde(); }
        ton(true); const neu = schaffen(n);
        // die Jahre rasen vom Anfang der Zählung bis zu Pakals Thronbesteigung
        const box = $(".steine"), t0 = performance.now(), dauer = ruhig() ? 0 : 2600; box.innerHTML = `<p class="koenig jahr0"></p>`;
        const lauf = () => { if (!box.isConnected) return; const p = dauer ? Math.min(1, (performance.now() - t0) / dauer) : 1, j = Math.round(-3114 + 3729 * (1 - (1 - p) ** 3)); box.firstChild.textContent = j < 0 ? `${-j} ${lg() === "de" ? "v. Chr." : "BC"}` : lg() === "de" ? `${j} n. Chr.` : `AD ${j}`; p < 1 ? requestAnimationFrame(lauf) : setTimeout(() => { if (box.isConnected) geloest(n, neu); }, 1100); }; lauf();
      });
    };
    runde();
  }

  function geloest(n, neu) {
    const K = TERRASSEN[n], letzte = n === 3; if (neu && klang()) Musik.stein();
    $("#unten").innerHTML = `<div class="geschafft">${pyramide(n + 2)}<h2>${t("geschafft")}${neu ? " 🪙 +50" : ""}</h2>${K.datum ? langHtml(K.datum) : K.w.map(w => `<p class="namen"><span class="block klein">${w.s.map(id => zeichen(zvon(id))).join("")}</span> <b>${w.name}</b> <span>${w.bild} ${w[lg()]}</span></p>`).join("")}<p class="erz">${esc(K[lg()])}</p>
      <div class="row"><button class="gold" id="tiefer">${t(letzte ? "zukal" : "hoeher")}</button></div></div>${leiste()}`;
    leisteAn(); $("#tiefer").onclick = () => geh(letzte ? "tempel-kalender" : "tempel-" + (n + 2));
  }

  // ---- Kalenderraum: drei ineinandergreifende Räder ----
  const RAD = [[130, 110, 13], [412, 170, 20], [784, 200, 19]], CY = 215;
  function rad(nr) {
    const [cx, r, anz] = RAD[nr], zacken = nr === 2 ? 73 : anz * 2, pkt = [];
    for (let i = 0; i < zacken * 2; i++) { const a = (i + .5) / (zacken * 2) * 6.28319, q = i % 2 ? r - 7 : r; pkt.push(`${(Math.cos(a) * q).toFixed(1)},${(Math.sin(a) * q).toFixed(1)}`); }
    // Beschriftung: Rad 0 liest man rechts ab, Rad 1 und 2 links; die Räder drehen gegenläufig
    const wo = i => nr === 0 ? -i / 13 * 360 : nr === 1 ? 180 + i / 20 * 360 : 180 - (i < 18 ? (i * 20 + 10) : 362.5) / 365 * 360, m = r * (nr ? .78 : .74);
    const sch = Array.from({ length: anz }, (_, i) => { const w = wo(i), p = nr === 0 ? zahlSvg(i + 1) : `<text class="mg" font-size="${nr === 1 ? 44 : 50}" text-anchor="middle" y="${nr === 1 ? 15 : 17}">${nr === 1 ? tagG(i) : monatG(i)}</text>`; return `<g transform="rotate(${w}) translate(${m} 0) rotate(${nr === 0 ? 0 : 180})" data-i="${i}">${p}</g>`; }).join("");
    return `<g transform="translate(${cx} ${CY})"><g class="rad" id="rad${nr}"><polygon points="${pkt.join(" ")}"/><circle r="${r * .54}" class="innen"/>${sch}<circle r="${r * .1}" class="achse"/></g></g>`;
  }
  const zahlSvg = n => { const { b, p, H } = zahlTeile(n), k = .5; return `<g transform="rotate(-90) scale(${k}) translate(-30 ${-H / 2})">${Array.from({ length: p }, (_, i) => `<circle cx="${30 + (i - (p - 1) / 2) * 14}" cy="6" r="5"/>`).join("")}${Array.from({ length: b }, (_, i) => `<rect x="1" y="${(p ? 14 : 0) + i * 12 + 1}" width="58" height="8.500" rx="3"/>`).join("")}</g>`; };

  function kalender() {
    const S = stand(), g = G(), start = g.name ?? (S.konto ? S.konto.anzeige || S.konto.name : "Scarlett"), jetzt = new Date(), iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    rahmen(`<div class="goldraum"><h2>${t("kal")}</h2><p>${t("kald")}</p>
      <div class="kfeld"><label>${t("name")}<input id="kn" maxlength="16" autocomplete="off" value="${esc(start)}"></label><label>${t("geb")}<input id="kd" type="date" min="1900-01-01" max="2100-12-31" value="${iso(jetzt)}"></label></div>
      <div class="row"><button class="gold" id="dreh">${t("dreh")}</button></div>
      <svg class="raeder" viewBox="0 0 1000 430" role="img" aria-label="${t("kal")}">${[2, 1, 0].map(rad).join("")}</svg>
      <div id="erg" aria-live="polite"></div></div>${leiste()}`, "kal");
    leisteAn(); $("#kn").onchange = e => { G().name = e.target.value; save(); };
    // Stand der Räder in Tagen, damit sie wie echte Zahnräder Tag für Tag weiterrücken
    let jetztN = maya(jetzt.getFullYear(), jetzt.getMonth() + 1, jetzt.getDate()).n, zN = jetztN, hN = jetztN;
    const heuteN = jetztN, stell = () => { $("#rad0").style.transform = `rotate(${(zN + 3) / 13 * 360}deg)`; $("#rad1").style.transform = `rotate(${-(zN + 19) / 20 * 360}deg)`; $("#rad2").style.transform = `rotate(${(hN + 348) / 365 * 360}deg)`; };
    stell(); let lauf = 0;
    $("#dreh").onclick = () => {
      const [j, m, d] = $("#kd").value.split("-").map(Number); if (!(j >= 1900 && j <= 2100)) { $("#erg").innerHTML = `<p class="gfb">${t("wahl")}</p>`; return; }
      const M = maya(j, m, d), nr = ++lauf, still = ruhig(); $("#erg").innerHTML = ""; app.querySelectorAll(".rad").forEach(r => r.classList.add("dreht"));
      zN += ((M.n - zN) % 260 + 260) % 260; hN += ((M.n - hN) % 365 + 365) % 365; stell(); if (klang()) Musik.stein();
      const seite = $(".raeder"); setTimeout(() => { if (seite.isConnected && nr === lauf) { ton(true); ergebnis(M, heuteN); } }, still ? 50 : 4700);
    };
  }

  function ergebnis(M, heuteN) {
    const zahlText = n => n.toLocaleString(lg() === "de" ? "de-DE" : "en-GB"), rest = ((M.n - heuteN) % 260 + 260) % 260, naechst = new Date(); naechst.setDate(naechst.getDate() + rest);
    const satz = rest === 0 ? t("heute") : t("naechster").replace("%", naechst.toLocaleDateString(lg() === "de" ? "de-DE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }));
    $("#erg").innerHTML = `<h3>${t("dein")}</h3><p class="koenig">${M.zahl} ${TAGE[M.tag]} · ${M.mt} ${MONATE[M.monat]}</p>${langHtml(M.lang)}
      ${heuteN > M.n ? `<p>${t("alt").replace("%", `<b>${zahlText(heuteN - M.n)}</b>`)}</p>` : ""}${heuteN >= M.n ? `<p>${satz}</p>` : ""}
      <canvas id="stele" role="img" aria-label="${t("stele")}"></canvas><div class="row"><button class="gold" id="bild">${t("bild")}</button></div><p class="leise">${t("noten")}</p>`;
    const c = $("#stele"), neu = () => stele(c, $("#kn").value, M); neu(); $("#kn").oninput = neu;
    $("#erg").scrollIntoView({ block: "start", behavior: ruhig() ? "auto" : "smooth" });
    $("#bild").onclick = () => c.toBlob(async b => {
      const datei = new File([b], "maya-stele.png", { type: "image/png" });
      if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [datei] })) { try { await navigator.share({ files: [datei] }); return; } catch (e) { if (e.name === "AbortError") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = datei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }

  // Stele: Name, Tag und Monat als Zeichen, darunter die lange Zählung
  async function stele(c, name, M) {
    await Promise.all([document.fonts.load("100px Maya", MUSCHEL), document.fonts.load("800 60px Cinzel", "A")]).catch(() => {});
    const x = c.getContext("2d"), W = 900, H = 1300; c.width = W; c.height = H;
    const v = x.createLinearGradient(0, 0, 0, H); v.addColorStop(0, "#06231a"); v.addColorStop(1, "#0d3f2c"); x.fillStyle = v; x.fillRect(0, 0, W, H);
    let s = 77; const zz = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 150; i++) { const rand = zz() < .5; x.save(); x.translate(rand ? zz() * 130 : W - zz() * 130, zz() * H); blatt(x, 26 + zz() * 34, zz() * 6.3, FARBEN[Math.floor(zz() * 7)]); x.restore(); }
    const p = new Path2D(); p.moveTo(110, H - 40); p.lineTo(100, 130); p.quadraticCurveTo(W / 2, 10, W - 100, 130); p.lineTo(W - 110, H - 40); p.closePath();
    x.save(); x.shadowColor = "rgba(0,0,0,.8)"; x.shadowBlur = 40; const k = x.createLinearGradient(0, 0, W, H); k.addColorStop(0, "#e6dcc0"); k.addColorStop(.5, "#cfc3a2"); k.addColorStop(1, "#a99c7c"); x.fillStyle = k; x.fill(p); x.restore();
    x.save(); x.clip(p); for (let i = 0; i < 2200; i++) { x.fillStyle = `rgba(${zz() < .5 ? "70,60,35" : "255,250,230"},${zz() * .15})`; x.fillRect(zz() * W, zz() * H, 1 + zz() * 5, 1 + zz() * 4); } x.restore(); x.lineWidth = 6; x.strokeStyle = "#7a6d4d"; x.stroke(p);
    const ritz = (u, a, b, font, f = "#4a2414") => { x.font = font; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "rgba(255,252,235,.8)"; x.fillText(u, a + 2, b + 3); x.fillStyle = f; x.fillText(u, a, b); };
    const zahlen = (n, a, b, br) => { x.fillStyle = "#8c2a18"; if (!n) return ritz(MUSCHEL, a, b, `${br * 1.3}px Maya`, "#8c2a18"); const { b: ba, p: pu, H: h } = zahlTeile(n), q = br / 60, y0 = b - h * q / 2; for (let i = 0; i < pu; i++) { x.beginPath(); x.arc(a + (i - (pu - 1) / 2) * 14 * q, y0 + 6 * q, 5 * q, 0, 7); x.fill(); } for (let i = 0; i < ba; i++) x.fillRect(a - 29 * q, y0 + ((pu ? 14 : 0) + i * 12 + 1) * q, 58 * q, 8.5 * q); };
    const N = name.trim().toUpperCase(); if (N) { let gr = 78; const F = () => `800 ${gr}px Cinzel, serif`; x.font = F(); while (gr > 20 && x.measureText(N).width > 600) { gr -= 4; x.font = F(); } ritz(N, W / 2, 175, F()); }
    ritz(tagG(M.tag), 310, 370, "230px Maya"); ritz(monatG(M.monat), 610, 370, "230px Maya");
    ritz(`${M.zahl} ${TAGE[M.tag]}`, 290, 530, "800 38px Cinzel, serif"); ritz(`${M.mt} ${MONATE[M.monat]}`, 610, 530, "800 38px Cinzel, serif");
    M.lang.forEach((z, i) => { const y = 650 + i * 125; if (i) { x.fillStyle = "rgba(74,36,20,.3)"; x.fillRect(180, y - 63, W - 360, 2); } zahlen(z, 300, y, 130); ritz(`${z} ${EINHEIT[i][0]}`, 590, y, "800 40px Cinzel, serif"); });
  }

  return { banner, seite(h) {
    const n = +h.slice(7) - 1;
    if (h === "tempel-schule") return schule();
    if (h === "tempel-kalender") return G().k.length === 4 ? kalender() : eingang();
    if (TERRASSEN[n] && frei(n)) return terrasse(n);
    eingang();
  } };
};
Object.assign(window.Tempel, { maya, Z, TERRASSEN, alleZeichen: [...Z.map(z => z.g), ...TAGE.map((_, i) => tagG(i)), ...MONATE.map((_, i) => monatG(i)), MUSCHEL].join("") });
}
