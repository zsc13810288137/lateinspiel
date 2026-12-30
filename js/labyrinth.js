// Das Labyrinth des Minotaurus: geheime Seite, auf der man das griechische Alphabet freischaltet.
// Ablauf: Tor (6 Götterkarten) → Ariadnes Grundkurs → 4 dunkle Labyrinthe in Ich-Perspektive (Buchstabentüren öffnen sich
// mit einer Lateinfrage, der Minotaurus streift umher, am Ausgang griechische Namen lesen) → Strand (Botschaft auf einer Tonscherbe als Bild).
// Spielstand: S.labyrinth = { z: gelernte Buchstaben, k: geschaffte Labyrinthe, schule: 0/1, name }
{
const AB = 6; // so viele Götterkarten öffnen das Tor
// Groß, klein, Name, Laut, Aussprache (de/en), griechisches Wort, daraus lateinisch, Bedeutung (de/en)
const Z = [
  ["Α", "α", "Alpha", "a", "a wie Athen. In Mathe heißen Winkel α", "a as in Athens. In maths, angles are called α", "ΑΥΡΑ", "aura", "Lufthauch", "breeze"],
  ["Β", "β", "Beta", "b", "b wie Bär", "b as in bear", "ΒΑΣΙΛΙΚΗ", "basilica", "Markthalle", "public hall"],
  ["Γ", "γ", "Gamma", "g", "g wie Gold", "g as in gold", "ΓΥΜΝΑΣΙΟΝ", "gymnasium", "Sportplatz", "sports ground"],
  ["Δ", "δ", "Delta", "d", "d wie Delfin. Ein Flussdelta hat genau diese Dreiecksform", "d as in dolphin. A river delta has exactly this triangle shape", "ΔΕΛΦΙΣ", "delphinus", "Delfin", "dolphin"],
  ["Ε", "ε", "Epsilon", "e", "kurzes e wie in Held", "short e as in red", "ΕΛΕΦΑΣ", "elephantus", "Elefant", "elephant"],
  ["Ζ", "ζ", "Zeta", "z", "weich wie ds, der erste Buchstabe von Zeus", "like dz, the first letter of Zeus", "ΖΩΝΗ", "zona", "Gürtel", "belt"],
  ["Η", "η", "Eta", "ē", "langes e. Sieht aus wie ein H, ist aber keins!", "a long e, as in French “fête”. Looks like an H, but isn't one!", "ΗΧΩ", "echo", "Echo", "echo"],
  ["Θ", "θ", "Theta", "th", "t mit einem Hauch dahinter. Die Römer schrieben th", "t with a puff of breath. The Romans wrote th", "ΘΕΑΤΡΟΝ", "theatrum", "Theater", "theatre"],
  ["Ι", "ι", "Iota", "i", "i wie Insel. Der kleinste Buchstabe: „kein Jota“ heißt „kein bisschen“", "i as in it. The smallest letter: “not one iota” means “not a bit”", "ΙΔΕΑ", "idea", "Idee", "idea"],
  ["Κ", "κ", "Kappa", "k", "k wie Kreta. Die Römer schrieben c", "k as in king. The Romans wrote c", "ΚΙΘΑΡΑ", "cithara", "Leier", "lyre"],
  ["Λ", "λ", "Lambda", "l", "l wie Löwe. Spartas Krieger trugen es auf dem Schild", "l as in lion. Spartan warriors had it on their shields", "ΛΑΜΠΑΣ", "lampas", "Fackel", "torch"],
  ["Μ", "μ", "My", "m", "m wie Minotaurus. Als μ heißt es in Physik „millionstel“", "m as in Minotaur. In physics μ means “a millionth”", "ΜΟΥΣΙΚΗ", "musica", "Musik", "music"],
  ["Ν", "ν", "Ny", "n", "n wie Naxos. Klein sieht es aus wie ein v!", "n as in Naxos. The small one looks like a v!", "ΝΑΥΤΗΣ", "nauta", "Seemann", "sailor"],
  ["Ξ", "ξ", "Xi", "x", "x wie Hexe: k und s in einem Zeichen", "x as in box: k and s in one sign", "ΞΙΦΙΑΣ", "xiphias", "Schwertfisch", "swordfish"],
  ["Ο", "ο", "Omikron", "o", "kurzes o wie in Gold. Der Name heißt „kleines o“", "short o as in hot. Its name means “little o”", "ΟΡΓΑΝΟΝ", "organum", "Werkzeug, Instrument", "tool, instrument"],
  ["Π", "π", "Pi", "p", "p wie Perseus. In Mathe ist π = 3,14…", "p as in Perseus. In maths π = 3.14…", "ΠΟΙΗΤΗΣ", "poeta", "Dichter", "poet"],
  ["Ρ", "ρ", "Rho", "r", "r wie Rom. Sieht aus wie ein P, ist aber keins!", "r as in Rome. Looks like a P, but isn't one!", "ΡΗΤΩΡ", "rhetor", "Redner", "speaker"],
  ["Σ", "σ/ς", "Sigma", "s", "s wie in Haus. In Mathe bedeutet Σ „Summe“", "s as in sun. In maths Σ means “sum”", "ΣΦΑΙΡΑ", "sphaera", "Kugel", "sphere"],
  ["Τ", "τ", "Tau", "t", "t wie Tiger", "t as in tiger", "ΤΥΡΑΝΝΟΣ", "tyrannus", "Alleinherrscher", "tyrant"],
  ["Υ", "υ", "Ypsilon", "y", "ü. Die Römer borgten sich dafür das Y", "like French u in “tu”. The Romans borrowed Y for it", "ΥΔΡΑ", "hydra", "Wasserschlange", "water snake"],
  ["Φ", "φ", "Phi", "ph", "p mit Hauch, später f. Die Römer schrieben ph", "p with a puff of breath, later f. The Romans wrote ph", "ΦΙΛΟΣΟΦΟΣ", "philosophus", "Philosoph", "philosopher"],
  ["Χ", "χ", "Chi", "ch", "k mit Hauch, später ch wie in Bach. Kein X!", "k with a puff of breath, later like Scottish loch. Not an X!", "ΧΟΡΟΣ", "chorus", "Chor, Tanzgruppe", "chorus, dance group"],
  ["Ψ", "ψ", "Psi", "ps", "p und s in einem Zeichen. Sieht aus wie Poseidons Dreizack", "p and s in one sign. Looks like Poseidon's trident", "ΨΑΛΜΟΣ", "psalmus", "Lied zur Harfe", "song with a harp"],
  ["Ω", "ω", "Omega", "ō", "langes o wie in Bote. Der letzte Buchstabe: „großes O“", "long o as in open. The last letter: “big O”", "ΩΚΕΑΝΟΣ", "oceanus", "Weltmeer", "ocean"]
].map(([id, k, name, l, de, en, gr, la, bde, ben]) => ({ id, k, name, l, de, en, gr, la, bde, ben }));
const zvon = id => Z.find(x => x.id === id);
// Zeichen, Größe (Räume), Takt des Minotaurus in ms je Feld, Namen am Tor mit lateinischer Form
const GAENGE = [
  { z: "ΜΙΝΩΣΑ", b: 5, h: 4, takt: 1700, w: [["ΜΙΝΩΣ", "Minos"]],
    de: "Minos war König von Kreta, ein Sohn Jupiters. Unter seinem Palast ließ er ein Labyrinth bauen, aus dem niemand hinausfand. Darin versteckte er ein Geheimnis: ein Wesen, halb Mensch, halb Stier.",
    en: "Minos was king of Crete and a son of Jupiter. Beneath his palace he had a labyrinth built that nobody could find their way out of. In it he hid a secret: a creature that was half man, half bull." },
  { z: "ΔΡΗΛΟΚ", b: 6, h: 4, takt: 1450, w: [["ΑΡΙΑΔΝΗ", "Ariadna"], ["ΔΑΙΔΑΛΟΣ", "Daedalus"]],
    de: "Daedalus, der klügste Erfinder seiner Zeit, hatte das Labyrinth gebaut. Von ihm bekam Ariadne, die Tochter des Königs, die rettende Idee: ein einfaches Wollknäuel. Wer den Faden abrollt, findet immer zurück.",
    en: "Daedalus, the cleverest inventor of his time, had built the labyrinth. He gave Ariadne, the king's daughter, the idea that saved lives: a simple ball of thread. If you unroll it as you go, you can always find your way back." },
  { z: "ΘΕΥΤΠΓ", b: 6, h: 5, takt: 1250, w: [["ΘΗΣΕΥΣ", "Theseus"], ["ΜΙΝΩΤΑΥΡΟΣ", "Minotaurus"]],
    de: "Theseus kam aus Athen, um den Minotaurus zu besiegen. Lies dessen Namen genau: Er besteht aus Minos und tauros, dem Stier. Auf Latein heißt der Stier taurus. Du hast also gerade zwei Sprachen auf einmal entziffert!",
    en: "Theseus came from Athens to defeat the Minotaur. Look closely at the monster's name: it is made of Minos and tauros, the bull. In Latin the bull is called taurus. So you have just deciphered two languages at once!" },
  { z: "ΒΖΞΦΧΨ", b: 7, h: 5, takt: 1100, w: [["ΖΕΥΣ", "Iuppiter"], ["ΦΟΙΒΟΣ", "Phoebus"], ["ΨΥΧΗ", "Psyche"], ["ΝΑΞΟΣ", "Naxus"]],
    de: "Zeus und Iuppiter klingen verschieden, sind aber uralte Verwandte: In „Iu-ppiter“ steckt derselbe Göttername plus pater, Vater. Phoebus ist der strahlende Apollo, Psyche die Geliebte Amors. Und auf die Insel Naxos segelten Theseus und Ariadne nach ihrer Flucht. Du hast alle 24 Buchstaben – riechst du das Meer?",
    en: "Zeus and Iuppiter sound different but are ancient relatives: “Iu-ppiter” contains the same god's name plus pater, father. Phoebus is shining Apollo, and Psyche is Cupid's beloved. Theseus and Ariadne sailed to the island of Naxos after their escape. You have all 24 letters – can you smell the sea?" }
].map(g => ({ ...g, z: [...g.z] }));
const ROEM = ["I", "II", "III", "IV"];
const T = {
  de: { titel: "Das Labyrinth des Minotaurus", tuer: "Tief unter dem Palast von Knossos liegt ein Irrgarten. An seinen Türen leuchten griechische Buchstaben, und irgendwo im Dunkeln schnaubt etwas …", siegel: "Jede Götterkarte entzündet eine Flamme: % von " + AB, oeffnen: "Labyrinth betreten", schule: "Ariadnes Grundkurs", gang: "Labyrinth", ende: "Der Strand", zurueck: "Zur Karte", schulek: "Griechisch lesen in 5 kurzen Schritten",
    auftrag: "Finde alle Türen mit leuchtenden Buchstaben und dann das goldene Tor.", tueren: "Türen", start: "Los!", steuer: "Tippe auf die Pfeile, wische über das Bild oder nimm die Pfeiltasten. Die kleine Karte zeigt deinen Weg.", warn: "Schlägt dein Herz schneller, ist er nah. Lauf weg!",
    links: "Nach links drehen", rechts: "Nach rechts drehen", vor: "Vorwärts gehen", um: "Umdrehen", faden: "Ariadne fragen", tuerfrage: "Diese Tür öffnet sich nur, wenn du die Lateinfrage löst.", falsch: "Die Tür bleibt zu. Richtig ist:", nochmal: "Leider nein. Schau noch einmal genau hin!", weiterg: "Zurück in den Gang", auf: "Die Tür öffnet sich!", weiter: "Weiter", latein: "Latein",
    er: "Der Minotaurus!", erd: "Halte ihm den richtigen Laut entgegen, dann weicht er zurück!", weg: "Er flieht ins Dunkel!", gefangen: "Er brüllt! Du rennst, bis du wieder am Eingang stehst. Deine Buchstaben behältst du. Richtig war:", klang: "Wie klingt dieser Buchstabe?", zu: "Das Tor ist noch versiegelt. Es fehlen Buchstaben:",
    tor: "Das goldene Tor", tord: "Lies den Namen: Tippe die Laute in der richtigen Reihenfolge an.", hilfe: "Laut vergessen? Tippe unten auf den Buchstaben.", geschafft: "Das Tor öffnet sich!", tiefer: "Tiefer ins Labyrinth", raus: "Hinaus ans Licht", wieder: "Nochmal hindurch", deine: "Deine Buchstaben", bereit: "Zum Labyrinth", von: "von", lateinisch: "auf Latein",
    ended: "Du bist entkommen! Jetzt kannst du Griechisch schreiben. Die Griechen ritzten kurze Nachrichten in Tonscherben, weil Papyrus teuer war. Ritz deine eigene!", name: "Name", botschaft: "Geheime Botschaft", speichern: "Als Bild sichern", endeh: "Für das h hatten die Griechen keinen eigenen Buchstaben, darum fehlt es hier. Wer deine Scherbe lesen will, muss selbst durchs Labyrinth!", karte: "Karte des Labyrinths" },
  en: { titel: "The Labyrinth of the Minotaur", tuer: "Deep beneath the palace of Knossos lies a maze. Greek letters glow on its doors, and somewhere in the dark something is snorting …", siegel: "Each god card lights a flame: % of " + AB, oeffnen: "Enter the labyrinth", schule: "Ariadne's crash course", gang: "Labyrinth", ende: "The beach", zurueck: "To the map", schulek: "Read Greek in 5 short steps",
    auftrag: "Find all the doors with glowing letters, then the golden gate.", tueren: "Doors", start: "Go!", steuer: "Tap the arrows, swipe across the picture or use the arrow keys. The little map at the top shows your path.", warn: "If your heart beats faster, he is close. Run!",
    links: "Turn left", rechts: "Turn right", vor: "Walk forward", um: "Turn around", faden: "Ask Ariadne", tuerfrage: "This door only opens if you solve the Latin question.", falsch: "The door stays shut. The answer is:", nochmal: "Not quite. Take another close look!", weiterg: "Back to the corridor", auf: "The door opens!", weiter: "Next", latein: "Latin",
    er: "The Minotaur!", erd: "Hold up the right sound and he will back away!", weg: "He flees into the dark!", gefangen: "He roars! You run until you are back at the entrance. You keep your letters. The answer was:", klang: "What sound does this letter make?", zu: "The gate is still sealed. Missing letters:",
    tor: "The golden gate", tord: "Read the name: tap the sounds in the right order.", hilfe: "Forgot a sound? Tap the letter below.", geschafft: "The gate opens!", tiefer: "Deeper into the labyrinth", raus: "Out into the light", wieder: "Go through again", deine: "Your letters", bereit: "To the labyrinth", von: "of", lateinisch: "in Latin",
    ended: "You have escaped! Now you can write Greek. The Greeks scratched short messages into pieces of broken pottery, because papyrus was expensive. Scratch your own!", name: "Name", botschaft: "Secret message", speichern: "Save as picture", endeh: "The Greeks had no separate letter for h, so it is missing here. Anyone who wants to read your shard has to get through the labyrinth first!", karte: "Map of the labyrinth" }
};
// Grundkurs: großes Beispiel, Titel, Text, Frage, richtige und falsche Antwort
const SCHULE = [
  { g: "Α Β Γ", de: ["Die Mutter unserer Buchstaben", "Alpha, Beta … Hörst du es? Unser Wort „Alphabet“ besteht einfach aus den ersten beiden griechischen Buchstaben. Die Etrusker übernahmen die Schrift von den Griechen und die Römer von den Etruskern. Darum erkennst du viele Buchstaben sofort wieder.", "Woher kommt das Wort „Alphabet“?", "Von Alpha und Beta", "Von einem König namens Alphabetos"],
    en: ["The mother of our letters", "Alpha, beta … Can you hear it? Our word “alphabet” is simply the first two Greek letters. The Etruscans took their writing from the Greeks, and the Romans from the Etruscans. That is why you will recognise many letters at once.", "Where does the word “alphabet” come from?", "From alpha and beta", "From a king called Alphabetos"] },
  { g: "ΡΩΜΗ", de: ["Falsche Freunde", "Vorsicht, Falle! Manche Buchstaben sehen vertraut aus, klingen aber anders: <b>Ρ</b> ist ein r, <b>Η</b> ein langes e und <b>Χ</b> ein ch. Das <b>Ω</b> ist ein langes o.", "Welche Stadt steht oben?", "Rom (Rhōmē)", "Pompeji"],
    en: ["False friends", "Watch out, it's a trap! Some letters look familiar but sound different: <b>Ρ</b> is an r, <b>Η</b> a long e and <b>Χ</b> a ch. <b>Ω</b> is a long o.", "Which city is written above?", "Rome (Rhōmē)", "Pompeii"] },
  { g: "ΣΟΦΟΣ<br>σοφος", de: ["Groß und klein", "In Stein meißelten die Griechen nur Großbuchstaben. Die kleinen entstanden erst viel später beim schnellen Schreiben. Das kleine Sigma hat sogar zwei Formen: <b>σ</b> am Anfang und in der Mitte, <b>ς</b> ganz am Ende. (Sophos heißt „klug“.)", "Warum sieht das letzte s in σοφος anders aus?", "Weil es am Wortende steht", "Weil man es wie z spricht"],
    en: ["Big and small", "The Greeks carved only capital letters into stone. The small ones came much later, from writing quickly. Small sigma even has two shapes: <b>σ</b> at the start and in the middle, <b>ς</b> at the very end. (Sophos means “clever”.)", "Why does the last s in σοφος look different?", "Because it is at the end of the word", "Because it is pronounced like z"] },
  { g: "Θ Φ Χ Ψ Ξ", de: ["Ein Zeichen, zwei Buchstaben", "Für manche Laute brauchten die Römer zwei Buchstaben, die Griechen nur einen: <b>Θ</b> = th, <b>Φ</b> = ph, <b>Χ</b> = ch, <b>Ψ</b> = ps. Steht in einem Wort th oder ph wie in <i>theatrum</i> und <i>philosophus</i>, kommt es also fast immer aus dem Griechischen.", "Wie schrieben die Römer das Φ?", "ph", "w"],
    en: ["One sign, two letters", "For some sounds the Romans needed two letters where the Greeks had just one: <b>Θ</b> = th, <b>Φ</b> = ph, <b>Χ</b> = ch, <b>Ψ</b> = ps. So if a Latin word has th or ph, like <i>theatrum</i> and <i>philosophus</i>, it almost always comes from Greek.", "How did the Romans write Φ?", "ph", "w"] },
  { g: "ΔΑΙΔΑΛΟΣ", de: ["Aus Griechisch wird Latein", "Die Römer hatten feste Regeln für griechische Namen: <b>ΑΙ</b> wird ae, <b>ΟΙ</b> wird oe, <b>Κ</b> wird c und die Endung <b>-ΟΣ</b> wird -us. So wird aus Daidalos der lateinische Daedalus.", "Was machten die Römer aus ΦΟΙΒΟΣ?", "Phoebus", "Poibos"],
    en: ["Greek turns into Latin", "The Romans had fixed rules for Greek names: <b>ΑΙ</b> becomes ae, <b>ΟΙ</b> becomes oe, <b>Κ</b> becomes c and the ending <b>-ΟΣ</b> becomes -us. That is how Daidalos became Latin Daedalus.", "What did the Romans turn ΦΟΙΒΟΣ into?", "Phoebus", "Poibos"] }
];

// Text nach Klang in griechische Großbuchstaben übertragen
const KLANG = { sch: "ΣΧ", th: "Θ", ph: "Φ", ch: "Χ", ck: "ΚΚ", ps: "Ψ", qu: "ΚΟΥ", eu: "ΕΥ", ou: "ΟΥ", a: "Α", "ä": "ΑΙ", b: "Β", c: "Κ", d: "Δ", e: "Ε", f: "Φ", g: "Γ", h: "", i: "Ι", j: "Ι", k: "Κ", l: "Λ", m: "Μ", n: "Ν", o: "Ο", "ö": "ΟΙ", p: "Π", q: "Κ", r: "Ρ", s: "Σ", "ß": "ΣΣ", t: "Τ", u: "ΟΥ", "ü": "Υ", v: "Β", w: "Β", x: "Ξ", y: "Υ", z: "Ζ" };
const KREG = new RegExp(Object.keys(KLANG).sort((a, b) => b.length - a.length).join("|") + "|\\s+|.", "gu");
const schreib = s => s.toLowerCase().normalize("NFC").replace(/[éèêë]/g, "e").replace(/[áàâ]/g, "a").replace(/[íìî]/g, "i").replace(/[óòô]/g, "o").replace(/[úùû]/g, "u").replace(/ç/g, "s").replace(KREG, m => KLANG[m] ?? (/^\s/.test(m) ? " " : /[!?.,:]/.test(m) ? m : "")).trim();
const klein = s => s.toLowerCase().replace(/σ(?=\s|$|[!?.,:])/g, "ς");

// Labyrinth aus festen „Zufallszahlen“: 1 = Mauer, 0 = Gang; Türen sitzen in den Durchgängen
function bauen(n) {
  const K = GAENGE[n], B = K.b * 2 + 1, H = K.h * 2 + 1, m = new Uint8Array(B * H).fill(1), id = (x, y) => y * B + x;
  let s = 4711 + n * 977; const zz = () => (s = (s * 16807) % 2147483647) / 2147483647, R = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const st = [[1, 1]]; m[id(1, 1)] = 0;
  while (st.length) {
    const [x, y] = st[st.length - 1], frei = R.filter(([a, b]) => { const u = x + 2 * a, v = y + 2 * b; return u > 0 && v > 0 && u < B && v < H && m[id(u, v)]; });
    if (!frei.length) { st.pop(); continue; }
    const [a, b] = frei[Math.floor(zz() * frei.length)]; m[id(x + a, y + b)] = 0; m[id(x + 2 * a, y + 2 * b)] = 0; st.push([x + 2 * a, y + 2 * b]);
  }
  // einige Rundwege, damit man dem Minotaurus ausweichen kann
  for (let k = 0, v = 0; k < 2 + n && v < 200; v++) {
    const x = 1 + Math.floor(zz() * (B - 2)), y = 1 + Math.floor(zz() * (H - 2)); if ((x + y) % 2 === 0 || !m[id(x, y)]) continue;
    m[id(x, y)] = 0; k++;
  }
  const weit = (von, zu = () => false) => { const d = new Int16Array(B * H).fill(-1), q = [von]; d[von] = 0; for (const c of q) for (const o of [1, B, -1, -B]) { const e = c + o; if (d[e] < 0 && !m[e] && !zu(e)) { d[e] = d[c] + 1; q.push(e); } } return d; };
  const start = id(1, 1), D = weit(start), raeume = [...D.keys()].filter(i => D[i] >= 0 && i % B % 2 && Math.floor(i / B) % 2);
  // Ausgang: in der Außenmauer neben dem fernsten Randraum
  const rand = raeume.map(i => { const x = i % B, y = Math.floor(i / B); return [i, x === B - 2 ? i + 1 : y === H - 2 ? i + B : y === 1 ? i - B : i - 1, x === 1 && y > 1 || x === B - 2 || y === 1 || y === H - 2]; }).filter(r => r[2]).sort((a, b) => D[b[0]] - D[a[0]]);
  const [vorTor, tor] = rand[0], tueren = new Map();
  const pl = [...D.keys()].filter(i => D[i] > 1 && (i % B + Math.floor(i / B)) % 2).map(i => [zz(), i]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  for (let ab = 5; tueren.size < K.z.length && ab >= 0; ab--) for (const i of pl) {
    if (tueren.size === K.z.length) break;
    if (!tueren.has(i) && [...tueren.keys()].every(j => Math.abs(i % B - j % B) + Math.abs(Math.floor(i / B) - Math.floor(j / B)) >= ab)) tueren.set(i, "");
  }
  // Buchstaben nach Entfernung verteilen
  [...tueren.keys()].sort((a, b) => D[a] - D[b]).forEach((i, k) => tueren.set(i, K.z[k]));
  return { B, H, m, start, tor, vorTor, tueren, weit, raeume };
}

// ---- gezeichnete Oberflächen ----
const SCHRIFT = '"Alegreya","Palatino Linotype",Palatino,Georgia,serif';
const blatt = (b, h, f) => { const c = document.createElement("canvas"); c.width = b; c.height = h; f(c.getContext("2d")); return c; };
function maeander(x, y, b, f) { // Mäanderband
  x.strokeStyle = f; x.lineWidth = 3; x.beginPath();
  for (let i = 0; i < b; i += 32) { x.moveTo(i, y + 20); x.lineTo(i, y); x.lineTo(i + 26, y); x.lineTo(i + 26, y + 14); x.lineTo(i + 12, y + 14); x.lineTo(i + 12, y + 8); x.moveTo(i, y + 20); x.lineTo(i + 32, y + 20); }
  x.stroke();
}
let TEX = null;
function texturen() {
  if (TEX) return TEX;
  const mauer = art => blatt(256, 256, x => {
    x.fillStyle = "#a98f6c"; x.fillRect(0, 0, 256, 256);
    let s = 31 + art * 57; const zz = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let r = 0; r < 4; r++) for (let q = -1; q < 3; q++) {
      const a = q * 96 + (r % 2) * 48, b = 44 + r * 53, v = Math.floor(zz() * 26); x.fillStyle = `rgb(${158 + v},${132 + v},${98 + v})`; x.fillRect(a + 2, b + 2, 92, 49);
      x.fillStyle = "rgba(255,240,205,.22)"; x.fillRect(a + 2, b + 2, 92, 4); x.fillStyle = "rgba(40,20,10,.35)"; x.fillRect(a + 2, b + 47, 92, 4);
    }
    for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(${zz() < .5 ? "50,30,15" : "255,235,200"},${zz() * .16})`; x.fillRect(zz() * 256, zz() * 256, 1 + zz() * 5, 1 + zz() * 4); }
    x.fillStyle = "#7c2418"; x.fillRect(0, 0, 256, 42); x.fillStyle = "#15242e"; x.fillRect(0, 0, 256, 6); x.fillRect(0, 36, 256, 6); maeander(x, 11, 256, "#e9c376");
    if (art === 1) { // rote Säule wie in Knossos
      const g = x.createLinearGradient(84, 0, 172, 0); g.addColorStop(0, "#4f120b"); g.addColorStop(.4, "#c9452c"); g.addColorStop(1, "#4a0f09"); x.fillStyle = g;
      x.beginPath(); x.moveTo(90, 84); x.lineTo(166, 84); x.lineTo(156, 256); x.lineTo(100, 256); x.fill();
      x.fillStyle = "#10161c"; x.beginPath(); x.ellipse(128, 74, 52, 17, 0, 0, 7); x.fill(); x.fillRect(72, 44, 112, 18); x.fillStyle = "#e9c376"; x.fillRect(88, 88, 80, 5);
    }
    if (art === 2) { // Labrys, die Doppelaxt des Palasts
      x.translate(128, 150); x.fillStyle = "#5b2416"; x.fillRect(-4, -62, 8, 130);
      for (const v of [-1, 1]) { x.beginPath(); x.moveTo(v * 4, -14); x.quadraticCurveTo(v * 34, -26, v * 50, -56); x.quadraticCurveTo(v * 72, -8, v * 50, 40); x.quadraticCurveTo(v * 34, 10, v * 4, -2); x.fill(); }
    }
  });
  const tuer = (id, an) => blatt(256, 256, x => {
    const g = x.createLinearGradient(0, 0, 256, 256); g.addColorStop(0, "#2f6a68"); g.addColorStop(.5, "#1d4a50"); g.addColorStop(1, "#143439"); x.fillStyle = "#5a4630"; x.fillRect(0, 0, 256, 256); x.fillStyle = g; x.fillRect(16, 14, 224, 242);
    x.strokeStyle = "#c98f3c"; x.lineWidth = 7; x.strokeRect(20, 18, 216, 236); x.fillStyle = "#e7b45c"; for (let i = 0; i < 7; i++) for (const a of [34, 222]) { x.beginPath(); x.arc(a, 36 + i * 33, 5, 0, 7); x.fill(); }
    x.beginPath(); x.arc(128, 132, 74, 0, 7); x.fillStyle = "#0a2024"; x.fill(); x.lineWidth = 5; x.stroke();
    x.font = `800 112px ${SCHRIFT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.shadowColor = "#ffb338"; x.shadowBlur = 26; x.fillStyle = "#ffe39a"; for (let i = 0; i < 2; i++) x.fillText(id, 128, 138);
  });
  const tor = blatt(256, 256, x => {
    const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, "#8a5a14"); g.addColorStop(.48, "#ffd873"); g.addColorStop(.5, "#fffbe0"); g.addColorStop(.52, "#ffd873"); g.addColorStop(1, "#8a5a14"); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.fillStyle = "#5b340a"; x.fillRect(0, 0, 256, 40); maeander(x, 10, 256, "#ffe08a"); x.strokeStyle = "#6b420c"; x.lineWidth = 6; x.strokeRect(14, 52, 104, 200); x.strokeRect(138, 52, 104, 200);
    x.strokeStyle = "#6b420c"; x.lineWidth = 7; for (const a of [66, 190]) { x.beginPath(); x.arc(a, 140, 30, .9, 5.4); x.stroke(); x.beginPath(); x.arc(a, 140, 14, .9, 5.4); x.stroke(); }
  });
  // Minotaurus als Schattenriss, Augen getrennt, damit sie auch im Dunkeln glühen
  const wesen = blatt(320, 400, x => {
    const g = x.createLinearGradient(0, 40, 0, 400); g.addColorStop(0, "#6b3d26"); g.addColorStop(.5, "#472515"); g.addColorStop(1, "#1d0e08"); x.fillStyle = g;
    x.beginPath(); x.moveTo(108, 232); x.lineTo(212, 232); x.lineTo(226, 330); x.lineTo(214, 398); x.lineTo(176, 398); x.lineTo(166, 300); x.lineTo(154, 300); x.lineTo(144, 398); x.lineTo(106, 398); x.lineTo(94, 330); x.fill(); // Beine
    x.beginPath(); x.moveTo(160, 118); x.bezierCurveTo(230, 104, 276, 124, 286, 172); x.bezierCurveTo(296, 220, 292, 262, 276, 292); x.lineTo(248, 286); x.bezierCurveTo(254, 240, 250, 214, 236, 196); x.bezierCurveTo(228, 230, 220, 250, 210, 262); x.lineTo(110, 262); x.bezierCurveTo(100, 250, 92, 230, 84, 196); x.bezierCurveTo(70, 214, 66, 240, 72, 286); x.lineTo(44, 292); x.bezierCurveTo(28, 262, 24, 220, 34, 172); x.bezierCurveTo(44, 124, 90, 104, 160, 118); x.fill(); // Rumpf, Arme
    x.strokeStyle = "rgba(255,170,90,.22)"; x.lineWidth = 4; x.beginPath(); x.moveTo(160, 160); x.lineTo(160, 250); x.moveTo(112, 176); x.quadraticCurveTo(136, 200, 158, 184); x.moveTo(208, 176); x.quadraticCurveTo(184, 200, 162, 184); x.moveTo(126, 216); x.lineTo(194, 216); x.moveTo(130, 238); x.lineTo(190, 238); x.stroke();
    x.fillStyle = "#7c2418"; x.beginPath(); x.moveTo(104, 256); x.lineTo(216, 256); x.lineTo(222, 306); x.lineTo(160, 322); x.lineTo(98, 306); x.fill(); x.fillStyle = "#d9a03c"; x.fillRect(102, 252, 116, 11);
    x.fillStyle = "#e9dcc0"; for (const v of [-1, 1]) { x.beginPath(); x.moveTo(160 + v * 34, 66); x.bezierCurveTo(160 + v * 88, 72, 160 + v * 118, 44, 160 + v * 108, 2); x.bezierCurveTo(160 + v * 96, 34, 160 + v * 70, 42, 160 + v * 28, 40); x.fill(); } // Hörner
    x.fillStyle = "#54301d"; for (const v of [-1, 1]) { x.beginPath(); x.ellipse(160 + v * 58, 84, 26, 11, v * .35, 0, 7); x.fill(); } // Ohren
    const k = x.createLinearGradient(0, 30, 0, 170); k.addColorStop(0, "#7a4a30"); k.addColorStop(1, "#3a1e12"); x.fillStyle = k;
    x.beginPath(); x.moveTo(118, 44); x.quadraticCurveTo(160, 22, 202, 44); x.quadraticCurveTo(212, 84, 190, 118); x.quadraticCurveTo(192, 156, 160, 160); x.quadraticCurveTo(128, 156, 130, 118); x.quadraticCurveTo(108, 84, 118, 44); x.fill();
    x.fillStyle = "#2a140b"; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(128 + i * 9, 34); x.lineTo(140 + i * 9, 34); x.lineTo(134 + i * 8, 64 + (i % 3) * 7); x.fill(); }
    x.fillStyle = "#a3765a"; x.beginPath(); x.ellipse(160, 136, 27, 19, 0, 0, 7); x.fill(); x.fillStyle = "#1c0b06"; for (const v of [-1, 1]) { x.beginPath(); x.ellipse(160 + v * 12, 133, 6, 4, v * .5, 0, 7); x.fill(); }
    x.strokeStyle = "#ffcf5a"; x.lineWidth = 4; x.beginPath(); x.arc(160, 144, 11, .1, 3.04); x.stroke();
  });
  const augen = blatt(320, 400, x => { x.shadowColor = "#ff2a10"; x.shadowBlur = 22; x.fillStyle = "#ff5a2a"; for (let i = 0; i < 2; i++) for (const v of [-1, 1]) { x.beginPath(); x.ellipse(160 + v * 24, 88, 10, 6, v * -.35, 0, 7); x.fill(); } x.shadowBlur = 0; x.fillStyle = "#fff2a0"; for (const v of [-1, 1]) { x.beginPath(); x.ellipse(160 + v * 24, 88, 3, 5, 0, 0, 7); x.fill(); } });
  return TEX = { mauer: [mauer(0), mauer(1), mauer(2)], tuer: Object.fromEntries(Z.map(z => [z.id, tuer(z.id)])), tor, wesen, augen };
}

