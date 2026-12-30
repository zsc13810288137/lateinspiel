// Die Barke des Ra: Hieroglyphen für Fortgeschrittene, am Ende von Klasse 9. Baut auf dem versiegelten Grab (js/grab.js) auf.
// Ablauf: Ufer (für alle offen) → 6 Tore der Nacht (Thot erklärt → Flussfahrt: Zeichen fangen, mit Lateinfrage wecken → Torwächter:
// Wörter und echte Inschriften lesen und schreiben) → Waage der Maat (Prüfung) → Haus des Lebens (eigene Königsinschrift als Bild).
// Spielstand: S.barke = { z: geweckte Zeichen, k: geöffnete Tore, waage: 1, name, wahl }
// Quellen: Lesungen der Zeichen nach Unikemet 17.0 (unicode.org); Schreibungen nach bibalex.org/learnhieroglyphs und pharaoh.se
// (Tutanchamun, Ramses II., Ptolemaios III. mit derselben Formel wie auf dem Stein von Rosetta); Zahlen: Keule des Narmer, Ashmolean Museum.
{
// id, Zeichen, Art (zwei/drei/deut/bild/zahl), Lesung de|en, Bild (de/en), Latein, Erklärung (de/en)
const Z = [
  ["ra", "𓇳", "zwei", "ra", "Sonne", "sun", "sol", "Die Sonne und zugleich der Sonnengott Ra", "The sun and also the sun god Ra"],
  ["pr", "𓉐", "zwei", "per", "Grundriss eines Hauses", "floor plan of a house", "domus", "p + r. Mit Strich heißt es wirklich „Haus“", "p + r. With a stroke it really means “house”"],
  ["mn", "𓏠", "zwei", "men", "Spielbrett mit Figuren", "board game with pieces", "tabula", "m + n, auch „bleiben, beständig sein“. Das Spiel heißt Senet", "m + n, also “to last”. The game is called senet"],
  ["ms", "𓄟", "zwei", "mes", "Drei Fuchsfelle", "three fox skins", "pelles", "m + s, auch „gebären“. Es steckt in Ramses und Thutmosis", "m + s, also “to give birth”. It is part of Ramesses and Thutmose"],
  ["wr", "𓅨", "zwei", "wer", "Schwalbe", "swallow", "hirundo", "w + r, auch „groß“. Achte auf den gegabelten Schwanz!", "w + r, also “great”. Look for the forked tail!"],
  ["sa", "𓅭", "zwei", "sa", "Spießente", "pintail duck", "anas", "Klingt wie das Wort für „Sohn“, also schrieb man den Sohn mit einer Ente", "It sounds like the word for “son”, so a son was written with a duck"],
  ["nb", "𓎟", "zwei", "neb", "Korb ohne Henkel", "basket without a handle", "dominus", "n + b: „Herr“, aber auch „jeder, alle“", "n + b: “lord”, but also “every, all”"],
  ["ka", "𓂓", "zwei", "ka", "Zwei erhobene Arme", "two raised arms", "bracchia", "Der Ka ist die Lebenskraft eines Menschen", "The ka is a person's life force"],
  ["mr", "𓌸", "zwei", "mer", "Hacke", "hoe", "ligo", "m + r. Damit schreibt man „lieben“", "m + r. Used to write “to love”"],

  ["anch", "𓋹", "drei", "anch|ankh", "Schleife, vielleicht ein Sandalenriemen", "loop, perhaps a sandal strap", "vita", "„Leben“. Götter halten es Königen vor die Nase", "“Life”. Gods hold it to the noses of kings"],
  ["nfr", "𓄤", "drei", "nefer", "Herz mit Luftröhre", "heart and windpipe", "pulcher", "„schön, gut, vollkommen“. Es steckt in Nofretete und Nefertari", "“beautiful, good, perfect”. It is part of Nefertiti and Nefertari"],
  ["chpr", "𓆣", "drei", "cheper|kheper", "Skarabäus", "scarab beetle", "scarabaeus", "„werden, entstehen“. Der Käfer rollt seine Kugel wie ein Gott die Sonne", "“to become”. The beetle rolls its ball the way a god rolls the sun"],
  ["htp", "𓊵", "drei", "hotep", "Brot auf einer Opfermatte", "loaf on an offering mat", "donum", "„Gabe“, aber auch „zufrieden sein“", "“offering”, but also “to be content”"],
  ["ntr", "𓊹", "drei", "netjer", "Fahne an einem Tempel", "flag at a temple", "deus", "„Gott“. Vor jedem großen Tempel wehten solche Fahnen", "“god”. Flags like this flew in front of every great temple"],
  ["hqa", "𓋾", "drei", "heqa", "Krummstab eines Hirten", "shepherd's crook", "pedum", "„Herrscher“. Tutanchamun hält ihn auf seinem goldenen Sarg", "“ruler”. Tutankhamun holds one on his golden coffin"],
  ["iwn", "𓉺", "drei", "iunu", "Pfeiler", "pillar", "columna", "Der Name der Sonnenstadt Heliopolis", "The name of Heliopolis, the city of the sun"],
  ["schma", "𓇗", "drei", "schema|shema", "Pflanze aus dem Süden", "plant of the south", "planta", "„Oberägypten“, also der Süden", "“Upper Egypt”, which is the south"],
  ["djed", "𓊽", "zwei", "djed", "Pfeiler aus gebundenen Stängeln", "pillar of bound stalks", "firmus", "„Dauer, Festigkeit“. Ein beliebtes Amulett", "“stability”. A favourite amulet"],

  ["mann", "𓀀", "deut", "", "Sitzender Mann", "seated man", "vir", "Steht hinter Wörtern für Männer", "Follows words for men"],
  ["frau", "𓁐", "deut", "", "Sitzende Frau", "seated woman", "femina", "Steht hinter Wörtern für Frauen", "Follows words for women"],
  ["beine", "𓂻", "deut", "", "Gehende Beine", "walking legs", "crura", "Hier bewegt sich etwas", "Something is moving here"],
  ["boot", "𓊛", "deut", "", "Schiff", "ship", "navis", "Schiffe und alles, was fährt", "Ships and everything that sails"],
  ["stadt", "𓊖", "deut", "", "Straßenkreuzung", "crossroads", "urbs", "Städte und Länder", "Towns and countries"],
  ["ruf", "𓀁", "deut", "", "Mann mit der Hand am Mund", "man with his hand to his mouth", "loqui", "Essen, sprechen, denken, fühlen: alles, was hinein- oder herauskommt", "Eating, speaking, thinking, feeling: whatever goes in or comes out"],
  ["himmel", "𓇯", "deut", "pet", "Himmel", "sky", "caelum", "Der Himmel als Dach mit zwei Ecken, die bis zur Erde reichen", "The sky as a roof whose two corners reach down to the earth"],
  ["sn", "𓌢", "zwei", "sen", "Pfeilspitze", "arrowhead", "sagitta", "s + n. Damit schreibt man „Bruder“ und „Schwester“", "s + n. Used to write “brother” and “sister”"],
  ["km", "𓆎", "zwei", "kem", "Stück Krokodilhaut", "piece of crocodile skin", "niger", "k + m: „schwarz“", "k + m: “black”"],

  ["hor", "𓅃", "bild", "hor", "Falke", "falcon", "falco", "Horus, der Himmelsgott. Jeder Pharao galt als lebender Horus", "Horus, god of the sky. Every pharaoh was a living Horus"],
  ["thot", "𓅝", "bild", "djehuti", "Ibis auf einer Standarte", "ibis on a standard", "ibis", "Thot, der Gott der Schreiber. Er soll die Schrift erfunden haben", "Thoth, god of scribes. He was said to have invented writing"],
  ["anub", "𓃣", "deut", "", "Schakal auf einem Schrein", "jackal on a shrine", "canis", "Anubis, der Wächter der Gräber", "Anubis, guardian of tombs"],
  ["st", "𓊨", "zwei", "set", "Thron", "throne", "sedes", "„Sitz, Thron“. Isis trägt genau dieses Zeichen auf dem Kopf", "“seat, throne”. Isis wears this very sign on her head"],
  ["ir", "𓁹", "zwei", "ir", "Auge", "eye", "oculus", "„machen“", "“to make, to do”"],
  ["hathor", "𓉡", "bild", "hut-hor", "Falke in einem Haus", "falcon inside a house", "Venus", "Hathor, Göttin der Liebe und Musik. Ihr Name heißt „Haus des Horus“", "Hathor, goddess of love and music. Her name means “House of Horus”"],
  ["bas", "𓎰", "bild", "bas", "Salbgefäß", "ointment jar", "vas", "So beginnt der Name der Katzengöttin Bastet", "The first part of the name of the cat goddess Bastet"],
  ["gott", "𓀭", "deut", "", "Sitzender Gott mit Bart", "seated god with a beard", "deus", "Steht hinter Götternamen. Schau auf den gebogenen Bart!", "Follows the names of gods. Look for the curved beard!"],
  ["kanal", "𓈘", "zwei", "mer", "Kanal", "canal", "canalis", "m + r. Klingt wie die Hacke, also auch „lieben“", "m + r. It sounds like the hoe, so it also writes “to love”"],
  ["sw", "𓇓", "zwei", "su", "Binse, die Pflanze der Könige", "sedge, the plant of kings", "rex", "s + w. Mit einem kleinen Brot heißt sie „König“ (nesu)", "s + w. With a little loaf it means “king” (nesu)"],

  ["n1", "𓏤", "zahl", "1", "Strich", "stroke", "unus", "Eins. Für neun malst du neun Striche", "One. For nine you draw nine strokes"],
  ["n10", "𓎆", "zahl", "10", "Fußfessel für Rinder", "hobble for cattle", "decem", "Zehn", "Ten"],
  ["n100", "𓍢", "zahl", "100", "Aufgerolltes Seil", "coil of rope", "centum", "Hundert", "One hundred"],
  ["n1000", "𓆼", "zahl", "1000", "Lotuspflanze", "lotus plant", "mille", "Tausend. Klingt „cha“", "One thousand. It sounds like “kha”"],
  ["n10000", "𓂭", "zahl", "10 000", "Finger", "finger", "digitus", "Zehntausend", "Ten thousand"],
  ["n100000", "𓆐", "zahl", "100 000", "Kaulquappe", "tadpole", "ranunculus", "Hunderttausend, denn im Nilschlamm wimmelte es davon", "One hundred thousand: the Nile mud was teeming with them"],
  ["n1000000", "𓁨", "zahl", "1 000 000", "Gott mit erhobenen Armen", "god with raised arms", "infinitus", "Eine Million, oder einfach: unendlich viele", "One million, or simply: endlessly many"],
  ["plural", "𓏥", "deut", "", "Drei Striche", "three strokes", "plures", "Mehrzahl: Ab drei sind es viele", "Plural: three or more is many"],
  ["jahr", "𓆳", "bild", "renpet", "Palmrippe mit Kerbe", "notched palm branch", "annus", "„Jahr“. Für jedes Jahr eine Kerbe", "“year”. One notch for every year"],

  ["biene", "𓆤", "bild", "biti", "Biene", "bee", "apis", "Der König von Unterägypten, dem Norden", "The king of Lower Egypt, the north"],
  ["di", "𓏙", "zwei", "di", "Spitzes Brot", "pointed loaf", "dare", "„geben“", "“to give”"],
  ["land", "𓇾", "bild", "ta", "Landstreifen mit drei Sandkörnern", "strip of land with three grains of sand", "terra", "„Land“. Doppelt heißt es „die beiden Länder“: Ägypten", "“land”. Written twice it is “the Two Lands”: Egypt"],
  ["cheru", "𓊤", "drei", "cheru|kheru", "Ruder", "oar", "vox", "„Stimme“", "“voice”"],
  ["maa", "𓐙", "drei", "maa", "Sockel", "platform", "verus", "„wahr, richtig“", "“true, right”"],
  ["maat", "𓁦", "bild", "maat", "Göttin mit Feder", "goddess with a feather", "veritas", "Maat: Wahrheit, Recht und Ordnung in einer Person", "Maat: truth, justice and order in one person"],
  ["ewig", "𓆖", "bild", "djet", "Kobra, Brot und Land", "cobra, loaf and land", "aeternitas", "„Ewigkeit“", "“eternity”"],
  ["heil", "𓍑", "zwei", "udja", "Feuerbohrer", "fire drill", "salus", "Kurz für „heil und unversehrt“", "Short for “whole and sound”"],
  ["brot", "𓏐", "bild", "ta", "Brot", "bread", "panis", "Brot, die wichtigste Opfergabe", "Bread, the most important offering"],
  ["bier", "𓏊", "bild", "henqet", "Bierkrug", "beer jug", "cervisia", "Bier war das Alltagsgetränk der Ägypter", "Beer was the everyday drink of the Egyptians"]
].map(([id, g, art, l, de, en, la, sde, sen]) => ({ id, g, art, l, de, en, la, sde, sen }));
const zvon = id => Z.find(x => x.id === id);

// Maße der Zeichen in der Schrift (links, unten, rechts, oben; 1000 = Schriftgröße), erzeugt aus schrift/hieroglyphen.woff2
const MASS = /*MASS*/{"𓊪":[49,-24,354,345],"𓏏":[49,202,584,466],"𓍯":[49,-19,1084,1000],"𓃭":[49,-4,1311,507],"𓐝":[49,0,1127,301],"𓇌":[49,0,605,1001],"𓋴":[49,-244,369,1012],"𓈎":[49,-78,673,528],"𓇋":[49,0,293,1001],"𓄿":[49,0,937,996],"𓂧":[49,78,1525,603],"𓂋":[49,-5,1128,281],"𓎡":[49,269,1030,551],"𓈖":[49,-81,1148,115],"𓊃":[49,-37,1308,146],"𓃀":[49,-293,849,1001],"𓆑":[49,-11,1454,383],"𓉔":[49,-21,1072,846],"𓈙":[49,-74,1256,305],"𓅱":[49,-13,811,1001],"𓎼":[49,241,549,680],"𓎛":[49,-3,389,1001],"𓐍":[49,-83,627,495],"𓂝":[49,0,1457,580],"𓆓":[49,-10,1021,1002],"𓅓":[49,-18,1067,1001],"𓂀":[49,-219,1199,741],"𓆣":[49,-219,844,980],"𓋹":[49,-30,508,1005],"𓇳":[49,24,753,728],"𓊽":[49,-214,430,937],"𓅃":[49,-20,1065,1004],"𓃠":[49,-1,968,1069],"𓆎":[49,0,1064,685],"𓇼":[49,-226,1170,827],"𓉐":[49,110,1329,799],"𓊖":[49,-24,631,558],"𓆛":[49,165,1109,691],"𓅬":[49,-62,1309,968],"𓃒":[45,-5,1216,818],"𓎟":[49,240,1003,551],"𓄤":[49,-1,311,996],"𓁹":[49,100,1174,428],"𓆄":[49,-287,397,1013],"𓇯":[49,33,1317,383],"𓌀":[49,-44,241,1001],"𓏤":[49,0,161,416],"𓏇":[49,-33,508,1001],"𓆇":[49,-49,625,550],"𓏠":[49,202,1156,574],"𓄟":[49,-28,675,1001],"𓅨":[49,160,1152,932],"𓅭":[49,-52,1199,1024],"𓂓":[49,0,654,618],"𓌸":[49,-81,755,1001],"𓊵":[49,0,1287,460],"𓊹":[49,-214,538,916],"𓋾":[49,-44,366,1001],"𓉺":[49,-260,361,818],"𓇗":[49,0,830,1002],"𓀀":[49,0,849,1001],"𓁐":[49,0,628,1001],"𓂻":[49,-155,1181,734],"𓊛":[49,-24,1382,657],"𓀁":[49,0,810,1001],"𓌢":[49,0,347,1001],"𓅝":[49,0,801,1006],"𓃣":[49,-147,1250,1069],"𓊨":[49,-219,580,796],"𓉡":[49,-260,1340,967],"𓎰":[49,0,752,1001],"𓀭":[49,0,675,1001],"𓈘":[49,-74,1263,269],"𓇓":[49,0,620,1002],"𓎆":[49,166,316,513],"𓍢":[49,170,354,794],"𓆼":[49,-86,404,1003],"𓂭":[49,-219,287,1001],"𓆐":[49,-235,605,1003],"𓁨":[48,0,789,1001],"𓏥":[49,0,815,416],"𓆳":[49,-22,403,1004],"𓆤":[49,-81,1167,1002],"𓏙":[49,0,507,968],"𓇾":[49,-259,1323,108],"𓊤":[49,-221,251,787],"𓐙":[49,0,1207,254],"𓁦":[49,0,539,1001],"𓆖":[49,-10,1021,1002],"𓍑":[49,-5,453,958],"𓏐":[49,202,481,943],"𓏊":[49,166,470,799],"𓏭":[49,0,590,416],"𓏌":[49,151,425,559],"𓍘":[49,-34,372,1001]}/*ENDE*/;

// ---- Schriftsatz: Gruppen durch Leerzeichen, ":" übereinander, "*" nebeneinander (wie im Manuel de Codage) ----
function gruppe(s) {
  const reihen = s.split(":").map(r => r.split("*").flatMap(x => [...x]).map(g => { const [x0, y0, x1, y1] = MASS[g] || [50, 0, 950, 950]; return { g, x0, y1, b: x1 - x0, h: y1 - y0 }; }));
  const L = 90, br = reihen.map(r => r.reduce((a, z) => a + z.b, 0) + L * (r.length - 1)), ho = reihen.map(r => Math.max(...r.map(z => z.h)));
  const f = Math.min(1, 1000 / (ho.reduce((a, b) => a + b, 0) + L * (reihen.length - 1))), B = Math.max(...br) * f, aus = [];
  let y = (1000 - (ho.reduce((a, b) => a + b, 0) + L * (reihen.length - 1)) * f) / 2;
  reihen.forEach((r, i) => { let x = (B - br[i] * f) / 2; for (const z of r) { aus.push({ g: z.g, x: x - z.x0 * f, y: y + (ho[i] - z.h) / 2 * f + z.y1 * f, f }); x += (z.b + L) * f; } y += (ho[i] + L) * f; });
  return { B, z: aus };
}
const schrift = (s, extra = "") => { let n = 0; return `<span class="bk-w ${extra}" aria-hidden="true">${s.split(" ").map(q => { const { B, z } = gruppe(q); return `<svg viewBox="-40 -40 ${Math.round(B + 80)} 1080" style="width:${((B + 80) / 1080).toFixed(3)}em">${z.map(o => `<text class="hg" data-n="${n++}" x="${o.x.toFixed(1)}" y="${o.y.toFixed(1)}" style="font-size:${(o.f * 1000).toFixed(1)}px">${o.g}</text>`).join("")}</svg>`; }).join("")}</span>`; };
const nurZeichen = s => [...s].filter(c => !" :*".includes(c));
function malWort(x, s, X, Y, H) { // auf Leinwand, gibt die Breite zurück; x = null misst nur
  let b = 0; for (const q of s.split(" ")) { const { B, z } = gruppe(q); if (x) for (const o of z) { x.font = `${o.f * H}px Hieroglyphen`; const a = [o.g, X + b + o.x * H / 1000, Y + o.y * H / 1000]; x.fillText(...a); x.save(); x.strokeStyle = x.fillStyle; x.lineWidth = 2; x.strokeText(...a); x.restore(); } b += (B + 110) * H / 1000; } return b - .11 * H;
}
// Zahl in Hieroglyphen, größte Stelle zuerst
const STELLEN = [[1000000, "𓁨"], [100000, "𓆐"], [10000, "𓂭"], [1000, "𓆼"], [100, "𓍢"], [10, "𓎆"], [1, "𓏤"]];
const zahl = n => STELLEN.flatMap(([w, g]) => { const k = Math.floor(n / w); n %= w; if (!k) return []; const max = w >= 100 ? 3 : 4, reihen = []; for (let i = 0; i < k; i += w >= 100 ? 2 : max) reihen.push(Array(Math.min(w >= 100 ? 2 : max, k - i)).fill(g).join("*"));
  const aus = []; for (let i = 0; i < reihen.length; i += 3) aus.push(reihen.slice(i, i + 3).join(":")); return aus; }).join(" ");
const roem = n => [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]].reduce((s, [w, r]) => { while (n >= w) { s += r; n -= w; } return s; }, "");

