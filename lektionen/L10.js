// Lektion 10 (prima N: "Im Buchladen")
Lateinspiel.lektion({
  nr: 10,
  ort: { de: "Im Buchladen", en: "At the bookshop" },
  titel: { de: "Im Buchladen", en: "At the bookshop" },
  grammatik: {
    de: "Die <b>konsonantische Konjugation mit i-Erweiterung</b>: capi<b>o</b>, capi<b>s</b>, capi<b>t</b>, capi<b>mus</b>, capi<b>tis</b>, capi<b>unt</b>. Ebenso cupere, aspicere, facere. Achtung: Infinitiv cap<b>ere</b> (kurzes e). Fragen mit <b>-ne</b>: Cupis<b>ne</b>? = Wünschst du? Neue Nomen der 3. Deklination: homo – homin<b>is</b>, urbs – urb<b>is</b>, multitudo – multitudin<b>is</b>, carmen – carmin<b>is</b>.",
    en: "The <b>mixed conjugation (with i)</b>: capi<b>o</b>, capi<b>s</b>, capi<b>t</b>, capi<b>mus</b>, capi<b>tis</b>, capi<b>unt</b>. The same for cupere, aspicere, facere. Careful: infinitive cap<b>ere</b> (short e). Questions with <b>-ne</b>: Cupis<b>ne</b>? = Do you want? New 3rd-declension nouns: homo – homin<b>is</b>, urbs – urb<b>is</b>, multitudo – multitudin<b>is</b>, carmen – carmin<b>is</b>."
  },
  gott: { name: "Apollo", de: "Gott der Musik, der Dichtung und des Lichts. Er spielt die Leier. Griechen und Römer nennen ihn gleich.", en: "God of music, poetry and light. He plays the lyre. Greeks and Romans use the same name for him." },
  geschichte: {
    titel: { de: "Der Bücherwurm", en: "The bookworm" },
    einleitung: { de: "Philippus aus Griechenland will ein Geschenk für seinen Lehrer kaufen. Publius begleitet ihn in einen Buchladen. Dort vergisst Publius die Zeit.", en: "Philippus from Greece wants to buy a present for his teacher. Publius goes with him to a bookshop. There Publius forgets the time." },
    glossar: { "publius": { de: "Publius (Name)", en: "Publius (name)" }, "philippus": { de: "Philippus (Name)", en: "Philippus (name)" }, "athenodorus": { de: "Athenodorus (Name)", en: "Athenodorus (name)" }, "magistro": { de: "dem Lehrer", en: "for the teacher" }, "ovidi": { de: "des Ovid (römischer Dichter)", en: "of Ovid (Roman poet)" }, "herculis": { de: "des Herkules", en: "of Hercules" }, "fabulas": { de: "die Geschichten (Akk.)", en: "the stories (acc.)" }, "athenodori": { de: "des Athenodorus", en: "of Athenodorus" }, "fabulis": { de: "den Geschichten (Abl.)", en: "the stories (abl.)" }, "publi": { de: "Publius! (Anrede)", en: "Publius! (calling him)" }, "sol": { de: "die Sonne", en: "the sun" }, "occidit": { de: "geht unter", en: "is setting" }, "deorum": { de: "der Götter", en: "of the gods" }, "in": { de: "in", en: "in" }, "foro": { de: "auf dem Forum", en: "in the forum" } },
    saetze: [
      { la: "In foro Publius et Philippus multitudinem hominum aspiciunt.", de: "Auf dem Forum erblicken Publius und Philippus eine Menge Menschen.", en: "In the forum Publius and Philippus see a crowd of people." },
      { la: "Philippus: „Magistro donum emere cupio.“", de: "Philippus: „Ich möchte dem Lehrer ein Geschenk kaufen.“", en: "Philippus: “I want to buy a present for my teacher.”" },
      { la: "Comites tabernam Athenodori petunt; ibi libri sunt.", de: "Die Begleiter gehen zum Laden des Athenodorus; dort gibt es Bücher.", en: "The companions head for Athenodorus' shop; there are books there." },
      { la: "Publius librum de fabulis deorum capit et legere instituit.", de: "Publius nimmt ein Buch über Geschichten von Göttern und beginnt zu lesen.", en: "Publius takes a book about stories of the gods and starts to read." },
      { la: "Legit et legit et legit … ", de: "Er liest und liest und liest …", en: "He reads and reads and reads …" },
      { la: "Athenodorus rogat: „Cupisne librum legere an emere?“", de: "Athenodorus fragt: „Willst du das Buch lesen oder kaufen?“", en: "Athenodorus asks: “Do you want to read the book or buy it?”" },
      { la: "Philippus ridet: „Publi, sol iam occidit!“", de: "Philippus lacht: „Publius, die Sonne geht schon unter!“", en: "Philippus laughs: “Publius, the sun is already setting!”" },
      { la: "Denique Philippus carmina Ovidi emit, Publius fabulas Herculis.", de: "Schließlich kauft Philippus Gedichte von Ovid, Publius Geschichten über Herkules.", en: "Finally Philippus buys poems by Ovid, and Publius stories about Hercules." }
    ]
  },
  vokabeln: [
    { la: "multitudo (multitudinis)", de: "die (große) Menge", en: "crowd, large number", art: "n", pl: "multitudines" },
    { la: "homo (hominis)", de: "der Mensch", en: "human being, person", art: "n", pl: "homines" },
    { la: "liber (libri)", de: "das Buch", en: "book", art: "n", pl: "libri" },
    { la: "poeta", de: "der Dichter", en: "poet", art: "n", pl: "poetae" },
    { la: "comes (comitis)", de: "der Begleiter, die Begleiterin", en: "companion", art: "n", pl: "comites" },
    { la: "carmen (carminis)", de: "das Gedicht, das Lied", en: "poem, song", art: "n", pl: "carmina" },
    { la: "urbs (urbis)", de: "die Stadt; Rom", en: "city; Rome", art: "n", pl: "urbes" },
    { la: "provincia", de: "die Provinz", en: "province", art: "n", pl: "provinciae" },
    { la: "bellum", de: "der Krieg", en: "war", art: "n", pl: "bella" },
    { la: "imperator (imperatoris)", de: "der Feldherr, der Kaiser", en: "general, emperor", art: "n", pl: "imperatores" },
    { la: "aspicere", de: "erblicken, ansehen", en: "to catch sight of", art: "v", pr: ["aspicit", "aspiciunt"] },
    { la: "cupere", de: "wünschen, wollen", en: "to wish, to want", art: "v", pr: ["cupit", "cupiunt"] },
    { la: "capere", de: "fassen, nehmen; erobern", en: "to take, to seize", art: "v", pr: ["capit", "capiunt"] },
    { la: "facere", de: "machen, tun", en: "to make, to do", art: "v", pr: ["facit", "faciunt"] },
    { la: "legere", de: "lesen", en: "to read", art: "v", pr: ["legit", "legunt"] },
    { la: "instituere", de: "beginnen; unterrichten", en: "to begin; to teach", art: "v", pr: ["instituit", "instituunt"] },
    { la: "servare", de: "retten, bewahren", en: "to save, to keep", art: "v", pr: ["servat", "servant"] },
    { la: "scire", de: "wissen, kennen", en: "to know", art: "v", pr: ["scit", "sciunt"] },
    { la: "-ne?", de: "(Fragesignal, unübersetzt)", en: "(marks a question)", art: "x" },
    { la: "an", de: "oder (in Fragen)", en: "or (in questions)", art: "x" },
    { la: "deinde", de: "dann, darauf", en: "then, next", art: "x" },
    { la: "eo", de: "dorthin", en: "(to) there", art: "x" },
    { la: "sinistra", de: "die linke Hand", en: "left hand", art: "x" }
  ],
  formen: [
    { frage: { de: "Wie heißt „ich wünsche“?", en: "How do you say “I wish”?" }, la: "cupere", ok: "cupio", falsch: ["cupo", "cupit", "cupimus"] },
    { frage: { de: "Wie heißt „sie nehmen“?", en: "How do you say “they take”?" }, la: "capere", ok: "capiunt", falsch: ["capunt", "capient", "capit"] },
    { frage: { de: "Wie heißt „ihr macht“?", en: "How do you say “you (pl.) make”?" }, la: "facere", ok: "facitis", falsch: ["faciunt", "facimus", "facetis"] },
    { frage: { de: "Wie heißt „wir erblicken“?", en: "How do you say “we catch sight of”?" }, la: "aspicere", ok: "aspicimus", falsch: ["aspicemus", "aspiciunt", "aspicitis"] },
    { frage: { de: "Genitiv Singular von", en: "Genitive singular of" }, la: "homo", ok: "hominis", falsch: ["homonis", "homis", "homines"] },
    { frage: { de: "Akkusativ Singular von", en: "Accusative singular of" }, la: "multitudo", ok: "multitudinem", falsch: ["multitudonem", "multitudinis", "multitudines"] },
    { frage: { de: "Nominativ Plural von", en: "Nominative plural of" }, la: "carmen", ok: "carmina", falsch: ["carmines", "carmini", "carminae"] },
    { frage: { de: "Was zeigt -ne an?", en: "What does -ne show?" }, la: "Cupisne librum emere?", ok: "eine Frage", falsch: ["eine Verneinung", "einen Befehl", "die Zukunft"] }
  ],
  saetze: [
    { la: "Amici multitudinem hominum aspiciunt.", de: ["Die Freunde erblicken eine Menge Menschen.", "Eine Menge Menschen erblickt die Freunde.", "Der Freund erblickt eine Menge Menschen.", "Die Freunde erblicken einen Menschen."], en: ["The friends see a crowd of people.", "A crowd of people sees the friends.", "The friend sees a crowd of people.", "The friends see one person."] },
    { la: "Magistro donum emere cupio.", de: ["Ich möchte dem Lehrer ein Geschenk kaufen.", "Der Lehrer möchte mir ein Geschenk kaufen.", "Ich möchte das Geschenk des Lehrers kaufen.", "Wir möchten dem Lehrer ein Geschenk kaufen."], en: ["I want to buy my teacher a present.", "The teacher wants to buy me a present.", "I want to buy the teacher's present.", "We want to buy the teacher a present."] },
    { la: "Cupisne librum poetae emere?", de: ["Möchtest du das Buch des Dichters kaufen?", "Möchte der Dichter das Buch kaufen?", "Du möchtest das Buch des Dichters kaufen.", "Möchtest du dem Dichter das Buch verkaufen?"], en: ["Do you want to buy the poet's book?", "Does the poet want to buy the book?", "You want to buy the poet's book.", "Do you want to sell the book to the poet?"] },
    { la: "Philippus librum sinistra capit.", de: ["Philippus nimmt das Buch mit der linken Hand.", "Philippus nimmt das Buch mit der rechten Hand.", "Philippus legt das Buch nach links.", "Philippus nimmt die Bücher mit der linken Hand."], en: ["Philippus takes the book with his left hand.", "Philippus takes the book with his right hand.", "Philippus puts the book on the left.", "Philippus takes the books with his left hand."] },
    { la: "Cupisne libros legere an emere?", de: ["Willst du die Bücher lesen oder kaufen?", "Willst du die Bücher lesen und kaufen?", "Du willst die Bücher nicht lesen, sondern kaufen.", "Willst du das Buch lesen oder verkaufen?"], en: ["Do you want to read the books or buy them?", "Do you want to read and buy the books?", "You don't want to read the books but buy them.", "Do you want to read the book or sell it?"] },
    { la: "Quid faciunt senatores?", de: ["Was machen die Senatoren?", "Was macht der Senator?", "Wer macht etwas mit den Senatoren?", "Warum machen die Senatoren das?"], en: ["What are the senators doing?", "What is the senator doing?", "Who is doing something with the senators?", "Why are the senators doing that?"] },
    { la: "Senatores de urbe et de bello orationes habent.", de: ["Die Senatoren halten Reden über die Stadt und den Krieg.", "Die Senatoren halten Reden in der Stadt und im Krieg.", "Der Senator hält eine Rede über die Stadt und den Krieg.", "Die Senatoren hören Reden über die Stadt und den Frieden."], en: ["The senators give speeches about the city and the war.", "The senators give speeches in the city and in the war.", "The senator gives a speech about the city and the war.", "The senators hear speeches about the city and peace."] },
    { la: "Deinde amici Capitolium petunt.", de: ["Dann gehen die Freunde zum Kapitol.", "Zuerst gehen die Freunde zum Kapitol.", "Dann verlassen die Freunde das Kapitol.", "Dann geht der Freund zum Kapitol."], en: ["Then the friends head for the Capitol.", "First the friends head for the Capitol.", "Then the friends leave the Capitol.", "Then the friend heads for the Capitol."] }
  ]
});
