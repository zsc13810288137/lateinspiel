// Probe-Klassenarbeiten Klasse 7 (eigene Texte, Aufbau wie eine Lateinarbeit)
// Aufbau: boss, titel, thema, text {titel, einleitung, saetze[{la,de,en}], wortangaben[[la,de,en]]},
// verstehen / grammatik: [{de, en, big?, a:{de:[richtig, falsch…], en:[…]}}], uebersetzen: [{s: Satznummer-1, de:[richtig, …], en:[…]}]
(() => {
const A = a => Lateinspiel.arbeit(a);
const F = (de, en, ade, aen, big) => ({ de, en, big, a: { de: ade, en: aen } });

A({ boss: 5,
  titel: { de: "Lateinarbeit Nr. 1 – Klasse 7", en: "Latin test no. 1 – Year 7" },
  thema: { de: "Adjektive der 3. Deklination, AcI mit Zeitverhältnis, se oder eum, Imperfekt", en: "3rd-declension adjectives, accusative + infinitive with time relation, se or eum, imperfect" },
  text: { titel: "Arion et delphinus",
    einleitung: { de: "Der Sänger Arion fährt nach einem Wettbewerb mit viel Geld nach Hause.", en: "The singer Arion sails home with a lot of money after a contest." },
    saetze: [
      { la: "Arion, cantor nobilis, in Sicilia certamen vicerat et multam pecuniam acceperat.", de: "Arion, ein berühmter Sänger, hatte in Sizilien einen Wettbewerb gewonnen und viel Geld bekommen.", en: "Arion, a famous singer, had won a contest in Sicily and received a lot of money." },
      { la: "In navi nautae inter se dicebant: „Pecuniam eius habere volumus.“", de: "Auf dem Schiff sagten die Seeleute untereinander: „Wir wollen sein Geld haben.“", en: "On the ship the sailors said to each other: “We want to have his money.”" },
      { la: "Arion sensit nautas se necare velle.", de: "Arion merkte, dass die Seeleute ihn töten wollten.", en: "Arion realised that the sailors wanted to kill him." },
      { la: "Itaque oravit, ut sibi ultimum carmen canere liceret.", de: "Deshalb bat er, dass er ein letztes Lied singen dürfe.", en: "So he begged to be allowed to sing one last song." },
      { la: "Voce dulci canebat; deinde in mare desiluit.", de: "Mit süßer Stimme sang er; dann sprang er ins Meer.", en: "He sang with a sweet voice; then he jumped into the sea." },
      { la: "Delphinus, qui carmen audiverat, eum in tergo suo ad litus portavit.", de: "Ein Delfin, der das Lied gehört hatte, trug ihn auf seinem Rücken ans Ufer.", en: "A dolphin which had heard the song carried him on its back to the shore." },
      { la: "Postea rex nautas punivit, quod omnes Arionem mortuum esse dixerant.", de: "Später bestrafte der König die Seeleute, weil sie alle gesagt hatten, Arion sei tot.", en: "Later the king punished the sailors because they had all said that Arion was dead." }
    ],
    wortangaben: [["Arion, -onis", "Arion (Sänger)", "Arion (singer)"], ["cantor, -oris", "Sänger", "singer"], ["certamen, -inis", "Wettkampf", "contest"], ["inter se", "untereinander", "to each other"], ["ultimus, -a, -um", "der letzte", "last"], ["canere", "singen", "to sing"], ["dulcis, -e", "süß, lieblich", "sweet"], ["desilire, desilui", "hinabspringen", "to jump down"], ["delphinus, -i", "Delfin", "dolphin"], ["tergum, -i", "Rücken", "back"], ["punire", "bestrafen", "to punish"]] },
  verstehen: [
    F("Warum wollten die Seeleute Arion töten?", "Why did the sailors want to kill Arion?", ["Sie wollten sein Geld.", "Er hatte schlecht gesungen.", "Er war ein Feind.", "Der König befahl es."], ["They wanted his money.", "He had sung badly.", "He was an enemy.", "The king ordered it."]),
    F("Was tat Arion, bevor er sprang?", "What did Arion do before he jumped?", ["Er sang ein letztes Lied.", "Er betete zu Neptun.", "Er versteckte sein Geld.", "Er kämpfte mit den Seeleuten."], ["He sang one last song.", "He prayed to Neptune.", "He hid his money.", "He fought the sailors."]),
    F("Warum wurden die Seeleute bestraft?", "Why were the sailors punished?", ["Sie hatten gelogen, Arion sei tot.", "Sie hatten das Schiff verloren.", "Sie hatten den Delfin getötet.", "Sie waren zu spät."], ["They had lied that Arion was dead.", "They had lost the ship.", "They had killed the dolphin.", "They were late."])
  ],
  uebersetzen: [
    { s: 2, de: ["Arion merkte, dass die Seeleute ihn töten wollten.", "Arion merkte, dass die Seeleute sich töten wollten.", "Die Seeleute merkten, dass Arion sie töten wollte.", "Arion wollte die Seeleute töten."], en: ["Arion realised that the sailors wanted to kill him.", "Arion realised that the sailors wanted to kill themselves.", "The sailors realised that Arion wanted to kill them.", "Arion wanted to kill the sailors."] },
    { s: 4, de: ["Mit süßer Stimme sang er; dann sprang er ins Meer.", "Mit süßer Stimme singt er; dann springt er ins Meer.", "Die süße Stimme sang; dann sprang sie ins Meer.", "Er hatte mit süßer Stimme gesungen und war ins Meer gesprungen."], en: ["He sang with a sweet voice; then he jumped into the sea.", "He sings with a sweet voice; then he jumps into the sea.", "The sweet voice sang; then it jumped into the sea.", "He had sung with a sweet voice and had jumped into the sea."] },
    { s: 6, de: ["Später bestrafte der König die Seeleute, weil sie alle gesagt hatten, Arion sei tot.", "Später bestraften die Seeleute den König, weil er gesagt hatte, Arion sei tot.", "Später bestrafte der König alle Seeleute, weil Arion tot war.", "Später sagte der König, dass die Seeleute Arion getötet hätten."], en: ["Later the king punished the sailors because they had all said that Arion was dead.", "Later the sailors punished the king because he had said Arion was dead.", "Later the king punished all the sailors because Arion was dead.", "Later the king said that the sailors had killed Arion."] }
  ],
  grammatik: [
    F("se oder eum? Die Seeleute glauben, ___ (= Arion) tot zu sein.", "se or eum? The sailors believe ___ (= Arion) to be dead.", ["eum", "se", "sibi", "suum"], ["eum", "se", "sibi", "suum"], "Nautae putant ___ mortuum esse."),
    F("Zeitverhältnis des Infinitivs: Arion sensit nautas se necare velle.", "Time relation of the infinitive: Arion sensit nautas se necare velle.", ["gleichzeitig", "vorzeitig", "nachzeitig", "gar keins"], ["simultaneous", "prior", "subsequent", "none"], "velle"),
    F("Zeitverhältnis: omnes Arionem mortuum esse dixerant – „mortuum esse“ ist …", "Time relation: omnes Arionem mortuum esse dixerant – “mortuum esse” is …", ["gleichzeitig (er sei tot)", "vorzeitig (er sei gestorben)", "nachzeitig (er werde sterben)", "ein Imperativ"], ["simultaneous (he is dead)", "prior (he has died)", "subsequent (he will die)", "an imperative"], "mortuum esse"),
    F("Welche Form passt (KNG)? cantor ___ (berühmt)", "Which form fits (case-number-gender)? cantor ___ (famous)", ["nobilis", "nobilem", "nobile", "nobilium"], ["nobilis", "nobilem", "nobile", "nobilium"], "cantor ___"),
    F("Bestimme das Tempus von „canebat“.", "Identify the tense of “canebat”.", ["Imperfekt", "Perfekt", "Präsens", "Plusquamperfekt"], ["imperfect", "perfect", "present", "pluperfect"], "canebat")
  ] });

A({ boss: 6,
  titel: { de: "Lateinarbeit Nr. 2 – Klasse 7", en: "Latin test no. 2 – Year 7" },
  thema: { de: "ire und Komposita, Plusquamperfekt, Futur I, Passiv Präsens", en: "ire and compounds, pluperfect, future, present passive" },
  text: { titel: "Ariadna et filum",
    einleitung: { de: "Theseus ist nach Kreta gekommen, um den Minotaurus zu besiegen. Die Königstochter Ariadne will ihm helfen.", en: "Theseus has come to Crete to defeat the Minotaur. Princess Ariadne wants to help him." },
    saetze: [
      { la: "Theseus Athenis in Cretam iverat, quod iuvenes Athenienses a Minotauro necabantur.", de: "Theseus war von Athen nach Kreta gegangen, weil athenische junge Leute vom Minotaurus getötet wurden.", en: "Theseus had gone from Athens to Crete because young Athenians were being killed by the Minotaur." },
      { la: "Ariadna, filia regis, eum amabat et dixit:", de: "Ariadne, die Königstochter, liebte ihn und sagte:", en: "Ariadne, the king's daughter, loved him and said:" },
      { la: "„Labyrinthum intrabis; ibi Minotaurus habitat.", de: "„Du wirst das Labyrinth betreten; dort wohnt der Minotaurus.", en: "“You will enter the labyrinth; the Minotaur lives there." },
      { la: "Sed nemo, qui labyrinthum iniit, exitum invenit.", de: "Aber niemand, der das Labyrinth betreten hat, hat den Ausgang gefunden.", en: "But nobody who has entered the labyrinth has found the way out." },
      { la: "Hoc filum tibi dabo: Sic viam reperies.“", de: "Diesen Faden werde ich dir geben: So wirst du den Weg finden.“", en: "I will give you this thread: that way you will find the path.”" },
      { la: "Theseus filum accepit, monstrum necavit, e labyrintho exiit.", de: "Theseus nahm den Faden, tötete das Ungeheuer und ging aus dem Labyrinth hinaus.", en: "Theseus took the thread, killed the monster and went out of the labyrinth." },
      { la: "Sed postea Ariadna in insula Naxo a Theseo relinquitur.", de: "Aber später wird Ariadne auf der Insel Naxos von Theseus zurückgelassen.", en: "But later Ariadne is left behind by Theseus on the island of Naxos." }
    ],
    wortangaben: [["Theseus, -i", "Theseus (Held)", "Theseus (hero)"], ["Athenis", "von Athen", "from Athens"], ["Creta, -ae", "Kreta", "Crete"], ["Atheniensis, -e", "athenisch", "Athenian"], ["Minotaurus, -i", "Minotaurus", "Minotaur"], ["Ariadna, -ae", "Ariadne", "Ariadne"], ["labyrinthus, -i", "Labyrinth", "labyrinth"], ["exitus, -us", "Ausgang", "way out"], ["filum, -i", "Faden", "thread"], ["Naxus, -i", "Naxos (Insel)", "Naxos (island)"]] },
  verstehen: [
    F("Warum ging Theseus nach Kreta?", "Why did Theseus go to Crete?", ["Junge Athener wurden vom Minotaurus getötet.", "Er wollte Ariadne heiraten.", "Der König hatte ihn eingeladen.", "Er suchte einen Schatz."], ["Young Athenians were being killed by the Minotaur.", "He wanted to marry Ariadne.", "The king had invited him.", "He was looking for treasure."]),
    F("Was war das Problem mit dem Labyrinth?", "What was the problem with the labyrinth?", ["Niemand fand den Ausgang.", "Es war zu klein.", "Es lag unter Wasser.", "Es war verschlossen."], ["No one found the way out.", "It was too small.", "It was under water.", "It was locked."]),
    F("Wie dankte Theseus Ariadne am Ende?", "How did Theseus thank Ariadne in the end?", ["Er ließ sie auf Naxos zurück.", "Er machte sie zur Königin von Athen.", "Er schenkte ihr Gold.", "Er baute ihr einen Tempel."], ["He left her behind on Naxos.", "He made her queen of Athens.", "He gave her gold.", "He built her a temple."])
  ],
  uebersetzen: [
    { s: 0, de: ["Theseus war von Athen nach Kreta gegangen, weil athenische junge Leute vom Minotaurus getötet wurden.", "Theseus ging von Athen nach Kreta, weil er athenische junge Leute töten wollte.", "Theseus wird nach Kreta gehen, weil der Minotaurus junge Leute tötet.", "Theseus war nach Athen gegangen, weil der Minotaurus junge Leute getötet hatte."], en: ["Theseus had gone from Athens to Crete because young Athenians were being killed by the Minotaur.", "Theseus went from Athens to Crete because he wanted to kill young Athenians.", "Theseus will go to Crete because the Minotaur kills young people.", "Theseus had gone to Athens because the Minotaur had killed young people."] },
    { s: 4, de: ["Diesen Faden werde ich dir geben: So wirst du den Weg finden.", "Diesen Faden gebe ich dir: So findest du den Weg.", "Diesen Faden hatte ich dir gegeben: So hattest du den Weg gefunden.", "Gib mir diesen Faden: So werde ich den Weg finden."], en: ["I will give you this thread: that way you will find the path.", "I give you this thread: that way you find the path.", "I had given you this thread: that way you had found the path.", "Give me this thread: that way I will find the path."] },
    { s: 6, de: ["Aber später wird Ariadne auf der Insel Naxos von Theseus zurückgelassen.", "Aber später lässt Ariadne Theseus auf der Insel Naxos zurück.", "Aber später wurde Ariadne auf Naxos von Theseus gefunden.", "Aber später wird Ariadne Theseus auf Naxos zurücklassen."], en: ["But later Ariadne is left behind by Theseus on the island of Naxos.", "But later Ariadne leaves Theseus behind on the island of Naxos.", "But later Ariadne was found by Theseus on Naxos.", "But later Ariadne will leave Theseus behind on Naxos."] }
  ],
  grammatik: [
    F("Bestimme: iverat", "Identify: iverat", ["3. Pers. Sg. Plusquamperfekt", "3. Pers. Sg. Perfekt", "3. Pers. Sg. Futur", "3. Pers. Sg. Imperfekt"], ["3rd sg. pluperfect", "3rd sg. perfect", "3rd sg. future", "3rd sg. imperfect"], "iverat"),
    F("Bestimme: intrabis", "Identify: intrabis", ["2. Pers. Sg. Futur", "2. Pers. Sg. Präsens", "2. Pers. Sg. Imperfekt", "2. Pers. Sg. Perfekt"], ["2nd sg. future", "2nd sg. present", "2nd sg. imperfect", "2nd sg. perfect"], "intrabis"),
    F("Welche Form ist Passiv?", "Which form is passive?", ["necabantur", "necabant", "necaverant", "necabunt"], ["necabantur", "necabant", "necaverant", "necabunt"]),
    F("Setze ins Passiv: Theseus Ariadnam relinquit.", "Make it passive: Theseus Ariadnam relinquit.", ["Ariadna a Theseo relinquitur.", "Ariadna Theseum relinquit.", "Ariadna a Theseo relinquit.", "Theseus ab Ariadna relinquitur."], ["Ariadna a Theseo relinquitur.", "Ariadna Theseum relinquit.", "Ariadna a Theseo relinquit.", "Theseus ab Ariadna relinquitur."]),
    F("Was heißt „exiit“?", "What does “exiit” mean?", ["er/sie ging hinaus", "er/sie geht hinein", "er/sie wird hinausgehen", "sie gingen hinaus"], ["he/she went out", "he/she goes in", "he/she will go out", "they went out"], "exiit")
  ] });

A({ boss: 7,
  titel: { de: "Lateinarbeit Nr. 3 – Klasse 7", en: "Latin test no. 3 – Year 7" },
  thema: { de: "PPP und PPA (Participium coniunctum), hic / ille, ipse", en: "Perfect and present participles (participium coniunctum), hic / ille, ipse" },
  text: { titel: "Perseus et Andromeda",
    einleitung: { de: "Perseus fliegt mit seinen Flügelschuhen nach Hause. Da sieht er an der Küste eine junge Frau.", en: "Perseus is flying home with his winged sandals. Then he sees a young woman on the coast." },
    saetze: [
      { la: "Perseus, Medusa necata, per caelum volabat.", de: "Perseus flog, nachdem er Medusa getötet hatte, durch den Himmel.", en: "Perseus, having killed Medusa, was flying through the sky." },
      { la: "Subito puellam ad saxum vinctam vidit.", de: "Plötzlich sah er ein Mädchen, das an einen Felsen gefesselt war.", en: "Suddenly he saw a girl chained to a rock." },
      { la: "Puella lacrimans dixit: „Ego Andromeda sum. Hic monstrum me exspectat.“", de: "Das Mädchen sagte weinend: „Ich bin Andromeda. Hier erwartet mich ein Ungeheuer.“", en: "The girl said, crying: “I am Andromeda. A monster is waiting for me here.”" },
      { la: "Illud monstrum e mari veniens magnum clamorem fecit.", de: "Jenes Ungeheuer machte, als es aus dem Meer kam, großen Lärm.", en: "That monster, coming out of the sea, made a great noise." },
      { la: "Perseus ipse in monstrum volavit et id gladio vicit.", de: "Perseus selbst flog auf das Ungeheuer zu und besiegte es mit dem Schwert.", en: "Perseus himself flew at the monster and defeated it with his sword." },
      { la: "Andromeda a Perseo liberata gaudebat.", de: "Andromeda, von Perseus befreit, freute sich.", en: "Andromeda, freed by Perseus, rejoiced." },
      { la: "Hic heros illam puellam in matrimonium duxit.", de: "Dieser Held heiratete jenes Mädchen.", en: "This hero married that girl." }
    ],
    wortangaben: [["Perseus, -i", "Perseus (Held)", "Perseus (hero)"], ["Medusa, -ae", "Medusa", "Medusa"], ["volare", "fliegen", "to fly"], ["vincire, vinxi, vinctum", "fesseln", "to chain"], ["lacrimare", "weinen", "to cry"], ["Andromeda, -ae", "Andromeda", "Andromeda"], ["clamor, -oris", "Lärm, Geschrei", "noise, shouting"], ["gladius, -i", "Schwert", "sword"], ["heros, herois", "Held", "hero"], ["in matrimonium ducere", "heiraten", "to marry"]] },
  verstehen: [
    F("Was hatte Perseus kurz vorher getan?", "What had Perseus just done?", ["Er hatte Medusa getötet.", "Er hatte geheiratet.", "Er hatte ein Schiff gebaut.", "Er hatte geschlafen."], ["He had killed Medusa.", "He had got married.", "He had built a ship.", "He had slept."]),
    F("Wo war Andromeda?", "Where was Andromeda?", ["an einen Felsen gefesselt", "in einem Palast", "auf einem Schiff", "in einer Höhle"], ["chained to a rock", "in a palace", "on a ship", "in a cave"]),
    F("Womit besiegte Perseus das Ungeheuer?", "What did Perseus defeat the monster with?", ["mit dem Schwert", "mit dem Medusenhaupt", "mit Pfeilen", "mit einem Netz"], ["with his sword", "with Medusa's head", "with arrows", "with a net"])
  ],
  uebersetzen: [
    { s: 1, de: ["Plötzlich sah er ein Mädchen, das an einen Felsen gefesselt war.", "Plötzlich sah er ein Mädchen, das einen Felsen fesselte.", "Plötzlich wurde er von einem gefesselten Mädchen gesehen.", "Plötzlich sieht er ein Mädchen und fesselt es an einen Felsen."], en: ["Suddenly he saw a girl chained to a rock.", "Suddenly he saw a girl who was chaining a rock.", "Suddenly he was seen by a chained girl.", "Suddenly he sees a girl and chains her to a rock."] },
    { s: 3, de: ["Jenes Ungeheuer machte, als es aus dem Meer kam, großen Lärm.", "Dieses Ungeheuer kam aus dem Meer, weil es großen Lärm hörte.", "Jenes Ungeheuer, das ins Meer gekommen war, machte großen Lärm.", "Großer Lärm kam aus dem Meer zu jenem Ungeheuer."], en: ["That monster, coming out of the sea, made a great noise.", "This monster came out of the sea because it heard a great noise.", "That monster, which had come into the sea, made a great noise.", "A great noise came out of the sea to that monster."] },
    { s: 5, de: ["Andromeda, von Perseus befreit, freute sich.", "Andromeda befreite Perseus und freute sich.", "Andromeda freute sich, Perseus zu befreien.", "Andromeda wird von Perseus befreit werden und sich freuen."], en: ["Andromeda, freed by Perseus, rejoiced.", "Andromeda freed Perseus and rejoiced.", "Andromeda was glad to free Perseus.", "Andromeda will be freed by Perseus and will rejoice."] }
  ],
  grammatik: [
    F("Bestimme „vinctam“ (puellam … vinctam).", "Identify “vinctam” (puellam … vinctam).", ["PPP, Akk. Sg. f.", "PPA, Akk. Sg. f.", "Infinitiv Perfekt", "Perfekt, 1. Pers. Sg."], ["perfect passive participle, acc. sg. f.", "present active participle, acc. sg. f.", "perfect infinitive", "perfect, 1st sg."], "vinctam"),
    F("Welches Zeitverhältnis drückt das PPA „veniens“ aus?", "What time relation does the present participle “veniens” express?", ["gleichzeitig", "vorzeitig", "nachzeitig", "gar keins"], ["simultaneous", "prior", "subsequent", "none"], "veniens"),
    F("Worauf bezieht sich „liberata“?", "What does “liberata” refer to?", ["Andromeda", "Perseo", "monstrum", "gladio"], ["Andromeda", "Perseo", "monstrum", "gladio"], "Andromeda a Perseo liberata gaudebat."),
    F("Welche Form passt? ___ puella (jenes Mädchen)", "Which form fits? ___ puella (that girl)", ["illa", "ille", "illud", "illam"], ["illa", "ille", "illud", "illam"], "___ puella"),
    F("Was bedeutet „ipse“ in „Perseus ipse volavit“?", "What does “ipse” mean in “Perseus ipse volavit”?", ["selbst", "dieser", "jener", "derselbe"], ["himself", "this", "that", "the same"], "Perseus ipse")
  ] });

A({ boss: 8,
  titel: { de: "Lateinarbeit Nr. 4 – Klasse 7", en: "Latin test no. 4 – Year 7" },
  thema: { de: "idem, Ablativus absolutus (mit PPP, PPA und nominal)", en: "idem, ablative absolute (with perfect participle, present participle and nominal)" },
  text: { titel: "Daedalus et Icarus",
    einleitung: { de: "Der Erfinder Dädalus und sein Sohn Ikarus sind auf Kreta gefangen. Dädalus hat eine Idee.", en: "The inventor Daedalus and his son Icarus are trapped on Crete. Daedalus has an idea." },
    saetze: [
      { la: "Daedalus, rege Minoe invito, Cretam relinquere non poterat.", de: "Dädalus konnte Kreta gegen den Willen von König Minos nicht verlassen.", en: "Daedalus could not leave Crete against the will of King Minos." },
      { la: "Itaque pennis collectis alas fecit.", de: "Deshalb sammelte er Federn und machte Flügel.", en: "So he collected feathers and made wings." },
      { la: "Alis paratis filium monuit: „Semper eandem viam vola, quam ego!", de: "Als die Flügel fertig waren, ermahnte er seinen Sohn: „Flieg immer denselben Weg wie ich!", en: "When the wings were ready, he warned his son: “Always fly the same way as I do!" },
      { la: "Noli ad solem volare!“", de: "Flieg nicht zur Sonne!“", en: "Don't fly towards the sun!”" },
      { la: "Patre et filio volantibus Icarus mox monita patris neglexit.", de: "Während Vater und Sohn flogen, missachtete Ikarus bald die Ermahnungen des Vaters.", en: "While father and son were flying, Icarus soon ignored his father's warnings." },
      { la: "Cera alarum sole calido liquefacta Icarus in mare cecidit.", de: "Weil das Wachs der Flügel durch die heiße Sonne geschmolzen war, fiel Ikarus ins Meer.", en: "Because the wax of the wings had been melted by the hot sun, Icarus fell into the sea." },
      { la: "Daedalus idem consilium numquam iterum cepit.", de: "Dädalus fasste denselben Plan nie wieder.", en: "Daedalus never made the same plan again." }
    ],
    wortangaben: [["Daedalus, -i", "Dädalus (Erfinder)", "Daedalus (inventor)"], ["Minos, Minois", "Minos (König von Kreta)", "Minos (king of Crete)"], ["invitus, -a, -um", "gegen den Willen", "unwilling"], ["penna, -ae", "Feder", "feather"], ["colligere, collegi, collectum", "sammeln", "to collect"], ["ala, -ae", "Flügel", "wing"], ["volare", "fliegen", "to fly"], ["monitum, -i", "Ermahnung", "warning"], ["neglegere, neglexi", "missachten", "to ignore"], ["cera, -ae", "Wachs", "wax"], ["calidus, -a, -um", "heiß", "hot"], ["liquefacere, -feci, -factum", "schmelzen", "to melt"]] },
  verstehen: [
    F("Warum konnte Dädalus Kreta nicht verlassen?", "Why couldn't Daedalus leave Crete?", ["König Minos wollte es nicht.", "Es gab kein Schiff.", "Er war krank.", "Ikarus wollte bleiben."], ["King Minos did not want it.", "There was no ship.", "He was ill.", "Icarus wanted to stay."]),
    F("Wovor warnte Dädalus seinen Sohn?", "What did Daedalus warn his son about?", ["zur Sonne zu fliegen", "ins Wasser zu springen", "zu schnell zu laufen", "allein zu bleiben"], ["flying towards the sun", "jumping into the water", "running too fast", "staying alone"]),
    F("Warum stürzte Ikarus ab?", "Why did Icarus fall?", ["Das Wachs schmolz in der Sonne.", "Ein Sturm kam auf.", "Ein Vogel griff ihn an.", "Sein Vater ließ ihn los."], ["The wax melted in the sun.", "A storm came up.", "A bird attacked him.", "His father let go of him."])
  ],
  uebersetzen: [
    { s: 1, de: ["Deshalb sammelte er Federn und machte Flügel.", "Deshalb machte er Federn aus gesammelten Flügeln.", "Deshalb wurden die Federn gesammelt und von Flügeln gemacht.", "Deshalb sammelte er die Flügel, die er gemacht hatte."], en: ["So he collected feathers and made wings.", "So he made feathers out of collected wings.", "So the feathers were collected and made by wings.", "So he collected the wings he had made."] },
    { s: 4, de: ["Während Vater und Sohn flogen, missachtete Ikarus bald die Ermahnungen des Vaters.", "Nachdem Vater und Sohn geflogen waren, ermahnte Ikarus den Vater.", "Vater und Sohn flogen, weil Ikarus die Ermahnungen beachtete.", "Während Ikarus flog, missachtete der Vater die Ermahnungen des Sohnes."], en: ["While father and son were flying, Icarus soon ignored his father's warnings.", "After father and son had flown, Icarus warned his father.", "Father and son flew because Icarus heeded the warnings.", "While Icarus was flying, the father ignored his son's warnings."] },
    { s: 6, de: ["Dädalus fasste denselben Plan nie wieder.", "Dädalus fasste nie wieder einen anderen Plan.", "Derselbe Plan nahm Dädalus nie wieder gefangen.", "Dädalus hatte denselben Plan immer wieder."], en: ["Daedalus never made the same plan again.", "Daedalus never made another plan again.", "The same plan never captured Daedalus again.", "Daedalus had the same plan again and again."] }
  ],
  grammatik: [
    F("Welche Konstruktion ist „pennis collectis“?", "What construction is “pennis collectis”?", ["Ablativus absolutus mit PPP", "Ablativus absolutus mit PPA", "AcI", "Participium coniunctum im Nominativ"], ["ablative absolute with perfect participle", "ablative absolute with present participle", "accusative + infinitive", "participium coniunctum in the nominative"], "pennis collectis"),
    F("Zeitverhältnis in „patre et filio volantibus“?", "Time relation in “patre et filio volantibus”?", ["gleichzeitig (während)", "vorzeitig (nachdem)", "nachzeitig", "keins"], ["simultaneous (while)", "prior (after)", "subsequent", "none"], "patre et filio volantibus"),
    F("Wie übersetzt man den nominalen Abl. abs. „rege Minoe invito“ am besten?", "How is the nominal ablative absolute “rege Minoe invito” best translated?", ["gegen den Willen von König Minos", "nachdem König Minos eingeladen hatte", "mit König Minos als Gast", "weil König Minos fliegen wollte"], ["against the will of King Minos", "after King Minos had invited", "with King Minos as a guest", "because King Minos wanted to fly"], "rege Minoe invito"),
    F("Welche Form von „idem“ passt? ___ viam (denselben Weg)", "Which form of “idem” fits? ___ viam (the same way)", ["eandem", "eundem", "idem", "eadem"], ["eandem", "eundem", "idem", "eadem"], "___ viam"),
    F("Bestimme „cecidit“.", "Identify “cecidit”.", ["3. Pers. Sg. Perfekt von cadere", "3. Pers. Sg. Präsens von caedere", "3. Pers. Sg. Futur von cadere", "Infinitiv Perfekt"], ["3rd sg. perfect of cadere", "3rd sg. present of caedere", "3rd sg. future of cadere", "perfect infinitive"], "cecidit")
  ] });
})();