// Tore: Lehre (Beispiel, Titel, Text, Frage, richtig, falsch) und Aufgaben. Arten: wahl (erste Antwort richtig), lies (Laute in Sprechreihenfolge,
// mit den Nummern der Zeichen), schreib (Zeichen in Schreibreihenfolge), paar, bau (Zahl legen). fund = echte Inschrift.
const TORE = [
  { titel: ["Das Tor der zwei Laute", "The Gate of Two Sounds"], z: ["ra", "pr", "mn", "ms", "wr", "sa", "nb", "ka", "mr"],
    lehre: [
      { g: "𓏠", de: ["Ein Bild, zwei Laute", "Im Grab stand jedes Zeichen für einen Laut. Die meisten Hieroglyphen können mehr! Dieses Spielbrett steht für <b>m + n</b> auf einmal. Weil die Ägypter keine Vokale schrieben, setzen Forscher einfach ein e dazwischen: <b>men</b>.", "Wie liest du das Spielbrett?", "men", "m"], en: ["One picture, two sounds", "In the tomb every sign stood for one sound. Most hieroglyphs can do more! This board game stands for <b>m + n</b> at once. The Egyptians did not write vowels, so researchers simply put an e in between: <b>men</b>.", "How do you read the board game?", "men", "m"] },
      { g: "𓏠:𓈖", de: ["Das Echo", "Unter dem Spielbrett steht hier noch ein n. Trotzdem heißt es nur <b>men</b>, nicht menen. Das kleine Zeichen ist ein Echo: Es wiederholt den letzten Laut, damit du dich nicht verliest. Sehr nett von den Schreibern!", "Die Schwalbe heißt wer. Und Schwalbe + r?", "Auch wer", "werer"], en: ["The echo", "Here there is another n below the board. It still says <b>men</b>, not menen. The small sign is an echo: it repeats the last sound so that you don't misread. Very kind of the scribes!", "The swallow reads wer. And swallow + r?", "Also wer", "werer"] }],
    auf: [
      { art: "wahl", g: "𓉐:𓏤", de: ["Was steht hier?", "Haus", "Tür", "Bett"], en: ["What does this say?", "house", "door", "bed"] },
      { art: "schreib", g: "𓅨:𓂋", l: "wer", de: "groß", en: "great", la: "magnus" },
      { art: "lies", g: "𓅭 𓇳", l: [["sa", [0]], ["ra", [1]]], de: ["Sohn des Ra", "Dieser Titel steht vor sehr vielen Königsnamen. Achte im Museum auf Ente und Sonne vor einer Kartusche!"], en: ["Son of Ra", "This title comes before a great many royal names. In a museum, look for the duck and sun in front of a cartouche!"], la: "filius Solis" },
      { art: "wahl", g: "𓂓", de: ["Was ist der Ka?", "Die Lebenskraft eines Menschen", "Ein Tanz mit erhobenen Armen", "Ein Buchstabe ohne Bedeutung"], en: ["What is the ka?", "A person's life force", "A dance with raised arms", "A letter without meaning"] },
      { art: "schreib", g: "𓎟", l: "neb", de: "Herr", en: "lord", la: "dominus" },
      { art: "lies", fund: 1, kart: 1, g: "𓇳 𓏠:𓈖 𓂓 𓂓 𓂓", l: [["men", [1, 2]], ["kau", [3, 4, 5]], ["ra", [0]]], wer: "MENKAURE", tipp: ["Ra steht vorne, wird aber zuletzt gelesen. Warum, verrät dir Thot später. Drei Ka hintereinander sind die Mehrzahl: kau.", "Ra is written first but read last. Thoth will tell you why later on. Three kas in a row are the plural: kau."], de: ["Beständig sind die Lebenskräfte des Ra", "Menkaure, auf Griechisch Mykerinos! Ihm gehört die kleinste der drei großen Pyramiden von Gizeh. Du hast gerade einen Namen gelesen, der rund 4500 Jahre alt ist."], en: ["The life forces of Ra are everlasting", "Menkaure, or Mykerinos in Greek! The smallest of the three great pyramids of Giza is his. You have just read a name that is about 4,500 years old."] }] },

  { titel: ["Das Tor der drei Laute", "The Gate of Three Sounds"], z: ["anch", "nfr", "chpr", "htp", "ntr", "hqa", "iwn", "schma", "djed"],
    lehre: [
      { g: "𓋹 𓈖:𓐍", de: ["Drei auf einen Streich", "Manche Zeichen stehen sogar für drei Laute. Das berühmteste ist <b>anch</b>, „Leben“. Oft folgen zwei Echos, hier n und ch. Gelesen wird trotzdem nur einmal: anch.", "Was sind n und ch hier?", "Echos, die beim Lesen helfen", "Zwei neue Wörter"], en: ["Three at one stroke", "Some signs even stand for three sounds. The most famous one is <b>ankh</b>, “life”. Two echoes often follow, here n and kh. You still read it only once: ankh.", "What are n and kh here?", "Echoes that help you read", "Two new words"] },
      { g: "𓂧:𓊪*𓏏 𓊛", de: ["Unsichtbare Kästchen", "Ägyptische Schreiber hassten Lücken. Sie stapelten kleine Zeichen in unsichtbare Quadrate. Lies jedes Quadrat <b>von oben nach unten</b>, erst dann geht es zum nächsten. Hier: d, dann p und t, dann das Schiff.", "Zwei Zeichen stehen übereinander. Welches kommt zuerst?", "Das obere", "Das untere"], en: ["Invisible boxes", "Egyptian scribes hated gaps. They stacked small signs into invisible squares. Read each square <b>from top to bottom</b> before moving on to the next. Here: d, then p and t, then the ship.", "Two signs are stacked. Which comes first?", "The upper one", "The lower one"] }],
    auf: [
      { art: "wahl", g: "𓄤 𓆑:𓂋", de: ["Wie liest du das Wort für „schön“?", "nefer", "neferfer", "fer"], en: ["How do you read the word for “beautiful”?", "nefer", "neferfer", "fer"] },
      { art: "schreib", g: "𓋹 𓈖:𓐍", l: "anch|ankh", de: "Leben, mit beiden Echos", en: "life, with both echoes", la: "vita" },
      { art: "lies", g: "𓊹 𓄤", l: [["netjer", [0]], ["nefer", [1]]], de: ["Der gute Gott", "So nannte man den lebenden Pharao."], en: ["The good god", "This is what the living pharaoh was called."], la: "deus bonus" },
      { art: "wahl", g: "𓆣", de: ["Der Käfer schreibt auch ein Verb. Welches?", "werden, entstehen", "krabbeln", "schlafen"], en: ["The beetle also writes a verb. Which one?", "to become", "to crawl", "to sleep"] },
      { art: "lies", kart: 1, g: "𓇋 𓏠:𓈖 𓊵:𓏏*𓊪", l: [["amen", [0, 1, 2]], ["hotep", [3, 4, 5]]], de: ["Amun ist zufrieden", "Amenhotep! Vier Pharaonen hießen so. Auf Griechisch wurde daraus Amenophis."], en: ["Amun is content", "Amenhotep! Four pharaohs had this name. The Greeks turned it into Amenophis."] },
      { art: "lies", fund: 1, kart: 1, g: "𓇋 𓏠:𓈖 𓏏 𓅱 𓏏 𓋹 𓋾 𓉺 𓇗", l: [["tut", [3, 4, 5]], ["anch|ankh", [6]], ["amun", [0, 1, 2]], ["heqa", [7]], ["iunu", [8]], ["schema|shema", [9]]], wer: "TUTANCHAMUN|TUTANKHAMUN", tipp: ["Amun steht vorne, wird aber erst nach tut und anch gelesen.", "Amun is written first but read after tut and ankh."], de: ["Lebendes Abbild des Amun, Herrscher des südlichen Heliopolis", "Tutanchamun! Er wurde mit etwa neun Jahren König. 1922 fand Howard Carter sein fast unberührtes Grab. „Südliches Heliopolis“ ist ein Ehrenname für die Stadt Theben."], en: ["Living image of Amun, ruler of southern Heliopolis", "Tutankhamun! He became king at about nine years old. In 1922 Howard Carter found his almost untouched tomb. “Southern Heliopolis” is a title of honour for the city of Thebes."] }] },

  { titel: ["Das Tor der stummen Helfer", "The Gate of Silent Helpers"], z: ["mann", "frau", "beine", "boot", "stadt", "ruf", "himmel", "sn", "km"],
    lehre: [
      { g: "𓉐:𓏤  𓉐:𓂋 𓂻".replace("  ", " "), de: ["Haus oder hinaus?", "Beides klingt <b>per</b>! Links steht ein Haus mit Strich: „Haus“. Rechts folgen ein Echo-r und zwei laufende Beine: „hinausgehen“. Die Beine spricht man nicht. Sie sind ein Deutzeichen, wie die Katze in der Schreiberschule.", "Woran erkennst du „hinausgehen“?", "An den Beinen", "Am Haus"], en: ["House or out?", "Both sound like <b>per</b>! On the left is a house with a stroke: “house”. On the right come an echo r and two walking legs: “to go out”. You don't pronounce the legs. They are a determinative, like the cat in scribe school.", "How can you spot “to go out”?", "By the legs", "By the house"] },
      { g: "𓌢 𓈖:𓏏 𓁐", de: ["Das kleine Brot macht weiblich", "<b>sen</b> ist der Bruder. Hängst du ein t an, wird daraus <b>senet</b>, die Schwester. Das kennst du aus Latein: Aus amicus wird amica. Am Ende sitzt noch eine Frau als Deutzeichen.", "netjer ist der Gott. Was heißt netjeret?", "Göttin", "Tempel"], en: ["The little loaf makes it feminine", "<b>sen</b> is the brother. Add a t and you get <b>senet</b>, the sister. You know this from Latin: amicus turns into amica. A woman sits at the end as a determinative.", "netjer is the god. What is netjeret?", "goddess", "temple"] },
      { g: "𓅱 𓃀 𓈖:𓇳", de: ["Das Verb drängelt sich vor", "In Latein wartet das Verb gern bis zum Schluss: Sol in caelo <b>surgit</b>. Auf Ägyptisch steht es ganz vorn: <b>weben</b> Ra em pet, „Es geht auf Ra am Himmel“. Kleine Endungen helfen: <b>f</b> heißt „er“ oder „sein“, ein <b>n</b> hinter dem Verb zeigt die Vergangenheit.", "Wo steht das ägyptische Verb?", "Am Anfang", "Am Ende"], en: ["The verb jumps the queue", "In Latin the verb likes to wait until the end: Sol in caelo <b>surgit</b>. In Egyptian it comes right at the start: <b>weben</b> Ra em pet, “Rises Ra in the sky”. Little endings help: <b>f</b> means “he” or “his”, an <b>n</b> after the verb shows the past.", "Where does the Egyptian verb go?", "At the start", "At the end"] }],
    auf: [
      { art: "wahl", g: "𓂧:𓊪*𓏏", de: ["Hier steht depet, „Schiff“. Welches Deutzeichen fehlt?", "=𓊛", "=𓀀", "=𓊖"], en: ["This says depet, “ship”. Which determinative is missing?", "=𓊛", "=𓀀", "=𓊖"] },
      { art: "schreib", g: "𓌢 𓈖:𓏏 𓁐", l: "senet", de: "Schwester", en: "sister", la: "soror" },
      { art: "schreib", g: "𓆎 𓅓:𓏏*𓊖", l: "kemet", de: "Ägypten, wörtlich „das schwarze Land“: So dunkel war der fruchtbare Boden am Nil", en: "Egypt, literally “the black land”: that is how dark the fertile soil by the Nile was", la: "Aegyptus" },
      { art: "wahl", g: "𓌸:𓂋 𓀁", de: ["Dieses Verb liest man mer oder meri. Was bedeutet es?", "lieben", "hacken", "schwimmen"], en: ["This verb is read mer or meri. What does it mean?", "to love", "to dig", "to swim"] },
      { art: "wahl", g: "𓊪*𓏏:𓇯", de: ["Das heißt pet. Was ist gemeint?", "Himmel", "Tisch", "Brücke"], en: ["This says pet. What does it mean?", "sky", "table", "bridge"] },
      { art: "lies", fund: 1, marke: "satz", g: "𓉐:𓂋 𓂻:𓈖 𓆑 𓅓 𓉐:𓏤 𓆑", worte: 1, l: [["ging hinaus|went out", [0, 1, 2, 3]], ["er|he", [4]], ["aus|from", [5]], ["Haus|house", [6, 7]], ["sein|his", [8]]], falsch: ["Himmel|sky", "Schwester|sister"], wer: "PER-EN-EF EM PER-EF", tipp: ["Übersetze Wort für Wort, genau in der ägyptischen Reihenfolge.", "Translate word by word, exactly in the Egyptian order."], de: ["Er ging aus seinem Haus hinaus", "Dein erster ganzer Satz auf Ägyptisch! Zweimal steht das Haus da, und beide Male bedeutet es etwas anderes. Auf Latein reichen zwei Wörter: Domo exiit."], en: ["He went out from his house", "Your first complete sentence in Egyptian! The house appears twice and means something different each time. Latin needs only two words: Domo exiit."] }] },

  { titel: ["Das Tor der Götter", "The Gate of the Gods"], z: ["hor", "thot", "anub", "st", "ir", "hathor", "bas", "gott", "kanal", "sw"],
    lehre: [
      { g: "𓇳 𓏇", de: ["Die Götter gehen vor", "Hier steht erst Ra und dann <b>mi</b>, „wie“. Gelesen wird aber andersherum: mi Ra, „wie Ra“. Aus Respekt schrieb man Götter und Könige immer zuerst, auch wenn sie erst später gesprochen werden. Deshalb stand bei Tutanchamun das Amun ganz vorn!", "Warum steht der Gott vorn?", "Aus Respekt", "Weil er zuerst gesprochen wird"], en: ["Gods go first", "This shows Ra first and then <b>mi</b>, “like”. But you read it the other way round: mi Ra, “like Ra”. Out of respect, gods and kings were always written first, even if they are spoken later. That is why Amun came right at the front in Tutankhamun's name!", "Why does the god come first?", "Out of respect", "Because it is spoken first"] },
      { g: "𓅝 𓏏:𓏭 𓀭", de: ["Ein Gott mit zwei Pässen", "Griechen und Römer sahen in fremden Göttern ihre eigenen wieder. Thot, der kluge Gott der Schreiber, war für sie Hermes, also <b>Mercurius</b>. Amun war Zeus, also <b>Iuppiter</b>. Forscher nennen das interpretatio Graeca oder Romana.", "Wen sahen die Römer in Amun?", "Iuppiter", "Neptunus"], en: ["A god with two passports", "Greeks and Romans recognised their own gods in foreign ones. Thoth, the clever god of scribes, was Hermes to them, so <b>Mercurius</b>. Amun was Zeus, so <b>Iuppiter</b>. Researchers call this interpretatio Graeca or Romana.", "Whom did the Romans see in Amun?", "Iuppiter", "Neptunus"] }],
    auf: [
      { art: "lies", g: "𓊨:𓁹 𓀭", l: [["us", [0]], ["ir", [1]]], de: ["Osiris", "Usir ist der Herr der Unterwelt. Du kennst ihn aus Lektion 49."], en: ["Osiris", "Usir is the lord of the underworld. You know him from lesson 49."] },
      { art: "schreib", g: "𓇋 𓈖:𓊪 𓅱 𓃣", l: "inpu", de: "Anubis", en: "Anubis", la: "Anubis" },
      { art: "wahl", g: "𓊨 𓏏:𓆇 𓁐", de: ["Thron, Brot, Ei und Frau: Wer ist das?", "Isis", "Osiris", "Horus"], en: ["Throne, loaf, egg and woman: who is it?", "Isis", "Osiris", "Horus"] },
      { art: "wahl", g: "𓏌 𓏏:𓇯", de: ["n + t, und das Deutzeichen ist der Himmel. Welche Göttin ist das?", "Nut, die Himmelsgöttin", "Bastet, die Katzengöttin", "Hathor, die Göttin der Liebe"], en: ["n + t, and the determinative is the sky. Which goddess is it?", "Nut, goddess of the sky", "Bastet, the cat goddess", "Hathor, goddess of love"] },
      { art: "paar", p: [["𓇋 𓏠:𓈖", "Amun", "Iuppiter"], ["𓅝 𓏏:𓏭 𓀭", "Thot|Thoth", "Mercurius"], ["𓉡", "Hathor", "Venus"], ["𓎰 𓏏", "Bastet", "Diana"], ["𓊪:𓏏 𓎛 𓀭", "Ptah", "Vulcanus"], ["𓊨:𓁹 𓀭", "Osiris", "Bacchus"]] },
      { art: "lies", g: "𓇋 𓏠:𓈖 𓌸:𓂋 𓇋 𓇋", l: [["meri", [3, 4, 5, 6]], ["amun", [0, 1, 2]]], de: ["Geliebt von Amun", "Denk daran: Der Gott steht vorn, gelesen wird er zuletzt."], en: ["Beloved of Amun", "Remember: the god is written first but read last."] },
      { art: "lies", fund: 1, kart: 1, g: "𓇋 𓏠:𓈖:𓈘 𓇳:𓏤 𓄟 𓋴 𓇓", l: [["ra", [4, 5]], ["mes", [6]], ["su", [7, 8]], ["meri", [3]], ["amun", [0, 1, 2]]], wer: "RAMSES II.|RAMESSES II", tipp: ["Zwei Götter! Beginne mit Ra. „Geliebt von Amun“ kommt am Schluss.", "Two gods! Start with Ra. “Beloved of Amun” comes at the end."], de: ["Ra hat ihn geboren, geliebt von Amun", "Ramses der Große! Er regierte 66 Jahre lang. Der Kanal steht hier für „geliebt“. Seine Frau Nefertari hängt in deiner Galerie: Auf dem Bild führt Isis sie an der Hand."], en: ["Ra gave birth to him, beloved of Amun", "Ramesses the Great! He ruled for 66 years. The canal stands for “beloved” here. His wife Nefertari hangs in your gallery: in the picture Isis is leading her by the hand."] }] },

  { titel: ["Das Tor der Zahlen", "The Gate of Numbers"], z: ["n1", "n10", "n100", "n1000", "n10000", "n100000", "n1000000", "plural", "jahr"],
    lehre: [
      { g: "𓍢 𓎆*𓎆 𓏤", de: ["Zählen mit Seil und Finger", "Für jede Stelle gibt es ein eigenes Bild, und man malt es so oft, wie man es braucht. Das Größte steht vorn. Hier siehst du 100 + 10 + 10 + 1. Rückwärtsrechnen wie bei der römischen IV gibt es nicht.", "Welche Zahl steht oben?", "121", "1111"], en: ["Counting with rope and finger", "Every place has its own picture, and you draw it as often as you need it. The biggest comes first. Here you see 100 + 10 + 10 + 1. There is no counting backwards as in the Roman IV.", "Which number is shown above?", "121", "1111"] },
      { g: "𓊹 𓊹 𓊹", de: ["Ab drei sind es viele", "Für die Mehrzahl schrieb man das Zeichen früher einfach dreimal. Später reichten drei Striche: 𓏥. Gesprochen hängt man ein u an: netjer, <b>netjeru</b>. Für genau zwei gab es eine eigene Form, zum Beispiel <b>taui</b>, „die beiden Länder“.", "ka ist die Lebenskraft. Was ist die Mehrzahl?", "kau", "kaka"], en: ["Three or more is many", "To write a plural, scribes at first simply drew the sign three times. Later three strokes were enough: 𓏥. When speaking you add a u: netjer, <b>netjeru</b>. There was a special form for exactly two, for example <b>taui</b>, “the Two Lands”.", "ka is the life force. What is the plural?", "kau", "kaka"] }],
    auf: [
      { art: "wahl", g: zahl(134), de: ["Welche Zahl ist das?", "134", "431", "1034"], en: ["Which number is this?", "134", "431", "1034"] },
      { art: "bau", n: 1234 },
      { art: "wahl", g: "𓊹:𓏥", de: ["Was steht hier?", "Götter", "Ein Gott", "Drei Tempel"], en: ["What does this say?", "gods", "one god", "three temples"] },
      { art: "bau", n: 753, de: "So viele Jahre v. Chr. wurde der Sage nach Rom gegründet. In Ägypten standen die Pyramiden da schon seit etwa 1800 Jahren.", en: "According to legend, Rome was founded this many years BC. By then the pyramids in Egypt were already about 1,800 years old." },
      { art: "wahl", fund: 1, marke: "echtzahl", g: zahl(1422000), wer: "NARMER", de: ["Auf der Prunkkeule des Königs Narmer steht eine riesige Beute: So viele Ziegen! Wie viele sind es?", "1 422 000", "142 200", "4 122 000"], en: ["King Narmer's ceremonial macehead lists an enormous booty: this many goats! How many are there?", "1 422 000", "142 200", "4 122 000"], text: ["Die Keule ist rund 5000 Jahre alt und liegt in Oxford. Ob es wirklich so viele Ziegen waren? Vielleicht hat Narmer kräftig angegeben.", "The macehead is about 5,000 years old and is kept in Oxford. Were there really that many goats? Perhaps Narmer was showing off."] },
      { art: "lies", fund: 1, kart: 1, g: "𓇳:𓎟 𓆣:𓏥", l: [["neb", [1]], ["cheperu|kheperu", [2, 3]], ["ra", [0]]], wer: "NEB-CHEPERU-RA|NEB-KHEPERU-RA", tipp: ["Ein Korb, ein Käfer mit drei Strichen und ein Gott, der aus Respekt vorn steht.", "A basket, a beetle with three strokes, and a god who comes first out of respect."], de: ["Herr der Gestalten des Ra", "Das ist der Thronname von Tutanchamun. Jeder Pharao bekam zur Krönung einen neuen Namen. Auf seinen Schmuckstücken findest du immer wieder Sonne, Käfer, Striche und Korb. Jetzt weißt du: Das ist kein Muster, das ist sein Name!"], en: ["Lord of the forms of Ra", "This is Tutankhamun's throne name. Every pharaoh was given a new name when he was crowned. On his jewellery you see sun, beetle, strokes and basket again and again. Now you know: it isn't a pattern, it is his name!"] }] },

  { titel: ["Das Tor der Ewigkeit", "The Gate of Eternity"], z: ["biene", "di", "land", "cheru", "maa", "maat", "ewig", "heil", "brot", "bier"],
    lehre: [
      { g: "𓋹 𓍑 𓋴", de: ["Abkürzungen für Profis", "Die Römer meißelten S P Q R, die Ägypter schrieben <b>anch, udja, seneb</b>: „Leben, Heil, Gesundheit“. Vom letzten Wort blieb nur das s. Diese drei Zeichen stehen oft hinter dem König, so wie wir „Seine Majestät, er lebe hoch!“ sagen würden.", "Was sind die drei Zeichen?", "Eine Abkürzung für drei Wörter", "Der Name eines Königs"], en: ["Abbreviations for experts", "The Romans carved S P Q R, the Egyptians wrote <b>ankh, udja, seneb</b>: “life, prosperity, health”. Only the s is left of the last word. These three signs often follow the king, a bit like “long live the king!”", "What are the three signs?", "An abbreviation for three words", "The name of a king"] },
      { g: "𓇓 𓏏:𓊵 𓏙", de: ["Der Satz auf den Grabsteinen", "Auf unzähligen Grabsteinen beginnt der Text genau so: <b>hotep di nesu</b>, „Eine Gabe, die der König gibt“. Danach kommen ein Gott, Brot und Bier und der Name des Toten. Der König steht vorn, wieder aus Respekt. Wer die Worte vorlas, machte den Toten satt. So glaubte man.", "Wo findest du diesen Satz oft?", "Auf Grabsteinen", "Auf Spielbrettern"], en: ["The sentence on the gravestones", "On countless gravestones the text begins exactly like this: <b>hotep di nesu</b>, “An offering which the king gives”. Then come a god, bread and beer, and the name of the dead person. The king comes first, again out of respect. Reading the words aloud was believed to feed the dead.", "Where do you often find this sentence?", "On gravestones", "On board games"] }],
    auf: [
      { art: "lies", g: "𓇓 𓏏:𓊵 𓏙", l: [["hotep", [2]], ["di", [3]], ["nesu", [0, 1]]], de: ["Eine Gabe, die der König gibt", "Mit diesem Satz beginnen sehr viele ägyptische Grabsteine im Museum."], en: ["An offering which the king gives", "A great many Egyptian gravestones in museums start with this sentence."] },
      { art: "wahl", g: "𓇓 𓏏 𓆤 𓏏", de: ["Binse und Biene, Süden und Norden. Welcher Titel ist das?", "König von Ober- und Unterägypten", "Gärtner und Imker", "Priester der Isis"], en: ["Sedge and bee, south and north. Which title is this?", "King of Upper and Lower Egypt", "Gardener and beekeeper", "Priest of Isis"] },
      { art: "lies", g: "𓎟:𓇾:𓇾", l: [["neb", [0]], ["taui", [1, 2]]], de: ["Herr der beiden Länder", "Gemeint sind Ober- und Unterägypten. Zweimal Land ist genau zwei: taui."], en: ["Lord of the Two Lands", "That means Upper and Lower Egypt. Land twice is exactly two: taui."], la: "dominus duarum terrarum" },
      { art: "schreib", g: "𓏙 𓋹", l: "di anch|di ankh", de: "mit Leben beschenkt", en: "given life", la: "vita donatus" },
      { art: "wahl", g: "𓐙:𓊤", de: ["maa cheru: „wahr an …“?", "Stimme", "Haaren", "Schuhen"], en: ["maa kheru: “true of …”?", "voice", "hair", "shoes"] },
      { art: "wahl", g: "𓉐 𓋹", de: ["per anch. So hieß ein Ort, an dem Schreiber heilige Bücher abschrieben. Was heißt es?", "Haus des Lebens", "Haus der Sonne", "Herr des Hauses"], en: ["per ankh. This was a place where scribes copied sacred books. What does it mean?", "House of Life", "House of the Sun", "Lord of the House"] },
      { art: "lies", fund: 1, kart: 1, g: "𓊪:𓏏 𓍯 𓃭:𓐝 𓇋 𓇋 𓋴 𓋹 𓆖 𓊪:𓏏 𓎛 𓌸", l: [["ptolemaios|ptolemy", [0, 1, 2, 3, 4, 5, 6, 7]], ["anch|ankh", [8]], ["djet", [9]], ["meri", [13]], ["ptah", [10, 11, 12]]], wer: "PTOLEMAIOS|PTOLEMY", tipp: ["Den Anfang kennst du aus der ersten Kammer des Grabs! Und denk am Ende an den Respekt vor den Göttern.", "You know the start from the first chamber of the tomb! And at the end, remember the respect for the gods."], de: ["Ptolemaios, er lebe ewig, geliebt von Ptah", "Mit diesem langen Namen steht der König auf dem Stein von Rosetta. Im Grab hast du wie Champollion nur „Ptolemaios“ entziffert. Jetzt kannst du auch den Rest lesen. Champollion hätte gestaunt!"], en: ["Ptolemy, may he live for ever, beloved of Ptah", "This is the king's long name on the Rosetta Stone. In the tomb you deciphered only “Ptolemy”, like Champollion. Now you can read the rest as well. Champollion would have been amazed!"] }] }
];
const ROEM = ["I", "II", "III", "IV", "V", "VI"];
// Wörter und Formeln für Waage und Zeichenbuch (museum = steht oft auf echten Stücken)
const WORTE = [
  ["𓅭 𓇳", "Sohn des Ra", "Son of Ra", 1], ["𓇓 𓏏 𓆤 𓏏", "König von Ober- und Unterägypten", "King of Upper and Lower Egypt", 1], ["𓎟:𓇾:𓇾", "Herr der beiden Länder", "Lord of the Two Lands", 1], ["𓊹 𓄤", "Der gute Gott (der Pharao)", "The good god (the pharaoh)", 1],
  ["𓏙 𓋹", "mit Leben beschenkt", "given life", 1], ["𓋹 𓍑 𓋴", "Leben, Heil, Gesundheit", "life, prosperity, health", 1], ["𓋹 𓆖", "er lebe ewig", "may he live for ever", 1], ["𓇓 𓏏:𓊵 𓏙", "Eine Gabe, die der König gibt", "An offering which the king gives", 1], ["𓐙:𓊤", "wahr an Stimme (hat das Totengericht bestanden)", "true of voice (has passed the judgement)", 1],
  ["𓉐:𓏤", "Haus", "house"], ["𓉐:𓂋 𓂻", "hinausgehen", "to go out"], ["𓅨:𓂋", "groß", "great"], ["𓌢 𓈖:𓀀", "Bruder", "brother"], ["𓌢 𓈖:𓏏 𓁐", "Schwester", "sister"], ["𓂧:𓊪*𓏏 𓊛", "Schiff", "ship"], ["𓆎 𓅓:𓏏*𓊖", "Ägypten", "Egypt"], ["𓌸:𓂋 𓀁", "lieben", "to love"], ["𓊪*𓏏:𓇯", "Himmel", "sky"], ["𓅱 𓃀 𓈖:𓇳", "aufgehen (die Sonne)", "to rise (the sun)"], ["𓊹:𓏥", "Götter", "gods"], ["𓉐 𓋹", "Haus des Lebens", "House of Life"], ["𓇳 𓏇", "wie Ra", "like Ra"],
  ["𓊨:𓁹 𓀭", "Osiris", "Osiris"], ["𓊨 𓏏:𓆇 𓁐", "Isis", "Isis"], ["𓇋 𓈖:𓊪 𓅱 𓃣", "Anubis", "Anubis"], ["𓅝 𓏏:𓏭 𓀭", "Thot", "Thoth"], ["𓎰 𓏏", "Bastet", "Bastet"], ["𓊪:𓏏 𓎛 𓀭", "Ptah", "Ptah"]
].map(([g, de, en, museum]) => ({ g, de, en, museum }));
const T = {
  de: { titel: "Die Barke des Ra", unter: "Hieroglyphen für Fortgeschrittene", ufer: "Jeden Abend versinkt die Sonne im Westen. Dann steigt der Sonnengott Ra in seine Barke und fährt zwölf Stunden lang durch die dunkle Unterwelt, vorbei an der Riesenschlange Apophis. An jedem Tor steht ein Wächter. Vorbei darf nur, wer die richtigen Worte kennt. Heute Nacht braucht Ra eine Schreiberin oder einen Schreiber an Bord. Dich!", ein: "An Bord gehen", weiterfahrt: "Weiterfahren", grabtipp: "Die 26 Grundzeichen lernst du im versiegelten Grab in Klasse 6. Damit fällt dir diese Reise leichter.", zumgrab: "Zum Grab", tor: "Tor", waage: "Waage", haus: "Haus des Lebens", buch: "Zeichenbuch", karte: "Zur Karte",
    thot: "Thot erklärt", von: "von", weiter: "Weiter", los: "Leinen los!", nochmal: "Leider nein. Schau noch einmal genau hin!", nochthot: "Thot noch einmal fragen",
    fahr: "Lenke die Barke mit dem Finger und fange die leuchtenden Zeichen. Weiche Apophis aus!", noch: "Noch %", ruf: "Zeichen herbeirufen", apophis: "Apophis verschluckt das Licht!", waechter: "Das Zeichen erwacht nur, wenn du auf Latein antwortest.", falsch: "Das Zeichen versinkt wieder. Richtig ist:", zurueck: "Zurück an Bord", erwacht: "Ein Zeichen ist erwacht!", latein: "Latein", lesung: "Lesung",
    zwei: "Zwei Laute auf einmal", drei: "Drei Laute auf einmal", deut: "Stummes Deutzeichen", bild: "Ganzes Wort", zahl: "Zahl",
    halt: "Halt! Der Wächter lässt dich nur mit den richtigen Worten durch.", aufg: "Aufgabe", lies: "Lies laut: Tippe die Teile in der Reihenfolge an, in der man sie spricht.", wort: "Übersetze: Tippe die Wörter in der ägyptischen Reihenfolge an.", schreib: "Schreibe auf Ägyptisch:", paar: "Wen sahen Griechen und Römer in diesen Göttern? Verbinde die Paare.", bau: "Übersetze die römische Zahl ins Ägyptische.", loesch: "Neu", pruef: "Fertig", summe: "Du hast gelegt:", fund: "Echte Inschrift", satz: "Dein erster Satz", echtzahl: "Echte Zahl aus Ägypten", hilfe: "Zeichen vergessen? Tippe es an.", offen: "Das Tor öffnet sich!", weitertor: "Zum nächsten Tor", zurwaage: "Zur Waage der Maat", nochtor: "Aufgaben noch einmal spielen",
    waaged: "Im Saal der Wahrheit wird dein Herz gewogen. Es darf nicht schwerer sein als die Feder der Maat. Anubis bedient die Waage, Thot schreibt mit, und Ammit, halb Krokodil, halb Löwe und Nilpferd, hat schon Hunger. Zehn Fragen, höchstens zwei Fehler!", waagean: "Mein Herz auf die Waage legen", frage: "Frage", wasist: "Was bedeutet das?", wielies: "Wie liest man dieses Zeichen?", wieviel: "Welche Zahl ist das?", wahr: "Wahr an Stimme!", wahrd: "Dein Herz ist leicht wie eine Feder. Osiris nickt, Ammit geht hungrig schlafen, und über dem Horizont wird es hell. Du hast Ra sicher durch die Nacht gebracht!", schwer: "Dein Herz ist noch zu schwer …", schwerd: "Ammit leckt sich schon das Maul, aber Thot legt ein gutes Wort für dich ein. Übe ein wenig und versuch es noch einmal!", morgen: "Ins Haus des Lebens", wieder: "Noch einmal wiegen", richtig: "richtig",
    hausd: "Hier schrieben die Gelehrten Ägyptens. Du gehörst jetzt dazu! Wähle deinen Thronnamen und deine Schutzgottheit. Daraus entsteht deine eigene Königsinschrift.", ich: "Ich herrsche als", koenigin: "Königin", koenig: "König", dname: "Dein Name", thron: "Dein Thronname", gottwahl: "Geliebt von", bildsp: "Inschrift als Bild sichern", uebers: "Das steht auf deiner Stele", echt: "Diesen Thronnamen trug wirklich ein Pharao:", muenzen: "Münzen",
    buchd: "Alle Zeichen, die du unterwegs geweckt hast. Tippe sie an.", museum: "Im Museum erkennen", museumd: "Diese Formeln stehen auf sehr vielen echten Fundstücken. Oft schauen die Tiere nach rechts, dann liest du von rechts nach links.", woerter: "Wörter", grund: "Grundzeichen aus dem Grab", leer: "Noch schläft hier alles. Fahr los und fange dein erstes Zeichen!" },
  en: { titel: "The Boat of Ra", unter: "Hieroglyphs for advanced scribes", ufer: "Every evening the sun sinks in the west. Then the sun god Ra boards his boat and sails for twelve hours through the dark underworld, past the giant serpent Apophis. A guardian stands at every gate. Only those who know the right words may pass. Tonight Ra needs a scribe on board. You!", ein: "Go aboard", weiterfahrt: "Sail on", grabtipp: "You learn the 26 basic signs in the sealed tomb in year 6. They make this journey easier.", zumgrab: "To the tomb", tor: "Gate", waage: "Scales", haus: "House of Life", buch: "Book of signs", karte: "To the map",
    thot: "Thoth explains", von: "of", weiter: "Next", los: "Cast off!", nochmal: "Not quite. Take another close look!", nochthot: "Ask Thoth again",
    fahr: "Steer the boat with your finger and catch the glowing signs. Avoid Apophis!", noch: "% to go", ruf: "Call a sign", apophis: "Apophis is swallowing the light!", waechter: "The sign only wakes if you answer in Latin.", falsch: "The sign sinks again. The answer is:", zurueck: "Back on board", erwacht: "A sign has awoken!", latein: "Latin", lesung: "Reading",
    zwei: "Two sounds at once", drei: "Three sounds at once", deut: "Silent determinative", bild: "Whole word", zahl: "Number",
    halt: "Stop! The guardian only lets you pass if you know the right words.", aufg: "Task", lies: "Read aloud: tap the parts in the order in which they are spoken.", wort: "Translate: tap the words in the Egyptian order.", schreib: "Write in Egyptian:", paar: "Whom did the Greeks and Romans see in these gods? Match the pairs.", bau: "Translate the Roman numeral into Egyptian.", loesch: "Clear", pruef: "Done", summe: "You have laid out:", fund: "Real inscription", satz: "Your first sentence", echtzahl: "A real number from Egypt", hilfe: "Forgotten a sign? Tap it.", offen: "The gate is opening!", weitertor: "To the next gate", zurwaage: "To the scales of Maat", nochtor: "Play the tasks again",
    waaged: "In the hall of truth your heart is weighed. It must not be heavier than the feather of Maat. Anubis works the scales, Thoth takes notes, and Ammit, part crocodile, part lion and part hippo, is already hungry. Ten questions, two mistakes at most!", waagean: "Lay my heart on the scales", frage: "Question", wasist: "What does this mean?", wielies: "How do you read this sign?", wieviel: "Which number is this?", wahr: "True of voice!", wahrd: "Your heart is as light as a feather. Osiris nods, Ammit goes to bed hungry, and light appears on the horizon. You have brought Ra safely through the night!", schwer: "Your heart is still too heavy …", schwerd: "Ammit is already licking her lips, but Thoth puts in a good word for you. Practise a little and try again!", morgen: "Into the House of Life", wieder: "Weigh again", richtig: "correct",
    hausd: "This is where the scholars of Egypt wrote. You are one of them now! Choose your throne name and the god who protects you. They become your own royal inscription.", ich: "I rule as", koenigin: "Queen", koenig: "King", dname: "Your name", thron: "Your throne name", gottwahl: "Beloved of", bildsp: "Save the inscription as a picture", uebers: "This is what your stela says", echt: "A real pharaoh had this throne name:", muenzen: "coins",
    buchd: "All the signs you have woken on your journey. Tap them.", museum: "Spot them in a museum", museumd: "These formulas appear on a great many real objects. Often the animals look to the right, and then you read from right to left.", woerter: "Words", grund: "Basic signs from the tomb", leer: "Everything is still asleep here. Set sail and catch your first sign!" }
};
// Thronnamen: X-Y-Ra; echt = Pharao, der wirklich so hieß
const THRON = {
  a: { nfr: ["𓄤", "Nefer", "Schön ist", "Beautiful is"], mn: ["𓏠:𓈖", "Men", "Beständig ist", "Everlasting is"], nb: ["𓎟", "Neb", "", ""], hqa: ["𓋾", "Heqa", "", ""] },
  b: { ka: ["𓂓", "ka", "die Lebenskraft", "der Lebenskraft", "the life force"], chpr: ["𓆣", "cheper|kheper", "die Gestalt", "der Gestalt", "the form"], maat: ["𓁦", "maat", "die Wahrheit", "der Wahrheit", "the truth"] },
  echt: { "nfr-ka": "Pepi II.|Pepi II", "mn-chpr": "Thutmosis III.|Thutmose III", "nb-maat": "Amenophis III.|Amenhotep III", "mn-maat": "Sethos I.|Seti I", "hqa-maat": "Ramses IV.|Ramesses IV" }
};
const GOETTER = { isis: ["𓊨 𓏏:𓆇 𓁐", "Isis", "Isis"], thot: ["𓅝 𓏏:𓏭 𓀭", "Thot", "Thoth"], bastet: ["𓎰 𓏏", "Bastet", "Bastet"], hathor: ["𓉡", "Hathor", "Hathor"], horus: ["𓅃", "Horus", "Horus"], maat: ["𓁦", "Maat", "Maat"], amun: ["𓇋 𓏠:𓈖", "Amun", "Amun"] };

