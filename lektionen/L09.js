// Lektion 9 (prima N: "Das große Fest (II)")
Lateinspiel.lektion({
  nr: 9,
  ort: { de: "Das große Fest (II)", en: "The big feast (II)" },
  titel: { de: "Das große Fest (II)", en: "The big feast (II)" },
  grammatik: {
    de: "Der <b>Dativ</b> (wem?): domin<b>ae</b> / domin<b>is</b>, serv<b>o</b> / serv<b>is</b>, hospit<b>i</b> / hospit<b>ibus</b>. Er steht oft bei Verben wie <b>dare</b> (geben), <b>praebere</b> (reichen), <b>parere</b> (gehorchen), <b>placere</b> (gefallen): Servi domin<b>ae</b> parent = Die Sklaven gehorchen der Herrin.",
    en: "The <b>dative</b> (to whom? for whom?): domin<b>ae</b> / domin<b>is</b>, serv<b>o</b> / serv<b>is</b>, hospit<b>i</b> / hospit<b>ibus</b>. It is often used with verbs like <b>dare</b> (give), <b>praebere</b> (offer), <b>parere</b> (obey), <b>placere</b> (please): Servi domin<b>ae</b> parent = The slaves obey the mistress."
  },
  gott: { name: "Bacchus", de: "Gott des Weines und der Feste. Er trägt einen Kranz aus Weinlaub. Bei den Griechen heißt er Dionysos.", en: "God of wine and feasts. He wears a wreath of vine leaves. The Greeks call him Dionysus." },
  geschichte: {
    titel: { de: "Gäste aus Griechenland", en: "Guests from Greece" },
    einleitung: { de: "Das Festmahl im Haus des Senators ist in vollem Gang. Da klopft es an der Tür: Unerwarteter Besuch kommt von weit her.", en: "The banquet at the senator's house is in full swing. Then there is a knock at the door: unexpected visitors have come from far away." },
    glossar: { "aquilius": { de: "Aquilius (Name)", en: "Aquilius (name)" }, "fortunatus": { de: "Fortunatus (Name)", en: "Fortunatus (name)" }, "diodorus": { de: "Diodorus (Name)", en: "Diodorus (name)" }, "philippus": { de: "Philippus (Name)", en: "Philippus (name)" }, "philippo": { de: "dem Philippus", en: "to Philippus" }, "in": { de: "in", en: "in, into" }, "triclinium": { de: "das Speisezimmer", en: "the dining room" }, "triclinio": { de: "im Speisezimmer", en: "in the dining room" }, "piratae": { de: "die Piraten", en: "the pirates" }, "piratis": { de: "den Piraten (Dat./Abl.)", en: "(from) the pirates" }, "cibos": { de: "Speisen (Akk.)", en: "food (acc.)" }, "aquilio": { de: "dem Aquilius", en: "to Aquilius" }, "graecia": { de: "Griechenland", en: "Greece" }, "adsunt": { de: "sie sind da", en: "they are here" }, "mari": { de: "auf dem Meer", en: "at sea" }, "mare": { de: "das Meer", en: "the sea" }, "domine": { de: "Herr! (Anrede)", en: "master! (when addressing him)" }, "nobis": { de: "uns", en: "to us" } },
    saetze: [
      { la: "Hospites in triclinio sunt; servi hospitibus cibos praebent.", de: "Die Gäste sind im Speisezimmer; die Sklaven reichen den Gästen Speisen.", en: "The guests are in the dining room; the slaves offer food to the guests." },
      { la: "Convivium Aquilio senatori placet.", de: "Das Fest gefällt dem Senator Aquilius.", en: "Senator Aquilius likes the banquet." },
      { la: "Subito Fortunatus venit: „Domine, hospites e Graecia adsunt!“", de: "Plötzlich kommt Fortunatus: „Herr, Gäste aus Griechenland sind da!“", en: "Suddenly Fortunatus arrives: “Master, guests from Greece are here!”" },
      { la: "Diodorus amicus et Philippus puer triclinium intrant.", de: "Sein Freund Diodorus und der Junge Philippus betreten das Speisezimmer.", en: "His friend Diodorus and the boy Philippus enter the dining room." },
      { la: "Aquilius amicis aquam et vinum dat.", de: "Aquilius gibt den Freunden Wasser und Wein.", en: "Aquilius gives his friends water and wine." },
      { la: "Tum orat: „Narrate nobis de itinere!“", de: "Dann bittet er: „Erzählt uns von der Reise!“", en: "Then he asks: “Tell us about your journey!”" },
      { la: "Philippus narrat: „In mari piratae adsunt, sed nos e periculo fugimus.“", de: "Philippus erzählt: „Auf dem Meer sind Piraten, aber wir fliehen aus der Gefahr.“", en: "Philippus says: “There are pirates at sea, but we escape from the danger.”" },
      { la: "Hospites Philippo puero gratias agunt, quod bene narrat.", de: "Die Gäste danken dem Jungen Philippus, weil er gut erzählt.", en: "The guests thank the boy Philippus because he tells the story well." }
    ]
  },
  vokabeln: [
    { la: "hospes (hospitis)", de: "der Gast, der Gastgeber", en: "guest, host", art: "n", pl: "hospites" },
    { la: "dominus", de: "der Herr", en: "master, lord", art: "n", pl: "domini" },
    { la: "signum", de: "das Zeichen, das Merkmal", en: "sign, signal", art: "n", pl: "signa" },
    { la: "aqua", de: "das Wasser", en: "water", art: "n", pl: "aquae" },
    { la: "cibus", de: "die Speise, das Futter", en: "food", art: "n", pl: "cibi" },
    { la: "oratio (orationis)", de: "die Rede", en: "speech", art: "n", pl: "orationes" },
    { la: "munus (muneris)", de: "das Geschenk; die Aufgabe", en: "gift; duty", art: "n", pl: "munera" },
    { la: "mos (moris)", de: "die Sitte, der Brauch", en: "custom", art: "n", pl: "mores" },
    { la: "iter (itineris)", de: "der Weg, die Reise", en: "journey, route", art: "x" },
    { la: "convenire", de: "zusammenkommen; besuchen", en: "to meet, to come together", art: "v", pr: ["convenit", "conveniunt"] },
    { la: "considere", de: "sich setzen", en: "to sit down", art: "v", pr: ["considit", "considunt"] },
    { la: "parere", de: "gehorchen", en: "to obey", art: "v", pr: ["paret", "parent"] },
    { la: "praebere", de: "geben, hinhalten", en: "to offer, to provide", art: "v", pr: ["praebet", "praebent"] },
    { la: "narrare", de: "erzählen", en: "to tell", art: "v", pr: ["narrat", "narrant"] },
    { la: "fugere", de: "fliehen, meiden", en: "to flee", art: "v", pr: ["fugit", "fugiunt"] },
    { la: "interesse", de: "dabei sein, teilnehmen", en: "to take part", art: "x" },
    { la: "gratias agere", de: "danken", en: "to thank", art: "x" },
    { la: "orationem habere", de: "eine Rede halten", en: "to give a speech", art: "x" },
    { la: "nos", de: "wir; uns", en: "we; us", art: "x" },
    { la: "vobis", de: "euch", en: "(to) you (pl.)", art: "x" },
    { la: "post (+ Akk.)", de: "hinter, nach", en: "after, behind", art: "x" },
    { la: "postea", de: "später, nachher", en: "afterwards", art: "x" },
    { la: "quoque", de: "auch (nachgestellt)", en: "also, too", art: "x" },
    { la: "atque", de: "und, und auch", en: "and (also)", art: "x" }
  ],
  formen: [
    { frage: { de: "Dativ Singular von", en: "Dative singular of" }, la: "domina", ok: "dominae", falsch: ["dominam", "dominā", "dominis"] },
    { frage: { de: "Dativ Plural von", en: "Dative plural of" }, la: "servus", ok: "servis", falsch: ["servo", "servos", "servorum"] },
    { frage: { de: "Dativ Singular von", en: "Dative singular of" }, la: "hospes", ok: "hospiti", falsch: ["hospite", "hospitem", "hospitis"] },
    { frage: { de: "Dativ Plural von", en: "Dative plural of" }, la: "hospes", ok: "hospitibus", falsch: ["hospites", "hospitum", "hospitis"] },
    { frage: { de: "Dativ Singular von", en: "Dative singular of" }, la: "amicus", ok: "amico", falsch: ["amici", "amicum", "amicis"] },
    { frage: { de: "Welcher Fall? Servi dominae parent.", en: "Which case? Servi dominae parent." }, la: "dominae", ok: "Dativ Singular", falsch: ["Genitiv Singular", "Nominativ Plural", "Akkusativ Singular"] },
    { frage: { de: "Wem gibt er das Geschenk? Senator puero donum dat.", en: "Who gets the gift? Senator puero donum dat." }, la: "puero", ok: "dem Jungen", falsch: ["des Jungen", "den Jungen", "der Junge"] }
  ],
  saetze: [
    { la: "Domina servis signum dat.", de: ["Die Herrin gibt den Sklaven ein Zeichen.", "Die Sklaven geben der Herrin ein Zeichen.", "Die Herrin gibt dem Sklaven ein Zeichen.", "Die Herrin gibt den Sklaven ein Geschenk."], en: ["The mistress gives the slaves a signal.", "The slaves give the mistress a signal.", "The mistress gives the slave a signal.", "The mistress gives the slaves a gift."] },
    { la: "Servi dominae parent.", de: ["Die Sklaven gehorchen der Herrin.", "Die Herrin gehorcht den Sklaven.", "Die Sklaven bereiten der Herrin etwas vor.", "Der Sklave gehorcht der Herrin."], en: ["The slaves obey the mistress.", "The mistress obeys the slaves.", "The slaves prepare something for the mistress.", "The slave obeys the mistress."] },
    { la: "Servae hospitibus cibos praebent.", de: ["Die Sklavinnen reichen den Gästen Speisen.", "Die Gäste reichen den Sklavinnen Speisen.", "Die Sklavin reicht dem Gast eine Speise.", "Die Sklavinnen nehmen den Gästen die Speisen weg."], en: ["The slave women offer the guests food.", "The guests offer the slave women food.", "The slave woman offers the guest some food.", "The slave women take the food away from the guests."] },
    { la: "Convivium senatori placet.", de: ["Das Fest gefällt dem Senator.", "Der Senator gefällt dem Fest.", "Das Fest gefällt den Senatoren.", "Das Fest gefällt dem Senator nicht."], en: ["The senator likes the banquet.", "The banquet likes the senator.", "The senators like the banquet.", "The senator does not like the banquet."] },
    { la: "Post cenam pater orationem habet.", de: ["Nach dem Essen hält der Vater eine Rede.", "Vor dem Essen hält der Vater eine Rede.", "Nach dem Essen hört der Vater eine Rede.", "Nach dem Essen hält der Sohn eine Rede."], en: ["After dinner the father gives a speech.", "Before dinner the father gives a speech.", "After dinner the father hears a speech.", "After dinner the son gives a speech."] },
    { la: "Vobis gratias ago.", de: ["Ich danke euch.", "Wir danken euch.", "Ihr dankt uns.", "Ich danke dir."], en: ["I thank you all.", "We thank you.", "You thank us.", "I thank you (one person)."] },
    { la: "Laribus munera dare debemus.", de: ["Wir müssen den Hausgöttern Geschenke geben.", "Die Hausgötter müssen uns Geschenke geben.", "Wir wollen den Hausgöttern Geschenke geben.", "Ihr müsst den Hausgöttern Geschenke geben."], en: ["We must give gifts to the household gods.", "The household gods must give us gifts.", "We want to give gifts to the household gods.", "You must give gifts to the household gods."] },
    { la: "Diodorus quoque e Graecia venit.", de: ["Auch Diodorus kommt aus Griechenland.", "Diodorus kommt nach Griechenland.", "Nur Diodorus kommt aus Griechenland.", "Diodorus kommt nicht aus Griechenland."], en: ["Diodorus also comes from Greece.", "Diodorus comes to Greece.", "Only Diodorus comes from Greece.", "Diodorus does not come from Greece."] }
  ]
});