window.Labyrinth = ({ stand, save, geh, hud, app, esc, mix, frage }) => {
  const lg = () => stand().lang, t = k => T[lg()][k];
  const G = () => { const S = stand(); return S.labyrinth = Object.assign({ z: [], k: [] }, S.labyrinth); };
  // ?labyrinthtest in der Adresse öffnet das Tor zum Ausprobieren ohne Götterkarten
  const offen = () => stand().karten.length >= AB || /[?&]labyrinthtest\b/.test(location.search);
  const $ = s => app.querySelector(s), klang = () => stand().toene !== false;
  const ton = ok => { if (klang()) Musik.effekt(ok); };
  const frei = n => n === 0 || G().k.includes(n - 1), kann = id => G().z.includes(id);
  const flammen = () => Array.from({ length: AB }, (_, i) => `<i class="${i < stand().karten.length || offen() ? "auf" : ""}"></i>`).join("");
  const siegelText = () => t("siegel").replace("%", Math.min(AB, stand().karten.length));
  const RING = `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M50 96 A46 46 0 1 1 62 94.400"/><path d="M39 84 A36 36 0 1 1 50 86 V96"/><path d="M62 94 V73 A26 26 0 1 0 36 72"/><path d="M36 72 V60 A17 17 0 1 1 50 67"/></g><circle cx="50" cy="50" r="6" fill="#ff5a2a"/></svg>`;

  function banner() {
    const g = stand().labyrinth || { z: [] };
    return `<button class="stop grabtor labtor ${offen() ? "offen" : ""}" id="labtor">${RING}<span><b>${t("titel")}</b><small>${offen() ? `${t("deine")}: ${g.z.length}/${Z.length}` : siegelText()}</small></span><span class="siegel" aria-hidden="true">${flammen()}</span></button>`;
  }

  function rahmen(inhalt, aktiv) {
    const g = G(), punkt = (h, name, ok1, an, ok) => `<button class="gnav ${an ? "an" : ""} ${ok ? "ok" : ""}" ${ok1 ? `data-geh="${h}"` : "disabled"}>${ok1 ? "" : "🔒 "}${name}</button>`;
    app.innerHTML = `<section class="grab laby"><nav class="grabnav"><button class="gnav" data-geh="">← ${t("zurueck")}</button>${punkt("labyrinth-schule", t("schule"), true, aktiv === "schule", g.schule)}${offen() ? GAENGE.map((_, i) => punkt("labyrinth-" + (i + 1), ROEM[i], frei(i), aktiv === i, g.k.includes(i))).join("") + punkt("labyrinth-ende", t("ende"), g.k.length === 4, aktiv === "ende") : ""}</nav>${inhalt}</section>`;
    app.querySelectorAll("[data-geh]").forEach(b => b.onclick = () => geh(b.dataset.geh));
    const an = $(".gnav.an"), nav = $(".grabnav"); if (an) nav.scrollLeft = an.offsetLeft - (nav.clientWidth - an.offsetWidth) / 2;
    hud(); scrollTo(0, 0);
  }

  function tuer() {
    rahmen(`<div class="torraum labraum"><div class="licht"></div><canvas id="wache" width="320" height="400" aria-hidden="true"></canvas><div class="fluegel l"><span class="gr">Λ<br>Α<br>Β</span></div><div class="fluegel r"><span class="gr">Υ<br>Ρ<br>Ι</span></div><div class="siegel gross">${flammen()}</div></div>
      <h2>${t("titel")}</h2><p>${t("tuer")}</p>${offen() ? "" : `<p><b>${siegelText()}</b></p>`}
      <div class="row"><button class="gold" id="rein">${t(offen() ? "oeffnen" : "schule")}</button></div><p class="leise">${t("schulek")}</p>`, "tuer");
    const x = $("#wache").getContext("2d"), X = texturen(); x.drawImage(X.wesen, 0, 0); x.drawImage(X.augen, 0, 0);
    $("#rein").onclick = e => {
      if (!offen()) return geh("labyrinth-schule");
      e.target.disabled = true; const raum = $(".torraum"), g = G(); raum.classList.add("auf"); if (klang()) Musik.stein();
      setTimeout(() => { if (raum.isConnected) geh(!g.schule ? "labyrinth-schule" : g.k.length === 4 ? "labyrinth-ende" : "labyrinth-" + (GAENGE.findIndex((_, i) => !g.k.includes(i)) + 1)); }, 2300);
    };
  }

  function schule(i = 0) {
    const s = SCHULE[i], x = s[lg()];
    rahmen(`<div class="papyrus"><small>${t("schule")} · ${i + 1} ${t("von")} ${SCHULE.length}</small><h2>${x[0]}</h2><div class="beispiel gr">${s.g}</div><p>${x[1]}</p>
      <p><b>${x[2]}</b></p><div class="gopts">${mix([[x[3], 1], [x[4], 0]]).map(([a, ok]) => `<button data-ok="${ok}">${a}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p></div>`, "schule");
    app.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
      const ok = b.dataset.ok === "1"; ton(ok);
      if (!ok) { b.disabled = true; b.classList.add("nein"); $(".gfb").textContent = t("nochmal"); return; }
      app.querySelectorAll("[data-ok]").forEach(y => y.disabled = true); b.classList.add("ja"); $(".gfb").textContent = "";
      const w = document.createElement("button"), letzte = i === SCHULE.length - 1; w.className = "gold"; w.textContent = t(letzte ? "bereit" : "weiter");
      if (letzte) { G().schule = 1; save(); }
      w.onclick = () => letzte ? geh(offen() ? "labyrinth-1" : "labyrinth") : schule(i + 1);
      $(".gfb").append(w); w.focus({ preventScroll: true }); w.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
  }

  // ---- Fenster ----
  function fenster(inhalt, art = "") {
    app.querySelectorAll(".gfenster").forEach(x => x.remove());
    const d = document.createElement("div"); d.className = "gfenster " + art; d.innerHTML = `<div class="gbox" role="dialog" aria-modal="true">${inhalt}</div>`; $(".grab").append(d); return d;
  }
  const steckbrief = z => `<div class="riesig gr">${z.id}<small>${z.k}</small></div><h3>${z.name}</h3><p class="lautzeile"><b>${z.l}</b></p><p>${esc(z[lg()])}</p><p class="leise"><span class="gr">${z.gr}</span> → ${t("latein")}: <i>${z.la}</i> (${esc(lg() === "de" ? z.bde : z.ben)})</p>`;
  function karteZeigen(z) { const d = fenster(`${steckbrief(z)}<button class="gold">${t("weiter")}</button>`); d.onclick = e => { if (e.target === d || e.target.className === "gold") d.remove(); }; d.querySelector(".gold").focus(); }
  function klangFrage(z) {
    const nah = { "ē": ["e", "h"], "e": ["ē"], "ō": ["o"], "o": ["ō"], r: ["p"], ch: ["x"], x: ["ch"], y: ["u"], n: ["v"], p: ["r"] }[z.l] || [];
    const opts = mix([z.l, ...[...new Set([...nah, ...mix(Z.map(y => y.l))])].filter(l => l !== z.l).slice(0, 3)]);
    return { ask: t("klang"), big: Math.random() < .5 ? z.id : z.k, opts, ok: opts.indexOf(z.l), merke() {}, gr: 1 };
  }
  // Frage im Fenster; danach gut() oder schlecht()
  function stellen(q, kopf, art, gut, schlecht, abbruch) {
    const d = fenster(`${kopf}<p>${esc(q.ask)}</p><p class="gross ${q.gr ? "gr" : ""}">${esc(q.big)}</p><div class="gopts">${q.opts.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div>`, art);
    if (abbruch) d.onclick = e => { if (e.target === d) d.remove(); };
    d.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === q.ok; q.merke(ok); d.onclick = null; if (!ok) ton(false); save();
      const box = d.querySelector(".gbox"), fertig = (html, k, tu) => { box.innerHTML = `${html}<button class="gold">${t(k)}</button>`; const w = box.querySelector(".gold"); w.onclick = () => { d.remove(); tu?.(); }; w.focus({ preventScroll: true }); };
      ok ? gut(fertig, box) : schlecht(fertig, `<b class="loesung">${esc(q.opts[q.ok])}</b>`);
    });
  }

  const leiste = () => { const L = Z.filter(z => kann(z.id)); return L.length ? `<h3>${t("deine")} · ${L.length}/${Z.length}</h3><div class="leiste">${L.map(z => `<button class="gr" data-s="${z.id}" aria-label="${z.name}">${z.id}</button>`).join("")}</div>` : ""; };
  const leisteAn = () => app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => karteZeigen(zvon(b.dataset.s)));

  // ---- Gang in Ich-Perspektive ----
  function gang(n, wieder = false) {
    const K = GAENGE[n], W = bauen(n), { B, H, m, tueren } = W, X = texturen(), zu = new Map([...tueren].filter(([, id]) => wieder || !kann(id)));
    rahmen(`<div class="gang"><canvas class="sicht" aria-hidden="true"></canvas><div class="puls" aria-hidden="true"></div>
      <div class="ganginfo"><b>${t("gang")} ${ROEM[n]}</b><span id="tz"></span></div><canvas class="plan" width="${B * 22}" height="${H * 22}" role="img" aria-label="${t("karte")}"></canvas>
      <button class="rat" id="rat">🧶 ${t("faden")}</button>
      <div class="steuer"><button data-zug="l" aria-label="${t("links")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 L4 10 L9 15 M4 10 H14 Q19 10 19 15 V20"/></svg></button><button data-zug="v" aria-label="${t("vor")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20 V4 M5 11 L12 4 L19 11"/></svg></button><button data-zug="r" aria-label="${t("rechts")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 L20 10 L15 15 M20 10 H10 Q5 10 5 15 V20"/></svg></button><button data-zug="u" class="um" aria-label="${t("um")}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4 V19 M3 14 L8 19 L13 14 M8 9 Q8 4 13 4 Q18 4 18 9 V19"/></svg></button></div>
      <p class="meld" aria-live="polite"></p></div><div id="unten">${leiste()}</div>`, n);
    leisteAn();
    const box = $(".gang"), c = $(".sicht"), x = c.getContext("2d"), plan = $(".plan").getContext("2d"), puls = $(".puls"), ruhig = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const mitte = i => [i % B + .5, Math.floor(i / B) + .5], R = [[1, 0], [0, 1], [-1, 0], [0, -1]];
    // erste Blickrichtung: in einen offenen Gang
    const blick0 = R.findIndex(([a, b]) => !m[W.start + a + b * B]);
    const p = { i: W.start, r: blick0, x: 1.5, y: 1.5, w: blick0 * Math.PI / 2 };
    const gesehen = new Set(), faden = [p.i]; let zug = null, taste = null, wunsch = null, rat = null, meldT = 0, blitz = 0, herzT = 0, schutz = 0, D = W.weit(p.i);
    const mino = { i: p.i, von: p.i, a: 0, x: 0, y: 0, alt: -1, halt: 0 };
    const fern = () => { const d = W.weit(p.i), L = W.raeume.filter(i => d[i] > 0).sort((a, b) => d[b] - d[a]); return L[Math.floor(Math.random() * Math.min(3, L.length))]; };
    const versetzen = halt => { mino.i = mino.von = fern(); mino.a = 0; mino.alt = -1; mino.halt = halt; [mino.x, mino.y] = mitte(mino.i); };
    const pause = () => !!$(".gfenster");
    const melde = s => { const e = $(".meld"); e.textContent = s; e.classList.add("an"); clearTimeout(meldT); meldT = setTimeout(() => e.classList.remove("an"), 3200); };
    const zaehl = () => { $("#tz").textContent = `${t("tueren")} ${tueren.size - zu.size}/${tueren.size}`; };
    const sehen = () => { gesehen.add(p.i); for (let r = 0; r < 4; r++) { let i = p.i; for (let k = 0; k < 6; k++) { i += R[r][0] + R[r][1] * B; if (i < 0 || i >= B * H) break; gesehen.add(i); if (m[i] || zu.has(i)) break; const s = r % 2 ? 1 : B; gesehen.add(i + s); gesehen.add(i - s); } } };
    versetzen(4000); sehen(); zaehl();
    const ende = () => box.isConnected;

    function oeffnen(i) {
      const id = zu.get(i), z = zvon(id), neu = !kann(id); taste = null;
      stellen(neu ? frage() : klangFrage(z), `<div class="tuerbild gr">${id}</div>${neu ? `<p class="leise">${t("tuerfrage")}</p>` : ""}`, "", (fertig, b) => {
        if (klang()) Musik.stein(); ton(true);
        if (neu) { G().z.push(id); stand().xp += 5; save(); hud(); }
        zu.delete(i); blitz = 1; D = W.weit(p.i); if (W.weit(p.i)[mino.i] < 4) versetzen(3000); rat = null; sehen(); zaehl();
        $("#unten").innerHTML = leiste(); leisteAn(); b.classList.add("erwacht");
        fertig(`<p class="gfb">${t("auf")}</p>${steckbrief(z)}${neu ? '<p class="leise">🪙 +5</p>' : ""}`, "weiter");
      }, (fertig, l) => fertig(`<p class="gfb">${t("falsch")}</p>${l}`, "weiterg"), true);
    }
    function gefasst() {
      taste = null; zug = null; [p.x, p.y] = mitte(p.i); if (klang()) Musik.bruell();
      const z = zvon(mix(G().z.length ? G().z : ["Α"])[0]);
      stellen(klangFrage(z), `<canvas class="fratze" width="320" height="230" aria-hidden="true"></canvas><h3>${t("er")}</h3><p>${t("erd")}</p>`, "alarm",
        fertig => { ton(true); versetzen(5000); schutz = performance.now() + 4000; fertig(`<p class="gfb">${t("weg")}</p><p class="riesig gr">${z.id}</p>`, "weiterg"); },
        (fertig, l) => { p.i = W.start; p.r = blick0; p.w = blick0 * Math.PI / 2; [p.x, p.y] = mitte(p.i); faden.length = 0; faden.push(p.i); D = W.weit(p.i); versetzen(5000); schutz = performance.now() + 5000; rat = null; fertig(`<p class="gfb">${t("gefangen")}</p><p class="riesig gr">${z.id}</p>${l}`, "weiterg"); });
      const f = $(".fratze").getContext("2d"); f.drawImage(X.wesen, 0, 0); f.drawImage(X.augen, 0, 0);
    }
    function amTor() {
      taste = null;
      if (zu.size) return melde(`${t("zu")} ${[...zu.values()].join(" ")}`);
      if (klang()) Musik.stein(); wieder ? geloest(n, false) : tor(n);
    }
    function tu(was) {
      if (pause() || !ende()) return; if (zug) { wunsch = was; return; }
      const jetzt = performance.now(), dreh = v => { p.r = (p.r + v + 4) % 4; zug = { t: jetzt, d: ruhig ? 1 : Math.abs(v) === 2 ? 420 : 270, w0: p.w, w1: p.w + v * Math.PI / 2 }; };
      if (was === "l") return dreh(-1); if (was === "r") return dreh(1); if (was === "u") return dreh(2);
      const z = p.i + R[p.r][0] + R[p.r][1] * B;
      if (z === W.tor) return amTor(); if (zu.has(z)) return oeffnen(z);
      if (m[z]) { zug = { t: jetzt, d: 160, stoss: 1 }; taste = null; return; }
      const [a, b] = mitte(z); zug = { t: jetzt, d: ruhig ? 1 : 300, x0: p.x, y0: p.y, x1: a, y1: b, ziel: z };
    }
    function ankunft() {
      const z = zug; zug = null;
      if (z.w1 != null) p.w = p.r * Math.PI / 2;
      if (z.ziel != null) { p.i = z.ziel; p.x = z.x1; p.y = z.y1; faden[faden.length - 2] === p.i ? faden.pop() : faden.push(p.i); D = W.weit(p.i); sehen(); if (rat) { rat.w.shift(); if (rat.w.length < 2 || rat.w[0] !== p.i) rat = null; } }
      const w = wunsch || taste; wunsch = null; if (w) tu(w);
    }
    // kürzester Weg zur nächsten Tür, sonst zum Tor
    $("#rat").onclick = () => {
      if (pause()) return; const d = W.weit(p.i, i => zu.has(i)), nb = i => [1, B, -1, -B].map(o => i + o);
      let best = null; for (const z of zu.size ? zu.keys() : [W.tor]) for (const v of nb(z)) if (d[v] >= 0 && (!best || d[v] < d[best[0]])) best = [v, z];
      if (!best) return; const w = [best[1], best[0]]; while (w[w.length - 1] !== p.i) { const l = w[w.length - 1]; w.push(nb(l).find(v => d[v] === d[l] - 1)); }
      rat = { w: w.reverse(), bis: performance.now() + 9000 };
    };
    box.querySelectorAll("[data-zug]").forEach(b => {
      b.addEventListener("pointerdown", e => { e.preventDefault(); if (b.dataset.zug === "v") taste = "v"; tu(b.dataset.zug); });
      for (const e of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(e, () => { taste = null; });
      b.addEventListener("click", e => { if (e.detail === 0) tu(b.dataset.zug); }); // Tastatur und Vorlesehilfen
      b.addEventListener("contextmenu", e => e.preventDefault());
    });
    let ws = null; c.addEventListener("pointerdown", e => { ws = [e.clientX, e.clientY]; });
    c.addEventListener("pointerup", e => { if (!ws) return; const a = e.clientX - ws[0], b = e.clientY - ws[1]; ws = null; if (Math.abs(a) > 40 && Math.abs(a) > Math.abs(b)) tu(a > 0 ? "l" : "r"); else if (b > 40) tu("u"); else tu("v"); });
    const TASTEN = { ArrowUp: "v", w: "v", ArrowLeft: "l", a: "l", ArrowRight: "r", d: "r", ArrowDown: "u", s: "u" };
    const kd = e => { if (!ende()) return weg(); const k = TASTEN[e.key]; if (!k || pause() || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); if (k === "v") taste = "v"; if (!e.repeat) tu(k); }, ku = e => { if (TASTEN[e.key] === "v") taste = null; };
    const weg = () => { removeEventListener("keydown", kd); removeEventListener("keyup", ku); };
    addEventListener("keydown", kd); addEventListener("keyup", ku);

    // Boden mit Steinplatten, grob gerechnet und weich vergrößert
    const bo = document.createElement("canvas"), bx = bo.getContext("2d"); let bild = null, tief = null, letzte = performance.now();
    function malen(jetzt) {
      if (!ende()) return weg();
      requestAnimationFrame(malen);
      const dt = Math.min(60, jetzt - letzte); letzte = jetzt; const still = pause();
      if (still && c.dataset.da) return; c.dataset.da = 1;
      // Bewegung
      let nx = p.x, ny = p.y, w = p.w, wipp = 0;
      if (zug) {
        const a = Math.min(1, (jetzt - zug.t) / zug.d), e = a * a * (3 - 2 * a);
        if (zug.w1 != null) w = zug.w0 + (zug.w1 - zug.w0) * e;
        else if (zug.stoss) { nx += R[p.r][0] * .06 * Math.sin(a * Math.PI); ny += R[p.r][1] * .06 * Math.sin(a * Math.PI); }
        else { nx = zug.x0 + (zug.x1 - zug.x0) * a; ny = zug.y0 + (zug.y1 - zug.y0) * a; if (!ruhig) wipp = Math.sin(a * Math.PI) * .012; }
        if (a >= 1) { if (zug.x1 != null) { nx = zug.x1; ny = zug.y1; } ankunft(); }
      }
      if (!ende() || pause() && !still) return;
      // Minotaurus
      if (mino.halt > 0) mino.halt -= dt;
      else {
        if (mino.i === mino.von || mino.a >= 1) {
          mino.alt = mino.a >= 1 ? mino.von : mino.alt; mino.von = mino.i; mino.a = 0;
          const d = W.weit(p.i, i => zu.has(i)), nb = [1, B, -1, -B].map(o => mino.i + o).filter(i => !m[i] && !zu.has(i)), jagt = d[mino.i] > 0 && d[mino.i] <= 4 + n;
          if (nb.length) { const vor = nb.filter(i => i !== mino.alt); mino.i = jagt ? nb.sort((a, b) => d[a] - d[b])[0] : (vor.length ? vor : nb)[Math.floor(Math.random() * (vor.length || nb.length))]; }
        }
        if (mino.i !== mino.von) { mino.a += dt / K.takt; const [a, b] = mitte(mino.von), [e, f] = mitte(mino.i), k = Math.min(1, mino.a); mino.x = a + (e - a) * k; mino.y = b + (f - b) * k; }
      }
      const nah = Math.max(0, 1 - Math.max(0, D[mino.i]) / 8), luft = Math.hypot(mino.x - nx, mino.y - ny);
      if (luft < .62 && jetzt > schutz) { p.x = nx; p.y = ny; if (zug?.ziel != null) { p.i = zug.ziel; } return gefasst(); }
      if (nah > .1 && jetzt > herzT) { herzT = jetzt + 1150 - nah * 720; if (klang()) Musik.herz(nah); puls.style.setProperty("--n", nah.toFixed(2)); puls.classList.remove("an"); void puls.offsetWidth; puls.classList.add("an"); }

      // Bild
      const cw = c.clientWidth, ch = c.clientHeight; if (!cw) return; const Bw = Math.min(640, Math.round(cw * .8)), Bh = Math.round(Bw * ch / cw);
      if (c.width !== Bw || c.height !== Bh) { c.width = Bw; c.height = Bh; bo.width = Bw >> 1; bo.height = Bh >> 2; bild = bx.createImageData(bo.width, bo.height); tief = new Float32Array(Bw); x.imageSmoothingEnabled = true; }
      const fov = cw > ch * 1.5 ? .92 : .72, F = Bw / 2 / fov, dx = Math.cos(w), dy = Math.sin(w), sx = -dy * fov, sy = dx * fov, hor = Bh / 2 + wipp * F;
      const flack = (ruhig ? 1 : 1 + .06 * Math.sin(jetzt / 95) + .05 * Math.sin(jetzt / 41)) * (1 + blitz * 2.5); blitz = Math.max(0, blitz - dt / 900);
      const licht = d => Math.min(1, flack * 1.15 / (1 + d * d * .52));
      const g = x.createLinearGradient(0, 0, 0, hor); g.addColorStop(0, "#1f150d"); g.addColorStop(1, "#040303"); x.fillStyle = g; x.fillRect(0, 0, Bw, Bh);
      const px = bild.data, bw = bo.width, bh = bo.height;
      for (let r = 0, k = 0; r < bh; r++) {
        const d = .5 * F / ((r + .5) * (Bh / 2) / bh + .01), L = licht(d); let fx = nx + (dx - sx) * d, fy = ny + (dy - sy) * d; const ax = 2 * sx * d / bw, ay = 2 * sy * d / bw;
        for (let q = 0; q < bw; q++, k += 4, fx += ax, fy += ay) {
          const u = fx * 2, v = fy * 2, a = u - Math.floor(u), b = v - Math.floor(v), fuge = a < .05 || b < .05 ? .45 : 1, sch = (((Math.floor(u) * 7 + Math.floor(v) * 13) % 5) + 5) % 5 * .05 + .8, l = L * fuge * sch;
          px[k] = 168 * l; px[k + 1] = 122 * l; px[k + 2] = 78 * l; px[k + 3] = 255;
        }
      }
      bx.putImageData(bild, 0, 0); x.drawImage(bo, 0, hor, Bw, Bh / 2 + 4);
      for (let s = 0; s < Bw; s++) {
        const k = 2 * s / Bw - 1, rx = dx + sx * k, ry = dy + sy * k; let mx = Math.floor(nx), my = Math.floor(ny);
        const ex = Math.abs(1 / rx), ey = Math.abs(1 / ry), qx = rx < 0 ? -1 : 1, qy = ry < 0 ? -1 : 1; let tx = (rx < 0 ? nx - mx : mx + 1 - nx) * ex, ty = (ry < 0 ? ny - my : my + 1 - ny) * ey, seite = 0, i = 0;
        for (let v = 0; v < 40; v++) { if (tx < ty) { tx += ex; mx += qx; seite = 0; } else { ty += ey; my += qy; seite = 1; } i = my * B + mx; if (mx < 0 || my < 0 || mx >= B || my >= H || m[i] || zu.has(i)) break; }
        const d = Math.max(.05, seite ? ty - ey : tx - ex); tief[s] = d; let u = seite ? nx + d * rx : ny + d * ry; u -= Math.floor(u); if (seite ? ry < 0 : rx > 0) u = 1 - u; u = 1 - u;
        const istTor = i === W.tor, tex = istTor ? X.tor : zu.has(i) ? X.tuer[zu.get(i)] : X.mauer[(mx * 5 + my * 11 + seite) % 7 === 0 ? 1 : (mx * 3 + my * 7) % 11 === 0 ? 2 : 0];
        const h = F / d, o = hor - h / 2; x.drawImage(tex, Math.min(255, u * 256 | 0), 0, 1, 256, s, o, 1, h);
        const L = Math.min(1, licht(d) * (seite ? .8 : 1) + (istTor || zu.has(i) ? .3 : 0)); if (L < 1) { x.fillStyle = `rgba(4,3,5,${1 - L})`; x.fillRect(s, o - 1, 1, h + 2); }
      }
      const wo = (a, b) => { const u = a - nx, v = b - ny, z = u * dx + v * dy; return [z, Bw / 2 + (v * dx - u * dy) / z * F]; };
      // Ariadnes Faden auf dem Boden
      const legen = (weg, farbe, ho, dick) => {
        x.fillStyle = farbe; for (let k = 0; k < weg.length - 1; k++) {
          const [a, b] = mitte(weg[k]), [e, f] = mitte(weg[k + 1]); if (Math.hypot(a - nx, b - ny) > 8) continue;
          for (let q = 0; q < 1; q += .03) { const n1 = Math.sin((k + q) * 7) * .035, [z, sp] = wo(a + (e - a) * q + (f - b) * n1, b + (f - b) * q + (e - a) * n1); if (z < .2 || sp < 0 || sp >= Bw || z > tief[sp | 0]) continue; const gr = Math.max(1, F * dick / z); x.globalAlpha = Math.min(1, licht(z) + .22); x.fillRect(sp - gr / 2, hor + F * ho / z, gr, gr * .6); }
        } x.globalAlpha = 1;
      };
      const akt = zug?.ziel != null ? [...faden, zug.ziel] : faden; legen(akt, "#d8452c", .47, .035);
      if (rat && jetzt > rat.bis) rat = null; if (rat) legen(rat.w, jetzt % 500 < 250 ? "#fff3b0" : "#ffcf4a", .46, .06);
      // Minotaurus als Bildtafel
      const [mz, ms] = wo(mino.x, mino.y);
      if (mz > .25) {
        const h = F * .92 / mz, b = h * .8, o = hor + F * .5 / mz - h + (ruhig ? 0 : Math.abs(Math.sin(jetzt / 260)) * -h * .02), l = ms - b / 2 + (ruhig ? 0 : Math.sin(jetzt / 260) * b * .02), L = Math.min(1, licht(mz) * 1.1);
        for (let s = Math.max(0, l | 0); s < Math.min(Bw, l + b); s++) if (mz < tief[s]) { const u = Math.min(319, Math.max(0, (s - l) / b * 320)); x.globalAlpha = L; x.drawImage(X.wesen, u, 0, 1, 400, s, o, 1, h); x.globalAlpha = Math.max(.35, 1 - mz * .07); x.drawImage(X.augen, u, 0, 1, 400, s, o, 1, h); }
        x.globalAlpha = 1;
      }
      const vg = x.createRadialGradient(Bw / 2, Bh * .56, Bh * .2, Bw / 2, Bh * .56, Bw * .62); vg.addColorStop(0, `rgba(255,170,70,${.10 * flack})`); vg.addColorStop(.6, "rgba(60,20,0,.05)"); vg.addColorStop(1, "rgba(0,0,0,.62)"); x.fillStyle = vg; x.fillRect(0, 0, Bw, Bh);

      // Kärtchen
      const q = 22; plan.clearRect(0, 0, B * q, H * q);
      for (const i of gesehen) { const a = i % B * q, b = Math.floor(i / B) * q; plan.fillStyle = i === W.tor ? "#ffd25a" : zu.has(i) ? "#2f8a86" : m[i] ? "#6d4a30" : "#1c1720"; plan.fillRect(a, b, q, q); if (zu.has(i)) { plan.fillStyle = "#ffe39a"; plan.font = `800 20px ${SCHRIFT}`; plan.textAlign = "center"; plan.textBaseline = "middle"; plan.fillText(zu.get(i), a + 11, b + 12); } }
      const linie = (weg, f, d) => { plan.strokeStyle = f; plan.lineWidth = d; plan.lineJoin = "round"; plan.beginPath(); weg.forEach((i, k) => { const [a, b] = mitte(i); k ? plan.lineTo(a * q, b * q) : plan.moveTo(a * q, b * q); }); plan.stroke(); };
      linie(akt, "#e0523a", 4); if (rat) linie(rat.w, "#ffd25a", 6);
      if (nah > .45) { plan.fillStyle = "#ff3a1a"; plan.beginPath(); plan.arc(mino.x * q, mino.y * q, 9, 0, 7); plan.fill(); }
      plan.save(); plan.translate(nx * q, ny * q); plan.rotate(w); plan.fillStyle = "#fff"; plan.beginPath(); plan.moveTo(12, 0); plan.lineTo(-8, 8); plan.lineTo(-4, 0); plan.lineTo(-8, -8); plan.fill(); plan.restore();
      p.x = zug ? p.x : nx; p.y = zug ? p.y : ny;
    }
    requestAnimationFrame(malen);
    const d = fenster(`<h3>${t("gang")} ${ROEM[n]}</h3><p>${t("auftrag")}</p><p>${t("steuer")}</p><p><b class="rot">♥</b> ${t("warn")}</p><button class="gold">${t("start")}</button>`); d.querySelector(".gold").onclick = () => d.remove(); d.querySelector(".gold").focus();
    // nur für Tests sichtbar
    if (/[?&]labyrinthtest\b/.test(location.search)) window.Labyrinth.lage = { W, zu, p, mino, tu, belegt: () => !!zug || pause(), schutz: ms => { schutz = performance.now() + ms; } };
  }

  // Goldenes Tor: griechische Namen Laut für Laut lesen
  function tor(n, nr = 0) {
    const K = GAENGE[n], [wort, latein] = K.w[nr], W = [...wort].map(zvon); let i = 0;
    const falsche = mix([...new Set(Z.map(z => z.l))].filter(l => !W.some(z => z.l === l))).slice(0, 3);
    rahmen(`<div class="goldtor"><h2>${t("tor")}${K.w.length > 1 ? ` · ${nr + 1}/${K.w.length}` : ""}</h2><p>${t("tord")}</p><div class="inschrift gr">${W.map((z, k) => `<span class="feld" data-f="${k}">${z.id}<b>?</b></span>`).join("")}</div>
      <div class="steine">${mix([...W.map(z => z.l), ...falsche]).map(l => `<button data-l="${l}">${l}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p></div><p class="leise">${t("hilfe")}</p>${leiste()}`, n);
    leisteAn(); const felder = app.querySelectorAll("[data-f]"); felder[0].classList.add("dran");
    app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
      if (b.dataset.l !== W[i].l) { ton(false); b.classList.remove("wackeln"); void b.offsetWidth; b.classList.add("wackeln"); return; }
      felder[i].querySelector("b").textContent = W[i].l; felder[i].classList.remove("dran"); felder[i].classList.add("ok"); b.disabled = true; i++;
      if (i < W.length) return felder[i].classList.add("dran");
      ton(true); $(".steine").innerHTML = `<p class="koenig">${latein}</p>`; const letzte = nr === K.w.length - 1; let neu = false;
      if (letzte) { const g = G(); neu = !g.k.includes(n); if (neu) { g.k.push(n); stand().xp += 50; } save(); hud(); }
      $(".gfb").innerHTML = `<button class="gold">${t("weiter")}</button>`; const w = $(".gfb .gold"); w.focus({ preventScroll: true }); w.onclick = () => letzte ? geloest(n, neu) : tor(n, nr + 1);
    });
  }
  function geloest(n, neu) {
    const K = GAENGE[n], letzte = n === 3; if (neu && klang()) Musik.stein();
    rahmen(`<div class="goldtor strahl"><h2>${t("geschafft")}${neu ? " 🪙 +50" : ""}</h2>${K.w.map(([g, l]) => `<p class="namen"><span class="gr">${g}</span> <span class="gr kl">${klein(g)}</span> <b>${l}</b></p>`).join("")}<p class="erz">${K[lg()]}</p>
      <div class="row"><button class="gold" id="tiefer">${t(letzte ? "raus" : "tiefer")}</button><button class="gnav" id="wieder">${t("wieder")}</button></div></div>${leiste()}`, n);
    leisteAn(); $("#tiefer").onclick = () => geh(letzte ? "labyrinth-ende" : "labyrinth-" + (n + 2)); $("#wieder").onclick = () => gang(n, true);
  }

  // Strand: Botschaft in eine Tonscherbe ritzen
  async function scherbe(c, name, text) {
    await document.fonts.load(`800 80px "Alegreya"`, "ΑΩ").catch(() => {});
    const x = c.getContext("2d"), F = p => `800 ${p}px ${SCHRIFT}`, zeilen = []; let z = ""; c.width = 1200; x.font = F(70);
    for (const w of schreib(text).split(" ").filter(Boolean)) {
      const teile = [""]; for (const ch of w) { if (x.measureText(teile[teile.length - 1] + ch).width > 820) teile.push(""); teile[teile.length - 1] += ch; }
      for (const u of teile) { if (z && x.measureText(z + " " + u).width > 820) { zeilen.push(z); z = u; } else z = z ? z + " " + u : u; }
    }
    if (z) zeilen.push(z);
    const N = schreib(name), oben = N ? 330 : 190, h = c.height = Math.max(560, oben + zeilen.length * 92 + 130);
    x.fillStyle = "#0f2733"; x.fillRect(0, 0, 1200, h);
    const e = [[70, 90], [330, 38], [640, 66], [930, 30], [1140, 120], [1110, h * .45], [1155, h * .72], [1010, h - 50], [660, h - 28], [380, h - 62], [120, h - 40], [52, h * .6]];
    const rand = new Path2D(); e.forEach(([a, b], k) => k ? rand.lineTo(a, b) : rand.moveTo(a, b)); rand.closePath(); x.save(); x.shadowColor = "rgba(0,0,0,.7)"; x.shadowBlur = 30; x.shadowOffsetY = 14;
    const v = x.createLinearGradient(0, 0, 1200, h); v.addColorStop(0, "#dd8450"); v.addColorStop(.5, "#c9673a"); v.addColorStop(1, "#a34a26"); x.fillStyle = v; x.fill(rand); x.restore(); x.save(); x.clip(rand);
    let s = 99; const zz = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 1400; i++) { x.fillStyle = `rgba(${zz() < .5 ? "70,20,5" : "255,215,170"},${zz() * .16})`; x.fillRect(zz() * 1200, zz() * h, 1 + zz() * 5, 1 + zz() * 3); }
    x.fillStyle = "#1a0f0b"; x.fillRect(0, 118, 1200, 8); x.fillRect(0, 166, 1200, 8); x.save(); x.translate(0, 134); maeander(x, 3, 1200, "#1a0f0b"); x.restore(); x.restore();
    x.lineWidth = 5; x.strokeStyle = "#7c3216"; x.stroke(rand);
    const ritz = (u, y) => { x.fillStyle = "rgba(255,225,190,.6)"; x.fillText(u, 602, y + 3); x.fillStyle = "#2a0f07"; x.fillText(u, 600, y); };
    x.textAlign = "center"; x.textBaseline = "middle"; if (N) { let gr = 116; x.font = F(gr); while (x.measureText(N).width > 860) x.font = F(gr -= 4); ritz(N, 250); }
    x.font = F(70); zeilen.forEach((r, i) => ritz(r, oben + 50 + i * 92));
  }
  function strand() {
    const S = stand(), g = G(), start = g.name ?? (S.konto ? S.konto.anzeige || S.konto.name : "Scarlett");
    rahmen(`<div class="strand">${window.szene ? szene("meer", "morgen") : ""}</div><div class="goldraum"><h2>${t("ende")}</h2><p>${t("ended")}</p>
      <label>${t("name")}<input id="gn" maxlength="16" autocomplete="off" value="${esc(start)}"></label><label>${t("botschaft")}<textarea id="gb" maxlength="120" rows="2" autocomplete="off"></textarea></label>
      <canvas id="scherbe" role="img"></canvas><div class="row"><button class="gold" id="bild">${t("speichern")}</button></div><p class="leise">${t("endeh")}</p></div>${leiste()}`, "ende");
    leisteAn(); const c = $("#scherbe"), neu = () => { scherbe(c, $("#gn").value, $("#gb").value); c.setAttribute("aria-label", schreib($("#gn").value) + " " + schreib($("#gb").value)); };
    $("#gn").oninput = neu; $("#gb").oninput = neu; $("#gn").onchange = e => { G().name = e.target.value; save(); }; neu();
    $("#bild").onclick = () => c.toBlob(async b => {
      const datei = new File([b], "scherbe.png", { type: "image/png" });
      if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [datei] })) { try { await navigator.share({ files: [datei] }); return; } catch (e) { if (e.name === "AbortError") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = datei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }

  return { banner, async seite(h) {
    const n = +h.slice(10) - 1;
    await Promise.race([document.fonts.load(`800 80px "Alegreya"`, "ΑΩ").catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    if (location.hash.slice(1) !== h) return;
    if (h === "labyrinth-schule") return schule();
    if (!offen() || h === "labyrinth") return tuer();
    if (h === "labyrinth-ende") return G().k.length === 4 ? strand() : tuer();
    if (GAENGE[n] && frei(n)) return G().k.includes(n) ? geloest(n, false) : gang(n);
    tuer();
  } };
};
Object.assign(window.Labyrinth, { schreib, klein, bauen, GAENGE, Z });
}