window.Barke = ({ stand, save, geh, hud, app, esc, mix, frage }) => {
  const lg = () => stand().lang, t = k => T[lg()][k], $ = s => app.querySelector(s), i2 = () => lg() === "de" ? 0 : 1;
  const zs = s => { const a = s.split("|"); return a[lg() === "en" ? a.length - 1 : 0]; };
  const G = () => { const S = stand(); return S.barke = Object.assign({ z: [], k: [] }, S.barke); };
  const klang = () => stand().toene !== false, ton = ok => { if (klang()) Musik.effekt(ok); };
  const frei = n => n === 0 || G().k.includes(n - 1), kann = id => G().z.includes(id), ruhig = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const alleTore = () => G().k.length === TORE.length, GRUND = window.Grab.zeichen;
  const kart = (inhalt, extra = "") => `<div class="kartusche ${extra}">${inhalt}</div>`;
  const naechste = () => alleTore() ? (G().waage ? "barke-haus" : "barke-waage") : "barke-" + (TORE.findIndex((_, i) => !G().k.includes(i)) + 1);
  const fortschritt = {}; // Tor → nächste Aufgabe, nur bis zum Neuladen

  function banner() {
    const g = stand().barke || { z: [] };
    return `<button class="stop grabtor bk-banner" id="barketor">${barkeSvg()}<span><b>${t("titel")}</b><small>${t("unter")} · ${g.z.length}/${Z.length}</small></span></button>`;
  }
  const barkeSvg = () => `<svg class="bk-boot" viewBox="0 0 200 120" aria-hidden="true"><circle cx="100" cy="42" r="26" fill="#ffd23f" class="bk-sonne"/><path d="M8 40 Q14 88 60 92 H140 Q186 88 192 40 Q196 26 184 30 Q180 72 138 78 H62 Q20 72 16 30 Q4 26 8 40Z" fill="#d99a2b" stroke="#5b3208" stroke-width="3"/><path d="M4 104 q16 -10 32 0 t32 0 t32 0 t32 0 t32 0 t32 0" fill="none" stroke="#43c6d8" stroke-width="4"/></svg>`;

  function rahmen(inhalt, aktiv) {
    const g = G(), punkt = (h, name, offen, an, ok) => `<button class="gnav ${an ? "an" : ""} ${ok ? "ok" : ""}" ${offen ? `data-geh="${h}"` : "disabled"}>${offen ? "" : "🔒 "}${name}</button>`;
    app.innerHTML = `<section class="grab bk"><nav class="grabnav"><button class="gnav" data-geh="">← ${t("karte")}</button>${punkt("barke-buch", t("buch"), true, aktiv === "buch")}${TORE.map((_, i) => punkt("barke-" + (i + 1), ROEM[i], frei(i), aktiv === i, g.k.includes(i))).join("")}${punkt("barke-waage", t("waage"), alleTore(), aktiv === "waage", g.waage)}${punkt("barke-haus", t("haus"), alleTore() && g.waage, aktiv === "haus")}</nav>${inhalt}</section>`;
    app.querySelectorAll("[data-geh]").forEach(b => b.onclick = () => geh(b.dataset.geh));
    const an = $(".gnav.an"), nav = $(".grabnav"); if (an) nav.scrollLeft = an.offsetLeft - (nav.clientWidth - an.offsetWidth) / 2;
    hud(); scrollTo(0, 0);
  }

  // ---- Ufer ----
  function ufer() {
    const g = G(), neuling = ((stand().grab || {}).z || []).length < GRUND.length;
    rahmen(`<div class="bk-ufer"><canvas aria-hidden="true"></canvas></div><h2>${t("titel")}</h2><p class="leise">${t("unter")}</p><p>${t("ufer")}</p>
      <div class="row"><button class="gold" id="ein">${t(g.z.length ? "weiterfahrt" : "ein")}</button></div>${neuling ? `<p class="leise">${t("grabtipp")}</p><button class="gnav" id="zumgrab">𓂀 ${t("zumgrab")}</button>`.replace("𓂀", '<span class="hg">𓂀</span>') : ""}`, "ufer");
    if (neuling) $("#zumgrab").onclick = () => geh("grab");
    $("#ein").onclick = () => geh(naechste());
    const c = $(".bk-ufer canvas"); buehne(c, (x, w, h, ms) => { welt(x, w, h, ms, { weg: ms * .00006, glut: .9 }); boot(x, w / 2 + Math.sin(ms / 1900) * w * .05, h * .8, Math.min(w, h * 1.7) * .3, 1, ms); });
  }

  // ---- Thot erklärt ----
  function lehre(n, i, fertig) {
    const L = TORE[n].lehre, s = L[i], x = s[lg()];
    $("#bkinhalt").innerHTML = `<div class="papyrus bk-lehre"><small><span class="hg">𓅝</span> ${t("thot")} · ${i + 1} ${t("von")} ${L.length}</small><h2>${x[0]}</h2><div class="beispiel">${schrift(s.g)}</div><p>${x[1].replace("𓏥", '<span class="hg">𓏥</span>')}</p>
      <p><b>${x[2]}</b></p><div class="gopts">${mix([[x[3], 1], [x[4], 0]]).map(([a, ok]) => `<button data-ok="${ok}">${a}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p></div>`;
    app.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
      const ok = b.dataset.ok === "1"; ton(ok);
      if (!ok) { b.disabled = true; b.classList.add("nein"); $(".gfb").textContent = t("nochmal"); return; }
      app.querySelectorAll("[data-ok]").forEach(y => y.disabled = true); b.classList.add("ja"); $(".gfb").textContent = "";
      const w = document.createElement("button"), letzte = i === L.length - 1; w.className = "gold"; w.textContent = t(letzte ? "los" : "weiter");
      w.onclick = () => letzte ? fertig() : lehre(n, i + 1, fertig);
      $(".gfb").append(w); w.focus({ preventScroll: true }); w.scrollIntoView({ block: "nearest", behavior: "smooth" });
    });
    scrollTo(0, 0);
  }

  // ---- Fenster und Zeichenkarten ----
  function fenster(inhalt) {
    app.querySelectorAll(".gfenster").forEach(x => x.remove());
    const d = document.createElement("div"); d.className = "gfenster"; d.innerHTML = `<div class="gbox" role="dialog" aria-modal="true">${inhalt}</div>`; $(".grab").append(d); return d;
  }
  const steckbrief = z => `<div class="riesig hg">${z.g}</div><h3>${esc(z[lg()])}</h3>${z.art ? `<p class="leise">${t(z.art)}</p>` : ""}${z.l ? `<p class="lautzeile">${t("lesung")}: <b>${esc(zs(z.l))}</b></p>` : ""}<p>${esc(lg() === "de" ? z.sde : z.sen)}</p><p class="leise">${t("latein")}: <i>${esc(z.la)}</i></p>`;
  function karteZeigen(z) { const d = fenster(`${steckbrief(z)}<button class="gold">${t("weiter")}</button>`); d.onclick = e => { if (e.target === d || e.target.className === "gold") d.remove(); }; d.querySelector(".gold").focus(); }
  const suche = g => Z.find(z => z.g === g) || GRUND.find(z => z.g === g);
  // Zeichen in einer Inschrift antippen zeigt seine Karte
  const antippbar = wo => wo.querySelectorAll(".bk-w text").forEach(x => { const z = suche(x.textContent); if (z) { x.classList.add("bk-tipp"); x.addEventListener("click", () => karteZeigen(z)); } });

  function waechter(id, zu) {
    const q = frage(), z = zvon(id), d = fenster(`<div class="bk-fang hg">${z.g}</div><p class="leise">${t("waechter")}</p><p>${esc(q.ask)}</p><p class="gross">${esc(q.big)}</p><div class="gopts">${q.opts.map((o, k) => `<button data-k="${k}">${esc(o)}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p>`);
    d.querySelectorAll("[data-k]").forEach(b => b.onclick = () => {
      const ok = +b.dataset.k === q.ok; ton(ok); q.merke(ok);
      if (ok) {
        const g = G(); if (!g.z.includes(id)) { g.z.push(id); stand().xp += 5; } save(); hud();
        d.querySelector(".gbox").innerHTML = `<p class="gfb">${t("erwacht")}</p>${steckbrief(z)}<p class="leise">🪙 +5</p><button class="gold">${t("weiter")}</button>`; d.querySelector(".gbox").classList.add("erwacht");
      } else {
        save(); d.querySelectorAll("[data-k]").forEach(y => { y.disabled = true; }); b.classList.add("nein"); d.querySelector(`[data-k="${q.ok}"]`).classList.add("ja");
        d.querySelector(".gfb").innerHTML = `${t("falsch")} <b>${esc(q.opts[q.ok])}</b><br><button class="gold">${t("zurueck")}</button>`;
      }
      const w = d.querySelector(".gold"); w.onclick = () => { d.remove(); zu(ok); }; w.focus();
    });
  }

  // ---- Zeichnen: Nacht, Fluss, Barke, Apophis ----
  function buehne(c, malen) {
    const x = c.getContext("2d"); let W = 0, H = 0;
    const lauf = ms => {
      if (!c.isConnected) return; const w = c.clientWidth, h = c.clientHeight, D = Math.min(2, devicePixelRatio || 1);
      if (w !== W || h !== H) { W = w; H = h; c.width = w * D; c.height = h * D; x.setTransform(D, 0, 0, D, 0, 0); }
      if (w && h) { x.clearRect(0, 0, w, h); if (malen(x, w, h, ms) === false) return; } requestAnimationFrame(lauf);
    }; requestAnimationFrame(lauf);
  }
  const STERNE = Array.from({ length: 90 }, () => [Math.random(), Math.random(), Math.random()]);
  const HOR = .34; // Horizont
  const ort = (w, h, x, z) => { const p = 1 / (1 + z * 9), y = h * HOR + h * (1 - HOR) * p * 1.02; return [w / 2 + x * w * .46 * (p * 1.05 + .02), y, p]; };
  function welt(x, w, h, ms, { weg = 0, glut = .5, tor = 0 }) {
    const H = h * HOR, v = x.createLinearGradient(0, 0, 0, H); v.addColorStop(0, "#050a24"); v.addColorStop(1, "#2a1c5a"); x.fillStyle = v; x.fillRect(0, 0, w, H + 1);
    STERNE.forEach(([a, b, s]) => { x.globalAlpha = .35 + .65 * Math.abs(Math.sin(ms / 900 * (s + .3) + s * 9)); x.fillStyle = "#ffe9a8"; const r = 1 + s * 1.6, X = a * w, Y = b * H * .9; x.beginPath(); for (let i = 0; i < 10; i++) { const q = i * Math.PI / 5 - Math.PI / 2, R = i % 2 ? r * .7 : r * 2; x.lineTo(X + Math.cos(q) * R, Y + Math.sin(q) * R); } x.fill(); }); x.globalAlpha = 1;
    // Berge am Ufer
    x.fillStyle = "#170f38"; x.beginPath(); x.moveTo(0, H); [[0, .5], [.1, .3], [.2, .62], [.31, .4], [.42, .9], [.58, .9], [.69, .45], [.8, .66], [.9, .32], [1, .55]].forEach(([a, b]) => x.lineTo(a * w, H * (.45 + b * .55))); x.lineTo(w, H); x.fill();
    const f = x.createLinearGradient(0, H, 0, h); f.addColorStop(0, "#1b2c6b"); f.addColorStop(.4, "#0f3f6b"); f.addColorStop(1, "#052338"); x.fillStyle = f; x.fillRect(0, H, w, h - H);
    // Lichtstraße der Sonne auf dem Wasser
    const l = x.createLinearGradient(0, H, 0, h); l.addColorStop(0, `rgba(255,200,90,${.5 * glut})`); l.addColorStop(1, "rgba(255,160,60,0)"); x.fillStyle = l; x.beginPath(); x.moveTo(w * .47, H); x.lineTo(w * .53, H); x.lineTo(w * .74, h); x.lineTo(w * .26, h); x.fill();
    // Wellen kommen näher
    for (let i = 0; i < 26; i++) { const z = ((i / 26 - weg) % 1 + 1) % 1, [, y, p] = ort(w, h, 0, z); x.strokeStyle = `rgba(120,215,235,${.05 + p * .35})`; x.lineWidth = 1 + p * 2.5; x.beginPath(); for (let k = 0; k <= 24; k++) { const X = k / 24 * w, Y = y + Math.sin(k * 1.3 + i * 2 + ms / 700) * p * 7; k ? x.lineTo(X, Y) : x.moveTo(X, Y); } x.stroke(); }
    // Ufer mit Papyrus
    for (const s of [-1, 1]) { x.fillStyle = "#0c0a24"; x.beginPath(); x.moveTo(w / 2 + s * w * .5, H); x.lineTo(...ort(w, h, s * 1.12, 1).slice(0, 2)); for (let z = 1; z >= 0; z -= .1) x.lineTo(...ort(w, h, s * 1.14, z).slice(0, 2)); x.lineTo(w / 2 + s * w, h); x.fill();
      for (let i = 0; i < 9; i++) { const z = ((i / 9 - weg) % 1 + 1) % 1, [X, Y, p] = ort(w, h, s * 1.16, z), g = h * .3 * p; x.strokeStyle = `rgba(60,150,120,${Math.min(1, .25 + p)})`; x.lineWidth = 1 + p * 3; for (let k = -1; k <= 1; k++) { const nx = X + k * g * .3 + Math.sin(ms / 1300 + i) * g * .05, ny = Y - g * (1 - Math.abs(k) * .15); x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X, Y - g * .6, nx, ny); x.stroke(); x.beginPath(); for (let j = -3; j <= 3; j++) { x.moveTo(nx, ny); x.lineTo(nx + j * g * .055, ny - g * .16 + Math.abs(j) * g * .03); } x.stroke(); } } }
    if (tor) pylon(x, w / 2, H + h * .012 + tor * h * .1, h * (.13 + tor * .24), ms);
  }
  function pylon(x, X, Y, g, ms) {
    const s = x.createRadialGradient(X, Y - g * .4, 0, X, Y - g * .4, g * 1.6); s.addColorStop(0, "rgba(255,190,80,.55)"); s.addColorStop(1, "rgba(255,150,40,0)"); x.fillStyle = s; x.fillRect(X - g * 2, Y - g * 2, g * 4, g * 2.4);
    x.fillStyle = "#ffcf62"; x.fillRect(X - g * .24, Y - g * .62, g * .48, g * .62);
    for (const k of [-1, 1]) { x.fillStyle = "#b9823c"; x.strokeStyle = "#4a2c10"; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X + k * g * .22, Y); x.lineTo(X + k * g * .27, Y - g); x.lineTo(X + k * g * .86, Y - g); x.lineTo(X + k * g * .98, Y); x.closePath(); x.fill(); x.stroke(); x.fillStyle = "#e0ad55"; x.fillRect(X + (k > 0 ? g * .23 : -g * .9), Y - g * 1.07, g * .67, g * .08);
      x.fillStyle = "#5a3412"; x.textAlign = "center"; x.textBaseline = "alphabetic"; x.font = `${g * .36}px Hieroglyphen`; x.fillText(k < 0 ? "𓋹" : "𓊽", X + k * g * .58, Y - g * .34); }
    x.fillStyle = "#d29a48"; x.fillRect(X - g * .3, Y - g * .74, g * .6, g * .13); x.fillStyle = "#ffdf6b"; x.beginPath(); x.arc(X, Y - g * .675, g * .05 + Math.sin(ms / 400) * g * .008, 0, 7); x.fill(); x.textAlign = "start";
  }
  function boot(x, X, Y, b, licht, ms) {
    x.save(); x.translate(X, Y + (ruhig() ? 0 : Math.sin(ms / 600) * b * .015)); x.rotate(ruhig() ? 0 : Math.sin(ms / 900) * .025);
    const r = b * (.14 + .07 * licht), g = x.createRadialGradient(0, -b * .3, 0, 0, -b * .3, b * (.5 + licht * .7)); g.addColorStop(0, `rgba(255,220,120,${.4 + licht * .5})`); g.addColorStop(.35, `rgba(255,150,50,${.15 + licht * .25})`); g.addColorStop(1, "rgba(255,120,30,0)"); x.fillStyle = g; x.beginPath(); x.arc(0, -b * .3, b * (.5 + licht * .7), 0, 7); x.fill();
    x.fillStyle = "#ffd84a"; x.beginPath(); x.arc(0, -b * .3, r, 0, 7); x.fill();
    x.lineWidth = Math.max(2, b * .018); x.strokeStyle = "#5b3208"; const v = x.createLinearGradient(0, -b * .3, 0, b * .1); v.addColorStop(0, "#ffd673"); v.addColorStop(1, "#a9671a"); x.fillStyle = v;
    x.beginPath(); x.moveTo(-b * .56, -b * .3); x.quadraticCurveTo(-b * .5, b * .06, -b * .2, b * .09); x.lineTo(b * .2, b * .09); x.quadraticCurveTo(b * .5, b * .06, b * .56, -b * .3); x.quadraticCurveTo(b * .6, -b * .42, b * .5, -b * .38); x.quadraticCurveTo(b * .46, -b * .06, b * .19, -b * .03); x.lineTo(-b * .19, -b * .03); x.quadraticCurveTo(-b * .46, -b * .06, -b * .5, -b * .38); x.quadraticCurveTo(-b * .6, -b * .42, -b * .56, -b * .3); x.fill(); x.stroke();
    x.fillStyle = "#1b1030"; x.textBaseline = "alphabetic"; x.textAlign = "center"; x.font = `${b * .2}px Hieroglyphen`; x.fillText("𓀭", 0, -b * .22); x.font = `${b * .1}px Hieroglyphen`; x.fillText("𓂀", b * .33, b * .015); x.textAlign = "start";
    x.strokeStyle = "rgba(150,230,245,.55)"; x.beginPath(); x.moveTo(-b * .5, b * .1); x.quadraticCurveTo(0, b * .17, b * .5, b * .1); x.stroke(); x.restore();
  }
  function schlange(x, X, Y, g, ms) {
    x.save(); x.lineCap = "round"; for (const [f, d] of [["#0a2410", 1.25], ["#2f8a3e", 1], ["#8fd45a", .3]]) { x.strokeStyle = f; x.lineWidth = g * .2 * d; for (let i = 0; i < 3; i++) { const a = X + (i - .6) * g * .62, H = g * (.42 + .07 * Math.sin(ms / 260 + i)); x.beginPath(); x.arc(a, Y, g * .22, Math.PI, 0); x.stroke(); if (!i) { x.beginPath(); x.moveTo(a - g * .4, Y); x.quadraticCurveTo(a - g * .62, Y - H, a - g * .36, Y - H * 1.35); x.stroke(); } } }
    const kx = X - g * .72, ky = Y - g * .62 + Math.sin(ms / 260) * g * .05; x.fillStyle = "#2f8a3e"; x.beginPath(); x.ellipse(kx, ky, g * .2, g * .13, -.2, 0, 7); x.fill(); x.fillStyle = "#ff4a2a"; x.beginPath(); x.arc(kx - g * .05, ky - g * .04, g * .035, 0, 7); x.fill(); x.strokeStyle = "#ff4a2a"; x.lineWidth = Math.max(1, g * .02); x.beginPath(); x.moveTo(kx - g * .18, ky + g * .03); x.lineTo(kx - g * .32, ky + g * .07); x.stroke(); x.restore();
  }

  // ---- Tor: Lehre → Fluss → Wächter ----
  function tor(n) {
    const K = TORE[n]; rahmen(`<h2>${t("tor")} ${ROEM[n]}: ${K.titel[i2()]}</h2><div id="bkinhalt"></div>`, n);
    const fehlt = K.z.filter(id => !kann(id)); let gang = 0;
    if (G().k.includes(n)) return offen(n, false);
    if (!fehlt.length) return aufgaben(n);
    fehlt.length === K.z.length && !gang ? lehre(n, 0, () => fluss(n)) : fluss(n);
  }
  function fluss(n) {
    const K = TORE[n], rest = () => K.z.filter(id => !kann(id));
    $("#bkinhalt").innerHTML = `<p>${t("fahr")}</p><div class="bk-fluss" tabindex="0" role="application" aria-label="${t("fahr")}"><canvas></canvas><div class="bk-info" id="bkinfo"></div><p class="meld" id="bkmeld" aria-live="polite"></p><button class="rat" id="bkruf">${t("ruf")}</button></div><div class="row"><button class="gnav" id="bkthot">${t("nochthot")}</button></div><div id="bkleiste"></div>`;
    $("#bkthot").onclick = () => lehre(n, 0, () => fluss(n));
    const feld = $(".bk-fluss"), c = feld.querySelector("canvas"), s = { x: 0, ziel: 0, weg: 0, licht: 0, dunkel: 0, halt: false, fertig: 0, taste: 0 };
    let dinge = [], naechstes = 600, alt = 0, schlangeDran = 2, warte = [];
    const info = () => { $("#bkinfo").innerHTML = `<b>${t("tor")} ${ROEM[n]}</b><span>${t("noch").replace("%", rest().length)}</span>`; $("#bkleiste").innerHTML = leiste(K.z.filter(kann).map(zvon)); leisteAn(); };
    const melde = s => { const m = $("#bkmeld"); m.textContent = s; m.classList.add("an"); setTimeout(() => m.classList.remove("an"), 1800); };
    const fange = id => {
      if (s.halt) return; s.halt = true; dinge = dinge.filter(d => d.id !== id);
      waechter(id, ok => { alt = 0; dinge.forEach(d => { if (d.z < .3) d.weg = 1; }); info(); feld.focus({ preventScroll: true });
        if (ok && !rest().length) { s.fertig = 1; $("#bkruf").hidden = true; } s.halt = false; });
    };
    const ziel = e => { const r = feld.getBoundingClientRect(); s.ziel = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) / .42)); };
    c.onpointerdown = e => { try { c.setPointerCapture(e.pointerId); } catch (_) {} ziel(e); }; c.onpointermove = ziel;
    feld.onkeydown = e => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { s.taste = k; e.preventDefault(); } }; feld.onkeyup = () => { s.taste = 0; };
    $("#bkruf").onclick = () => { const d = dinge.filter(d => d.id && !d.weg).sort((a, b) => a.z - b.z)[0]; fange(d ? d.id : rest()[0]); };
    const neu = () => {
      if (!warte.length) warte = mix(rest()); const da = dinge.filter(d => d.id).map(d => d.id), k = warte.findIndex(id => !kann(id) && !da.includes(id)); const px = () => Math.random() * 1.7 - .85, a = px();
      if (k >= 0) dinge.push({ id: warte.splice(k, 1)[0], x: a, z: 1 }); else warte = [];
      if (--schlangeDran <= 0) { schlangeDran = 2 + Math.floor(Math.random() * 2); dinge.push({ schlange: 1, x: a > 0 ? a - .9 : a + .9, z: 1 }); }
    };
    info(); feld.focus({ preventScroll: true });
    buehne(c, (x, w, h, ms) => {
      const dt = alt ? Math.min(50, ms - alt) : 16; alt = ms; const lauf = s.halt ? 0 : dt, da = 1 - rest().length / K.z.length;
      if (s.taste) s.ziel = Math.max(-1, Math.min(1, s.ziel + s.taste * dt * .0016)); s.x += (s.fertig ? -s.x : s.ziel - s.x) * Math.min(1, dt * .008);
      s.weg += lauf * .00016; s.licht += (da * .8 + .2 - s.dunkel * .9 - s.licht) * .04; s.dunkel = Math.max(0, s.dunkel - lauf / 2600);
      if (!s.fertig) { naechstes -= lauf; if (naechstes < 0) { neu(); naechstes = 1700; } } else s.fertig += lauf;
      welt(x, w, h, ms, { weg: s.weg * 1.6, glut: s.licht, tor: s.fertig ? Math.min(1, .7 + s.fertig / 2600) : .1 + da * .6 });
      const bz = .055, [bx, by] = ort(w, h, s.x, bz), bb = Math.min(w * .3, h * .42);
      dinge.sort((a, b) => b.z - a.z); let vorne = false;
      const bootmal = () => { boot(x, bx, by, bb, Math.max(.05, s.licht), ms); vorne = true; };
      for (const d of dinge) {
        d.z -= lauf * .00023; if (d.z < bz && !vorne) bootmal();
        const [X, Y, p] = ort(w, h, d.x, Math.max(-.02, d.z)), g = h * .26 * p; x.globalAlpha = d.weg ? .25 : Math.min(1, (1.02 - d.z) * 6);
        if (d.schlange) schlange(x, X, Y, g * 1.35, ms);
        else { const gl = x.createRadialGradient(X, Y - g * .5, 0, X, Y - g * .5, g * .8); gl.addColorStop(0, "rgba(255,235,150,.95)"); gl.addColorStop(.55, "rgba(255,170,60,.5)"); gl.addColorStop(1, "rgba(255,150,40,0)"); x.fillStyle = gl; x.beginPath(); x.arc(X, Y - g * .5, g * .8, 0, 7); x.fill();
          x.fillStyle = "#e86f9a"; for (let i = -2; i <= 2; i++) { x.beginPath(); x.ellipse(X + i * g * .15, Y - g * .02, g * .08, g * .2, i * .45, 0, 7); x.fill(); }
          const z = zvon(d.id).g, { B, z: teile } = gruppe(z), H = g * .72; x.fillStyle = "#3b1d05"; for (const o of teile) { x.font = `${o.f * H}px Hieroglyphen`; x.fillText(o.g, X - B * H / 2000 + o.x * H / 1000, Y - g * .88 + o.y * H / 1000); } }
        x.globalAlpha = 1;
        if (!s.halt && !s.fertig && !d.weg && d.z < bz + .03 && d.z > bz - .05) {
          const nah = Math.abs(d.x - s.x); if (d.id && nah < .3) { fange(d.id); } else if (d.schlange && nah < .26) { d.weg = 1; s.dunkel = 1; melde(t("apophis")); if (klang()) Musik.bruell(); }
        }
      }
      if (!vorne) bootmal(); dinge = dinge.filter(d => d.z > -.03);
      if (s.dunkel) { x.fillStyle = `rgba(0,0,8,${s.dunkel * .6})`; x.fillRect(0, 0, w, h); }
      if (s.fertig > 1900) { aufgaben(n); return false; }
    });
  }
  const leiste = L => L.length ? `<div class="leiste">${L.map(z => `<button class="hg" data-s="${z.g}" aria-label="${esc(z[lg()])}">${z.g}</button>`).join("")}</div>` : "";
  const leisteAn = () => app.querySelectorAll("[data-s]").forEach(b => b.onclick = () => karteZeigen(suche(b.dataset.s)));

  const torSvg = (auf, licht, von) => `<svg class="bk-tor ${auf ? "auf" : ""}" viewBox="0 0 640 230" aria-hidden="true"><defs><linearGradient id="bkm" x2="0" y2="1"><stop offset="0" stop-color="#fff3c0"/><stop offset="1" stop-color="#e98a1a"/></linearGradient><clipPath id="bkc"><rect x="262" y="78" width="116" height="152"/></clipPath></defs>
    <rect x="262" y="78" width="116" height="152" fill="url(#bkm)"/><g clip-path="url(#bkc)"><g class="bk-fl"><rect x="262" y="78" width="58" height="152" fill="#5c3a18" stroke="#2a1707" stroke-width="3"/><text class="hg" x="278" y="172" font-size="46" fill="#e6b45a">𓋹</text></g><g class="bk-fr"><rect x="320" y="78" width="58" height="152" fill="#5c3a18" stroke="#2a1707" stroke-width="3"/><text class="hg" x="336" y="172" font-size="46" fill="#e6b45a">𓋹</text></g></g>
    ${[0, 1].map(k => `<g transform="${k ? "translate(640 0) scale(-1 1)" : ""}"><path d="M60 230 L92 26 H252 L262 230Z" fill="#b9823c" stroke="#4a2c10" stroke-width="3"/><path d="M84 12 H260 L252 28 H92Z" fill="#e0ad55" stroke="#4a2c10" stroke-width="3"/><path d="M118 12 V-6 M150 12 V-6" stroke="#4a2c10" stroke-width="3"/></g>`).join("")}
    <path d="M250 58 H390 V80 H250Z" fill="#d29a48" stroke="#4a2c10" stroke-width="3"/><circle cx="320" cy="69" r="8" fill="#ffdf6b"/><path d="M312 69 C290 56 272 58 262 66 M328 69 C350 56 368 58 378 66" fill="none" stroke="#7a2c14" stroke-width="4"/>
    <g fill="#5a3412"><text class="hg" x="112" y="140" font-size="66">𓅃</text><text class="hg" x="194" y="140" font-size="66">𓌀</text><text class="hg" x="420" y="140" font-size="66">𓊽</text><text class="hg" x="462" y="140" font-size="66">𓂀</text></g>
    ${Array.from({ length: von }, (_, i) => { const X = 320 + (i - (von - 1) / 2) * 62; return `<g class="${i < licht ? "bk-an" : ""}"><path d="M${X - 9} 206 H${X + 9} L${X + 4} 226 H${X - 4}Z" fill="#8a5a22" stroke="#2a1707" stroke-width="2"/><path class="bk-flamme" d="M${X} 176 Q${X + 13} 194 ${X} 206 Q${X - 13} 194 ${X} 176Z"/></g>`; }).join("")}</svg>`;

  function aufgaben(n) {
    const A = TORE[n].auf; let i = fortschritt[n] || 0;
    const zeig = () => {
      const a = A[i]; $("#bkinhalt").innerHTML = `${torSvg(0, i, A.length)}${i ? "" : `<p class="leise">${t("halt")}</p>`}<div class="bk-auf ${a.fund ? "bk-fund" : ""}"><small>${a.fund ? "✦ " + t(a.marke || "fund") + " ✦" : `${t("aufg")} ${i + 1}/${A.length}`}</small><div id="bka"></div></div>`;
      ART[a.art](a, $("#bka"), (nach = "") => {
        ton(true); const box = $("#bka"), p = document.createElement("div"); p.className = "bk-nach"; p.innerHTML = `${nach}<button class="gold">${t("weiter")}</button>`; box.append(p);
        const l = [...app.querySelectorAll(".bk-tor .bk-flamme")][i]; if (l) l.parentNode.classList.add("bk-an");
        const w = p.querySelector(".gold"); w.onclick = () => { fortschritt[n] = ++i; if (i < A.length) { zeig(); $(".bk-auf").scrollIntoView({ block: "center" }); } else { fortschritt[n] = 0; const g = G(), neu = !g.k.includes(n); if (neu) { g.k.push(n); stand().xp += 50; save(); } rahmen(`<h2>${t("tor")} ${ROEM[n]}: ${TORE[n].titel[i2()]}</h2><div id="bkinhalt"></div>`, n); offen(n, neu); } };
        w.focus({ preventScroll: true }); p.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    };
    zeig();
  }
  const inschrift = a => `<div class="bk-ins">${a.kart ? kart(schrift(a.g)) : schrift(a.g)}</div>`;
  const wackel = b => { ton(false); b.classList.remove("wackeln"); void b.offsetWidth; b.classList.add("wackeln"); };
  const fundtext = a => { const x = a[lg()]; return `${a.wer ? `<p class="koenig">${zs(a.wer)}</p>` : ""}<p class="bk-ueb">„${x[0]}“</p>`.replace(/„(.*)“/, lg() === "de" ? "„$1“" : "“$1”") + (a.la ? `<p class="leise"><i>${a.la}</i></p>` : "") + `<p>${x[1]}</p>`; };
  const ART = {
    wahl(a, box, gut) {
      const [f, ...o] = a[lg()]; const opt = o.map((s, k) => [s, k === 0]);
      box.innerHTML = `${inschrift(a)}<p><b>${f}</b></p><div class="gopts bk-opts">${mix(opt).map(([s, ok]) => `<button data-ok="${ok ? 1 : 0}">${s[0] === "=" ? schrift(s.slice(1), "gross") : esc(s)}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p><p class="leise">${t("hilfe")}</p>`; antippbar(box.querySelector(".bk-ins"));
      box.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
        if (b.dataset.ok === "0") { ton(false); b.disabled = true; b.classList.add("nein"); box.querySelector(".gfb").textContent = t("nochmal"); return; }
        box.querySelectorAll("[data-ok]").forEach(y => { y.disabled = true; }); b.classList.add("ja"); box.querySelector(".gfb").textContent = ""; gut(`${a.wer ? `<p class="koenig">${zs(a.wer)}</p>` : ""}${a.text ? `<p>${a.text[i2()]}</p>` : ""}`);
      });
    },
    lies(a, box, gut) {
      let i = 0; const L = a.l.map(([l]) => zs(l)), falsch = a.falsch ? a.falsch.map(zs) : mix([...new Set(Z.filter(z => z.l && z.art !== "zahl").map(z => zs(z.l)))].filter(l => !L.some(m => m.includes(l) || l.includes(m)))).slice(0, 2);
      box.innerHTML = `${inschrift(a)}<p>${t(a.worte ? "wort" : "lies")}</p>${a.tipp ? `<p class="leise">${a.tipp[i2()]}</p>` : ""}<p class="bk-gesagt" aria-live="polite">${L.map(() => "<span>…</span>").join(" ")}</p><div class="steine">${mix([...L, ...falsch]).map(l => `<button data-l="${esc(l)}">${esc(l)}</button>`).join("")}</div><p class="leise">${t("hilfe")}</p>`; antippbar(box);
      box.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
        if (i >= L.length) return; if (b.dataset.l !== L[i]) return wackel(b);
        a.l[i][1].forEach(k => box.querySelector(`.bk-ins text[data-n="${k}"]`).classList.add("bk-hell")); const s = box.querySelectorAll(".bk-gesagt span")[i]; s.textContent = L[i]; s.className = "da"; b.disabled = true; if (klang()) Musik.klick();
        if (++i === L.length) { box.querySelectorAll(".bk-ins text").forEach(x => x.classList.add("bk-hell")); box.querySelector(".steine").remove(); gut(fundtext(a)); }
      });
    },
    schreib(a, box, gut) {
      const W = nurZeichen(a.g); let i = 0; const falsch = mix([...Z, ...GRUND].map(z => z.g).filter(g => !W.includes(g) && MASS[g])).slice(0, 4);
      box.innerHTML = `<p>${t("schreib")}</p><p class="bk-ueb">${a[lg()]}</p><p class="lautzeile"><b>${zs(a.l)}</b></p><div class="bk-ins bk-leer">${schrift(a.g)}</div><div class="leiste bk-tray">${mix([...W, ...falsch]).map(g => `<button class="hg" data-g="${g}" aria-label="${esc(suche(g)?.[lg()] || "?")}">${g}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p>`;
      const felder = box.querySelectorAll(".bk-ins text"); felder[0].classList.add("bk-dran");
      box.querySelectorAll("[data-g]").forEach(b => b.onclick = () => {
        if (i >= W.length) return; if (b.dataset.g !== W[i]) { wackel(b); const z = suche(b.dataset.g); if (z) box.querySelector(".gfb").textContent = `${z[lg()]}${z.l ? " = " + zs(z.l) : ""}`; return; }
        felder[i].classList.remove("bk-dran"); felder[i].classList.add("bk-hell"); b.disabled = true; if (klang()) Musik.klick(); box.querySelector(".gfb").textContent = "";
        if (++i < W.length) felder[i].classList.add("bk-dran"); else { box.querySelector(".bk-ins").classList.remove("bk-leer"); box.querySelector(".bk-tray").remove(); gut(a.la ? `<p class="leise">${t("latein")}: <i>${a.la}</i></p>` : ""); }
      });
    },
    paar(a, box, gut) {
      let an = null, k = 0; const P = a.p;
      box.innerHTML = `<p>${t("paar")}</p><div class="bk-paare"><div>${mix(P.map((p, i) => i)).map(i => `<button data-p="${i}">${schrift(P[i][0])}<small>${zs(P[i][1])}</small></button>`).join("")}</div><div>${mix(P.map((p, i) => i)).map(i => `<button data-r="${i}">${P[i][2]}</button>`).join("")}</div></div>`;
      const L = box.querySelectorAll("[data-p]"), R = box.querySelectorAll("[data-r]");
      L.forEach(b => b.onclick = () => { L.forEach(y => y.classList.remove("an")); b.classList.add("an"); an = b; });
      R.forEach(b => b.onclick = () => { if (!an) return wackel(b); if (an.dataset.p !== b.dataset.r) return wackel(b); for (const y of [an, b]) { y.disabled = true; y.classList.remove("an"); y.classList.add("ja"); y.style.order = k; } an = null; if (klang()) Musik.klick(); if (++k === P.length) gut(); });
    },
    bau(a, box, gut) {
      let teile = []; const summe = () => teile.reduce((s, w) => s + w, 0), mal = () => { teile.sort((x, y) => y - x); box.querySelector(".bk-ins").innerHTML = teile.length ? schrift(zahl(summe())) : "&nbsp;"; box.querySelector("#bks").textContent = summe().toLocaleString(lg() === "de" ? "de-DE" : "en-GB"); };
      const voll = w => teile.filter(x => x === w).length >= 9;
      box.innerHTML = `<p>${t("bau")}</p>${a.de ? `<p class="leise">${a[lg()]}</p>` : ""}<p class="koenig">${roem(a.n)}</p><div class="bk-ins"></div><p>${t("summe")} <b id="bks">0</b></p><div class="leiste bk-tray">${STELLEN.filter(([w]) => w <= 1000).map(([w, g]) => `<button class="hg" data-w="${w}" aria-label="${w}">${g}</button>`).join("")}</div><div class="row"><button class="gnav" id="bkl">${t("loesch")}</button> <button class="gold" id="bkp">${t("pruef")}</button></div><p class="gfb" aria-live="polite"></p>`; mal();
      box.querySelectorAll("[data-w]").forEach(b => b.onclick = () => { const w = +b.dataset.w; if (voll(w)) return wackel(b); teile.push(w); mal(); });
      box.querySelector("#bkl").onclick = () => { teile = []; mal(); };
      box.querySelector("#bkp").onclick = e => { if (summe() !== a.n) { wackel(e.target); box.querySelector(".gfb").textContent = `${roem(a.n)} = ${a.n}`; return; } box.querySelector(".bk-tray").remove(); box.querySelector(".row").remove(); box.querySelector(".gfb").textContent = ""; gut(); };
    }
  };
  function offen(n, neu) {
    const K = TORE[n], F = K.auf.filter(a => a.fund), letzte = n === TORE.length - 1;
    $("#bkinhalt").innerHTML = `${torSvg(1, K.auf.length, K.auf.length)}${neu ? `<p class="gfb">${t("offen")} 🪙 +50</p>` : ""}${F.map(a => `<div class="bk-auf bk-fund"><small>✦ ${t(a.marke || "fund")} ✦</small>${a.kart ? kart(schrift(a.g), "strahlt") : `<div class="bk-ins">${schrift(a.g)}</div>`}${a.art === "wahl" ? `<p class="koenig">${zs(a.wer)}</p><p class="bk-ueb">${a[lg()][1]}</p><p>${a.text[i2()]}</p>` : fundtext(a)}</div>`).join("")}
      <div class="row"><button class="gold" id="bkw">${t(letzte ? "zurwaage" : "weitertor")}</button></div><div class="row"><button class="gnav" id="bkt">${t("nochthot")}</button> <button class="gnav" id="bkn">${t("nochtor")}</button></div>${leiste(K.z.map(zvon))}`;
    if (neu && klang()) Musik.stein(); leisteAn(); antippbar($("#bkinhalt"));
    $("#bkw").onclick = () => geh(letzte ? "barke-waage" : "barke-" + (n + 2)); $("#bkn").onclick = () => { fortschritt[n] = 0; aufgaben(n); scrollTo(0, 0); }; $("#bkt").onclick = () => lehre(n, 0, () => tor(n));
  }

  // ---- Waage der Maat ----
  const waageSvg = w => { const r = w * Math.PI / 180, y = Math.sin(r) * 150, a = Math.cos(r) * 150; const schale = (X, Y, inhalt) => `<g class="bk-schale" transform="translate(${X} ${Y})"><path d="M0 0 L-42 78 M0 0 L42 78" stroke="#e6b45a" stroke-width="2"/><path d="M-50 78 H50 Q40 104 0 104 Q-40 104 -50 78Z" fill="#d99a2b" stroke="#5b3208" stroke-width="3"/>${inhalt}</g>`;
    return `<svg class="bk-waage" viewBox="0 0 640 330" aria-hidden="true"><path d="M320 40 V290 M270 296 H370" stroke="#d99a2b" stroke-width="12" stroke-linecap="round"/><text class="hg" x="284" y="38" font-size="60" fill="#ffd76a" transform="translate(0 6)">𓁦</text><path d="M${320 - a} ${70 + y} L${320 + a} ${70 - y}" stroke="#ffd76a" stroke-width="9" stroke-linecap="round"/>
    ${schale(320 - a, 70 + y, '<path d="M0 76 C-34 52 -24 26 -8 32 Q0 36 0 42 Q0 36 8 32 C24 26 34 52 0 76Z" fill="#c23b2e" stroke="#5a1210" stroke-width="2"/>')}${schale(320 + a, 70 - y, '<path d="M-4 78 C-16 40 -8 6 14 2 C22 22 18 54 2 78Z" fill="#f5f0dc" stroke="#7a6a3a" stroke-width="2"/><path d="M0 78 Q0 40 12 8" stroke="#7a6a3a" fill="none"/>')}
    <text class="hg" x="0" y="290" font-size="112" fill="#2c7f8f">𓃣</text>
    <g transform="translate(486 208)" class="bk-ammit ${w > 9 ? "nah" : ""}"><path d="M52 84 Q48 30 92 28 Q142 24 144 84 H128 V66 H112 V84Z" fill="#8b6a86"/><path d="M24 84 V46 Q30 22 62 26 Q78 40 70 84 H56 V64 H40 V84Z" fill="#d8a245"/><path d="M58 18 Q66 48 40 58 Q22 40 34 14Z" fill="#a8641c"/><path d="M-26 22 L30 8 Q52 8 50 28 Q40 42 22 36 L-24 34 Q-34 28 -26 22Z" fill="#4f9a4a" stroke="#1f4a22" stroke-width="2"/><path d="M-22 29 l6 -4 6 5 6 -5 6 5 6 -5 6 5 6 -4" fill="none" stroke="#fff" stroke-width="3"/><circle cx="28" cy="15" r="5" fill="#ffdf4a"/><circle cx="27" cy="15" r="2" fill="#111"/></g></svg>`; };
  function waageFragen() {
    const W = WORTE.map((w, i) => ({ ...w, i })), aus = [], drei = (r, alle) => mix([[r, 1], ...mix([...new Set(alle)].filter(x => x !== r)).slice(0, 3).map(x => [x, 0])]);
    const L = Z.filter(z => (z.art === "zwei" || z.art === "drei") && z.l);
    mix(W).slice(0, 6).forEach(w => aus.push({ f: t("wasist"), g: w.g, o: drei(w[lg()], W.map(y => y[lg()])) }));
    mix(L).slice(0, 2).forEach(z => aus.push({ f: t("wielies"), g: z.g, o: drei(zs(z.l), L.map(y => zs(y.l))) }));
    for (let i = 0; i < 2; i++) { const s = () => 1 + Math.floor(Math.random() * 4), a = s(), b = a % 4 + 1, c = s(), d = s(), n = i ? a * 1000 + b * 100 + c * 10 + d : a * 100 + b * 10 + c, x = i ? b * 1000 + a * 100 + c * 10 + d : b * 100 + a * 10 + c; aus.push({ f: t("wieviel"), g: zahl(n), o: mix([[String(n), 1], [String(x), 0], [String(n * 10), 0], [String(n + (i ? 1000 : 100)), 0]]) }); }
    return mix(aus);
  }
  function waage() {
    rahmen(`<h2>${t("waage")}</h2><div id="bkinhalt">${waageSvg(0)}<p>${t("waaged")}</p><div class="row"><button class="gold" id="bkw">${t("waagean")}</button></div></div>`, "waage");
    $("#bkw").onclick = () => {
      const F = waageFragen(); let i = 0, fehler = 0;
      const zeig = () => {
        const q = F[i]; $("#bkinhalt").innerHTML = `${waageSvg(Math.min(18, fehler * 5))}<div class="bk-auf"><small>${t("frage")} ${i + 1}/${F.length}</small><div class="bk-ins">${schrift(q.g)}</div><p><b>${q.f}</b></p><div class="gopts bk-opts">${q.o.map(([s, ok]) => `<button data-ok="${ok}">${esc(s)}</button>`).join("")}</div><p class="gfb" aria-live="polite"></p></div>`;
        app.querySelectorAll("[data-ok]").forEach(b => b.onclick = () => {
          const ok = b.dataset.ok === "1"; ton(ok); if (!ok) { fehler++; b.classList.add("nein"); } app.querySelectorAll("[data-ok]").forEach(y => { y.disabled = true; if (y.dataset.ok === "1") y.classList.add("ja"); });
          $(".bk-waage").outerHTML = waageSvg(Math.min(18, fehler * 5)); const w = document.createElement("button"); w.className = "gold"; w.textContent = t("weiter"); w.onclick = () => ++i < F.length ? zeig() : ende(); $(".gfb").append(w); w.focus({ preventScroll: true }); w.scrollIntoView({ block: "nearest", behavior: "smooth" });
        });
      };
      const ende = () => {
        const gut = fehler <= 2, g = G(), neu = gut && !g.waage; if (neu) { g.waage = 1; stand().xp += 100; save(); }
        if (gut) { rahmen(`<h2>${t("waage")}</h2><div id="bkinhalt"></div>`, "waage"); ton(true); }
        $("#bkinhalt").innerHTML = gut ? `<div class="bk-morgen"><div class="bk-strahlen"></div><div class="bk-ball"></div>${barkeSvg()}</div><p class="koenig">${t("wahr")}</p><div class="bk-ins">${schrift("𓐙:𓊤")}</div><p>${t("wahrd")}</p><p class="gfb">${F.length - fehler}/${F.length} ${t("richtig")}${neu ? " · 🪙 +100" : ""}</p><div class="row"><button class="gold" id="bkw">${t("morgen")}</button></div>`
          : `${waageSvg(18)}<h3>${t("schwer")}</h3><p>${t("schwerd")}</p><p class="gfb">${F.length - fehler}/${F.length} ${t("richtig")}</p><div class="row"><button class="gold" id="bkw">${t("wieder")}</button> <button class="gnav" id="bkb">${t("buch")}</button></div>`;
        $("#bkw").onclick = () => gut ? geh("barke-haus") : waage(); if (!gut) $("#bkb").onclick = () => geh("barke-buch"); scrollTo(0, 0);
      };
      zeig();
    };
  }

  // ---- Haus des Lebens: eigene Königsinschrift ----
  function haus() {
    const S = stand(), g = G(), w = Object.assign({ g: S.avatar?.g === "m" ? "m" : "w", a: "nfr", b: "ka", gott: "isis" }, g.wahl), name0 = g.name ?? S.grab?.name ?? (S.konto ? S.konto.anzeige || S.konto.name : "Scarlett");
    const radio = (feld, werte) => `<div class="bk-wahl" data-f="${feld}">${werte.map(([k, inhalt]) => `<button data-v="${k}" aria-pressed="${w[feld] === k}">${inhalt}</button>`).join("")}</div>`;
    rahmen(`<div class="goldraum"><h2>${t("haus")} <span class="bk-klein">${schrift("𓉐 𓋹")}</span></h2><p>${t("hausd")}</p>
      <div class="bk-form"><b>${t("ich")}</b>${radio("g", [["w", t("koenigin")], ["m", t("koenig")]])}<label>${t("dname")}<input id="bkname" maxlength="14" autocomplete="off" value="${esc(name0)}"></label>
      <b>${t("thron")}</b>${radio("a", Object.entries(THRON.a).map(([k, v]) => [k, schrift(v[0]) + `<small>${v[1]}</small>`]))}${radio("b", Object.entries(THRON.b).map(([k, v]) => [k, schrift(v[0]) + `<small>${zs(v[1])}</small>`]))}<b>${t("gottwahl")}</b>${radio("gott", Object.entries(GOETTER).map(([k, v]) => [k, schrift(v[0]) + `<small>${v[1 + i2()]}</small>`]))}</div>
      <canvas id="bkstele" width="1000" height="1250" role="img"></canvas><div id="bktext"></div><div class="row"><button class="gold" id="bkbild">${t("bildsp")}</button></div></div>`, "haus");
    const c = $("#bkstele"), x = c.getContext("2d");
    const werte = () => {
      const f = w.g === "w", A = THRON.a[w.a], B = THRON.b[w.b], roh = window.Grab.schreib($("#bkname").value).replace(/ /g, ""), de = lg() === "de";
      const an = (w.a === "nb" || w.a === "hqa") && f ? A[0] + ":𓏏" : A[0], tn = A[1] + ((w.a === "nb" || w.a === "hqa") && f ? "et" : "") + "-" + zs(B[1]) + "-Ra";
      const bed = w.a === "nb" ? (de ? `${f ? "Herrin" : "Herr"} ${B[3]} des Ra` : `${f ? "Lady" : "Lord"} of ${B[4]} of Ra`) : w.a === "hqa" ? (de ? `${f ? "Herrscherin" : "Herrscher"} ${B[3]} des Ra` : `Ruler of ${B[4]} of Ra`) : de ? `${A[2]} ${B[2]} des Ra` : `${A[3]} ${B[4]} of Ra`;
      return { f, thron: `𓇳 ${an} ${B[0]}`, tn, bed, name: [...roh].join(" "), roh, echt: (!f || w.a === "nfr" || w.a === "mn") && THRON.echt[w.a + "-" + w.b], gott: GOETTER[w.gott] };
    };
    const mitte = (s, Y, H, max = 860) => { let b = malWort(null, s, 0, 0, H); if (b > max) { H *= max / b; b = max; } malWort(x, s, 500 - b / 2, Y, H); return b; };
    const kartusche = (s, Y, H) => { let b = malWort(null, s, 0, 0, H); if (b > 640) { const n = H * 640 / b; Y += (H - n) / 2; H = n; b = 640; } const r = 88, m = Y + H / 2, l = 500 - b / 2 - 70, B = b + 140; x.lineWidth = 8; x.beginPath(); x.roundRect(l, m - r, B, 2 * r, r); x.moveTo(l + B + 12, m - r); x.lineTo(l + B + 12, m + r); x.stroke(); malWort(x, s, 500 - b / 2, Y, H); };
    function mal() {
      const v = werte(), W = 1000, H = 1250; x.shadowBlur = 0; x.clearRect(0, 0, W, H);
      const st = x.createLinearGradient(0, 0, W, H); st.addColorStop(0, "#0d2a52"); st.addColorStop(.5, "#123f6e"); st.addColorStop(1, "#081c38"); x.fillStyle = st; x.beginPath(); x.moveTo(20, H - 20); x.lineTo(20, 330); x.bezierCurveTo(20, -80, W - 20, -80, W - 20, 330); x.lineTo(W - 20, H - 20); x.closePath(); x.fill(); x.strokeStyle = "#e6b45a"; x.lineWidth = 12; x.stroke();
      x.fillStyle = "#ffd76a"; x.strokeStyle = "#ffd76a"; x.beginPath(); x.arc(500, 118, 42, 0, 7); x.fill();
      for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(500 + s * 48, 104 + i * 14); x.quadraticCurveTo(500 + s * (170 - i * 20), 92 + i * 22, 500 + s * (285 - i * 45), 150 + i * 18); x.lineWidth = 11 - i * 2; x.stroke(); }
      x.fillStyle = "#ffe9a8"; const linie = y => { x.fillStyle = "#e6b45a"; x.fillRect(70, y, 860, 4); x.fillStyle = "#ffe9a8"; };
      mitte("𓇓 𓏏 𓆤 𓏏", 215, 105); x.strokeStyle = "#ffd76a"; kartusche(v.thron, 375, 120); linie(550); mitte(v.f ? "𓅭 𓏏:𓇳" : "𓅭 𓇳", 580, 100); if (v.name) kartusche(v.name, 730, 105); linie(905);
      mitte(v.gott[0] + (v.f ? " 𓌸:𓂋 𓏏" : " 𓌸:𓂋 𓇋 𓇋"), 935, 110); mitte("𓏙 𓋹 𓆖", 1090, 110);
      const de = lg() === "de", n = $("#bkname").value.trim(); c.setAttribute("aria-label", t("uebers"));
      $("#bktext").innerHTML = `<h3>${t("uebers")}</h3><p class="bk-ueb">${de ? "König" + (v.f ? "in" : "") + " von Ober- und Unterägypten" : (v.f ? "Queen" : "King") + " of Upper and Lower Egypt"} <b>${v.tn}</b> (${v.bed}), ${de ? (v.f ? "Tochter" : "Sohn") + " des Ra" : (v.f ? "Daughter" : "Son") + " of Ra"} <b>${esc(n)}</b>, ${de ? "geliebt von" : "beloved of"} ${v.gott[1 + i2()]}, ${de ? "mit Leben beschenkt in Ewigkeit." : "given life for ever."}</p>${v.echt ? `<p class="leise">${t("echt")} ${zs(v.echt)}</p>` : ""}`;
    }
    app.querySelectorAll(".bk-wahl button").forEach(b => b.onclick = () => { const f = b.parentNode; w[f.dataset.f] = b.dataset.v; f.querySelectorAll("button").forEach(y => y.setAttribute("aria-pressed", y === b)); G().wahl = { ...w }; save(); mal(); });
    $("#bkname").oninput = mal; $("#bkname").onchange = e => { G().name = e.target.value; save(); };
    document.fonts.load("80px Hieroglyphen", "𓋹").catch(() => {}).then(() => { if (c.isConnected) mal(); });
    $("#bkbild").onclick = () => c.toBlob(async b => {
      const datei = new File([b], "koenigsinschrift.png", { type: "image/png" });
      if (matchMedia("(pointer:coarse)").matches && navigator.canShare?.({ files: [datei] })) { try { await navigator.share({ files: [datei] }); return; } catch (e) { if (e.name === "AbortError") return; } }
      const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = datei.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });
  }

  // ---- Zeichenbuch ----
  function buch() {
    const g = G(), wort = w => `<div class="bk-wort">${schrift(w.g)}<span>${esc(w[lg()])}</span></div>`, L = Z.filter(z => kann(z.id)), grund = GRUND.filter(z => ((stand().grab || {}).z || []).includes(z.id));
    const lesbar = w => nurZeichen(w.g).every(c => { const z = Z.find(y => y.g === c); return !z || kann(z.id); }), W = WORTE.filter(lesbar);
    rahmen(`<h2>${t("buch")} · ${L.length}/${Z.length}</h2><p>${t(L.length ? "buchd" : "leer")}</p>${TORE.map((K, i) => { const M = K.z.filter(kann).map(zvon); return M.length ? `<h3>${ROEM[i]} · ${K.titel[i2()]}</h3>${leiste(M)}` : ""; }).join("")}
      ${W.some(w => w.museum) ? `<h3>${t("museum")}</h3><p class="leise">${t("museumd")}</p><div class="bk-worte">${W.filter(w => w.museum).map(wort).join("")}</div>` : ""}${W.some(w => !w.museum) ? `<h3>${t("woerter")}</h3><div class="bk-worte">${W.filter(w => !w.museum).map(wort).join("")}</div>` : ""}${grund.length ? `<h3>${t("grund")}</h3>${leiste(grund)}` : ""}`, "buch");
    leisteAn(); antippbar(app);
  }

  return { banner, seite(h) {
    const n = +h.slice(6) - 1;
    if (h === "barke-buch") return buch();
    if (h === "barke-waage" && alleTore()) return waage();
    if (h === "barke-haus" && alleTore() && G().waage) return haus();
    if (TORE[n] && frei(n)) return tor(n);
    ufer();
  } };
};
window.Barke.alleZeichen = [...new Set(JSON.stringify([Z, TORE, WORTE, THRON, GOETTER]) + "𓂀𓌀𓇳𓀭𓏭𓏇𓍘")].filter(c => c.codePointAt(0) >= 0x13000 && c.codePointAt(0) < 0x14400).join("");
window.Barke.pruef = { Z, TORE, WORTE, nurZeichen, zahl, roem };
}
