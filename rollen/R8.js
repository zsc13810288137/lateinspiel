// Schriftrollen Klasse 8: Zusatzgeschichten zu den Lektionen (frei nacherzählt nach den Z-Texten von prima N)
(() => {
const GL = {"cicero": {"de": "Cicero (Redner)", "en": "Cicero (orator)"}, "iudicibus": {"de": "den Richtern", "en": "to the judges"}, "umquam": {"de": "jemals", "en": "ever"}, "feminam": {"de": "die Frau (Akk.)", "en": "the woman (acc.)"}, "femina": {"de": "die Frau", "en": "the woman"}, "clodia": {"de": "Clodia (Name)", "en": "Clodia (name)"}, "celebrat": {"de": "feiert", "en": "celebrates"}, "baiarum": {"de": "von Baiae (Badeort)", "en": "of Baiae (resort)"}, "iuvenibus": {"de": "mit jungen Leuten", "en": "with young people"}, "matrona": {"de": "die (verheiratete) Dame", "en": "the married lady"}, "romana": {"de": "römisch", "en": "Roman"}, "sic": {"de": "so", "en": "so"}, "prudentissima": {"de": "sehr klug", "en": "very clever"}, "habeo": {"de": "ich habe", "en": "I have"}, "habes": {"de": "du hast", "en": "you have"}, "haberemus": {"de": "wir hätten", "en": "we would have"}, "dido": {"de": "Dido (Königin)", "en": "Dido (queen)"}, "creusae": {"de": "Kreusa (Dat.)", "en": "to Creusa"}, "creusa": {"de": "Kreusa (Name)", "en": "Creusa (name)"}, "aeneam": {"de": "Aeneas (Akk.)", "en": "Aeneas (acc.)"}, "aeneas": {"de": "Aeneas (Held)", "en": "Aeneas (hero)"}, "troianos": {"de": "die Trojaner (Akk.)", "en": "the Trojans (acc.)"}, "troia": {"de": "in Troja", "en": "in Troy"}, "eis": {"de": "ihnen", "en": "to them"}, "vale": {"de": "leb wohl!", "en": "farewell!"}, "accepi": {"de": "ich habe aufgenommen", "en": "I took in"}, "clam": {"de": "heimlich", "en": "secretly"}, "bibliotheca": {"de": "die Bibliothek", "en": "the library"}, "celsus": {"de": "Celsus (Name)", "en": "Celsus (name)"}, "civibus": {"de": "den Bürgern", "en": "to the citizens"}, "civium": {"de": "der Bürger", "en": "of the citizens"}, "ut": {"de": "damit", "en": "so that"}, "opus": {"de": "das Werk", "en": "the work"}, "perficeretur": {"de": "vollendet würde", "en": "would be completed"}, "duodecim": {"de": "zwölf", "en": "twelve"}, "milia": {"de": "tausend (Pl.)", "en": "thousands"}, "omnibus": {"de": "allen", "en": "to everyone"}, "sub": {"de": "unter", "en": "under"}, "sepultus est": {"de": "ist begraben", "en": "is buried"}, "sepultus": {"de": "begraben", "en": "buried"}, "mirati sunt": {"de": "sie staunten", "en": "they were amazed"}, "mirati": {"de": "gestaunt", "en": "amazed"}, "lucullus": {"de": "Lukull (Feldherr, Feinschmecker)", "en": "Lucullus (general, gourmet)"}, "lucullum": {"de": "Lukull (Akk.)", "en": "Lucullus (acc.)"}, "lucullianam": {"de": "lukullisch", "en": "Lucullan"}, "coquus": {"de": "der Koch", "en": "the cook"}, "coquum": {"de": "den Koch", "en": "the cook (acc.)"}, "iratus": {"de": "zornig", "en": "angry"}, "nullos": {"de": "keine", "en": "no"}, "domine": {"de": "Herr! (Anrede)", "en": "master! (address)"}, "tempore": {"de": "Zeit (ex eo tempore: seitdem)", "en": "time (ex eo tempore: since then)"}, "artemisia": {"de": "Artemisia (Königin)", "en": "Artemisia (queen)"}, "mausolum": {"de": "Mausolos (Akk.)", "en": "Mausolus (acc.)"}, "mausolea": {"de": "Mausoleen", "en": "mausoleums"}, "amaverat": {"de": "sie hatte geliebt", "en": "she had loved"}, "gravissime": {"de": "sehr schwer", "en": "very hard"}, "ferebat": {"de": "ertrug", "en": "bore"}, "artifices": {"de": "die Künstler", "en": "the artists"}, "graecia": {"de": "aus Griechenland", "en": "from Greece"}, "aedificate": {"de": "baut!", "en": "build!"}, "aedificat": {"de": "baut", "en": "builds"}, "quale": {"de": "wie (es)", "en": "such as"}, "statuis": {"de": "Statuen", "en": "statues"}, "fecerunt": {"de": "sie machten", "en": "they made"}, "magus": {"de": "der Zauberer", "en": "the wizard"}, "magum": {"de": "den Zauberer", "en": "the wizard (acc.)"}, "magicum": {"de": "Zauber-", "en": "magic"}, "mutavit": {"de": "er verwandelte", "en": "he changed"}, "gladio": {"de": "mit dem Schwert", "en": "with the sword"}, "equitabat": {"de": "ritt", "en": "was riding"}, "caesar": {"de": "Cäsar", "en": "Caesar"}, "caesarem": {"de": "Cäsar (Akk.)", "en": "Caesar (acc.)"}, "gallos": {"de": "die Gallier (Akk.)", "en": "the Gauls (acc.)"}, "gallus": {"de": "der Gallier", "en": "the Gaul"}, "fame": {"de": "durch Hunger", "en": "by hunger"}, "vercingetorix": {"de": "Vercingetorix (Gallierfürst)", "en": "Vercingetorix (Gallic chief)"}, "timidus": {"de": "ängstlich", "en": "timid"}, "veniam": {"de": "Gnade (Akk.)", "en": "mercy (acc.)"}, "deerat": {"de": "fehlte", "en": "was lacking"}, "uter": {"de": "wer von beiden", "en": "which of the two"}, "verum": {"de": "die Wahrheit", "en": "the truth"}, "duae": {"de": "zwei", "en": "two"}, "partes": {"de": "Seiten", "en": "sides"}, "audiendae sunt": {"de": "müssen gehört werden", "en": "must be heard"}, "audiendae": {"de": "zu hören", "en": "to be heard"}, "castra": {"de": "das Lager", "en": "the camp"}, "firma": {"de": "stark, fest", "en": "strong"}, "secundus": {"de": "der Zweite", "en": "the second"}, "palatium": {"de": "den Palast", "en": "the palace"}, "rhetor": {"de": "der Redelehrer", "en": "the rhetoric teacher"}, "sit": {"de": "sei, ist", "en": "is"}, "ars": {"de": "die Kunst", "en": "the art"}, "oratoris": {"de": "des Redners", "en": "of the orator"}, "eandem": {"de": "dieselbe", "en": "the same"}, "rem": {"de": "Sache (Akk.)", "en": "thing (acc.)"}, "demea": {"de": "Demea (Name)", "en": "Demea (name)"}, "micio": {"de": "Micio (Name)", "en": "Micio (name)"}, "villa": {"de": "auf dem Landgut", "en": "on the farm"}, "severe": {"de": "streng", "en": "strictly"}, "educo": {"de": "ich erziehe", "en": "I raise"}, "omnia": {"de": "alles", "en": "everything"}, "permittis": {"de": "du erlaubst", "en": "you allow"}, "metu": {"de": "aus Angst", "en": "out of fear"}, "marcus": {"de": "Marcus (Name)", "en": "Marcus (name)"}, "lucius": {"de": "Lucius (Name)", "en": "Lucius (name)"}, "his": {"de": "diesen", "en": "these"}, "alces": {"de": "die Elche", "en": "the elks"}, "alcem": {"de": "Elch (Akk.)", "en": "elk (acc.)"}, "crura": {"de": "die Beine", "en": "the legs"}, "articulos": {"de": "Gelenke", "en": "joints"}, "eorum": {"de": "ihre", "en": "their"}, "applicant": {"de": "sie lehnen", "en": "they lean"}, "secueris": {"de": "du (an)sägst", "en": "you saw"}, "secabat": {"de": "sägte", "en": "was sawing"}, "nullam": {"de": "keine", "en": "no"}, "vasa": {"de": "Gefäße", "en": "vessels"}, "gemmas": {"de": "Edelsteine", "en": "gems"}, "carro": {"de": "auf dem Wagen", "en": "on the cart"}, "portabat": {"de": "trug, transportierte", "en": "was carrying"}, "germanus": {"de": "der Germane", "en": "the Germanic man"}, "pelles": {"de": "Felle", "en": "furs"}, "sucinum": {"de": "Bernstein", "en": "amber"}, "prius": {"de": "zuerst", "en": "first"}, "vectigal": {"de": "den Zoll", "en": "the toll"}, "solvite": {"de": "zahlt!", "en": "pay!"}, "disputabant": {"de": "sie stritten", "en": "they argued"}, "limes": {"de": "der Limes (Grenzwall)", "en": "the Limes (frontier wall)"}, "locus": {"de": "der Ort", "en": "the place"}, "commercii": {"de": "des Handels", "en": "of trade"}, "tacite": {"de": "schweigend", "en": "silently"}, "scriptorio": {"de": "in der Schreibstube", "en": "in the scriptorium"}, "loquitur": {"de": "spricht", "en": "speaks"}, "movete": {"de": "bewegt!", "en": "move!"}, "manum": {"de": "die Hand", "en": "the hand"}, "paginas": {"de": "die Seiten", "en": "the pages"}, "vertatis": {"de": "ihr umblättern würdet", "en": "you were turning"}, "litteras": {"de": "die Buchstaben", "en": "the letters"}, "diligenter": {"de": "sorgfältig", "en": "carefully"}, "lucernam": {"de": "die Lampe", "en": "the lamp"}, "monachis": {"de": "den Mönchen", "en": "the monks"}, "viatores": {"de": "die Reisenden", "en": "the travellers"}, "dixerunt": {"de": "sie sagten", "en": "they said"}, "anguillam": {"de": "den Aal", "en": "the eel"}, "coxit": {"de": "er kochte", "en": "he cooked"}, "edere": {"de": "essen", "en": "to eat"}, "edam": {"de": "ich werde essen", "en": "I will eat"}, "nolo": {"de": "ich will nicht", "en": "I don't want"}, "caudam": {"de": "den Schwanz", "en": "the tail"}, "aegrum": {"de": "krank", "en": "ill"}, "fecit": {"de": "machte", "en": "made"}, "medium": {"de": "die Mitte", "en": "the middle"}};
const R = r => Lateinspiel.rolle(Object.assign(r, { glossar: Object.assign({}, GL, r.glossar) }));
const F = (de, en, ade, aen) => ({ de, en, a: { de: ade, en: aen } });

R({ nr: 31, titel: { de: "So benimmt sich keine Römerin?", en: "No Roman lady behaves like that?" },
  einleitung: { de: "Ganz Rom redet über Clodia: Sie feiert Feste, segelt in Baiae und sagt offen ihre Meinung. Cicero spottet vor Gericht über sie.", en: "All Rome is talking about Clodia: she throws parties, goes sailing at Baiae and speaks her mind. Cicero mocks her in court." },
  glossar: {},
  saetze: [
    { la: "Cicero iudicibus dixit: „Quis umquam talem feminam vidit?“", de: "Cicero sagte zu den Richtern: „Wer hat je eine solche Frau gesehen?“", en: "Cicero said to the judges: “Who has ever seen such a woman?”" },
    { la: "„Clodia convivia celebrat, in litore Baiarum navigat, cum iuvenibus ridet.“", de: "„Clodia feiert Gastmähler, segelt an der Küste von Baiae, lacht mit jungen Leuten.“", en: "“Clodia holds banquets, sails along the coast of Baiae, laughs with young people.”" },
    { la: "„Num matrona Romana sic vivit?“", de: "„Lebt etwa eine römische Dame so?“", en: "“Does a Roman lady really live like this?”" },
    { la: "Clodia autem, mulier prudentissima, amicis respondit:", de: "Clodia aber, eine sehr kluge Frau, antwortete ihren Freunden:", en: "But Clodia, a very clever woman, answered her friends:" },
    { la: "„Cicero me timet, quia multos amicos potentes habeo. Itaque fabulas de me narrat.“", de: "„Cicero fürchtet mich, weil ich viele mächtige Freunde habe. Deshalb erzählt er Geschichten über mich.“", en: "“Cicero fears me because I have many powerful friends. That's why he tells stories about me.”" }
  ],
  fragen: [
    F("Was wirft Cicero Clodia vor?", "What does Cicero accuse Clodia of?", ["Sie lebe nicht wie eine römische Dame.", "Sie habe Geld gestohlen.", "Sie sei eine Spionin.", "Sie könne nicht lesen."], ["She doesn't live like a Roman lady.", "She stole money.", "She is a spy.", "She can't read."]),
    F("Wie wird Clodia beschrieben?", "How is Clodia described?", ["als sehr kluge Frau", "als schüchtern", "als arm", "als Sklavin"], ["as a very clever woman", "as shy", "as poor", "as a slave"]),
    F("Warum spottet Cicero laut Clodia über sie?", "According to Clodia, why does Cicero mock her?", ["Er fürchtet ihre mächtigen Freunde.", "Er ist in sie verliebt.", "Sie hat ihn beleidigt.", "Er mag keine Schiffe."], ["He fears her powerful friends.", "He is in love with her.", "She insulted him.", "He dislikes ships."])
  ] });

R({ nr: 32, titel: { de: "„Pius Aeneas“ – eine andere Sicht", en: "“Pious Aeneas” – another view" },
  einleitung: { de: "Stell dir vor, Königin Dido schreibt einen Brief an Kreusa, die erste Frau des Aeneas. Sie ist wütend, weil Aeneas sie verlassen hat.", en: "Imagine Queen Dido writing a letter to Creusa, Aeneas' first wife. She is furious because Aeneas left her." },
  glossar: {},
  saetze: [
    { la: "Dido Creusae salutem dicit.", de: "Dido grüßt Kreusa.", en: "Dido greets Creusa." },
    { la: "Omnes Aeneam „pium“ vocant. Ego autem eum aliter cognovi.", de: "Alle nennen Aeneas „pflichtbewusst“. Ich aber habe ihn anders kennengelernt.", en: "Everyone calls Aeneas “dutiful”. But I got to know him differently." },
    { la: "Ego Troianos miseros in urbem meam accepi et eis cibum et tecta dedi.", de: "Ich habe die armen Trojaner in meine Stadt aufgenommen und ihnen Essen und Häuser gegeben.", en: "I took the poor Trojans into my city and gave them food and houses." },
    { la: "Aeneas autem nocte clam navigavit neque mihi „vale“ dixit.", de: "Aeneas aber segelte nachts heimlich davon und sagte mir nicht einmal „Lebwohl“.", en: "But Aeneas sailed away secretly at night and didn't even say “farewell” to me." },
    { la: "Etiamne te in Troia ardente reliquit? Cave tales viros, Creusa!", de: "Hat er nicht auch dich im brennenden Troja zurückgelassen? Hüte dich vor solchen Männern, Kreusa!", en: "Didn't he leave you behind in burning Troy too? Beware of men like that, Creusa!" }
  ],
  fragen: [
    F("An wen schreibt Dido?", "Whom is Dido writing to?", ["an Kreusa", "an Aeneas", "an Jupiter", "an ihre Schwester"], ["to Creusa", "to Aeneas", "to Jupiter", "to her sister"]),
    F("Was hatte Dido für die Trojaner getan?", "What had Dido done for the Trojans?", ["Sie gab ihnen Essen und Häuser.", "Sie schickte sie weg.", "Sie baute ihnen Schiffe.", "Sie kämpfte gegen sie."], ["She gave them food and houses.", "She sent them away.", "She built them ships.", "She fought them."]),
    F("Was ärgert Dido besonders?", "What annoys Dido most?", ["Aeneas ging ohne Abschied.", "Aeneas aß zu viel.", "Aeneas war unhöflich zu Gästen.", "Aeneas sprach kein Latein."], ["Aeneas left without saying goodbye.", "Aeneas ate too much.", "Aeneas was rude to guests.", "Aeneas didn't speak Latin."])
  ] });

R({ nr: 33, titel: { de: "Celsus – ein antiker Sponsor", en: "Celsus – an ancient sponsor" },
  einleitung: { de: "In Ephesos sieht ein Besucher ein prächtiges neues Gebäude. Ein Ephesier erklärt es stolz seinen Gästen.", en: "In Ephesus a visitor sees a splendid new building. A man from Ephesus proudly explains it to his guests." },
  glossar: {},
  saetze: [
    { la: "„Hoc aedificium bibliotheca est. Celsus, vir clarissimus, id civibus donavit.“", de: "„Dieses Gebäude ist eine Bibliothek. Celsus, ein hochberühmter Mann, hat sie den Bürgern geschenkt.“", en: "“This building is a library. Celsus, a very famous man, gave it to the citizens.”" },
    { la: "„Filius eius pecuniam magnam dedit, ut opus perficeretur.“", de: "„Sein Sohn gab viel Geld, damit das Werk vollendet würde.“", en: "“His son gave a lot of money so that the work could be finished.”" },
    { la: "„Ibi duodecim milia librorum sunt; omnibus licet legere.“", de: "„Dort gibt es zwölftausend Bücher; alle dürfen lesen.“", en: "“There are twelve thousand books there; everyone may read.”" },
    { la: "„Sub bibliotheca Celsus ipse sepultus est.“", de: "„Unter der Bibliothek ist Celsus selbst begraben.“", en: "“Celsus himself is buried beneath the library.”" },
    { la: "Hospites mirati sunt: „Tale donum pluris est quam aurum!“", de: "Die Gäste staunten: „Ein solches Geschenk ist mehr wert als Gold!“", en: "The guests were amazed: “A gift like that is worth more than gold!”" }
  ],
  fragen: [
    F("Was für ein Gebäude ist es?", "What kind of building is it?", ["eine Bibliothek", "ein Tempel", "ein Theater", "ein Bad"], ["a library", "a temple", "a theatre", "a bath"]),
    F("Wer darf dort lesen?", "Who may read there?", ["alle", "nur Senatoren", "nur Priester", "niemand"], ["everyone", "only senators", "only priests", "no one"]),
    F("Wo ist Celsus begraben?", "Where is Celsus buried?", ["unter der Bibliothek", "in Rom", "am Meer", "im Tempel der Artemis"], ["beneath the library", "in Rome", "by the sea", "in the temple of Artemis"])
  ] });

R({ nr: 34, titel: { de: "Speisen wie Lukull", en: "Dining like Lucullus" },
  einleitung: { de: "Lukull war für seine prächtigen Gastmähler berühmt. Eines Abends isst er allein – und ist trotzdem streng mit seinem Koch.", en: "Lucullus was famous for his splendid banquets. One evening he dines alone – and is still strict with his cook." },
  glossar: {},
  saetze: [
    { la: "Quondam Lucullus solus cenabat. Coquus cenam parvam paraverat.", de: "Einmal speiste Lukull allein. Der Koch hatte ein kleines Essen zubereitet.", en: "Once Lucullus was dining alone. The cook had prepared a small meal." },
    { la: "Lucullus iratus coquum vocavit: „Quid hoc est?“", de: "Lukull rief zornig den Koch: „Was ist das?“", en: "Lucullus angrily called the cook: “What is this?”" },
    { la: "Coquus respondit: „Domine, hodie nullos hospites habes.“", de: "Der Koch antwortete: „Herr, heute hast du keine Gäste.“", en: "The cook replied: “Master, you have no guests today.”" },
    { la: "Lucullus: „Nonne scis? Hodie Lucullus apud Lucullum cenat!“", de: "Lukull: „Weißt du nicht? Heute speist Lukull bei Lukull!“", en: "Lucullus: “Don't you know? Today Lucullus dines with Lucullus!”" },
    { la: "Ex eo tempore cenam optimam „lucullianam“ appellamus.", de: "Seit dieser Zeit nennen wir ein besonders gutes Essen „lukullisch“.", en: "Since then we call an excellent meal “Lucullan”." }
  ],
  fragen: [
    F("Warum hatte der Koch wenig gekocht?", "Why had the cook made little food?", ["Es waren keine Gäste da.", "Es gab kein Geld.", "Lukull war krank.", "Der Markt war geschlossen."], ["There were no guests.", "There was no money.", "Lucullus was ill.", "The market was closed."]),
    F("Was meint Lukull mit „Lukull speist bei Lukull“?", "What does Lucullus mean by “Lucullus dines with Lucullus”?", ["Er selbst ist der wichtigste Gast.", "Er hat einen Zwilling.", "Er will fasten.", "Er geht auswärts essen."], ["He himself is the most important guest.", "He has a twin.", "He wants to fast.", "He is eating out."]),
    F("Was bedeutet „lukullisch“ heute?", "What does “Lucullan” mean today?", ["besonders üppig und gut (Essen)", "sehr sparsam", "sehr scharf", "vegetarisch"], ["especially rich and good (food)", "very frugal", "very spicy", "vegetarian"])
  ] });

R({ nr: 35, titel: { de: "Ein Weltwunder aus Liebe", en: "A wonder of the world, built for love" },
  einleitung: { de: "Königin Artemisia von Karien trauert um ihren Mann Mausolos. Sie beschließt etwas Unglaubliches.", en: "Queen Artemisia of Caria mourns her husband Mausolus. She decides on something incredible." },
  glossar: {},
  saetze: [
    { la: "Artemisia Mausolum maxime amaverat; mortem mariti gravissime ferebat.", de: "Artemisia hatte Mausolos sehr geliebt; den Tod ihres Mannes ertrug sie sehr schwer.", en: "Artemisia had loved Mausolus dearly; she bore her husband's death very hard." },
    { la: "Itaque artifices clarissimos e Graecia arcessivit.", de: "Deshalb ließ sie die berühmtesten Künstler aus Griechenland kommen.", en: "So she summoned the most famous artists from Greece." },
    { la: "„Aedificate sepulcrum, quale nemo umquam vidit!“", de: "„Baut ein Grabmal, wie es noch niemand je gesehen hat!“", en: "“Build a tomb such as no one has ever seen!”" },
    { la: "Artifices monumentum altissimum cum statuis pulcherrimis fecerunt.", de: "Die Künstler schufen ein sehr hohes Denkmal mit wunderschönen Statuen.", en: "The artists created a very tall monument with beautiful statues." },
    { la: "Hodie quoque sepulcra magna „mausolea“ vocamus.", de: "Auch heute nennen wir große Grabbauten „Mausoleen“.", en: "Today we still call large tombs “mausoleums”." }
  ],
  fragen: [
    F("Um wen trauert Artemisia?", "Whom does Artemisia mourn?", ["um ihren Mann Mausolos", "um ihren Vater", "um ihren Sohn", "um ihre Schwester"], ["her husband Mausolus", "her father", "her son", "her sister"]),
    F("Woher holte sie die Künstler?", "Where did she bring the artists from?", ["aus Griechenland", "aus Rom", "aus Ägypten", "aus Germanien"], ["from Greece", "from Rome", "from Egypt", "from Germania"]),
    F("Welches Wort kommt von Mausolos?", "Which word comes from Mausolus?", ["Mausoleum", "Museum", "Maus", "Mosaik"], ["mausoleum", "museum", "mouse", "mosaic"])
  ] });

R({ nr: 37, titel: { de: "Von Zwergen, Zauberern und Feen", en: "Of dwarfs, wizards and fairies" },
  einleitung: { de: "Ein keltisches Märchen: Ein tapferer Ritter reitet nachts durch einen dunklen Wald.", en: "A Celtic fairy tale: a brave knight rides through a dark forest at night." },
  glossar: {},
  saetze: [
    { la: "Eques fortis nocte per silvam obscuram equitabat.", de: "Ein tapferer Ritter ritt nachts durch einen dunklen Wald.", en: "A brave knight was riding through a dark forest at night." },
    { la: "Subito parvus homo apparuit: „Magus malus feminam pulchram in arborem mutavit.“", de: "Plötzlich erschien ein kleiner Mann: „Ein böser Zauberer hat eine schöne Frau in einen Baum verwandelt.“", en: "Suddenly a little man appeared: “An evil wizard has turned a beautiful woman into a tree.”" },
    { la: "„Si eam liberare vis, magum vince!“", de: "„Wenn du sie befreien willst, besiege den Zauberer!“", en: "“If you want to free her, defeat the wizard!”" },
    { la: "Eques magum invenit et gladio superavit.", de: "Der Ritter fand den Zauberer und besiegte ihn mit dem Schwert.", en: "The knight found the wizard and defeated him with his sword." },
    { la: "Statim arbor iterum femina erat – fata, quae equiti donum magicum dedit.", de: "Sofort war der Baum wieder eine Frau – eine Fee, die dem Ritter ein Zaubergeschenk gab.", en: "At once the tree was a woman again – a fairy, who gave the knight a magic gift." }
  ],
  fragen: [
    F("Was hatte der Zauberer getan?", "What had the wizard done?", ["eine Frau in einen Baum verwandelt", "den Wald angezündet", "ein Pferd gestohlen", "einen Zwerg gefangen"], ["turned a woman into a tree", "set the forest on fire", "stolen a horse", "captured a dwarf"]),
    F("Wer gab dem Ritter den Hinweis?", "Who gave the knight the tip?", ["ein kleiner Mann", "eine Eule", "der Zauberer", "ein König"], ["a little man", "an owl", "the wizard", "a king"]),
    F("Wer war die Frau in Wirklichkeit?", "Who was the woman really?", ["eine Fee", "eine Königin", "eine Hexe", "eine Göttin"], ["a fairy", "a queen", "a witch", "a goddess"])
  ] });

R({ nr: 38, titel: { de: "Ein Ereignis – zwei Berichte", en: "One event – two reports" },
  einleitung: { de: "Bei Alesia ergibt sich der Gallier Vercingetorix Cäsar. Ein Römer und ein Gallier erzählen es ganz verschieden.", en: "At Alesia the Gaul Vercingetorix surrenders to Caesar. A Roman and a Gaul tell it very differently." },
  glossar: {},
  saetze: [
    { la: "Romanus: „Caesar, imperator summus, Gallos fame vicit.“", de: "Der Römer: „Cäsar, der größte Feldherr, besiegte die Gallier durch Hunger.“", en: "The Roman: “Caesar, the greatest general, defeated the Gauls by hunger.”" },
    { la: "„Vercingetorix timidus arma deposuit et veniam oravit.“", de: "„Der ängstliche Vercingetorix legte die Waffen nieder und bat um Gnade.“", en: "“Timid Vercingetorix laid down his weapons and begged for mercy.”" },
    { la: "Gallus: „Vercingetorix fortissime pugnaverat, sed cibus deerat.“", de: "Der Gallier: „Vercingetorix hatte sehr tapfer gekämpft, aber es fehlte an Essen.“", en: "The Gaul: “Vercingetorix had fought very bravely, but food was lacking.”" },
    { la: "„Ut suos servaret, ipse ad Caesarem venit.“", de: "„Um die Seinen zu retten, kam er selbst zu Cäsar.“", en: "“To save his people, he came to Caesar himself.”" },
    { la: "Uter verum dicit? Semper duae partes audiendae sunt.", de: "Wer von beiden sagt die Wahrheit? Man muss immer beide Seiten hören.", en: "Which of the two tells the truth? You must always hear both sides." }
  ],
  fragen: [
    F("Wie beschreibt der Römer Vercingetorix?", "How does the Roman describe Vercingetorix?", ["als ängstlich", "als Held", "als klug", "als Freund"], ["as timid", "as a hero", "as clever", "as a friend"]),
    F("Warum ergab sich Vercingetorix laut dem Gallier?", "According to the Gaul, why did Vercingetorix surrender?", ["um seine Leute zu retten", "aus Angst", "weil er Cäsar mochte", "weil er reich werden wollte"], ["to save his people", "out of fear", "because he liked Caesar", "because he wanted to get rich"]),
    F("Was lernt man aus den zwei Berichten?", "What do the two reports teach?", ["Man muss beide Seiten hören.", "Römer lügen immer.", "Gallier lügen immer.", "Krieg ist lustig."], ["You must hear both sides.", "Romans always lie.", "Gauls always lie.", "War is fun."])
  ] });

R({ nr: 39, titel: { de: "Lob- oder Schmährede?", en: "Praise or blame?" },
  einleitung: { de: "Zwei Studenten üben bei ihrem Redelehrer: Der eine lobt den Kaiser, der andere kritisiert ihn.", en: "Two students practise with their teacher of rhetoric: one praises the emperor, the other criticises him." },
  glossar: {},
  saetze: [
    { la: "Primus: „Imperator noster castra firma aedificat; per eum tuti vivimus.“", de: "Der Erste: „Unser Kaiser baut starke Lager; durch ihn leben wir sicher.“", en: "The first: “Our emperor builds strong camps; through him we live safely.”" },
    { la: "Secundus: „Spectate palatium! Quantas opes civium imperator consumit!“", de: "Der Zweite: „Seht den Palast an! Wie viel Vermögen der Bürger verbraucht der Kaiser!“", en: "The second: “Look at the palace! How much of the citizens' wealth the emperor spends!”" },
    { la: "„Bellum gerere scit, sed hostes amicos facere non potest.“", de: "„Krieg führen kann er, aber Feinde zu Freunden machen kann er nicht.“", en: "“He knows how to wage war, but he cannot turn enemies into friends.”" },
    { la: "Rhetor risit: „Bene! Nunc ambo cognovistis, quid sit ars oratoris.“", de: "Der Redelehrer lachte: „Gut! Jetzt habt ihr beide erkannt, was die Kunst des Redners ist.“", en: "The teacher laughed: “Good! Now you both have learned what the art of the orator is.”" },
    { la: "„Eandem rem et laudare et reprehendere potestis.“", de: "„Ihr könnt dieselbe Sache sowohl loben als auch tadeln.“", en: "“You can both praise and blame the same thing.”" }
  ],
  fragen: [
    F("Wofür lobt der erste Student den Kaiser?", "What does the first student praise the emperor for?", ["Durch ihn leben alle sicher.", "Er baut Theater.", "Er schreibt Gedichte.", "Er senkt die Steuern."], ["Through him everyone lives safely.", "He builds theatres.", "He writes poems.", "He lowers taxes."]),
    F("Was kritisiert der zweite Student?", "What does the second student criticise?", ["den teuren Palast", "die Kleidung des Kaisers", "die Bibliotheken", "die Spiele"], ["the expensive palace", "the emperor's clothes", "the libraries", "the games"]),
    F("Was ist laut Lehrer die Kunst des Redners?", "According to the teacher, what is the orator's art?", ["dieselbe Sache loben und tadeln können", "immer die Wahrheit sagen", "laut schreien", "kurz sprechen"], ["being able to praise and blame the same thing", "always telling the truth", "shouting loudly", "speaking briefly"])
  ] });

R({ nr: 40, titel: { de: "Strenge oder lockere Erziehung?", en: "Strict or relaxed upbringing?" },
  einleitung: { de: "Nach einer Komödie des Terenz: Die Brüder Demea und Micio streiten, wie man Söhne erziehen soll.", en: "After a comedy by Terence: the brothers Demea and Micio argue about how sons should be brought up." },
  glossar: {},
  saetze: [
    { la: "Demea: „Filius meus in villa laborat; ego eum severe educo.“", de: "Demea: „Mein Sohn arbeitet auf dem Landgut; ich erziehe ihn streng.“", en: "Demea: “My son works on the farm; I bring him up strictly.”" },
    { la: "„Tu autem filio tuo omnia permittis!“", de: "„Du aber erlaubst deinem Sohn alles!“", en: "“But you allow your son everything!”" },
    { la: "Micio: „Malo filium meum mihi verum dicere quam me timere.“", de: "Micio: „Ich will lieber, dass mein Sohn mir die Wahrheit sagt, als dass er mich fürchtet.“", en: "Micio: “I would rather my son tell me the truth than fear me.”" },
    { la: "„Qui metu bonus est, non diu bonus manet.“", de: "„Wer aus Angst gut ist, bleibt nicht lange gut.“", en: "“Whoever is good out of fear does not stay good for long.”" },
    { la: "Postremo ambo fratres intellegunt: Et amor et modus necessarii sunt.", de: "Am Ende verstehen beide Brüder: Liebe und Maß sind beide nötig.", en: "In the end both brothers understand: love and moderation are both needed." }
  ],
  fragen: [
    F("Wie erzieht Demea seinen Sohn?", "How does Demea raise his son?", ["streng", "gar nicht", "locker", "mit Geschenken"], ["strictly", "not at all", "loosely", "with presents"]),
    F("Was ist Micio wichtiger als Angst?", "What matters more to Micio than fear?", ["dass sein Sohn ehrlich ist", "dass sein Sohn reich wird", "dass sein Sohn gehorcht", "dass sein Sohn Soldat wird"], ["that his son is honest", "that his son gets rich", "that his son obeys", "that his son becomes a soldier"]),
    F("Was verstehen die Brüder am Ende?", "What do the brothers understand in the end?", ["Liebe und Maß sind nötig.", "Strenge ist alles.", "Kinder brauchen keine Regeln.", "Komödien sind dumm."], ["Love and moderation are needed.", "Strictness is everything.", "Children need no rules.", "Comedies are stupid."])
  ] });

R({ nr: 41, titel: { de: "Jägerlatein", en: "A hunter's tall tale" },
  einleitung: { de: "Lucius besucht seinen Freund Marcus in Germanien. Er will dort jagen – und glaubt alles, was man ihm erzählt.", en: "Lucius visits his friend Marcus in Germania. He wants to go hunting there – and believes everything he is told." },
  glossar: {},
  saetze: [
    { la: "Marcus: „In his silvis alces vivunt. Crura eorum articulos non habent.“", de: "Marcus: „In diesen Wäldern leben Elche. Ihre Beine haben keine Gelenke.“", en: "Marcus: “Elks live in these forests. Their legs have no joints.”" },
    { la: "„Itaque numquam iacent, sed ad arbores se applicant et dormiunt.“", de: "„Deshalb legen sie sich nie hin, sondern lehnen sich an Bäume und schlafen.“", en: "“So they never lie down, but lean against trees and sleep.”" },
    { la: "„Si arborem paene secueris, alces cum arbore cadet!“", de: "„Wenn du einen Baum fast durchsägst, wird der Elch mit dem Baum umfallen!“", en: "“If you almost saw through a tree, the elk will fall over with the tree!”" },
    { la: "Lucius tota nocte arbores secabat – sed nullam alcem cepit.", de: "Lucius sägte die ganze Nacht Bäume an – aber er fing keinen Elch.", en: "Lucius sawed at trees all night – but he caught no elk." },
    { la: "Mane Marcus ridens dixit: „Id etiam Caesar credidit!“", de: "Am Morgen sagte Marcus lachend: „Das hat sogar Cäsar geglaubt!“", en: "In the morning Marcus said, laughing: “Even Caesar believed that!”" }
  ],
  fragen: [
    F("Was ist laut Marcus besonders an den Elchen?", "What is special about elks according to Marcus?", ["Ihre Beine haben keine Gelenke.", "Sie können fliegen.", "Sie sprechen Latein.", "Sie fressen Fleisch."], ["Their legs have no joints.", "They can fly.", "They speak Latin.", "They eat meat."]),
    F("Was tat Lucius die ganze Nacht?", "What did Lucius do all night?", ["Bäume ansägen", "schlafen", "Elche zählen", "ein Feuer bewachen"], ["saw at trees", "sleep", "count elks", "guard a fire"]),
    F("Was ist „Jägerlatein“?", "What is a “hunter's tall tale”?", ["eine erfundene, übertriebene Geschichte", "eine Jagdsprache der Römer", "ein Gebet vor der Jagd", "ein Kochrezept"], ["a made-up, exaggerated story", "a Roman hunting language", "a prayer before hunting", "a recipe"])
  ] });

R({ nr: 43, titel: { de: "Handel am Limes", en: "Trading at the Limes" },
  einleitung: { de: "An einem Tor im Limes treffen sich ein römischer Händler und ein Germane.", en: "At a gate in the Limes a Roman trader and a Germanic man meet." },
  glossar: {},
  saetze: [
    { la: "Mercator Romanus vinum, vasa, gemmas in carro portabat.", de: "Ein römischer Händler hatte Wein, Gefäße und Edelsteine auf dem Wagen.", en: "A Roman trader carried wine, vessels and gems on his cart." },
    { la: "Germanus pelles et sucinum attulit.", de: "Ein Germane brachte Felle und Bernstein.", en: "A Germanic man brought furs and amber." },
    { la: "Miles ad portam clamavit: „Prius vectigal solvite!“", de: "Ein Soldat am Tor rief: „Zahlt zuerst den Zoll!“", en: "A soldier at the gate shouted: “Pay the toll first!”" },
    { la: "Diu de pretio disputabant, tandem uterque contentus erat.", de: "Lange stritten sie über den Preis, schließlich war jeder zufrieden.", en: "They argued about the price for a long time; at last each was satisfied." },
    { la: "Sic limes non solum murus, sed etiam locus commercii erat.", de: "So war der Limes nicht nur eine Mauer, sondern auch ein Ort des Handels.", en: "So the Limes was not only a wall but also a place of trade." }
  ],
  fragen: [
    F("Was brachte der Germane?", "What did the Germanic man bring?", ["Felle und Bernstein", "Wein und Gefäße", "Gold und Silber", "Pferde"], ["furs and amber", "wine and vessels", "gold and silver", "horses"]),
    F("Was verlangte der Soldat?", "What did the soldier demand?", ["Zoll", "die Waffen", "einen Pass", "Wein"], ["a toll", "the weapons", "a passport", "wine"]),
    F("Was war der Limes laut Text auch?", "According to the text, what else was the Limes?", ["ein Ort des Handels", "ein Theater", "ein Tempel", "eine Schule"], ["a place of trade", "a theatre", "a temple", "a school"])
  ] });

R({ nr: 44, titel: { de: "Schreibregeln für Mönche", en: "Writing rules for monks" },
  einleitung: { de: "Im Kloster schreiben Mönche alte Bücher ab. Der Abt erklärt den jungen Schreibern die Regeln.", en: "In the monastery monks copy old books. The abbot explains the rules to the young scribes." },
  glossar: {},
  saetze: [
    { la: "„Scribite tacite! In scriptorio nemo loquitur.“", de: "„Schreibt schweigend! In der Schreibstube spricht niemand.“", en: "“Write in silence! Nobody speaks in the scriptorium.”" },
    { la: "„Si librum petere vultis, manum movete quasi paginas vertatis.“", de: "„Wenn ihr ein Buch haben wollt, bewegt die Hand, als würdet ihr Seiten umblättern.“", en: "“If you want a book, move your hand as if you were turning pages.”" },
    { la: "„Litteras diligenter scribite! Unus error multos errores parit.“", de: "„Schreibt die Buchstaben sorgfältig! Ein Fehler bringt viele Fehler hervor.“", en: "“Write the letters carefully! One mistake gives birth to many mistakes.”" },
    { la: "„Lucernam cavete! Ignis libros delere potest.“", de: "„Passt auf die Lampe auf! Feuer kann Bücher zerstören.“", en: "“Watch out for the lamp! Fire can destroy books.”" },
    { la: "Sine monachis multos libros antiquos hodie non haberemus.", de: "Ohne die Mönche hätten wir heute viele alte Bücher nicht.", en: "Without the monks we would not have many ancient books today." }
  ],
  fragen: [
    F("Wie verständigen sich die Mönche in der Schreibstube?", "How do the monks communicate in the scriptorium?", ["mit Handzeichen", "durch Rufen", "mit Briefen", "gar nicht"], ["with hand signs", "by shouting", "with letters", "not at all"]),
    F("Warum soll man sorgfältig schreiben?", "Why should you write carefully?", ["Ein Fehler führt zu vielen Fehlern.", "Tinte ist teuer.", "Der Abt ist streng.", "Bücher sind schwer."], ["One mistake leads to many mistakes.", "Ink is expensive.", "The abbot is strict.", "Books are heavy."]),
    F("Was verdanken wir den Mönchen?", "What do we owe the monks?", ["viele alte Bücher", "das Feuer", "die Lampen", "die Klöster in Rom"], ["many ancient books", "fire", "lamps", "the monasteries in Rome"])
  ] });

R({ nr: 45, titel: { de: "Dumm gelaufen", en: "That backfired" },
  einleitung: { de: "Eine mittelalterliche Geschichte: Zwei Reisende wollen ihren Begleiter um das beste Stück vom Aal bringen.", en: "A medieval story: two travellers want to cheat their companion out of the best piece of eel." },
  glossar: {},
  saetze: [
    { la: "Duo viatores socio dixerunt: „Para nobis cenam bonam!“", de: "Zwei Reisende sagten zu ihrem Begleiter: „Bereite uns ein gutes Essen!“", en: "Two travellers said to their companion: “Cook us a good dinner!”" },
    { la: "Socius magnam anguillam emit et coxit.", de: "Der Begleiter kaufte einen großen Aal und kochte ihn.", en: "The companion bought a big eel and cooked it." },
    { la: "Primus: „Caput edere nolo, quia os capitis me paene necavit.“", de: "Der Erste: „Den Kopf will ich nicht essen, weil mich ein Knochen des Kopfes fast getötet hat.“", en: "The first: “I don't want to eat the head, because a bone from the head almost killed me.”" },
    { la: "Secundus: „Ego caudam edere nolo, quia ea me aegrum fecit.“", de: "Der Zweite: „Ich will den Schwanz nicht essen, weil er mich krank gemacht hat.“", en: "The second: “I don't want to eat the tail, because it made me ill.”" },
    { la: "Socius risit: „Bene! Vos caput et caudam relinquitis – ego medium edam!“", de: "Der Begleiter lachte: „Gut! Ihr lasst Kopf und Schwanz übrig – ich werde die Mitte essen!“", en: "The companion laughed: “Fine! You leave the head and the tail – I'll eat the middle!”" }
  ],
  fragen: [
    F("Was kochte der Begleiter?", "What did the companion cook?", ["einen Aal", "ein Huhn", "eine Suppe", "einen Fisch-Kuchen"], ["an eel", "a chicken", "a soup", "a fish pie"]),
    F("Was wollten die beiden Reisenden eigentlich?", "What did the two travellers really want?", ["das beste Stück, die Mitte", "gar nichts essen", "nur den Kopf", "nur den Schwanz"], ["the best piece, the middle", "to eat nothing", "only the head", "only the tail"]),
    F("Wer bekam am Ende das beste Stück?", "Who got the best piece in the end?", ["der Begleiter", "der erste Reisende", "der zweite Reisende", "niemand"], ["the companion", "the first traveller", "the second traveller", "no one"])
  ] });
})();
