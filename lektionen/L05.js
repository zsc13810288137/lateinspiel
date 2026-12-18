// Lektion 5 (prima N: "Jubel auf dem Forum")
Lateinspiel.lektion({
  nr: 5,
  ort: { de: "Jubel auf dem Forum", en: "Cheering at the Forum" },
  titel: { de: "Jubel auf dem Forum", en: "Cheering at the Forum" },
  grammatik: {
    de: "Alle Personen: <b>-o</b> ich, <b>-s</b> du, <b>-t</b> er/sie/es, <b>-mus</b> wir, <b>-tis</b> ihr, <b>-nt</b> sie. Bei esse: sum, es, est, sumus, estis, sunt. Der <b>Infinitiv</b> endet auf -re: pugnare debemus = wir müssen kämpfen; licet = es ist erlaubt.",
    en: "All persons: <b>-o</b> I, <b>-s</b> you, <b>-t</b> he/she/it, <b>-mus</b> we, <b>-tis</b> you (pl.), <b>-nt</b> they. For esse: sum, es, est, sumus, estis, sunt. The <b>infinitive</b> ends in -re: pugnare debemus = we must fight; licet = it is allowed."
  },
  gott: { name: "Mars", de: "Gott des Krieges und Vater von Romulus und Remus. Der Monat März ist nach ihm benannt. Bei den Griechen heißt er Ares.", en: "God of war and father of Romulus and Remus. The month of March is named after him. The Greeks call him Ares." },
  geschichte: {
    titel: { de: "Eine gute Nachricht", en: "Good news" },
    einleitung: { de: "Ganz Rom läuft zum Forum. Ein Bote ist angekommen. Atia ist schnell, Aulus nicht so sehr.", en: "All of Rome is running to the Forum. A messenger has arrived. Atia is fast, Aulus not so much." },
    glossar: { "aule": { de: "Aulus! (Anrede)", en: "Aulus! (calling him)" }, "atia": { de: "Atia (Name)", en: "Atia (name)" }, "aulus": { de: "Aulus (Name)", en: "Aulus (name)" }, "curre": { de: "lauf!", en: "run!" }, "defessus": { de: "müde", en: "tired" }, "in": { de: "in (wo?)", en: "in" }, "foro": { de: "auf dem Forum", en: "in the forum" }, "deos": { de: "die Götter (Akk.)", en: "the gods (acc.)" } },
    saetze: [
      { la: "Hodie turba undique ad forum contendit.", de: "Heute eilt die Menge von allen Seiten zum Forum.", en: "Today the crowd hurries to the forum from all sides." },
      { la: "Atia clamat: „Aule, cur dubitas? Curre!“", de: "Atia ruft: „Aulus, warum zögerst du? Lauf!“", en: "Atia shouts: “Aulus, why are you hesitating? Run!”" },
      { la: "Aulus: „Non dubito, sed defessus sum.“", de: "Aulus: „Ich zögere nicht, aber ich bin müde.“", en: "Aulus: “I'm not hesitating, I'm just tired.”" },
      { la: "In foro nuntius adest et victoriam nuntiat.", de: "Auf dem Forum ist ein Bote und meldet einen Sieg.", en: "In the forum a messenger is there and announces a victory." },
      { la: "Consul palam clamat: „Victores sumus! Non iam pugnamus!“", de: "Der Konsul ruft öffentlich: „Wir sind Sieger! Wir kämpfen nicht mehr!“", en: "The consul announces openly: “We are the winners! We fight no more!”" },
      { la: "Populus gaudet: „Nunc sine periculo vivimus!“", de: "Das Volk freut sich: „Jetzt leben wir ohne Gefahr!“", en: "The people rejoice: “Now we live without danger!”" },
      { la: "Atia: „Deos colere debemus.“", de: "Atia: „Wir müssen die Götter verehren.“", en: "Atia: “We must honour the gods.”" },
      { la: "Aulus ridet: „Et nunc consistere licet!“", de: "Aulus lacht: „Und jetzt darf man stehen bleiben!“", en: "Aulus laughs: “And now we're allowed to stop!”" }
    ]
  },
  vokabeln: [
    { la: "nuntius", de: "der Bote; die Nachricht", en: "messenger; news", art: "n", pl: "nuntii" },
    { la: "victoria", de: "der Sieg", en: "victory", art: "n", pl: "victoriae" },
    { la: "consul", de: "der Konsul", en: "consul", art: "n", pl: "consules" },
    { la: "iniuria", de: "das Unrecht, die Beleidigung", en: "injustice, insult", art: "n", pl: "iniuriae" },
    { la: "barbarus", de: "der Ausländer, der Barbar", en: "foreigner, barbarian", art: "n", pl: "barbari" },
    { la: "patria", de: "die Heimat", en: "homeland", art: "n", pl: "patriae" },
    { la: "deus", de: "der Gott", en: "god", art: "n", pl: "dei" },
    { la: "periculum", de: "die Gefahr", en: "danger", art: "n", pl: "pericula" },
    { la: "arma (Pl.)", de: "die Waffen", en: "weapons", art: "x" },
    { la: "consistere", de: "stehen bleiben", en: "to stop", art: "v", pr: ["consistit", "consistunt"] },
    { la: "dubitare", de: "zögern; zweifeln", en: "to hesitate; to doubt", art: "v", pr: ["dubitat", "dubitant"] },
    { la: "nuntiare", de: "melden", en: "to announce", art: "v", pr: ["nuntiat", "nuntiant"] },
    { la: "dolere", de: "Schmerz empfinden, bedauern", en: "to suffer, to grieve", art: "v", pr: ["dolet", "dolent"] },
    { la: "pugnare", de: "kämpfen", en: "to fight", art: "v", pr: ["pugnat", "pugnant"] },
    { la: "defendere", de: "verteidigen", en: "to defend", art: "v", pr: ["defendit", "defendunt"] },
    { la: "colere", de: "verehren; pflegen", en: "to worship; to care for", art: "v", pr: ["colit", "colunt"] },
    { la: "debere", de: "müssen; schulden", en: "must; to owe", art: "v", pr: ["debet", "debent"] },
    { la: "vivere", de: "leben", en: "to live", art: "v", pr: ["vivit", "vivunt"] },
    { la: "sum, es, est, sumus, estis, sunt", de: "ich bin, du bist, er ist, wir sind, ihr seid, sie sind", en: "I am, you are, he is, we are, you are, they are", art: "x" },
    { la: "licet", de: "es ist erlaubt", en: "it is allowed", art: "x" },
    { la: "sine (+ Abl.)", de: "ohne", en: "without", art: "x" },
    { la: "e / ex (+ Abl.)", de: "aus, von … her", en: "out of", art: "x" },
    { la: "quod", de: "weil; dass", en: "because", art: "x" },
    { la: "repente", de: "plötzlich", en: "suddenly", art: "x" },
    { la: "undique", de: "von allen Seiten", en: "from all sides", art: "x" },
    { la: "palam", de: "öffentlich", en: "openly", art: "x" }
  ],
  formen: [
    { frage: { de: "Wie heißt „ich bin“?", en: "How do you say “I am”?" }, la: "esse", ok: "sum", falsch: ["es", "est", "sumus"] },
    { frage: { de: "Wie heißt „ihr seid“?", en: "How do you say “you (pl.) are”?" }, la: "esse", ok: "estis", falsch: ["estes", "sunt", "sumus"] },
    { frage: { de: "Wie heißt „wir kämpfen“?", en: "How do you say “we fight”?" }, la: "pugnare", ok: "pugnamus", falsch: ["pugnatis", "pugnant", "pugno"] },
    { frage: { de: "Wie heißt „du zögerst“?", en: "How do you say “you hesitate”?" }, la: "dubitare", ok: "dubitas", falsch: ["dubitat", "dubito", "dubitatis"] },
    { frage: { de: "Wie heißt „ich laufe“?", en: "How do you say “I run”?" }, la: "currere", ok: "curro", falsch: ["currit", "curris", "currimus"] },
    { frage: { de: "Wie heißt „ihr bleibt stehen“?", en: "How do you say “you (pl.) stop”?" }, la: "consistere", ok: "consistitis", falsch: ["consistunt", "consistimus", "consistis"] },
    { frage: { de: "Welche Person ist das?", en: "Which person is this?" }, la: "defendimus", ok: "wir", falsch: ["ihr", "sie", "ich"] },
    { frage: { de: "Welche Person ist das?", en: "Which person is this?" }, la: "respondetis", ok: "ihr", falsch: ["wir", "du", "sie"] },
    { frage: { de: "Welche Person ist das?", en: "Which person is this?" }, la: "doles", ok: "du", falsch: ["er/sie/es", "ich", "ihr"] }
  ],
  saetze: [
    { la: "Ad forum curro.", de: ["Ich laufe zum Forum.", "Er läuft zum Forum.", "Wir laufen zum Forum.", "Ich laufe durch das Forum."], en: ["I run to the forum.", "He runs to the forum.", "We run to the forum.", "I run through the forum."] },
    { la: "Cur dubitas?", de: ["Warum zögerst du?", "Warum zögert ihr?", "Wo zögerst du?", "Warum zögere ich?"], en: ["Why are you hesitating?", "Why are you all hesitating?", "Where are you hesitating?", "Why am I hesitating?"] },
    { la: "Cur non consistitis?", de: ["Warum bleibt ihr nicht stehen?", "Warum bleiben sie nicht stehen?", "Warum bleibst du nicht stehen?", "Warum bleibt ihr stehen?"], en: ["Why don't you (all) stop?", "Why don't they stop?", "Why don't you stop?", "Why are you (all) stopping?"] },
    { la: "Nuntius victoriam nuntiat.", de: ["Der Bote meldet den Sieg.", "Der Sieg meldet den Boten.", "Die Boten melden den Sieg.", "Der Bote meldet die Gefahr."], en: ["The messenger announces the victory.", "The victory announces the messenger.", "The messengers announce the victory.", "The messenger announces the danger."] },
    { la: "Tandem victores sumus!", de: ["Endlich sind wir Sieger!", "Endlich seid ihr Sieger!", "Endlich sind sie Sieger!", "Endlich bin ich Sieger!"], en: ["At last we are the winners!", "At last you are the winners!", "At last they are the winners!", "At last I am the winner!"] },
    { la: "Deos colere debemus.", de: ["Wir müssen die Götter verehren.", "Die Götter müssen uns verehren.", "Ihr müsst die Götter verehren.", "Wir wollen die Götter verehren."], en: ["We must worship the gods.", "The gods must worship us.", "You must worship the gods.", "We want to worship the gods."] },
    { la: "Nunc sine periculo vivimus.", de: ["Jetzt leben wir ohne Gefahr.", "Jetzt leben wir in Gefahr.", "Jetzt lebt ihr ohne Gefahr.", "Jetzt kämpfen wir ohne Gefahr."], en: ["Now we live without danger.", "Now we live in danger.", "Now you live without danger.", "Now we fight without danger."] },
    { la: "Populus gaudet, quod non iam pugnat.", de: ["Das Volk freut sich, weil es nicht mehr kämpft.", "Das Volk freut sich, aber es kämpft nicht mehr.", "Das Volk kämpft, weil es sich nicht mehr freut.", "Das Volk freut sich, weil es noch kämpft."], en: ["The people are happy because they no longer fight.", "The people are happy but no longer fight.", "The people fight because they are no longer happy.", "The people are happy because they still fight."] },
    { la: "Licet victoria gaudere.", de: ["Man darf sich über den Sieg freuen.", "Man muss sich über den Sieg freuen.", "Man darf sich über die Gefahr freuen.", "Der Sieg darf sich freuen."], en: ["It is allowed to rejoice in the victory.", "One must rejoice in the victory.", "It is allowed to rejoice in the danger.", "The victory may rejoice."] }
  ]
});
