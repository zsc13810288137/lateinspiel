// Schriftrollen Klasse 7: Zusatzgeschichten zu den Lektionen (frei nacherzählt nach den Z-Texten von prima N)
(() => {
const GL = {"heri": {"de": "gestern", "en": "yesterday"}, "paris": {"de": "Paris (Name)", "en": "Paris (name)"}, "troianorum": {"de": "der Trojaner", "en": "of the Trojans"}, "spartam": {"de": "nach Sparta", "en": "to Sparta"}, "menelaus": {"de": "Menelaos (Name)", "en": "Menelaus (name)"}, "ut": {"de": "wie; damit", "en": "like; so that"}, "helenam": {"de": "Helena (Akk.)", "en": "Helen (acc.)"}, "helenae": {"de": "Helena (Dat.)", "en": "to Helen"}, "custos": {"de": "der Wächter", "en": "the guard"}, "venus": {"de": "Venus (Göttin der Liebe)", "en": "Venus (goddess of love)"}, "culpam": {"de": "die Schuld (Akk.)", "en": "the blame (acc.)"}, "dea": {"de": "die Göttin", "en": "the goddess"}, "amorem": {"de": "die Liebe (Akk.)", "en": "love (acc.)"}, "iratus": {"de": "zornig", "en": "angry"}, "graecos": {"de": "die Griechen (Akk.)", "en": "the Greeks (acc.)"}, "graecis": {"de": "den Griechen (Dat.)", "en": "to the Greeks"}, "graeci": {"de": "die Griechen", "en": "the Greeks"}, "accepit": {"de": "er/sie nahm auf", "en": "he/she welcomed"}, "regia": {"de": "aus dem Palast", "en": "from the palace"}, "regiam": {"de": "den Palast (Akk.)", "en": "the palace (acc.)"}, "nessus": {"de": "Nessus (Kentaur)", "en": "Nessus (centaur)"}, "nessum": {"de": "Nessus (Akk.)", "en": "Nessus (acc.)"}, "centaurus": {"de": "der Kentaur", "en": "the centaur"}, "trans": {"de": "über … hinüber", "en": "across"}, "fluvium": {"de": "den Fluss", "en": "the river"}, "media": {"de": "mitten in", "en": "in the middle of"}, "deianira": {"de": "Deianira (Name)", "en": "Deianira (name)"}, "deianiram": {"de": "Deianira (Akk.)", "en": "Deianira (acc.)"}, "deianirae": {"de": "Deianira (Dat.)", "en": "to Deianira"}, "hercules": {"de": "Herkules (Held)", "en": "Hercules (hero)"}, "herculis": {"de": "des Herkules", "en": "of Hercules"}, "herculi": {"de": "dem Herkules", "en": "to Hercules"}, "sagittam": {"de": "den Pfeil", "en": "the arrow"}, "vulneravit": {"de": "er verwundete", "en": "he wounded"}, "sanguinem": {"de": "das Blut (Akk.)", "en": "the blood (acc.)"}, "sanguine": {"de": "mit dem Blut", "en": "with the blood"}, "sic": {"de": "so", "en": "so"}, "dolum": {"de": "die List (Akk.)", "en": "the trick (acc.)"}, "dolorem": {"de": "den Schmerz", "en": "the pain"}, "portabo": {"de": "ich werde tragen", "en": "I will carry"}, "temptavit": {"de": "er versuchte", "en": "he tried"}, "moriens": {"de": "sterbend", "en": "dying"}, "dis": {"de": "den Göttern", "en": "to the gods"}, "ago": {"de": "ich mache (gratias ago: ich danke)", "en": "I do (gratias ago: I thank)"}, "duxerunt": {"de": "sie haben geführt", "en": "they have led"}, "caesia": {"de": "Caesia (Name)", "en": "Caesia (name)"}, "lucius": {"de": "Lucius (Name)", "en": "Lucius (name)"}, "ignosce": {"de": "verzeih!", "en": "forgive!"}, "ipsa": {"de": "selbst", "en": "herself"}, "athenas": {"de": "nach Athen", "en": "to Athens"}, "philosophiam": {"de": "die Philosophie", "en": "philosophy"}, "clam": {"de": "heimlich", "en": "secretly"}, "discere": {"de": "lernen", "en": "to learn"}, "tacuit": {"de": "er/sie schwieg", "en": "he/she was silent"}, "risit": {"de": "er/sie lachte", "en": "he/she laughed"}, "dixisti": {"de": "du hast gesagt", "en": "you said"}, "libenter": {"de": "gern", "en": "gladly"}, "magistrum": {"de": "den Lehrer", "en": "the teacher"}, "dedissem": {"de": "ich hätte gegeben", "en": "I would have given"}, "laeti": {"de": "froh, fröhlich", "en": "happy"}, "cacus": {"de": "Cacus (Riese)", "en": "Cacus (giant)"}, "cacum": {"de": "Cacus (Akk.)", "en": "Cacus (acc.)"}, "monstrum": {"de": "das Ungeheuer", "en": "the monster"}, "terribile": {"de": "schrecklich", "en": "terrible"}, "quattuor": {"de": "vier", "en": "four"}, "boves": {"de": "die Rinder", "en": "the cattle"}, "boum": {"de": "der Rinder", "en": "of the cattle"}, "caudas": {"de": "die Schwänze", "en": "the tails"}, "vestigia": {"de": "die Spuren", "en": "the tracks"}, "retro": {"de": "rückwärts", "en": "backwards"}, "spelunca": {"de": "aus der Höhle", "en": "from the cave"}, "mugitum": {"de": "das Muhen", "en": "the mooing"}, "saxum": {"de": "den Felsen", "en": "the rock"}, "ingens": {"de": "riesig", "en": "huge"}, "removit": {"de": "er räumte weg", "en": "he moved away"}, "clava": {"de": "mit der Keule", "en": "with the club"}, "incolae": {"de": "die Bewohner", "en": "the inhabitants"}, "heroem": {"de": "den Helden", "en": "the hero"}, "quasi": {"de": "wie, gleichsam", "en": "as if, like"}, "laudaverunt": {"de": "sie lobten", "en": "they praised"}, "ulixes": {"de": "Odysseus (Held)", "en": "Odysseus (hero)"}, "ligneum": {"de": "hölzern", "en": "wooden"}, "aedificate": {"de": "baut!", "en": "build!"}, "latebant": {"de": "sie versteckten sich", "en": "they were hiding"}, "abierunt": {"de": "sie gingen weg", "en": "they went away"}, "troiani": {"de": "die Trojaner", "en": "the Trojans"}, "laocoon": {"de": "Laokoon (Priester)", "en": "Laocoon (priest)"}, "sacerdos": {"de": "der Priester", "en": "the priest"}, "danaos": {"de": "die Griechen (Akk.)", "en": "the Greeks (acc.)"}, "ferentes": {"de": "bringend", "en": "bringing"}, "descenderunt": {"de": "sie stiegen herab", "en": "they climbed down"}, "croesus": {"de": "Krösus (König)", "en": "Croesus (king)"}, "croesum": {"de": "Krösus (Akk.)", "en": "Croesus (acc.)"}, "pretiosis": {"de": "kostbar", "en": "precious"}, "delphos": {"de": "nach Delphi", "en": "to Delphi"}, "pythia": {"de": "die Pythia (Priesterin)", "en": "the Pythia (priestess)"}, "halyn": {"de": "den Halys (Fluss)", "en": "the Halys (river)"}, "flumen": {"de": "der Fluss", "en": "the river"}, "delebis": {"de": "du wirst zerstören", "en": "you will destroy"}, "delebo": {"de": "ich werde zerstören", "en": "I will destroy"}, "deleverat": {"de": "er hatte zerstört", "en": "he had destroyed"}, "persarum": {"de": "der Perser", "en": "of the Persians"}, "persae": {"de": "die Perser", "en": "the Persians"}, "exercitu": {"de": "mit dem Heer", "en": "with the army"}, "lydos": {"de": "die Lyder", "en": "the Lydians"}, "vicerunt": {"de": "sie besiegten", "en": "they defeated"}, "ceperunt": {"de": "sie nahmen gefangen", "en": "they captured"}, "iuppiter": {"de": "Jupiter (Göttervater)", "en": "Jupiter (king of the gods)"}, "ignem": {"de": "das Feuer", "en": "fire"}, "dederat": {"de": "er hatte gegeben", "en": "he had given"}, "prometheus": {"de": "Prometheus (Titan)", "en": "Prometheus (Titan)"}, "prometheum": {"de": "Prometheus (Akk.)", "en": "Prometheus (acc.)"}, "caelum": {"de": "den Himmel", "en": "the sky"}, "caelo": {"de": "am Himmel", "en": "in the sky"}, "ferula": {"de": "im Stängel", "en": "in the stalk"}, "cava": {"de": "hohl", "en": "hollow"}, "abstulit": {"de": "er nahm weg", "en": "he took away"}, "coquere": {"de": "kochen", "en": "to cook"}, "caucaso": {"de": "am Kaukasus", "en": "in the Caucasus"}, "vinxit": {"de": "er fesselte", "en": "he chained"}, "cotidie": {"de": "täglich", "en": "every day"}, "aquila": {"de": "der Adler", "en": "the eagle"}, "aquilam": {"de": "den Adler", "en": "the eagle"}, "iecur": {"de": "die Leber", "en": "the liver"}, "edebat": {"de": "er fraß", "en": "he ate"}, "annos": {"de": "Jahre", "en": "years"}, "brutus": {"de": "Brutus (Name)", "en": "Brutus (name)"}, "cassius": {"de": "Cassius (Name)", "en": "Cassius (name)"}, "caesarem": {"de": "Cäsar (Akk.)", "en": "Caesar (acc.)"}, "caesaris": {"de": "des Cäsar", "en": "of Caesar"}, "tiberim": {"de": "in den Tiber", "en": "into the Tiber"}, "volebant": {"de": "sie wollten", "en": "they wanted"}, "antonius": {"de": "Antonius (Name)", "en": "Antony (name)"}, "eos": {"de": "sie (Akk.)", "en": "them"}, "funus": {"de": "das Begräbnis", "en": "the funeral"}, "publicum": {"de": "öffentlich", "en": "public"}, "plebs": {"de": "das Volk", "en": "the common people"}, "flebat": {"de": "weinte", "en": "was weeping"}, "cremabat": {"de": "verbrannte", "en": "was burning"}, "honorem": {"de": "die Ehre", "en": "honour"}, "dabant": {"de": "sie gaben", "en": "they gave"}, "septem": {"de": "sieben", "en": "seven"}, "stella": {"de": "der Stern", "en": "the star"}, "crinita": {"de": "behaart (stella crinita: Komet)", "en": "hairy (stella crinita: comet)"}, "lucebat": {"de": "leuchtete", "en": "was shining"}, "anima": {"de": "die Seele", "en": "the soul"}, "phaethon": {"de": "Phaëthon (Name)", "en": "Phaethon (name)"}, "sol": {"de": "Sol (Sonnengott)", "en": "Sol (sun god)"}, "solis": {"de": "des Sol", "en": "of Sol"}, "da": {"de": "gib!", "en": "give!"}, "iuravit": {"de": "er schwor", "en": "he swore"}, "quidquid": {"de": "was auch immer", "en": "whatever"}, "dabo": {"de": "ich werde geben", "en": "I will give"}, "currum": {"de": "den Wagen", "en": "the chariot"}, "patris": {"de": "des Vaters", "en": "of the father"}, "voluit": {"de": "er wollte", "en": "he wanted"}, "feroces": {"de": "wild", "en": "wild"}, "periculosa": {"de": "gefährlich", "en": "dangerous"}, "terra": {"de": "die Erde", "en": "the earth"}, "terram": {"de": "die Erde (Akk.)", "en": "the earth (acc.)"}, "fulmen": {"de": "den Blitz", "en": "the thunderbolt"}, "cecidit": {"de": "er fiel", "en": "he fell"}, "plinius": {"de": "Plinius (Name)", "en": "Pliny (name)"}, "calpurniae": {"de": "Calpurnia (Dat.)", "en": "to Calpurnia"}, "absentiam": {"de": "die Abwesenheit", "en": "absence"}, "aegre": {"de": "schwer, mit Mühe", "en": "with difficulty"}, "ferre": {"de": "ertragen", "en": "to bear"}, "libellos": {"de": "die Büchlein", "en": "the little books"}, "manus": {"de": "die Hände", "en": "the hands"}, "saepe": {"de": "oft", "en": "often"}, "epistulas": {"de": "die Briefe", "en": "the letters"}, "noctu": {"de": "nachts", "en": "at night"}, "imago": {"de": "das Bild", "en": "the image"}, "vale": {"de": "leb wohl!", "en": "farewell!"}, "neptunus": {"de": "Neptun (Meeresgott)", "en": "Neptune (sea god)"}, "movet": {"de": "bewegt", "en": "moves"}, "movetur": {"de": "wird bewegt", "en": "is moved"}, "thales": {"de": "Thales (Philosoph)", "en": "Thales (philosopher)"}, "thalem": {"de": "Thales (Akk.)", "en": "Thales (acc.)"}, "nolite": {"de": "(nolite + Inf.) …t nicht!", "en": "(nolite + inf.) don't …!"}, "natat": {"de": "schwimmt", "en": "floats"}, "sicut": {"de": "wie", "en": "like"}, "mari": {"de": "auf dem Meer", "en": "on the sea"}, "mirabantur": {"de": "sie wunderten sich", "en": "they were amazed"}, "ergo": {"de": "also", "en": "so, therefore"}, "scimus": {"de": "wir wissen", "en": "we know"}, "memmius": {"de": "Memmius (Name)", "en": "Memmius (name)"}, "lucretius": {"de": "Lukrez (Dichter)", "en": "Lucretius (poet)"}, "dic": {"de": "sag!", "en": "tell!"}, "epicurum": {"de": "Epikur (Akk.)", "en": "Epicurus (acc.)"}, "epicurus": {"de": "Epikur (Philosoph)", "en": "Epicurus (philosopher)"}, "metu": {"de": "von der Angst", "en": "from fear"}, "igitur": {"de": "also", "en": "so, therefore"}, "tranquillus": {"de": "ruhig", "en": "calm"}, "fideles": {"de": "treu", "en": "loyal"}, "parva": {"de": "klein", "en": "small"}, "laii": {"de": "des Laios", "en": "of Laius"}, "oedipus": {"de": "Ödipus (König)", "en": "Oedipus (king)"}, "vatem": {"de": "den Seher", "en": "the seer"}, "tiresiam": {"de": "Teiresias (Akk.)", "en": "Tiresias (acc.)"}, "tiresias": {"de": "Teiresias (Seher)", "en": "Tiresias (seer)"}, "nomen": {"de": "den Namen", "en": "the name"}, "expulit": {"de": "er jagte fort", "en": "he drove away"}, "pastor": {"de": "der Hirte", "en": "the shepherd"}, "veritatem": {"de": "die Wahrheit", "en": "the truth"}, "thebani": {"de": "die Thebaner", "en": "the Thebans"}, "salvi": {"de": "gerettet", "en": "safe"}, "essent": {"de": "sie wären", "en": "they would be"}};
const R = r => Lateinspiel.rolle(Object.assign(r, { glossar: Object.assign({}, GL, r.glossar) }));
const F = (de, en, ade, aen) => ({ de, en, a: { de: ade, en: aen } });

R({ nr: 17, titel: { de: "Wer hat die schöne Helena geraubt?", en: "Who carried off beautiful Helen?" },
  einleitung: { de: "In Sparta streiten zwei Wächter, wer an Helenas Verschwinden schuld ist.", en: "In Sparta two guards argue about who is to blame for Helen's disappearance." },
  glossar: {},
  saetze: [
    { la: "Heri Paris, filius regis Troianorum, Spartam venit.", de: "Gestern kam Paris, der Sohn des Königs der Trojaner, nach Sparta.", en: "Yesterday Paris, the son of the Trojan king, came to Sparta." },
    { la: "Menelaus eum ut amicum accepit et cenam magnam paravit.", de: "Menelaos nahm ihn wie einen Freund auf und bereitete ein großes Essen vor.", en: "Menelaus welcomed him like a friend and prepared a big dinner." },
    { la: "Sed nocte Paris Helenam e regia duxit et ad navem properavit.", de: "Aber in der Nacht führte Paris Helena aus dem Palast und eilte zum Schiff.", en: "But at night Paris led Helen out of the palace and hurried to the ship." },
    { la: "Primus custos clamavit: „Paris Helenam rapuit!“", de: "Der erste Wächter rief: „Paris hat Helena geraubt!“", en: "The first guard shouted: “Paris carried Helen off!”" },
    { la: "Alter custos respondit: „Non Paris, sed Venus culpam habet. Nam dea Helenae amorem dedit.“", de: "Der andere Wächter antwortete: „Nicht Paris, sondern Venus ist schuld. Denn die Göttin gab Helena die Liebe ein.“", en: "The other guard replied: “Not Paris but Venus is to blame. For the goddess gave Helen love.”" },
    { la: "Menelaus autem iratus Graecos ad bellum vocavit.", de: "Menelaos aber rief zornig die Griechen zum Krieg.", en: "But Menelaus angrily called the Greeks to war." }
  ],
  fragen: [
    F("Wie empfing Menelaos den Paris?", "How did Menelaus welcome Paris?", ["wie einen Freund", "wie einen Feind", "gar nicht", "mit Soldaten"], ["like a friend", "like an enemy", "not at all", "with soldiers"]),
    F("Wen hält der zweite Wächter für schuldig?", "Whom does the second guard blame?", ["Venus", "Paris", "Menelaos", "Helena"], ["Venus", "Paris", "Menelaus", "Helen"]),
    F("Was tut Menelaos am Ende?", "What does Menelaus do at the end?", ["Er ruft die Griechen zum Krieg.", "Er verzeiht Paris.", "Er fährt allein nach Troja.", "Er feiert ein Fest."], ["He calls the Greeks to war.", "He forgives Paris.", "He sails to Troy alone.", "He throws a party."])
  ] });

R({ nr: 18, titel: { de: "Herkules und Deianira", en: "Hercules and Deianira" },
  einleitung: { de: "Herkules und seine Frau Deianira kommen an einen reißenden Fluss. Dort wartet der Kentaur Nessus.", en: "Hercules and his wife Deianira reach a raging river. The centaur Nessus is waiting there." },
  glossar: {},
  saetze: [
    { la: "Nessus centaurus dixit: „Ego uxorem tuam trans fluvium portabo.“", de: "Der Kentaur Nessus sagte: „Ich werde deine Frau über den Fluss tragen.“", en: "The centaur Nessus said: “I will carry your wife across the river.”" },
    { la: "In media aqua autem Deianiram rapere temptavit.", de: "Mitten im Wasser aber versuchte er, Deianira zu entführen.", en: "But in the middle of the water he tried to carry Deianira off." },
    { la: "Statim Hercules sagittam misit et Nessum vulneravit.", de: "Sofort schoss Herkules einen Pfeil ab und verwundete Nessus.", en: "At once Hercules shot an arrow and wounded Nessus." },
    { la: "Moriens centaurus Deianirae dixit: „Sume sanguinem meum! Sic amorem mariti semper tenebis.“", de: "Sterbend sagte der Kentaur zu Deianira: „Nimm mein Blut! So wirst du die Liebe deines Mannes immer behalten.“", en: "Dying, the centaur told Deianira: “Take my blood! That way you will always keep your husband's love.”" },
    { la: "Deianira verbis credidit – sed Nessus dolum paraverat.", de: "Deianira glaubte den Worten – aber Nessus hatte eine List vorbereitet.", en: "Deianira believed the words – but Nessus had prepared a trick." },
    { la: "Postea vestis cum sanguine Herculi magnum dolorem dedit.", de: "Später brachte das Gewand mit dem Blut Herkules großen Schmerz.", en: "Later the robe with the blood brought Hercules great pain." }
  ],
  fragen: [
    F("Was versprach Nessus?", "What did Nessus promise?", ["Deianira über den Fluss zu tragen", "eine Brücke zu bauen", "Herkules zu helfen", "ein Boot zu holen"], ["to carry Deianira across the river", "to build a bridge", "to help Hercules", "to fetch a boat"]),
    F("Womit verwundete Herkules den Kentauren?", "What did Hercules wound the centaur with?", ["mit einem Pfeil", "mit einer Keule", "mit einem Stein", "mit einem Schwert"], ["with an arrow", "with a club", "with a stone", "with a sword"]),
    F("Was war das Blut des Nessus wirklich?", "What was Nessus' blood really?", ["eine List, die Herkules schadete", "ein Liebeszauber", "ein Heilmittel", "ein Geschenk der Götter"], ["a trick that harmed Hercules", "a love charm", "a medicine", "a gift from the gods"])
  ] });

R({ nr: 19, titel: { de: "Ein unverhofftes Wiedersehen", en: "An unexpected reunion" },
  einleitung: { de: "Senator Lucius hat seine Tochter Caesia lange gesucht. Endlich findet er sie auf einem Schiff.", en: "Senator Lucius has searched for his daughter Caesia for a long time. At last he finds her on a ship." },
  glossar: {},
  saetze: [
    { la: "Lucius: „Dis gratias ago! Nam me ad filiam duxerunt.“", de: "Lucius: „Ich danke den Göttern! Denn sie haben mich zu meiner Tochter geführt.“", en: "Lucius: “I thank the gods! For they have led me to my daughter.”" },
    { la: "Caesia: „Pater, ignosce mihi! Neque piratae me rapuerunt.“", de: "Caesia: „Vater, verzeih mir! Mich haben gar keine Piraten entführt.“", en: "Caesia: “Father, forgive me! No pirates carried me off.”" },
    { la: "„Ego ipsa clam Athenas navigavi, quod philosophiam discere cupivi.“", de: "„Ich selbst bin heimlich nach Athen gesegelt, weil ich Philosophie lernen wollte.“", en: "“I myself secretly sailed to Athens because I wanted to learn philosophy.”" },
    { la: "Lucius primo tacuit, deinde risit.", de: "Lucius schwieg zuerst, dann lachte er.", en: "At first Lucius was silent, then he laughed." },
    { la: "„Filia mea, cur id mihi non dixisti? Libenter tibi magistrum bonum dedissem.“", de: "„Meine Tochter, warum hast du mir das nicht gesagt? Gern hätte ich dir einen guten Lehrer gegeben.“", en: "“My daughter, why didn't you tell me? I would gladly have given you a good teacher.”" },
    { la: "Tum pater et filia laeti Romam navigaverunt.", de: "Dann segelten Vater und Tochter fröhlich nach Rom.", en: "Then father and daughter happily sailed to Rome." }
  ],
  fragen: [
    F("Warum war Caesia wirklich verschwunden?", "Why had Caesia really disappeared?", ["Sie wollte in Athen Philosophie lernen.", "Piraten hatten sie entführt.", "Sie hatte sich verlaufen.", "Sie wollte heiraten."], ["She wanted to learn philosophy in Athens.", "Pirates had kidnapped her.", "She had got lost.", "She wanted to get married."]),
    F("Wie reagiert Lucius schließlich?", "How does Lucius finally react?", ["Er lacht und verzeiht.", "Er schimpft laut.", "Er weint.", "Er geht weg."], ["He laughs and forgives.", "He scolds loudly.", "He cries.", "He walks away."]),
    F("Wem dankt Lucius zuerst?", "Whom does Lucius thank first?", ["den Göttern", "den Piraten", "dem Kapitän", "seiner Frau"], ["the gods", "the pirates", "the captain", "his wife"])
  ] });

R({ nr: 20, titel: { de: "Herkules besiegt den Riesen Cacus", en: "Hercules defeats the giant Cacus" },
  einleitung: { de: "Herkules kommt mit den Rindern des Geryon nach Italien – an den Ort, wo später Rom liegen wird.", en: "Hercules arrives in Italy with Geryon's cattle – at the place where Rome will later stand." },
  glossar: {},
  saetze: [
    { la: "Nocte Cacus, monstrum terribile, quattuor boves Herculis rapuit.", de: "In der Nacht raubte Cacus, ein schreckliches Ungeheuer, vier Rinder des Herkules.", en: "At night Cacus, a terrible monster, stole four of Hercules' cattle." },
    { la: "Caudas boum traxit, ut vestigia retro ducerent.", de: "Er zog die Rinder an den Schwänzen, damit die Spuren rückwärts führten.", en: "He dragged the cattle by their tails so that the tracks led backwards." },
    { la: "Mane Hercules boves quaesivit, sed vestigia eum fefellerunt.", de: "Am Morgen suchte Herkules die Rinder, aber die Spuren täuschten ihn.", en: "In the morning Hercules looked for the cattle, but the tracks fooled him." },
    { la: "Subito e spelunca mugitum audivit.", de: "Plötzlich hörte er aus einer Höhle ein Muhen.", en: "Suddenly he heard mooing from a cave." },
    { la: "Hercules saxum ingens removit et Cacum clava vicit.", de: "Herkules wälzte einen riesigen Felsen weg und besiegte Cacus mit der Keule.", en: "Hercules rolled away a huge rock and defeated Cacus with his club." },
    { la: "Incolae laeti heroem quasi deum laudaverunt.", de: "Die Bewohner lobten den Helden fröhlich wie einen Gott.", en: "The inhabitants happily praised the hero like a god." }
  ],
  fragen: [
    F("Wie versteckte Cacus den Diebstahl?", "How did Cacus hide the theft?", ["Er zog die Rinder rückwärts.", "Er malte die Rinder an.", "Er verkaufte sie sofort.", "Er versteckte sie im Fluss."], ["He dragged the cattle backwards.", "He painted the cattle.", "He sold them at once.", "He hid them in the river."]),
    F("Wie fand Herkules die Rinder?", "How did Hercules find the cattle?", ["Er hörte sie muhen.", "Ein Vogel zeigte es ihm.", "Cacus verriet es.", "Er folgte den Spuren."], ["He heard them mooing.", "A bird showed him.", "Cacus told him.", "He followed the tracks."]),
    F("Womit besiegte Herkules Cacus?", "What did Hercules defeat Cacus with?", ["mit der Keule", "mit Pfeil und Bogen", "mit einem Netz", "mit Feuer"], ["with his club", "with bow and arrow", "with a net", "with fire"])
  ] });

R({ nr: 21, titel: { de: "Das hölzerne Pferd", en: "The wooden horse" },
  einleitung: { de: "Zehn Jahre schon kämpfen die Griechen vor Troja. Da hat Odysseus eine Idee.", en: "For ten years the Greeks have been fighting outside Troy. Then Odysseus has an idea." },
  glossar: {},
  saetze: [
    { la: "Ulixes Graecis dixit: „Equum ligneum magnum aedificate!“", de: "Odysseus sagte zu den Griechen: „Baut ein großes hölzernes Pferd!“", en: "Odysseus said to the Greeks: “Build a big wooden horse!”" },
    { la: "Fortissimi milites in equo latebant, ceteri abierunt.", de: "Die tapfersten Soldaten versteckten sich im Pferd, die übrigen gingen weg.", en: "The bravest soldiers hid inside the horse, the rest went away." },
    { la: "Troiani equum viderunt et gaudebant: „Graeci fugerunt!“", de: "Die Trojaner sahen das Pferd und freuten sich: „Die Griechen sind geflohen!“", en: "The Trojans saw the horse and rejoiced: “The Greeks have fled!”" },
    { la: "Laocoon sacerdos clamavit: „Timeo Danaos et dona ferentes!“", de: "Der Priester Laokoon rief: „Ich fürchte die Griechen, auch wenn sie Geschenke bringen!“", en: "The priest Laocoon shouted: “I fear the Greeks even when they bring gifts!”" },
    { la: "Sed Troiani equum in urbem traxerunt.", de: "Aber die Trojaner zogen das Pferd in die Stadt.", en: "But the Trojans dragged the horse into the city." },
    { la: "Nocte Graeci ex equo descenderunt et portas aperuerunt.", de: "In der Nacht stiegen die Griechen aus dem Pferd und öffneten die Tore.", en: "At night the Greeks climbed out of the horse and opened the gates." }
  ],
  fragen: [
    F("Wessen Idee war das Pferd?", "Whose idea was the horse?", ["die des Odysseus", "die des Laokoon", "die der Trojaner", "die des Achill"], ["Odysseus'", "Laocoon's", "the Trojans'", "Achilles'"]),
    F("Was dachten die Trojaner?", "What did the Trojans think?", ["Die Griechen sind geflohen.", "Das Pferd ist gefährlich.", "Die Götter sind zornig.", "Es kommt ein Sturm."], ["The Greeks have fled.", "The horse is dangerous.", "The gods are angry.", "A storm is coming."]),
    F("Wer warnte die Trojaner?", "Who warned the Trojans?", ["der Priester Laokoon", "König Priamos", "Odysseus", "Helena"], ["the priest Laocoon", "King Priam", "Odysseus", "Helen"])
  ] });

R({ nr: 23, titel: { de: "König Krösus und das Orakel", en: "King Croesus and the oracle" },
  einleitung: { de: "Krösus, der reiche König der Lyder, will gegen die Perser Krieg führen. Vorher fragt er das Orakel in Delphi.", en: "Croesus, the rich king of Lydia, wants to wage war on the Persians. First he asks the oracle at Delphi." },
  glossar: {},
  saetze: [
    { la: "Croesus nuntios cum donis pretiosis Delphos misit.", de: "Krösus schickte Boten mit kostbaren Geschenken nach Delphi.", en: "Croesus sent messengers with precious gifts to Delphi." },
    { la: "Pythia respondit: „Si Halyn flumen transieris, magnum regnum delebis.“", de: "Die Pythia antwortete: „Wenn du den Fluss Halys überschreitest, wirst du ein großes Reich zerstören.“", en: "The Pythia replied: “If you cross the river Halys, you will destroy a great empire.”" },
    { la: "Croesus gaudebat: „Regnum Persarum delebo!“", de: "Krösus freute sich: „Ich werde das Reich der Perser zerstören!“", en: "Croesus rejoiced: “I will destroy the Persian empire!”" },
    { la: "Itaque cum exercitu flumen transiit.", de: "Deshalb überschritt er mit dem Heer den Fluss.", en: "So he crossed the river with his army." },
    { la: "Sed Persae Lydos vicerunt et Croesum ceperunt.", de: "Aber die Perser besiegten die Lyder und nahmen Krösus gefangen.", en: "But the Persians defeated the Lydians and captured Croesus." },
    { la: "Tum Croesus intellexit: Regnum suum deleverat.", de: "Da verstand Krösus: Er hatte sein eigenes Reich zerstört.", en: "Then Croesus understood: he had destroyed his own empire." }
  ],
  fragen: [
    F("Was sagte das Orakel?", "What did the oracle say?", ["Du wirst ein großes Reich zerstören.", "Du wirst sicher siegen.", "Bleib zu Hause.", "Die Perser sind deine Freunde."], ["You will destroy a great empire.", "You will surely win.", "Stay at home.", "The Persians are your friends."]),
    F("Welches Reich wurde wirklich zerstört?", "Which empire was really destroyed?", ["das Reich des Krösus", "das Reich der Perser", "Griechenland", "Ägypten"], ["Croesus' own empire", "the Persian empire", "Greece", "Egypt"]),
    F("Was lehrt die Geschichte?", "What does the story teach?", ["Orakel können zweideutig sein.", "Reichtum macht unbesiegbar.", "Flüsse sind gefährlich.", "Geschenke helfen immer."], ["Oracles can be ambiguous.", "Wealth makes you invincible.", "Rivers are dangerous.", "Gifts always help."])
  ] });

R({ nr: 24, titel: { de: "Prometheus hilft den Menschen", en: "Prometheus helps humankind" },
  einleitung: { de: "Die ersten Menschen frieren in der Dunkelheit. Der Titan Prometheus hat Mitleid mit ihnen.", en: "The first people are freezing in the dark. The Titan Prometheus feels sorry for them." },
  glossar: {},
  saetze: [
    { la: "Iuppiter hominibus ignem non dederat.", de: "Jupiter hatte den Menschen das Feuer nicht gegeben.", en: "Jupiter had not given fire to humans." },
    { la: "Prometheus autem clam in caelum ascendit et ignem in ferula cava abstulit.", de: "Prometheus aber stieg heimlich in den Himmel und nahm das Feuer in einem hohlen Stängel mit.", en: "But Prometheus secretly climbed up to the sky and took fire away in a hollow stalk." },
    { la: "Homines laeti erant: Nunc cibum coquere et ferrum facere poterant.", de: "Die Menschen waren froh: Jetzt konnten sie Essen kochen und Eisen schmieden.", en: "The people were happy: now they could cook food and forge iron." },
    { la: "Iuppiter autem iratus Prometheum in monte Caucaso vinxit.", de: "Jupiter aber ließ Prometheus zornig am Kaukasus-Gebirge fesseln.", en: "But Jupiter angrily had Prometheus chained to the Caucasus mountains." },
    { la: "Cotidie aquila ad eum volabat et iecur eius edebat.", de: "Täglich flog ein Adler zu ihm und fraß seine Leber.", en: "Every day an eagle flew to him and ate his liver." },
    { la: "Multos annos post Hercules aquilam necavit et Prometheum liberavit.", de: "Viele Jahre später tötete Herkules den Adler und befreite Prometheus.", en: "Many years later Hercules killed the eagle and freed Prometheus." }
  ],
  fragen: [
    F("Was brachte Prometheus den Menschen?", "What did Prometheus bring to humans?", ["das Feuer", "das Wasser", "das Gold", "den Wein"], ["fire", "water", "gold", "wine"]),
    F("Wie wurde Prometheus bestraft?", "How was Prometheus punished?", ["Er wurde an einen Berg gefesselt.", "Er wurde verbannt.", "Er musste Steine rollen.", "Er wurde in ein Tier verwandelt."], ["He was chained to a mountain.", "He was banished.", "He had to roll stones.", "He was turned into an animal."]),
    F("Wer befreite ihn?", "Who freed him?", ["Herkules", "Jupiter", "Merkur", "ein Adler"], ["Hercules", "Jupiter", "Mercury", "an eagle"])
  ] });

R({ nr: 25, titel: { de: "Cäsar – ein Gott?", en: "Caesar – a god?" },
  einleitung: { de: "Manche berühmten Römer wurden nach ihrem Tod wie Götter verehrt. So erzählt man es von Cäsar.", en: "Some famous Romans were worshipped like gods after their death. This is the story told about Caesar." },
  glossar: {},
  saetze: [
    { la: "Postquam Brutus et Cassius Caesarem interfecerunt, corpus in Tiberim mittere volebant.", de: "Nachdem Brutus und Cassius Cäsar getötet hatten, wollten sie den Leichnam in den Tiber werfen.", en: "After Brutus and Cassius had killed Caesar, they wanted to throw the body into the Tiber." },
    { la: "Sed Antonius eos prohibuit et funus publicum paravit.", de: "Aber Antonius hinderte sie daran und bereitete ein öffentliches Begräbnis vor.", en: "But Antony stopped them and prepared a public funeral." },
    { la: "In foro plebs flebat et corpus Caesaris cremabat.", de: "Auf dem Forum weinte das Volk und verbrannte Cäsars Leichnam.", en: "In the forum the people wept and burned Caesar's body." },
    { la: "Paulo post ludos in honorem Caesaris dabant.", de: "Kurz darauf veranstaltete man Spiele zu Cäsars Ehren.", en: "Shortly afterwards games were held in Caesar's honour." },
    { la: "Tum septem noctes stella crinita in caelo lucebat.", de: "Da leuchtete sieben Nächte lang ein Komet am Himmel.", en: "Then for seven nights a comet shone in the sky." },
    { la: "Populus credebat: „Anima Caesaris in caelum ascendit; nunc deus est.“", de: "Das Volk glaubte: „Cäsars Seele ist in den Himmel gestiegen; jetzt ist er ein Gott.“", en: "The people believed: “Caesar's soul has risen to heaven; now he is a god.”" }
  ],
  fragen: [
    F("Was wollten Brutus und Cassius mit dem Leichnam tun?", "What did Brutus and Cassius want to do with the body?", ["ihn in den Tiber werfen", "ihn ehren", "ihn verstecken", "ihn nach Gallien bringen"], ["throw it into the Tiber", "honour it", "hide it", "take it to Gaul"]),
    F("Was erschien am Himmel?", "What appeared in the sky?", ["ein Komet", "ein Regenbogen", "ein Adler", "eine Sonnenfinsternis"], ["a comet", "a rainbow", "an eagle", "a solar eclipse"]),
    F("Was glaubte das Volk?", "What did the people believe?", ["Cäsar ist jetzt ein Gott.", "Cäsar lebt noch.", "Die Götter sind zornig.", "Antonius ist ein Gott."], ["Caesar is now a god.", "Caesar is still alive.", "The gods are angry.", "Antony is a god."])
  ] });

R({ nr: 26, titel: { de: "Phaëthon: Hochmut kommt vor dem Fall", en: "Phaethon: pride comes before a fall" },
  einleitung: { de: "Phaëthon will allen beweisen, dass der Sonnengott Sol sein Vater ist.", en: "Phaethon wants to prove to everyone that the sun god Sol is his father." },
  glossar: {},
  saetze: [
    { la: "Phaethon ad regiam Solis venit et patrem oravit: „Da mihi signum!“", de: "Phaëthon kam zum Palast des Sol und bat den Vater: „Gib mir ein Zeichen!“", en: "Phaethon came to the palace of Sol and begged his father: “Give me a sign!”" },
    { la: "Sol iuravit: „Quidquid cupis, tibi dabo.“", de: "Sol schwor: „Was auch immer du wünschst, werde ich dir geben.“", en: "Sol swore: “Whatever you want, I will give you.”" },
    { la: "Filius currum patris per caelum agere voluit.", de: "Der Sohn wollte den Wagen des Vaters über den Himmel lenken.", en: "The son wanted to drive his father's chariot across the sky." },
    { la: "Frustra pater eum monuit: „Equi feroces sunt, via periculosa est.“", de: "Vergeblich warnte ihn der Vater: „Die Pferde sind wild, der Weg ist gefährlich.“", en: "In vain his father warned him: “The horses are wild, the path is dangerous.”" },
    { la: "Mox equi currum e via traxerunt, et terra ardebat.", de: "Bald rissen die Pferde den Wagen vom Weg ab, und die Erde brannte.", en: "Soon the horses dragged the chariot off the path, and the earth was burning." },
    { la: "Tum Iuppiter fulmen misit, et Phaethon in flumen cecidit.", de: "Da schleuderte Jupiter einen Blitz, und Phaëthon stürzte in einen Fluss.", en: "Then Jupiter hurled a thunderbolt, and Phaethon fell into a river." }
  ],
  fragen: [
    F("Was wünschte sich Phaëthon?", "What did Phaethon wish for?", ["den Sonnenwagen zu lenken", "ein eigenes Pferd", "einen Palast", "unsterblich zu sein"], ["to drive the sun chariot", "a horse of his own", "a palace", "to be immortal"]),
    F("Warum warnte Sol ihn?", "Why did Sol warn him?", ["Die Pferde sind wild und der Weg gefährlich.", "Es war Nacht.", "Jupiter hatte es verboten.", "Der Wagen war kaputt."], ["The horses are wild and the path dangerous.", "It was night.", "Jupiter had forbidden it.", "The chariot was broken."]),
    F("Wer beendete die Fahrt?", "Who ended the ride?", ["Jupiter mit einem Blitz", "Sol selbst", "Neptun mit einer Welle", "die Pferde"], ["Jupiter with a thunderbolt", "Sol himself", "Neptune with a wave", "the horses"])
  ] });

R({ nr: 27, titel: { de: "Plinius an Calpurnia: Sehnsucht", en: "Pliny to Calpurnia: longing" },
  einleitung: { de: "Plinius ist auf Reisen und vermisst seine Frau Calpurnia. Er schreibt ihr einen Brief.", en: "Pliny is travelling and misses his wife Calpurnia. He writes her a letter." },
  glossar: {},
  saetze: [
    { la: "Plinius Calpurniae suae salutem dicit.", de: "Plinius grüßt seine Calpurnia.", en: "Pliny sends greetings to his Calpurnia." },
    { la: "Scribis te absentiam meam aegre ferre.", de: "Du schreibst, dass du meine Abwesenheit schwer erträgst.", en: "You write that you find my absence hard to bear." },
    { la: "Scribis etiam te libellos meos legere et saepe in manus sumere.", de: "Du schreibst auch, dass du meine Büchlein liest und oft in die Hand nimmst.", en: "You also write that you read my little books and often take them in your hands." },
    { la: "Ego quoque epistulas tuas iterum atque iterum lego.", de: "Auch ich lese deine Briefe immer wieder.", en: "I too read your letters again and again." },
    { la: "Noctu imago tua ante oculos meos est.", de: "Nachts steht mir dein Bild vor Augen.", en: "At night your image is before my eyes." },
    { la: "Scribe mihi cotidie! Vale!", de: "Schreib mir jeden Tag! Leb wohl!", en: "Write to me every day! Farewell!" }
  ],
  fragen: [
    F("Was tröstet Calpurnia?", "What comforts Calpurnia?", ["die Bücher des Plinius", "Spiele im Zirkus", "ein Hund", "ihre Mutter"], ["Pliny's books", "games in the circus", "a dog", "her mother"]),
    F("Was tut Plinius mit ihren Briefen?", "What does Pliny do with her letters?", ["Er liest sie immer wieder.", "Er verbrennt sie.", "Er beantwortet sie nicht.", "Er verkauft sie."], ["He reads them again and again.", "He burns them.", "He doesn't answer them.", "He sells them."]),
    F("Worum bittet Plinius am Ende?", "What does Pliny ask for at the end?", ["täglich einen Brief", "Geld", "ein Geschenk", "Ruhe"], ["a letter every day", "money", "a present", "peace and quiet"])
  ] });

R({ nr: 28, titel: { de: "Thales erklärt das Erdbeben", en: "Thales explains earthquakes" },
  einleitung: { de: "In Milet bebt die Erde. Die Leute haben Angst und rufen nach dem weisen Thales.", en: "In Miletus the earth shakes. People are afraid and call for wise Thales." },
  glossar: {},
  saetze: [
    { la: "Homines clamabant: „Neptunus iratus terram movet!“", de: "Die Menschen riefen: „Neptun bewegt zornig die Erde!“", en: "People shouted: “An angry Neptune is shaking the earth!”" },
    { la: "Thales autem ridens dixit: „Nolite timere!“", de: "Thales aber sagte lächelnd: „Fürchtet euch nicht!“", en: "But Thales said with a smile: “Don't be afraid!”" },
    { la: "„Terra in aqua natat sicut navis in mari.“", de: "„Die Erde schwimmt auf dem Wasser wie ein Schiff auf dem Meer.“", en: "“The earth floats on water like a ship on the sea.”" },
    { la: "„Si undae magnae sunt, etiam terra movetur.“", de: "„Wenn die Wellen groß sind, wird auch die Erde bewegt.“", en: "“When the waves are big, the earth is moved too.”" },
    { la: "Homines mirabantur: „Ergo non deus, sed natura causa est?“", de: "Die Menschen wunderten sich: „Also ist nicht ein Gott, sondern die Natur der Grund?“", en: "People were amazed: “So the cause is not a god but nature?”" },
    { la: "Hodie scimus Thalem erravisse – sed causas in natura quaerere bonum erat.", de: "Heute wissen wir, dass Thales sich geirrt hat – aber die Gründe in der Natur zu suchen, war gut.", en: "Today we know Thales was wrong – but looking for causes in nature was a good idea." }
  ],
  fragen: [
    F("Wen hielten die Leute für schuldig?", "Whom did the people blame?", ["Neptun", "Jupiter", "Thales", "die Perser"], ["Neptune", "Jupiter", "Thales", "the Persians"]),
    F("Worauf schwimmt die Erde laut Thales?", "According to Thales, what does the earth float on?", ["auf Wasser", "auf Luft", "auf Feuer", "auf einer Schildkröte"], ["on water", "on air", "on fire", "on a turtle"]),
    F("Was war das Neue an Thales' Idee?", "What was new about Thales' idea?", ["Er suchte die Ursache in der Natur.", "Er opferte den Göttern.", "Er baute eine Mauer.", "Er floh aus der Stadt."], ["He looked for the cause in nature.", "He made sacrifices to the gods.", "He built a wall.", "He fled the city."])
  ] });

R({ nr: 29, titel: { de: "Gespräch über Epikur", en: "A conversation about Epicurus" },
  einleitung: { de: "Memmius fragt seinen Freund, den Dichter Lukrez, warum er den Philosophen Epikur so bewundert.", en: "Memmius asks his friend, the poet Lucretius, why he admires the philosopher Epicurus so much." },
  glossar: {},
  saetze: [
    { la: "Memmius: „Dic mihi: Cur Epicurum amas?“", de: "Memmius: „Sag mir: Warum liebst du Epikur?“", en: "Memmius: “Tell me: why do you love Epicurus?”" },
    { la: "Lucretius: „Epicurus nos a metu deorum liberavit.“", de: "Lukrez: „Epikur hat uns von der Angst vor den Göttern befreit.“", en: "Lucretius: “Epicurus freed us from the fear of the gods.”" },
    { la: "„Dicit deos vitam hominum non curare.“", de: "„Er sagt, dass die Götter sich nicht um das Leben der Menschen kümmern.“", en: "“He says that the gods do not care about human life.”" },
    { la: "Memmius: „Quid igitur homini bonum est?“", de: "Memmius: „Was ist also gut für den Menschen?“", en: "Memmius: “So what is good for a person?”" },
    { la: "Lucretius: „Animus tranquillus, amici fideles, cena parva.“", de: "Lukrez: „Ein ruhiger Geist, treue Freunde, ein kleines Essen.“", en: "Lucretius: “A calm mind, loyal friends, a small meal.”" },
    { la: "Memmius ridet: „Cena parva? Hoc mihi non placet!“", de: "Memmius lacht: „Ein kleines Essen? Das gefällt mir nicht!“", en: "Memmius laughs: “A small meal? I don't like that!”" }
  ],
  fragen: [
    F("Wovon hat Epikur die Menschen befreit?", "What did Epicurus free people from?", ["von der Angst vor den Göttern", "von der Sklaverei", "von Krankheiten", "vom Krieg"], ["from fear of the gods", "from slavery", "from illness", "from war"]),
    F("Was ist laut Lukrez gut für den Menschen?", "According to Lucretius, what is good for a person?", ["Ruhe, treue Freunde, wenig Essen", "Reichtum und Macht", "viele Feste", "Ruhm im Krieg"], ["calm, loyal friends, a little food", "wealth and power", "many parties", "glory in war"]),
    F("Was gefällt Memmius nicht?", "What doesn't Memmius like?", ["das kleine Essen", "die Freunde", "die Ruhe", "die Götter"], ["the small meal", "the friends", "the calm", "the gods"])
  ] });

R({ nr: 30, titel: { de: "Ödipus erkennt sein Schicksal", en: "Oedipus learns his fate" },
  einleitung: { de: "In Theben wütet eine Seuche. König Ödipus will die Ursache finden – und ahnt nicht, was er erfahren wird.", en: "A plague rages in Thebes. King Oedipus wants to find the cause – and has no idea what he will learn." },
  glossar: {},
  saetze: [
    { la: "Oraculum dixit: „Interfector regis Laii in urbe est.“", de: "Das Orakel sagte: „Der Mörder des Königs Laios ist in der Stadt.“", en: "The oracle said: “The killer of King Laius is in the city.”" },
    { la: "Oedipus vatem Tiresiam vocavit: „Dic mihi nomen interfectoris!“", de: "Ödipus rief den Seher Teiresias: „Sag mir den Namen des Mörders!“", en: "Oedipus summoned the seer Tiresias: “Tell me the killer's name!”" },
    { la: "Tiresias diu tacuit, tum dixit: „Tu ipse es.“", de: "Teiresias schwieg lange, dann sagte er: „Du selbst bist es.“", en: "Tiresias was silent for a long time, then said: “It is you yourself.”" },
    { la: "Oedipus primo non credidit et vatem expulit.", de: "Ödipus glaubte es zuerst nicht und jagte den Seher fort.", en: "At first Oedipus did not believe it and drove the seer away." },
    { la: "Sed pastor senex veritatem narravit: Oedipus filius Laii erat.", de: "Aber ein alter Hirte erzählte die Wahrheit: Ödipus war der Sohn des Laios.", en: "But an old shepherd told the truth: Oedipus was the son of Laius." },
    { la: "Tum Oedipus miser urbem reliquit, ut Thebani salvi essent.", de: "Da verließ der unglückliche Ödipus die Stadt, damit die Thebaner gerettet würden.", en: "Then unhappy Oedipus left the city so that the Thebans would be saved." }
  ],
  fragen: [
    F("Was verkündete das Orakel?", "What did the oracle announce?", ["Der Mörder des Laios ist in der Stadt.", "Die Seuche endet bald.", "Ödipus wird König von Rom.", "Theben muss Krieg führen."], ["Laius' killer is in the city.", "The plague will end soon.", "Oedipus will be king of Rome.", "Thebes must go to war."]),
    F("Wer erzählte schließlich die Wahrheit?", "Who finally told the truth?", ["ein alter Hirte", "die Sphinx", "ein Soldat", "Jupiter"], ["an old shepherd", "the Sphinx", "a soldier", "Jupiter"]),
    F("Warum verließ Ödipus die Stadt?", "Why did Oedipus leave the city?", ["damit die Thebaner gerettet würden", "weil er reisen wollte", "weil Feinde kamen", "um Teiresias zu suchen"], ["so that the Thebans would be saved", "because he wanted to travel", "because enemies came", "to look for Tiresias"])
  ] });
})();
