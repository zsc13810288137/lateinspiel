// Lektion 1 (prima N: "Auf dem Weg zur Kurie"). Vorlage für neue Lektionen.
// Pflicht: nr, titel, ort, grammatik, gott, vokabeln, saetze.
// vokabeln.art: v = Verb (pr = [3. Sg, 3. Pl]), n = Nomen (pl = Nominativ Plural), x = sonstiges.
// Optional: formen = eigene Fragen für die Formen-Schmiede: { frage:{de,en}, la, ok, falsch:[3] }.
// Optional: gott.bild = "eule" (sonst Medaillon mit Anfangsbuchstabe).
// saetze: Lösung steht immer an erster Stelle, danach 3 falsche Antworten.
Lateinspiel.lektion({
  nr: 1,
  plural: false,
  ort: { de: "Forum Romanum", en: "The Roman Forum" },
  titel: { de: "Auf dem Weg zur Kurie", en: "On the way to the Senate" },
  grammatik: {
    de: "Jeder Satz braucht ein <b>Subjekt</b> (wer?) und ein <b>Prädikat</b> (was tut er?). Verben in der 3. Person Singular enden auf <b>-t</b>: clama<b>t</b> = er/sie ruft. <b>est</b> = er/sie/es ist.",
    en: "Every sentence needs a <b>subject</b> (who?) and a <b>predicate</b> (what does it do?). Verbs in the 3rd person singular end in <b>-t</b>: clama<b>t</b> = he/she shouts. <b>est</b> = he/she/it is."
  },
  gott: { name: "Minerva", bild: "eule", de: "Göttin der Weisheit. Ihr Tier ist die Eule. Bei den Griechen heißt sie Athene.", en: "Goddess of wisdom. Her animal is the owl. The Greeks call her Athena." },
  geschichte: {
    titel: { de: "Wo ist der Senator?", en: "Where is the senator?" },
    einleitung: { de: "Früh am Morgen auf dem Forum. Ein Sklave sucht seinen Herrn, den Senator Marcus.", en: "Early morning at the Forum. A slave is looking for his master, Senator Marcus." },
    glossar: { "serve": { de: "Sklave! (Anrede)", en: "slave! (when calling him)" }, "in": { de: "in (hinein)", en: "into" }, "curiam": { de: "die Kurie (wohin?)", en: "the senate house (where to?)" }, "marcus": { de: "Marcus (Name)", en: "Marcus (name)" } },
    saetze: [
      { la: "Hic forum est.", de: "Hier ist das Forum.", en: "Here is the forum." },
      { la: "Turba stat et clamat.", de: "Die Menschenmenge steht da und ruft.", en: "The crowd stands and shouts." },
      { la: "Subito servus adest.", de: "Plötzlich ist ein Sklave da.", en: "Suddenly a slave is there." },
      { la: "Servus rogat: „Ubi Marcus senator est?“", de: "Der Sklave fragt: „Wo ist der Senator Marcus?“", en: "The slave asks: “Where is Senator Marcus?”" },
      { la: "Turba ridet: „Ibi est!“", de: "Die Menge lacht: „Dort ist er!“", en: "The crowd laughs: “He is over there!”" },
      { la: "Nam Marcus senator ibi stat et gaudet.", de: "Denn der Senator Marcus steht dort und freut sich.", en: "For Senator Marcus is standing there and is happy." },
      { la: "Tum senator clamat: „Salve, serve!“", de: "Dann ruft der Senator: „Sei gegrüßt, Sklave!“", en: "Then the senator shouts: “Hello, slave!”" },
      { la: "Servus ridet, tum senator in curiam properat.", de: "Der Sklave lacht, dann eilt der Senator in die Kurie.", en: "The slave laughs, then the senator hurries into the senate house." }
    ]
  },
  vokabeln: [
    { la: "senator", de: "der Senator", en: "senator", art: "n" },
    { la: "forum", de: "das Forum, der Marktplatz", en: "forum, market place", art: "n" },
    { la: "curia", de: "die Kurie (Rathaus)", en: "senate house", art: "n" },
    { la: "turba", de: "die Menschenmenge", en: "crowd", art: "n" },
    { la: "servus", de: "der Sklave", en: "slave", art: "n" },
    { la: "properare", de: "eilen", en: "to hurry", art: "v", pr: ["properat", "properant"] },
    { la: "stare", de: "stehen", en: "to stand", art: "v", pr: ["stat", "stant"] },
    { la: "clamare", de: "rufen, schreien", en: "to shout", art: "v", pr: ["clamat", "clamant"] },
    { la: "gaudere", de: "sich freuen", en: "to be happy", art: "v", pr: ["gaudet", "gaudent"] },
    { la: "rogare", de: "fragen, bitten", en: "to ask", art: "v", pr: ["rogat", "rogant"] },
    { la: "ridere", de: "lachen", en: "to laugh", art: "v", pr: ["ridet", "rident"] },
    { la: "esse (est)", de: "sein (er/sie/es ist)", en: "to be (he/she/it is)", art: "x" },
    { la: "adesse (adest)", de: "da sein (er/sie/es ist da)", en: "to be here", art: "x" },
    { la: "ubi?", de: "wo?", en: "where?", art: "x" },
    { la: "ibi", de: "dort", en: "there", art: "x" },
    { la: "hic", de: "hier", en: "here", art: "x" },
    { la: "nam", de: "denn", en: "for, because", art: "x" },
    { la: "subito", de: "plötzlich", en: "suddenly", art: "x" },
    { la: "tum", de: "da, dann, darauf", en: "then", art: "x" },
    { la: "et", de: "und, auch", en: "and", art: "x" },
    { la: "Ave! / Salve!", de: "Sei gegrüßt!", en: "Hello! Greetings!", art: "x" }
  ],
  formen: [
    { frage: { de: "Was ist hier das Prädikat?", en: "Which word is the predicate?" }, la: "Servus ridet.", ok: "ridet", falsch: ["Servus", "Servus ridet", "keins"] },
    { frage: { de: "Was ist hier das Subjekt?", en: "Which word is the subject?" }, la: "Turba clamat.", ok: "Turba", falsch: ["clamat", "Turba clamat", "keins"] },
    { frage: { de: "Was ist hier das Subjekt?", en: "Which word is the subject?" }, la: "Hic senator stat.", ok: "senator", falsch: ["Hic", "stat", "Hic stat"] }
  ],
  saetze: [
    { la: "Senator properat.", de: ["Der Senator eilt.", "Der Senator steht.", "Der Sklave eilt.", "Der Senator lacht."], en: ["The senator hurries.", "The senator stands.", "The slave hurries.", "The senator laughs."] },
    { la: "Hic turba stat.", de: ["Hier steht die Menschenmenge.", "Dort steht die Menschenmenge.", "Hier ruft die Menschenmenge.", "Hier steht der Senator."], en: ["The crowd is standing here.", "The crowd is standing there.", "The crowd is shouting here.", "The senator is standing here."] },
    { la: "Subito servus adest.", de: ["Plötzlich ist der Sklave da.", "Dann ist der Sklave da.", "Plötzlich lacht der Sklave.", "Plötzlich ist der Senator da."], en: ["Suddenly the slave is here.", "Then the slave is here.", "Suddenly the slave laughs.", "Suddenly the senator is here."] },
    { la: "Ubi curia est?", de: ["Wo ist die Kurie?", "Dort ist die Kurie.", "Wo ist das Forum?", "Warum ist die Kurie da?"], en: ["Where is the senate house?", "The senate house is there.", "Where is the forum?", "Why is the senate house here?"] },
    { la: "Ibi forum est.", de: ["Dort ist das Forum.", "Hier ist das Forum.", "Wo ist das Forum?", "Dort ist die Kurie."], en: ["The forum is there.", "The forum is here.", "Where is the forum?", "The senate house is there."] },
    { la: "Senator gaudet et ridet.", de: ["Der Senator freut sich und lacht.", "Der Senator ruft und lacht.", "Der Sklave freut sich und lacht.", "Der Senator freut sich, aber er lacht nicht."], en: ["The senator is happy and laughs.", "The senator shouts and laughs.", "The slave is happy and laughs.", "The senator is happy but does not laugh."] },
    { la: "Servus rogat, tum turba clamat.", de: ["Der Sklave fragt, dann ruft die Menge.", "Die Menge fragt, dann ruft der Sklave.", "Der Sklave ruft, dann fragt die Menge.", "Der Sklave fragt, denn die Menge ruft."], en: ["The slave asks, then the crowd shouts.", "The crowd asks, then the slave shouts.", "The slave shouts, then the crowd asks.", "The slave asks because the crowd shouts."] },
    { la: "Turba clamat: „Ave, senator!“", de: ["Die Menge ruft: „Sei gegrüßt, Senator!“", "Der Senator ruft: „Sei gegrüßt, Menge!“", "Die Menge fragt: „Wo ist der Senator?“", "Die Menge ruft: „Eile, Senator!“"], en: ["The crowd shouts: “Hello, senator!”", "The senator shouts: “Hello, crowd!”", "The crowd asks: “Where is the senator?”", "The crowd shouts: “Hurry, senator!”"] }
  ]
});
