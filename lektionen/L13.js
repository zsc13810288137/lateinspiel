// Lektion 13 (prima N: "Hannibal ante portas")
Lateinspiel.lektion({
  nr: 13,
  ort: { de: "Hannibal ante portas", en: "Hannibal at the gates" },
  titel: { de: "Hannibal ante portas", en: "Hannibal at the gates" },
  grammatik: {
    de: "Weitere Perfektformen: <b>s-Perfekt</b>: dic-o → di<b>x</b>i (= dic-s-i), duc-o → du<b>x</b>i, mane-o → man<b>s</b>i. <b>Dehnungsperfekt</b> (der Vokal wird lang): v<b>i</b>nco → v<b>ī</b>ci, c<b>a</b>pio → c<b>ē</b>pi, v<b>e</b>nio → v<b>ē</b>ni. <b>Personalpronomen</b>: ego – mihi – me (ich, mir, mich), tu – tibi – te, nos – nobis, vos – vobis. <b>Possessiv</b>: meus, tuus, noster, vester.",
    en: "More perfect forms: <b>s-perfect</b>: dic-o → di<b>x</b>i (= dic-s-i), duc-o → du<b>x</b>i, mane-o → man<b>s</b>i. <b>Lengthened perfect</b> (the vowel becomes long): v<b>i</b>nco → v<b>ī</b>ci, c<b>a</b>pio → c<b>ē</b>pi, v<b>e</b>nio → v<b>ē</b>ni. <b>Personal pronouns</b>: ego – mihi – me (I, to me, me), tu – tibi – te, nos – nobis, vos – vobis. <b>Possessives</b>: meus, tuus, noster, vester."
  },
  gott: { name: "Fortuna", de: "Göttin des Glücks und des Zufalls. Sie hält ein Steuerruder und ein Füllhorn. Ihr Rad kann jeden nach oben oder unten bringen.", en: "Goddess of luck and chance. She holds a ship's rudder and a horn of plenty. Her wheel can lift anyone up or bring them down." },
  geschichte: {
    titel: { de: "Elefanten in den Alpen", en: "Elephants in the Alps" },
    einleitung: { de: "Ein junger Soldat aus Hannibals Heer schreibt in sein Tagebuch. Er hat die Alpen überquert – mit Elefanten!", en: "A young soldier in Hannibal's army writes in his diary. He has crossed the Alps – with elephants!" },
    glossar: { "hannibal": { de: "Hannibal (Name)", en: "Hannibal (name)" }, "alpes": { de: "die Alpen (Akk.)", en: "the Alps (acc.)" }, "elephantos": { de: "die Elefanten (Akk.)", en: "the elephants (acc.)" }, "elephanti": { de: "die Elefanten", en: "the elephants" }, "nix": { de: "der Schnee", en: "snow" }, "frigus": { de: "die Kälte", en: "the cold" }, "italiam": { de: "Italien (Akk.)", en: "Italy (acc.)" }, "italia": { de: "Italien", en: "Italy" }, "romanos": { de: "die Römer (Akk.)", en: "the Romans (acc.)" }, "per": { de: "durch, über", en: "through, across" }, "in": { de: "in, nach", en: "into, to" }, "domum": { de: "nach Hause", en: "home" } },
    saetze: [
      { la: "Hannibal milites et elephantos per Alpes duxit.", de: "Hannibal führte Soldaten und Elefanten über die Alpen.", en: "Hannibal led soldiers and elephants across the Alps." },
      { la: "Magni labores fuerunt; nix et frigus nos terruerunt.", de: "Es waren große Mühen; Schnee und Kälte erschreckten uns.", en: "It was very hard work; the snow and the cold frightened us." },
      { la: "Multi comites mei in montibus manserunt.", de: "Viele meiner Kameraden sind in den Bergen geblieben.", en: "Many of my comrades stayed behind in the mountains." },
      { la: "Tandem in Italiam venimus.", de: "Endlich kamen wir nach Italien.", en: "At last we came into Italy." },
      { la: "Hannibal legiones Romanas vicit et multa oppida cepit.", de: "Hannibal besiegte die römischen Legionen und eroberte viele Städte.", en: "Hannibal defeated the Roman legions and captured many towns." },
      { la: "Dux nobis dixit: „Nunc Romani nos timent!“", de: "Der Anführer sagte uns: „Jetzt fürchten die Römer uns!“", en: "Our leader told us: “Now the Romans fear us!”" },
      { la: "Sed moenia Romae alta sunt.", de: "Aber die Mauern Roms sind hoch.", en: "But the walls of Rome are high." },
      { la: "Ego autem patriam meam et matrem videre cupio.", de: "Ich aber möchte meine Heimat und meine Mutter sehen.", en: "But I want to see my homeland and my mother." }
    ]
  },
  vokabeln: [
    { la: "miles (militis)", de: "der Soldat", en: "soldier", art: "n", pl: "milites" },
    { la: "legio (legionis)", de: "die Legion", en: "legion", art: "n", pl: "legiones" },
    { la: "labor (laboris)", de: "die Arbeit, die Mühe", en: "work, effort", art: "n", pl: "labores" },
    { la: "oppidum", de: "die Stadt (Kleinstadt)", en: "town", art: "n", pl: "oppida" },
    { la: "proelium", de: "die Schlacht, der Kampf", en: "battle", art: "n", pl: "proelia" },
    { la: "sententia", de: "die Meinung; der Satz", en: "opinion; sentence", art: "n", pl: "sententiae" },
    { la: "dux (ducis)", de: "der Anführer", en: "leader", art: "n", pl: "duces" },
    { la: "moenia (Pl.)", de: "die (Stadt-)Mauern", en: "city walls", art: "x" },
    { la: "vincere (vici)", de: "(be)siegen", en: "to conquer, to win", art: "v", pr: ["vincit", "vincunt"] },
    { la: "manere (mansi)", de: "bleiben, erwarten", en: "to stay", art: "v", pr: ["manet", "manent"] },
    { la: "amittere (amisi)", de: "verlieren", en: "to lose", art: "v", pr: ["amittit", "amittunt"] },
    { la: "consulere (consului)", de: "beraten; um Rat fragen", en: "to consult", art: "v", pr: ["consulit", "consulunt"] },
    { la: "habere (habui)", de: "haben, halten", en: "to have", art: "v", pr: ["habet", "habent"] },
    { la: "censere (censui)", de: "meinen, einschätzen", en: "to think, to assess", art: "v", pr: ["censet", "censent"] },
    { la: "aperire (aperui)", de: "öffnen, aufdecken", en: "to open", art: "v", pr: ["aperit", "aperiunt"] },
    { la: "restare", de: "übrig bleiben", en: "to remain", art: "v", pr: ["restat", "restant"] },
    { la: "duxit / dixit / cepit / venimus", de: "er führte / er sagte / er nahm / wir kamen", en: "he led / he said / he took / we came", art: "x" },
    { la: "mihi / tibi / nobis", de: "mir / dir / uns", en: "to me / to you / to us", art: "x" },
    { la: "me / te / nos", de: "mich / dich / uns", en: "me / you / us", art: "x" },
    { la: "meus, -a, -um", de: "mein", en: "my", art: "x" },
    { la: "tuus, -a, -um", de: "dein", en: "your", art: "x" },
    { la: "noster, nostra, nostrum", de: "unser", en: "our", art: "x" },
    { la: "altus, -a, -um", de: "hoch, tief", en: "high, deep", art: "x" },
    { la: "cunctus, -a, -um", de: "ganz; Pl.: alle", en: "whole; pl.: all", art: "x" },
    { la: "alius, alia, aliud", de: "ein anderer", en: "another", art: "x" },
    { la: "postquam", de: "nachdem", en: "after", art: "x" },
    { la: "non solum … sed etiam", de: "nicht nur … sondern auch", en: "not only … but also", art: "x" }
  ],
  formen: [
    { frage: { de: "Perfekt 3. Sg. von", en: "Perfect 3rd sg. of" }, la: "dicere", ok: "dixit", falsch: ["dicit", "dicavit", "dicuit"] },
    { frage: { de: "Perfekt 3. Sg. von", en: "Perfect 3rd sg. of" }, la: "vincere", ok: "vicit", falsch: ["vincit", "vinxit", "vincavit"] },
    { frage: { de: "Perfekt 3. Sg. von", en: "Perfect 3rd sg. of" }, la: "capere", ok: "cepit", falsch: ["capit", "capivit", "capsit"] },
    { frage: { de: "Perfekt 3. Pl. von", en: "Perfect 3rd pl. of" }, la: "manere", ok: "manserunt", falsch: ["manent", "manuerunt", "maneverunt"] },
    { frage: { de: "Perfekt 1. Pl. von", en: "Perfect 1st pl. of" }, la: "venire", ok: "venimus", falsch: ["venivimus", "veniebamus", "venitis"] },
    { frage: { de: "Was heißt", en: "What does this mean?" }, la: "mihi", ok: "mir", falsch: ["mich", "mein", "dir"] },
    { frage: { de: "Was heißt", en: "What does this mean?" }, la: "te", ok: "dich", falsch: ["dir", "du", "dein"] },
    { frage: { de: "Welche Form passt? patriam …", en: "Which form fits? patriam …" }, la: "meus, -a, -um", ok: "meam", falsch: ["meum", "mea", "meus"] },
    { frage: { de: "Welche Form passt? legiones …", en: "Which form fits? legiones …" }, la: "noster", ok: "nostras", falsch: ["nostros", "nostrae", "nostrum"] }
  ],
  saetze: [
    { la: "Hannibal legiones Romanas vicit.", de: ["Hannibal hat die römischen Legionen besiegt.", "Die römischen Legionen haben Hannibal besiegt.", "Hannibal besiegt die römischen Legionen.", "Hannibal hat die römische Legion besiegt."], en: ["Hannibal defeated the Roman legions.", "The Roman legions defeated Hannibal.", "Hannibal defeats the Roman legions.", "Hannibal defeated the Roman legion."] },
    { la: "Di boni, adeste mihi!", de: ["Gute Götter, helft mir!", "Gute Götter, ich helfe euch!", "Guter Gott, hilf mir!", "Gute Götter, verlasst mich!"], en: ["Good gods, help me!", "Good gods, I am helping you!", "Good god, help me!", "Good gods, leave me!"] },
    { la: "Tibi multi filii sunt.", de: ["Du hast viele Söhne.", "Ich habe viele Söhne.", "Dir gehören viele Töchter.", "Du hast einen Sohn."], en: ["You have many sons.", "I have many sons.", "You have many daughters.", "You have one son."] },
    { la: "Maritum tuum in urbe mansisse scimus.", de: ["Wir wissen, dass dein Mann in der Stadt geblieben ist.", "Wir wissen, dass mein Mann in der Stadt geblieben ist.", "Dein Mann weiß, dass wir in der Stadt geblieben sind.", "Wir wissen, dass dein Mann die Stadt verlassen hat."], en: ["We know that your husband stayed in the city.", "We know that my husband stayed in the city.", "Your husband knows that we stayed in the city.", "We know that your husband left the city."] },
    { la: "Senatores de sorte urbis consuluerunt.", de: ["Die Senatoren berieten über das Schicksal der Stadt.", "Die Senatoren fragten das Schicksal der Stadt.", "Der Senator beriet über das Schicksal der Stadt.", "Die Senatoren beraten über das Schicksal der Stadt."], en: ["The senators discussed the fate of the city.", "The senators asked the fate of the city.", "The senator discussed the fate of the city.", "The senators are discussing the fate of the city."] },
    { la: "Hannibal multa oppida cepit.", de: ["Hannibal hat viele Städte erobert.", "Hannibal erobert viele Städte.", "Hannibal hat viele Städte verloren.", "Viele Städte haben Hannibal gefangen."], en: ["Hannibal captured many towns.", "Hannibal captures many towns.", "Hannibal lost many towns.", "Many towns captured Hannibal."] },
    { la: "Aperite portas victori!", de: ["Öffnet dem Sieger die Tore!", "Öffne dem Sieger die Tore!", "Schließt die Tore vor dem Sieger!", "Der Sieger öffnet die Tore."], en: ["Open the gates to the victor!", "Open (you, one person) the gates to the victor!", "Close the gates against the victor!", "The victor opens the gates."] },
    { la: "Moenia Romae alta sunt.", de: ["Die Mauern Roms sind hoch.", "Die Mauern Roms sind niedrig.", "Die Mauer Roms ist hoch.", "Die Mauern Roms waren hoch."], en: ["The walls of Rome are high.", "The walls of Rome are low.", "Rome's wall is high.", "The walls of Rome were high."] }
  ]
});
