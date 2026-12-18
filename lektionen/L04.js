// Lektion 4 (prima N: "Streit in den Thermen")
Lateinspiel.lektion({
  nr: 4,
  ort: { de: "In den Thermen", en: "At the baths" },
  titel: { de: "Streit in den Thermen", en: "Trouble at the baths" },
  grammatik: {
    de: "Der <b>Ablativ</b>: amic<b>ā</b> / amic<b>is</b>, amic<b>ō</b> / amic<b>is</b>, sen<b>e</b> / sen<b>ibus</b>. Nach <b>in</b> (wo?), <b>cum</b> (mit), <b>de</b> (von, über), <b>pro</b> (für), <b>e/ex</b> (aus) und <b>sine</b> (ohne). Ohne Präposition oft: womit? clamor<b>e</b> complet = er füllt mit Geschrei.",
    en: "The <b>ablative</b>: amic<b>ā</b> / amic<b>is</b>, amic<b>ō</b> / amic<b>is</b>, sen<b>e</b> / sen<b>ibus</b>. After <b>in</b> (where?), <b>cum</b> (with), <b>de</b> (about), <b>pro</b> (for), <b>e/ex</b> (out of) and <b>sine</b> (without). Without a preposition often: with what? clamor<b>e</b> complet = he fills with noise."
  },
  gott: { name: "Venus", de: "Göttin der Liebe und Schönheit. Ihr Sohn ist Amor mit Pfeil und Bogen. Bei den Griechen heißt sie Aphrodite.", en: "Goddess of love and beauty. Her son is Cupid with his bow and arrow. The Greeks call her Aphrodite." },
  geschichte: {
    titel: { de: "Wo sind die Kleider?", en: "Where are the clothes?" },
    einleitung: { de: "Aulus, Gaius und Lucius gehen in die Thermen. Lucius ist verliebt und mit den Gedanken ganz woanders.", en: "Aulus, Gaius and Lucius go to the baths. Lucius is in love and his mind is somewhere else." },
    glossar: { "aulus": { de: "Aulus (Name)", en: "Aulus (name)" }, "gaius": { de: "Gaius (Name)", en: "Gaius (name)" }, "lucio": { de: "Lucius (Abl.)", en: "Lucius (abl.)" }, "lucius": { de: "Lucius (Name)", en: "Lucius (name)" }, "atia": { de: "Atia (Abl.)", en: "Atia (abl.)" }, "in": { de: "in (wo?)", en: "in" }, "vestes": { de: "die Kleider", en: "the clothes" }, "furem": { de: "den Dieb", en: "the thief (acc.)" }, "tenet": { de: "er hält", en: "he holds" } },
    saetze: [
      { la: "Aulus et Gaius cum Lucio thermas petunt.", de: "Aulus und Gaius gehen mit Lucius in die Thermen.", en: "Aulus and Gaius go to the baths with Lucius." },
      { la: "In thermis adulescentes et senes sunt.", de: "In den Thermen sind junge und alte Männer.", en: "There are young men and old men at the baths." },
      { la: "Lucius tacet, nam semper de Atia cogitat.", de: "Lucius schweigt, denn er denkt immer an Atia.", en: "Lucius is silent, for he is always thinking about Atia." },
      { la: "Subito fur vestes sumit!", de: "Plötzlich nimmt ein Dieb die Kleider!", en: "Suddenly a thief takes the clothes!" },
      { la: "Mercator thermas clamore complet: „Fur! Fur!“", de: "Ein Händler erfüllt die Thermen mit Geschrei: „Ein Dieb! Ein Dieb!“", en: "A merchant fills the baths with shouting: “Thief! Thief!”" },
      { la: "Amici statim furem petunt.", de: "Die Freunde laufen sofort auf den Dieb los.", en: "The friends go after the thief at once." },
      { la: "Tandem Lucius vestes tenet et gaudet.", de: "Endlich hält Lucius die Kleider und freut sich.", en: "At last Lucius holds the clothes and is happy." },
      { la: "Gaius ridet: „Lucius de Atia cogitat, tamen fures numquam amat!“", de: "Gaius lacht: „Lucius denkt an Atia, trotzdem mag er Diebe niemals!“", en: "Gaius laughs: “Lucius is thinking about Atia, but he never likes thieves!”" }
    ]
  },
  vokabeln: [
    { la: "thermae", de: "die Thermen (Badeanlage)", en: "public baths", art: "x" },
    { la: "donum", de: "das Geschenk", en: "gift", art: "n", pl: "dona" },
    { la: "vinum", de: "der Wein", en: "wine", art: "n", pl: "vina" },
    { la: "pecunia", de: "das Geld", en: "money", art: "n", pl: "pecuniae" },
    { la: "senex", de: "der alte Mann, der Greis", en: "old man", art: "n", pl: "senes" },
    { la: "fur", de: "der Dieb", en: "thief", art: "n", pl: "fures" },
    { la: "uxor", de: "die Ehefrau", en: "wife", art: "n", pl: "uxores" },
    { la: "adulescens", de: "der junge Mann", en: "young man", art: "n", pl: "adulescentes" },
    { la: "amare", de: "lieben", en: "to love", art: "v", pr: ["amat", "amant"] },
    { la: "cogitare", de: "denken, beabsichtigen", en: "to think", art: "v", pr: ["cogitat", "cogitant"] },
    { la: "delectare", de: "erfreuen", en: "to delight", art: "v", pr: ["delectat", "delectant"] },
    { la: "laudare", de: "loben", en: "to praise", art: "v", pr: ["laudat", "laudant"] },
    { la: "dare", de: "geben", en: "to give", art: "v", pr: ["dat", "dant"] },
    { la: "complere", de: "anfüllen, erfüllen", en: "to fill", art: "v", pr: ["complet", "complent"] },
    { la: "sumere", de: "nehmen", en: "to take", art: "v", pr: ["sumit", "sumunt"] },
    { la: "vult", de: "er/sie will", en: "he/she wants", art: "x" },
    { la: "cum (+ Abl.)", de: "mit, zusammen mit", en: "with", art: "x" },
    { la: "de (+ Abl.)", de: "von, über", en: "about, from", art: "x" },
    { la: "pro (+ Abl.)", de: "für, anstelle von", en: "for, instead of", art: "x" },
    { la: "semper", de: "immer", en: "always", art: "x" },
    { la: "numquam", de: "niemals", en: "never", art: "x" },
    { la: "tamen", de: "dennoch, trotzdem", en: "nevertheless", art: "x" },
    { la: "certe", de: "sicherlich", en: "certainly", art: "x" },
    { la: "tantum", de: "nur", en: "only", art: "x" }
  ],
  formen: [
    { frage: { de: "Ablativ Singular von", en: "Ablative singular of" }, la: "turba", ok: "turbā", falsch: ["turbam", "turbae", "turbis"] },
    { frage: { de: "Ablativ Plural von", en: "Ablative plural of" }, la: "amicus", ok: "amicis", falsch: ["amicos", "amicō", "amici"] },
    { frage: { de: "Ablativ Singular von", en: "Ablative singular of" }, la: "clamor", ok: "clamore", falsch: ["clamorem", "clamores", "clamorō"] },
    { frage: { de: "Ablativ Plural von", en: "Ablative plural of" }, la: "adulescens", ok: "adulescentibus", falsch: ["adulescentes", "adulescentis", "adulescentem"] },
    { frage: { de: "Ablativ Plural von", en: "Ablative plural of" }, la: "donum", ok: "donis", falsch: ["dona", "donos", "donō"] },
    { frage: { de: "Welche Präposition passt? … amicis ludit.", en: "Which preposition fits? … amicis ludit." }, la: "… amicis", ok: "cum", falsch: ["ad", "per", "ante"] },
    { frage: { de: "Welcher Fall ist das?", en: "Which case is this?" }, la: "in thermis", ok: "Ablativ Plural", falsch: ["Akkusativ Plural", "Nominativ Plural", "Ablativ Singular"] }
  ],
  saetze: [
    { la: "Amici in thermis sunt.", de: ["Die Freunde sind in den Thermen.", "Die Freunde gehen in die Thermen.", "Der Freund ist in den Thermen.", "Die Freunde sind vor den Thermen."], en: ["The friends are at the baths.", "The friends go to the baths.", "The friend is at the baths.", "The friends are in front of the baths."] },
    { la: "Lucius de amica cogitat.", de: ["Lucius denkt an seine Freundin.", "Die Freundin denkt an Lucius.", "Lucius spricht mit seiner Freundin.", "Lucius denkt an seine Freunde."], en: ["Lucius is thinking about his girlfriend.", "The girlfriend is thinking about Lucius.", "Lucius is talking to his girlfriend.", "Lucius is thinking about his friends."] },
    { la: "Lucius amicam donis delectat.", de: ["Lucius erfreut die Freundin mit Geschenken.", "Die Freundin erfreut Lucius mit Geschenken.", "Lucius erfreut die Freundin mit einem Geschenk.", "Lucius gibt der Freundin Geld."], en: ["Lucius delights his girlfriend with gifts.", "The girlfriend delights Lucius with gifts.", "Lucius delights his girlfriend with a gift.", "Lucius gives his girlfriend money."] },
    { la: "Mercator thermas clamore complet.", de: ["Der Händler erfüllt die Thermen mit Geschrei.", "Die Händler erfüllen die Thermen mit Geschrei.", "Der Händler verlässt die Thermen mit Geschrei.", "Das Geschrei erfüllt den Händler."], en: ["The merchant fills the baths with noise.", "The merchants fill the baths with noise.", "The merchant leaves the baths shouting.", "The noise fills the merchant."] },
    { la: "Senex vinum sumit, sed pecuniam non dat.", de: ["Der alte Mann nimmt Wein, aber gibt kein Geld.", "Der alte Mann gibt Wein, aber nimmt kein Geld.", "Der alte Mann nimmt Geld, aber keinen Wein.", "Die alten Männer nehmen Wein und geben Geld."], en: ["The old man takes wine but gives no money.", "The old man gives wine but takes no money.", "The old man takes money but no wine.", "The old men take wine and give money."] },
    { la: "Fures tantum in thermis sunt!", de: ["Nur Diebe sind in den Thermen!", "Der Dieb ist nur in den Thermen!", "In den Thermen sind keine Diebe!", "Die Diebe sind immer in den Thermen!"], en: ["There are only thieves at the baths!", "The thief is only at the baths!", "There are no thieves at the baths!", "The thieves are always at the baths!"] },
    { la: "Mercator numquam dona dat.", de: ["Der Händler gibt niemals Geschenke.", "Der Händler gibt immer Geschenke.", "Die Händler geben niemals Geschenke.", "Der Händler nimmt niemals Geschenke."], en: ["The merchant never gives gifts.", "The merchant always gives gifts.", "The merchants never give gifts.", "The merchant never takes gifts."] },
    { la: "Amici cum adulescentibus ludunt.", de: ["Die Freunde spielen mit den jungen Männern.", "Der Freund spielt mit dem jungen Mann.", "Die jungen Männer spielen ohne die Freunde.", "Die Freunde laufen zu den jungen Männern."], en: ["The friends play with the young men.", "The friend plays with the young man.", "The young men play without the friends.", "The friends run to the young men."] }
  ]
});
