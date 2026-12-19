// Probe-Klassenarbeiten Klasse 6 (eigene, einfache Texte nach dem Stoff der Lektionen 1–15)
(() => {
const A = a => Lateinspiel.arbeit(a);
const F = (de, en, ade, aen, big) => ({ de, en, big, a: { de: ade, en: aen } });

A({ boss: 1,
  titel: { de: "Lateinarbeit Nr. 1 – Klasse 6", en: "Latin test no. 1 – Year 6" },
  thema: { de: "Subjekt und Prädikat, Nominativ Plural, Akkusativ, Ablativ mit Präpositionen", en: "Subject and predicate, nominative plural, accusative, ablative with prepositions" },
  text: { titel: "In Circo Maximo",
    einleitung: { de: "Aulus und seine Schwester Iulia gehen zum Wagenrennen.", en: "Aulus and his sister Iulia go to the chariot race." },
    saetze: [
      { la: "Aulus et Iulia ad Circum Maximum properant.", de: "Aulus und Iulia eilen zum Circus Maximus.", en: "Aulus and Iulia hurry to the Circus Maximus." },
      { la: "Ibi multi homines sunt; senatores et mercatores clamant.", de: "Dort sind viele Menschen; Senatoren und Kaufleute rufen.", en: "There are many people there; senators and merchants are shouting." },
      { la: "Aulus equos videt et gaudet.", de: "Aulus sieht die Pferde und freut sich.", en: "Aulus sees the horses and is happy." },
      { la: "Subito Iulia amicam in turba videt.", de: "Plötzlich sieht Iulia eine Freundin in der Menge.", en: "Suddenly Iulia sees a friend in the crowd." },
      { la: "Cum amica de equis et agitatoribus narrat.", de: "Mit der Freundin erzählt sie von den Pferden und Wagenlenkern.", en: "With her friend she talks about the horses and charioteers." },
      { la: "Tandem agitatores currunt; omnes clamant: „Vincite!“", de: "Endlich fahren die Wagenlenker los; alle rufen: „Siegt!“", en: "At last the charioteers race; everyone shouts: “Win!”" }
    ],
    wortangaben: [["Circus Maximus", "Circus Maximus (Rennbahn in Rom)", "Circus Maximus (racetrack in Rome)"], ["Iulia, -ae", "Iulia (Name)", "Iulia (name)"], ["turba, -ae", "Menschenmenge", "crowd"], ["agitator, -oris", "Wagenlenker", "charioteer"], ["currere", "laufen, rennen", "to run, race"], ["vincite!", "siegt!", "win!"]] },
  verstehen: [
    F("Wohin eilen Aulus und Iulia?", "Where are Aulus and Iulia hurrying?", ["zum Circus Maximus", "zum Forum", "nach Hause", "zum Tempel"], ["to the Circus Maximus", "to the forum", "home", "to the temple"]),
    F("Wen sieht Iulia in der Menge?", "Whom does Iulia see in the crowd?", ["eine Freundin", "ihren Vater", "einen Senator", "einen Wagenlenker"], ["a friend", "her father", "a senator", "a charioteer"]),
    F("Was rufen am Ende alle?", "What does everyone shout at the end?", ["„Siegt!“", "„Halt!“", "„Hilfe!“", "„Kommt!“"], ["“Win!”", "“Stop!”", "“Help!”", "“Come!”"])
  ],
  uebersetzen: [
    { s: 1, de: ["Dort sind viele Menschen; Senatoren und Kaufleute rufen.", "Dort ist ein Mensch; der Senator ruft den Kaufmann.", "Viele Menschen rufen Senatoren und Kaufleute.", "Dort sind viele Senatoren; sie rufen die Menschen."], en: ["There are many people there; senators and merchants are shouting.", "There is one person there; the senator calls the merchant.", "Many people call senators and merchants.", "There are many senators there; they call the people."] },
    { s: 2, de: ["Aulus sieht die Pferde und freut sich.", "Die Pferde sehen Aulus und freuen sich.", "Aulus sieht das Pferd und freut sich.", "Aulus freut sich, weil die Pferde ihn sehen."], en: ["Aulus sees the horses and is happy.", "The horses see Aulus and are happy.", "Aulus sees the horse and is happy.", "Aulus is happy because the horses see him."] },
    { s: 4, de: ["Mit der Freundin erzählt sie von den Pferden und Wagenlenkern.", "Die Freundin erzählt mit den Pferden und Wagenlenkern.", "Sie erzählt der Freundin von einem Pferd.", "Mit den Pferden erzählt sie von der Freundin."], en: ["With her friend she talks about the horses and charioteers.", "The friend talks with the horses and charioteers.", "She tells her friend about a horse.", "With the horses she talks about her friend."] }
  ],
  grammatik: [
    F("Was ist das Subjekt im Satz „Aulus equos videt“?", "What is the subject of “Aulus equos videt”?", ["Aulus", "equos", "videt", "es gibt keins"], ["Aulus", "equos", "videt", "there is none"], "Aulus equos videt."),
    F("Welcher Kasus ist „equos“?", "Which case is “equos”?", ["Akkusativ Plural", "Nominativ Plural", "Ablativ Plural", "Akkusativ Singular"], ["accusative plural", "nominative plural", "ablative plural", "accusative singular"], "equos"),
    F("Welcher Kasus steht nach „cum“?", "Which case follows “cum”?", ["Ablativ", "Akkusativ", "Nominativ", "Genitiv"], ["ablative", "accusative", "nominative", "genitive"], "cum amica"),
    F("Welche Form ist Plural? ", "Which form is plural?", ["clamant", "clamat", "videt", "properat"], ["clamant", "clamat", "videt", "properat"]),
    F("Ergänze: Iulia ___ videt. (eine Freundin)", "Complete: Iulia ___ videt. (a friend)", ["amicam", "amica", "amicae", "amicas"], ["amicam", "amica", "amicae", "amicas"], "Iulia ___ videt.")
  ] });

A({ boss: 2,
  titel: { de: "Lateinarbeit Nr. 2 – Klasse 6", en: "Latin test no. 2 – Year 6" },
  thema: { de: "Alle Personen, esse, Imperativ, Genitiv, i-Konjugation", en: "All persons, esse, imperative, genitive, i-conjugation" },
  text: { titel: "Apollo et Daphne",
    einleitung: { de: "Der Gott Apollo sieht die Nymphe Daphne im Wald.", en: "The god Apollo sees the nymph Daphne in the forest." },
    saetze: [
      { la: "Daphne, filia dei fluvii, in silva ambulat.", de: "Daphne, die Tochter des Flussgottes, geht im Wald spazieren.", en: "Daphne, the daughter of the river god, is walking in the forest." },
      { la: "Apollo eam videt et clamat: „Mane, puella! Cur fugis?“", de: "Apollo sieht sie und ruft: „Bleib, Mädchen! Warum fliehst du?“", en: "Apollo sees her and shouts: “Stay, girl! Why are you running away?”" },
      { la: "„Deus sum; non sum hostis! Audi me!“", de: "„Ich bin ein Gott; ich bin kein Feind! Hör mich an!“", en: "“I am a god; I am not an enemy! Listen to me!”" },
      { la: "Sed Daphne non audit; per silvam currit.", de: "Aber Daphne hört nicht; sie läuft durch den Wald.", en: "But Daphne does not listen; she runs through the forest." },
      { la: "Ad ripam fluvii clamat: „Pater, adiuva me!“", de: "Am Ufer des Flusses ruft sie: „Vater, hilf mir!“", en: "At the bank of the river she shouts: “Father, help me!”" },
      { la: "Subito Daphne laurus est. Apollo dolet: „Semper mea eris!“", de: "Plötzlich ist Daphne ein Lorbeerbaum. Apollo trauert: „Du wirst immer mein sein!“", en: "Suddenly Daphne is a laurel tree. Apollo grieves: “You will always be mine!”" }
    ],
    wortangaben: [["Daphne, -es f.", "Daphne (Nymphe)", "Daphne (nymph)"], ["fluvius, -i", "Fluss", "river"], ["ambulare", "spazieren gehen", "to walk"], ["fugere", "fliehen", "to flee"], ["currere", "laufen", "to run"], ["ripa, -ae", "Ufer", "bank"], ["adiuvare", "helfen", "to help"], ["laurus, -i f.", "Lorbeerbaum", "laurel tree"], ["dolere", "Schmerz empfinden, trauern", "to grieve"], ["eris", "du wirst sein", "you will be"]] },
  verstehen: [
    F("Wer ist Daphnes Vater?", "Who is Daphne's father?", ["ein Flussgott", "Apollo", "Jupiter", "ein König"], ["a river god", "Apollo", "Jupiter", "a king"]),
    F("Was tut Daphne, als Apollo ruft?", "What does Daphne do when Apollo calls?", ["Sie läuft weg.", "Sie bleibt stehen.", "Sie lacht.", "Sie singt."], ["She runs away.", "She stands still.", "She laughs.", "She sings."]),
    F("Was wird aus Daphne?", "What does Daphne become?", ["ein Lorbeerbaum", "ein Fluss", "ein Vogel", "eine Göttin"], ["a laurel tree", "a river", "a bird", "a goddess"])
  ],
  uebersetzen: [
    { s: 0, de: ["Daphne, die Tochter des Flussgottes, geht im Wald spazieren.", "Daphne geht mit der Tochter des Flussgottes in den Wald.", "Die Tochter Daphnes geht im Wald des Gottes spazieren.", "Daphne, die Tochter, sieht den Gott im Fluss."], en: ["Daphne, the daughter of the river god, is walking in the forest.", "Daphne walks into the forest with the river god's daughter.", "Daphne's daughter is walking in the god's forest.", "Daphne, the daughter, sees the god in the river."] },
    { s: 2, de: ["„Ich bin ein Gott; ich bin kein Feind! Hör mich an!“", "„Du bist ein Gott; du bist kein Feind! Hört mich an!“", "„Er ist ein Gott und kein Feind; er hört mich.“", "„Wir sind Götter; wir sind keine Feinde! Hört uns an!“"], en: ["“I am a god; I am not an enemy! Listen to me!”", "“You are a god; you are not an enemy! Listen to me (pl.)!”", "“He is a god and not an enemy; he hears me.”", "“We are gods; we are not enemies! Listen to us!”"] },
    { s: 4, de: ["Am Ufer des Flusses ruft sie: „Vater, hilf mir!“", "Am Ufer ruft der Vater: „Fluss, hilf mir!“", "Sie ruft den Vater zum Ufer des Flusses.", "Am Ufer des Flusses hilft ihr der Vater."], en: ["At the bank of the river she shouts: “Father, help me!”", "At the bank the father shouts: “River, help me!”", "She calls her father to the river bank.", "At the bank of the river her father helps her."] }
  ],
  grammatik: [
    F("Welcher Kasus ist „fluvii“ in „ad ripam fluvii“?", "Which case is “fluvii” in “ad ripam fluvii”?", ["Genitiv Singular", "Nominativ Plural", "Dativ Singular", "Akkusativ Singular"], ["genitive singular", "nominative plural", "dative singular", "accusative singular"], "ad ripam fluvii"),
    F("Bestimme „mane!“.", "Identify “mane!”.", ["Imperativ Singular", "Imperativ Plural", "1. Pers. Sg. Präsens", "Infinitiv"], ["imperative singular", "imperative plural", "1st sg. present", "infinitive"], "mane!"),
    F("Welche Person ist „fugis“?", "Which person is “fugis”?", ["2. Pers. Sg.", "1. Pers. Sg.", "3. Pers. Sg.", "2. Pers. Pl."], ["2nd sg.", "1st sg.", "3rd sg.", "2nd pl."], "fugis"),
    F("Ergänze die Form von esse: Nos dei ___.", "Complete with a form of esse: Nos dei ___.", ["sumus", "sunt", "estis", "sum"], ["sumus", "sunt", "estis", "sum"], "Nos dei ___."),
    F("Wie lautet „audire“ in der 3. Pers. Pl.?", "What is “audire” in the 3rd person plural?", ["audiunt", "audint", "audunt", "audiant"], ["audiunt", "audint", "audunt", "audiant"], "audire")
  ] });

A({ boss: 3,
  titel: { de: "Lateinarbeit Nr. 3 – Klasse 6", en: "Latin test no. 3 – Year 6" },
  thema: { de: "Dativ, Verben wie capere, Perfekt (v- und u-Perfekt), AcI", en: "Dative, verbs like capere, perfect (v- and u-perfect), accusative + infinitive" },
  text: { titel: "Arachne et Minerva",
    einleitung: { de: "Arachne webt die schönsten Stoffe der Welt – und ist sehr stolz darauf.", en: "Arachne weaves the most beautiful cloth in the world – and is very proud of it." },
    saetze: [
      { la: "Arachne puella vestes pulchras texuit.", de: "Das Mädchen Arachne webte schöne Kleider.", en: "The girl Arachne wove beautiful clothes." },
      { la: "Multae feminae Arachnae dona dederunt.", de: "Viele Frauen gaben Arachne Geschenke.", en: "Many women gave Arachne gifts." },
      { la: "Arachne dixit se melius quam Minervam texere.", de: "Arachne sagte, dass sie besser webe als Minerva.", en: "Arachne said that she wove better than Minerva." },
      { la: "Minerva id audivit et ad puellam properavit.", de: "Minerva hörte das und eilte zu dem Mädchen.", en: "Minerva heard this and hurried to the girl." },
      { la: "Dea et puella certaverunt; Arachne deos in veste risit.", de: "Die Göttin und das Mädchen traten gegeneinander an; Arachne verspottete die Götter auf ihrem Gewand.", en: "The goddess and the girl competed; Arachne mocked the gods on her cloth." },
      { la: "Tum Minerva irata puellam in araneam mutavit.", de: "Da verwandelte die zornige Minerva das Mädchen in eine Spinne.", en: "Then angry Minerva changed the girl into a spider." }
    ],
    wortangaben: [["Arachne, -ae", "Arachne (Name)", "Arachne (name)"], ["texere, texui", "weben", "to weave"], ["melius quam", "besser als", "better than"], ["Minerva, -ae", "Minerva (Göttin der Weisheit)", "Minerva (goddess of wisdom)"], ["certare", "wetteifern", "to compete"], ["ridere, risi", "auslachen, verspotten", "to mock"], ["iratus, -a, -um", "zornig", "angry"], ["aranea, -ae", "Spinne", "spider"], ["mutare", "verwandeln", "to change"]] },
  verstehen: [
    F("Was konnte Arachne besonders gut?", "What was Arachne especially good at?", ["weben", "singen", "kochen", "reiten"], ["weaving", "singing", "cooking", "riding"]),
    F("Was behauptete Arachne?", "What did Arachne claim?", ["Sie webe besser als Minerva.", "Sie sei eine Göttin.", "Minerva sei ihre Mutter.", "Sie könne fliegen."], ["She wove better than Minerva.", "She was a goddess.", "Minerva was her mother.", "She could fly."]),
    F("Wie wurde Arachne bestraft?", "How was Arachne punished?", ["Sie wurde in eine Spinne verwandelt.", "Sie musste ins Gefängnis.", "Sie verlor ihre Kleider.", "Sie wurde verbannt."], ["She was changed into a spider.", "She had to go to prison.", "She lost her clothes.", "She was banished."])
  ],
  uebersetzen: [
    { s: 1, de: ["Viele Frauen gaben Arachne Geschenke.", "Arachne gab vielen Frauen Geschenke.", "Viele Frauen geben Arachne ein Geschenk.", "Die Geschenke vieler Frauen gab Arachne."], en: ["Many women gave Arachne gifts.", "Arachne gave many women gifts.", "Many women give Arachne a gift.", "Arachne gave the gifts of many women."] },
    { s: 2, de: ["Arachne sagte, dass sie besser webe als Minerva.", "Arachne sagte, dass Minerva besser webe als sie.", "Minerva sagte, dass Arachne besser webe.", "Arachne sagt, sie webe nicht besser als Minerva."], en: ["Arachne said that she wove better than Minerva.", "Arachne said that Minerva wove better than she did.", "Minerva said that Arachne wove better.", "Arachne says she does not weave better than Minerva."] },
    { s: 5, de: ["Da verwandelte die zornige Minerva das Mädchen in eine Spinne.", "Da verwandelte das zornige Mädchen Minerva in eine Spinne.", "Da verwandelt Minerva eine zornige Spinne in ein Mädchen.", "Da wurde Minerva vom Mädchen in eine Spinne verwandelt."], en: ["Then angry Minerva changed the girl into a spider.", "Then the angry girl changed Minerva into a spider.", "Then Minerva changes an angry spider into a girl.", "Then Minerva was changed into a spider by the girl."] }
  ],
  grammatik: [
    F("Welcher Kasus ist „Arachnae“ in „Arachnae dona dederunt“?", "Which case is “Arachnae” in “Arachnae dona dederunt”?", ["Dativ Singular", "Genitiv Plural", "Nominativ Singular", "Akkusativ Plural"], ["dative singular", "genitive plural", "nominative singular", "accusative plural"], "Arachnae dona dederunt"),
    F("Bestimme das Tempus von „properavit“.", "Identify the tense of “properavit”.", ["Perfekt", "Präsens", "Imperfekt", "Futur"], ["perfect", "present", "imperfect", "future"], "properavit"),
    F("Wie lautet das Perfekt (3. Pers. Sg.) von „audire“?", "What is the perfect (3rd sg.) of “audire”?", ["audivit", "audit", "audiebat", "audiet"], ["audivit", "audit", "audiebat", "audiet"], "audire"),
    F("Welche Konstruktion ist „se melius texere“ nach „dixit“?", "What construction is “se melius texere” after “dixit”?", ["AcI", "Imperativ", "Relativsatz", "Ablativ"], ["accusative + infinitive", "imperative", "relative clause", "ablative"], "dixit se melius texere"),
    F("Welche Form gehört zu „capere“ (3. Pers. Pl. Präsens)?", "Which form belongs to “capere” (3rd pl. present)?", ["capiunt", "capunt", "capent", "capant"], ["capiunt", "capunt", "capent", "capant"], "capere")
  ] });

A({ boss: 4,
  titel: { de: "Lateinarbeit Nr. 4 – Klasse 6", en: "Latin test no. 4 – Year 6" },
  thema: { de: "Perfektbildung (s-, Dehnungs-, Reduplikationsperfekt), Relativpronomen, is / ea / id", en: "Perfect formation (s-, lengthened, reduplicated), relative pronoun, is / ea / id" },
  text: { titel: "Romulus et Remus",
    einleitung: { de: "Die Zwillinge Romulus und Remus wurden als Babys im Tiber ausgesetzt.", en: "The twins Romulus and Remus were abandoned in the Tiber as babies." },
    saetze: [
      { la: "Amulius rex pueros, quos timebat, in Tiberim misit.", de: "König Amulius schickte die Jungen, die er fürchtete, in den Tiber.", en: "King Amulius sent the boys, whom he feared, into the Tiber." },
      { la: "Sed lupa, quae ad fluvium venit, eos invenit et aluit.", de: "Aber eine Wölfin, die zum Fluss kam, fand sie und ernährte sie.", en: "But a she-wolf, who came to the river, found them and fed them." },
      { la: "Postea pastor Faustulus pueros domum duxit.", de: "Später führte der Hirte Faustulus die Jungen nach Hause.", en: "Later the shepherd Faustulus led the boys home." },
      { la: "Uxor eius eos ut filios suos curavit.", de: "Seine Frau kümmerte sich um sie wie um ihre eigenen Söhne.", en: "His wife looked after them like her own sons." },
      { la: "Fratres, qui iam fortes erant, Amulium vicerunt.", de: "Die Brüder, die schon stark waren, besiegten Amulius.", en: "The brothers, who were already strong, defeated Amulius." },
      { la: "Deinde novam urbem condiderunt, quam Romam vocaverunt.", de: "Dann gründeten sie eine neue Stadt, die sie Rom nannten.", en: "Then they founded a new city, which they called Rome." }
    ],
    wortangaben: [["Amulius, -i", "Amulius (König)", "Amulius (king)"], ["Tiberis, -is (Akk. Tiberim)", "Tiber (Fluss)", "Tiber (river)"], ["lupa, -ae", "Wölfin", "she-wolf"], ["alere, alui", "ernähren", "to feed"], ["pastor, -oris", "Hirte", "shepherd"], ["Faustulus, -i", "Faustulus (Name)", "Faustulus (name)"], ["domum", "nach Hause", "home"], ["condere, condidi", "gründen", "to found"]] },
  verstehen: [
    F("Warum ließ Amulius die Jungen aussetzen?", "Why did Amulius have the boys abandoned?", ["Er fürchtete sie.", "Er hatte kein Geld.", "Sie waren krank.", "Sie hatten etwas gestohlen."], ["He feared them.", "He had no money.", "They were ill.", "They had stolen something."]),
    F("Wer ernährte die Babys zuerst?", "Who fed the babies first?", ["eine Wölfin", "ein Hirte", "der König", "eine Göttin"], ["a she-wolf", "a shepherd", "the king", "a goddess"]),
    F("Wie nannten die Brüder ihre Stadt?", "What did the brothers call their city?", ["Rom", "Alba Longa", "Troja", "Karthago"], ["Rome", "Alba Longa", "Troy", "Carthage"])
  ],
  uebersetzen: [
    { s: 0, de: ["König Amulius schickte die Jungen, die er fürchtete, in den Tiber.", "König Amulius, den die Jungen fürchteten, schickte sie in den Tiber.", "Die Jungen schickten König Amulius in den Tiber.", "König Amulius fürchtete den Tiber, in den er die Jungen schickte."], en: ["King Amulius sent the boys, whom he feared, into the Tiber.", "King Amulius, whom the boys feared, sent them into the Tiber.", "The boys sent King Amulius into the Tiber.", "King Amulius feared the Tiber, into which he sent the boys."] },
    { s: 1, de: ["Aber eine Wölfin, die zum Fluss kam, fand sie und ernährte sie.", "Aber die Jungen, die zum Fluss kamen, fanden eine Wölfin.", "Aber eine Wölfin kam zum Fluss, weil sie Futter fand.", "Aber eine Wölfin findet die Jungen und kommt zum Fluss."], en: ["But a she-wolf, who came to the river, found them and fed them.", "But the boys, who came to the river, found a she-wolf.", "But a she-wolf came to the river because she found food.", "But a she-wolf finds the boys and comes to the river."] },
    { s: 5, de: ["Dann gründeten sie eine neue Stadt, die sie Rom nannten.", "Dann gründete Rom eine neue Stadt.", "Dann nannten sie die neue Stadt, die Rom gegründet hatte.", "Dann riefen sie Rom in eine neue Stadt."], en: ["Then they founded a new city, which they called Rome.", "Then Rome founded a new city.", "Then they named the new city that Rome had founded.", "Then they called Rome into a new city."] }
  ],
  grammatik: [
    F("Auf welches Wort bezieht sich „quae“ in Satz 2?", "Which word does “quae” refer to in sentence 2?", ["lupa", "fluvium", "eos", "pueros"], ["lupa", "fluvium", "eos", "pueros"], "lupa, quae ad fluvium venit"),
    F("Warum steht „quos“ im Akkusativ?", "Why is “quos” in the accusative?", ["Es ist im Relativsatz das Objekt von „timebat“.", "Weil „pueros“ Nominativ ist.", "Weil nach „rex“ immer Akkusativ steht.", "Es ist ein Imperativ."], ["It is the object of “timebat” in the relative clause.", "Because “pueros” is nominative.", "Because “rex” is always followed by an accusative.", "It is an imperative."], "pueros, quos timebat"),
    F("Welche Perfektbildung zeigt „duxit“?", "Which kind of perfect is “duxit”?", ["s-Perfekt", "v-Perfekt", "u-Perfekt", "Reduplikation"], ["s-perfect", "v-perfect", "u-perfect", "reduplication"], "duxit"),
    F("Was heißt „eius“ in „Uxor eius“?", "What does “eius” mean in “Uxor eius”?", ["seine", "ihre (Pl.)", "diese", "welche"], ["his", "their", "this", "which"], "Uxor eius"),
    F("Zu welchem Verb gehört „vicerunt“?", "Which verb does “vicerunt” belong to?", ["vincere", "vivere", "videre", "venire"], ["vincere", "vivere", "videre", "venire"], "vicerunt")
  ] });
})();
