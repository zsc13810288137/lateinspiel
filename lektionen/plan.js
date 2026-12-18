// Der Kursplan: alle Stationen der Reise, in Reihenfolge.
// So kommt eine neue Lektion dazu:
//   1. Datei lektionen/L24.js anlegen (Vorlage: L01.js).
//   2. Hier eine Zeile ergänzen bzw. bei einer vorhandenen Zeile  datei: true  setzen.
// Felder: nr, de/en = Name der Station, szene = Hintergrund (siehe js/szenen.js), himmel = tag|abend|nacht|morgen,
//         jahr = Schuljahr (für die Überschriften auf der Karte), datei = true sobald lektionen/Lxx.js existiert.
window.KURS = {
  buch: "prima N",
  jahre: { 6: { de: "Klasse 6", en: "Year 6" }, 7: { de: "Klasse 7", en: "Year 7" }, 8: { de: "Klasse 8", en: "Year 8" } },
  // Bosskämpfe: Wiederholung nach je 4 Lektionen (erscheinen auf der Karte nach Lektion "bis")
  bosse: [
    { nr: 1, von: 1, bis: 4, de: "Minotaurus", en: "Minotaur", farbe: "#8a5a3a", hoerner: 1, augen: 2 },
    { nr: 2, von: 5, bis: 8, de: "Medusa", en: "Medusa", farbe: "#7fae7a", schlangen: 1, augen: 2 },
    { nr: 3, von: 9, bis: 12, de: "Zyklop", en: "Cyclops", farbe: "#7d8fa8", augen: 1 },
    { nr: 4, von: 13, bis: 16, de: "Hydra", en: "Hydra", farbe: "#3f7a5a", koepfe: 3, augen: 2 },
    { nr: 5, von: 17, bis: 20, de: "Kerberos", en: "Cerberus", farbe: "#3d3a44", koepfe: 3, ohren: 1, augen: 2 },
    { nr: 6, von: 21, bis: 24, de: "Chimära", en: "Chimera", farbe: "#d98b3a", maehne: 1, hoerner: 1, augen: 2 },
    { nr: 7, von: 25, bis: 28, de: "Sphinx", en: "Sphinx", farbe: "#d9b26a", nemes: 1, augen: 2 },
    { nr: 8, von: 29, bis: 30, de: "Skylla", en: "Scylla", farbe: "#8e5ab0", tentakel: 1, augen: 2 }
  ],
  // Wörter, die in allen Geschichten nachschlagbar sein sollen (Namen, häufige Formen)
  glossar: {
    "iuvenem": { de: "den jungen Mann (Akk.)", en: "the young man (acc.)" },
    "corpus": { de: "der Körper", en: "the body" },
    "epistulam": { de: "den Brief (Akk.)", en: "the letter (acc.)" },
    "locum": { de: "den Ort, den Platz (Akk.)", en: "the place (acc.)" },
    "hanc": { de: "diese (Akk. f.)", en: "this (acc. f.)" },
    "illorum": { de: "jener (Gen. Pl.)", en: "of those (gen. pl.)" },
    "volunt": { de: "sie wollen", en: "they want" },
    "unus": { de: "einer, ein einziger", en: "one" },
    "vocavit": { de: "er/sie rief", en: "he/she called" },
    "mox": { de: "bald", en: "soon" },
    "deorum": { de: "der Götter (Gen.)", en: "of the gods (gen.)" },
    "respondit": { de: "er/sie antwortete", en: "he/she answered" },
    "peto": { de: "ich erstrebe, ich ziehe nach", en: "I seek, I head for" },
    "deos": { de: "die Götter (Akk.)", en: "the gods (acc.)" },
    "romano": { de: "römisch (Dat./Abl.)", en: "Roman (dat./abl.)" },
    "miserunt": { de: "sie schickten", en: "they sent" },
    "misit": { de: "er/sie schickte", en: "he/she sent" },
    "puto": { de: "ich glaube, ich halte für", en: "I think" },
    "vidit": { de: "er/sie hat gesehen", en: "he/she saw" },
    "vidi": { de: "ich habe gesehen", en: "I saw" },
    "omnes": { de: "alle", en: "all, everyone" },
    "foro": { de: "auf dem Forum (Abl.)", en: "in the Forum (abl.)" },
    "abest": { de: "er/sie ist weg, fehlt", en: "he/she is away, missing" },
    "atrium": { de: "das Atrium (Halle des Hauses)", en: "the atrium (main hall)" },
    "fuit": { de: "er/sie/es war, ist gewesen", en: "he/she/it was" },
    "fuerunt": { de: "sie waren, sind gewesen", en: "they were" },
    "me": { de: "mich", en: "me" }, "mihi": { de: "mir", en: "to me" }, "te": { de: "dich", en: "you (acc.)" }, "tibi": { de: "dir", en: "to you" },
    "roma": { de: "Rom", en: "Rome" }, "romam": { de: "Rom (Akk.); nach Rom", en: "Rome (acc.); to Rome" }, "romae": { de: "Roms; in Rom", en: "of Rome; in Rome" },
    "romani": { de: "die Römer; römisch", en: "the Romans; Roman" }, "romanos": { de: "die Römer (Akk.)", en: "the Romans (acc.)" }, "romanas": { de: "römische (Akk. Pl. f.)", en: "Roman (acc. pl. f.)" }, "romanus": { de: "Römer; römisch", en: "Roman" },
    "romulus": { de: "Romulus (Gründer Roms)", en: "Romulus (founder of Rome)" }, "romulo": { de: "dem Romulus", en: "to Romulus" }, "remus": { de: "Remus (Bruder des Romulus)", en: "Remus (Romulus' brother)" }, "remo": { de: "dem Remus", en: "to Remus" },
    "scis": { de: "du weißt", en: "you know" }, "potuerunt": { de: "sie konnten", en: "they could" }, "potuit": { de: "er/sie konnte", en: "he/she could" },
    "in": { de: "in, an, auf (wo? mit Abl. / wohin? mit Akk.)", en: "in, on (abl.) / into (acc.)" }
  },
  stationen: [
    { nr: 1, jahr: 6, de: "Auf dem Weg zur Kurie", en: "On the way to the Senate", szene: "forum", himmel: "morgen", datei: true },
    { nr: 2, jahr: 6, de: "Sieg im Circus Maximus", en: "Victory at the Circus", szene: "circus", himmel: "tag", datei: true },
    { nr: 3, jahr: 6, de: "Aufregung in der Basilika", en: "Excitement in the basilica", szene: "forum", himmel: "tag", datei: true },
    { nr: 4, jahr: 6, de: "Streit in den Thermen", en: "Trouble at the baths", szene: "thermen", himmel: "tag", datei: true },
    { nr: 5, jahr: 6, de: "Jubel auf dem Forum", en: "Cheering at the Forum", szene: "forum", himmel: "abend", datei: true },
    { nr: 6, jahr: 6, de: "Vorbereitung eines großen Festes", en: "Preparing a big feast", szene: "haus", himmel: "tag", datei: true },
    { nr: 7, jahr: 6, de: "Eine Toga für Publius", en: "A toga for Publius", szene: "haus", himmel: "morgen", datei: true },
    { nr: 8, jahr: 6, de: "Das große Fest (I)", en: "The big feast (I)", szene: "haus", himmel: "abend", datei: true },
    { nr: 9, jahr: 6, de: "Das große Fest (II)", en: "The big feast (II)", szene: "haus", himmel: "nacht", datei: true },
    { nr: 10, jahr: 6, de: "Im Buchladen", en: "At the bookshop", szene: "stadt", himmel: "tag", datei: true },
    { nr: 11, jahr: 6, de: "Romulus und Remus", en: "Romulus and Remus", szene: "stadt", himmel: "abend", datei: true },
    { nr: 12, jahr: 6, de: "Das Maß ist voll", en: "Enough is enough", szene: "forum", himmel: "abend", datei: true },
    { nr: 13, jahr: 6, de: "Hannibal ante portas", en: "Hannibal at the gates", szene: "held", himmel: "abend", datei: true },
    { nr: 14, jahr: 6, de: "Scipio contra Hannibalem", en: "Scipio against Hannibal", szene: "held", himmel: "tag", datei: true },
    { nr: 15, jahr: 6, de: "Anschlag auf Cicero", en: "Plot against Cicero", szene: "forum", himmel: "nacht", datei: true },
    { nr: 16, jahr: 7, de: "Cäsar im Bann Kleopatras", en: "Caesar under Cleopatra's spell", szene: "meer", himmel: "abend", datei: true },
    { nr: 17, jahr: 7, de: "Aufregung im Haus des Senators", en: "Trouble at the senator's house", szene: "haus", himmel: "morgen", datei: true },
    { nr: 18, jahr: 7, de: "Den Entführern auf der Spur", en: "On the kidnappers' trail", szene: "stadt", himmel: "abend", datei: true },
    { nr: 19, jahr: 7, de: "Auf hoher See", en: "On the high seas", szene: "meer", himmel: "nacht", datei: true },
    { nr: 20, jahr: 7, de: "Ein glückliches Ende?", en: "A happy ending?", szene: "meer", himmel: "morgen", datei: true },
    { nr: 21, jahr: 7, de: "Äneas, Vater der Römer", en: "Aeneas, father of the Romans", szene: "pferd", himmel: "abend", datei: true },
    { nr: 22, jahr: 7, de: "Ein Götterspruch aus Delphi", en: "A message from Delphi", szene: "orakel", himmel: "morgen", datei: true },
    { nr: 23, jahr: 7, de: "Keine Angst vor Gespenstern", en: "Don't be afraid of ghosts", szene: "haus", himmel: "nacht", datei: true },
    { nr: 24, jahr: 7, de: "Ein Opfer für Mars", en: "A sacrifice for Mars", szene: "tempel", himmel: "morgen", datei: true },
    { nr: 25, jahr: 7, de: "Der Triumph des Paullus", en: "The triumph of Paullus", szene: "forum", himmel: "tag", datei: true },
    { nr: 26, jahr: 7, de: "Narziss und Echo", en: "Narcissus and Echo", szene: "orakel", himmel: "abend", datei: true },
    { nr: 27, jahr: 7, de: "Penelope vermisst Odysseus", en: "Penelope misses Odysseus", szene: "meer", himmel: "abend", datei: true },
    { nr: 28, jahr: 7, de: "Was steckt hinter den Naturgewalten?", en: "What lies behind the forces of nature?", szene: "tempel", himmel: "nacht", datei: true },
    { nr: 29, jahr: 7, de: "Gespräch über Epikur", en: "A talk about Epicurus", szene: "stadt", himmel: "tag", datei: true },
    { nr: 30, jahr: 7, de: "Die Tragödie der Antigone", en: "The tragedy of Antigone", szene: "stadt", himmel: "abend", datei: true }
  ]
};

// Sammelstelle für die Lektionsdateien
window.Lateinspiel = { daten: {}, lektion(l) { this.daten[l.nr] = l; } };
