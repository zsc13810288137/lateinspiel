// Probe-Klassenarbeiten Klasse 8 (eigene Texte; Themen abgestimmt auf typische Lateinarbeiten Klasse 8)
(() => {
const A = a => Lateinspiel.arbeit(a);
const F = (de, en, ade, aen, big) => ({ de, en, big, a: { de: ade, en: aen } });

A({ boss: 9,
  titel: { de: "Lateinarbeit Nr. 1 – Klasse 8", en: "Latin test no. 1 – Year 8" },
  thema: { de: "Fragepronomen, Steigerung (auch unregelmäßig), Indefinitpronomen", en: "Interrogative pronouns, comparison (incl. irregular), indefinite pronouns" },
  text: { titel: "Atalanta",
    einleitung: { de: "Atalante ist die schnellste Läuferin Griechenlands. Wer sie heiraten will, muss sie im Wettlauf besiegen.", en: "Atalanta is the fastest runner in Greece. Whoever wants to marry her must beat her in a race." },
    saetze: [
      { la: "Atalanta omnibus iuvenibus velocior erat.", de: "Atalante war schneller als alle jungen Männer.", en: "Atalanta was faster than all the young men." },
      { la: "Dicebat: „Quis me vincere potest? Si aliquis me vicerit, eum in matrimonium ducam.“", de: "Sie sagte: „Wer kann mich besiegen? Wenn jemand mich besiegt, werde ich ihn heiraten.“", en: "She said: “Who can beat me? If someone beats me, I will marry him.”" },
      { la: "Multi iuvenes certaverunt, sed Atalanta semper celerrime cucurrit.", de: "Viele junge Männer traten an, aber Atalante lief immer am schnellsten.", en: "Many young men competed, but Atalanta always ran the fastest." },
      { la: "Tandem Hippomenes, iuvenis prudentissimus, a Venere tria mala aurea accepit.", de: "Schließlich bekam Hippomenes, ein sehr kluger junger Mann, von Venus drei goldene Äpfel.", en: "At last Hippomenes, a very clever young man, received three golden apples from Venus." },
      { la: "In certamine mala proiecit; Atalanta, quae nihil pulchrius viderat, ea sustulit.", de: "Im Wettlauf warf er die Äpfel weg; Atalante, die nichts Schöneres gesehen hatte, hob sie auf.", en: "In the race he threw the apples away; Atalanta, who had seen nothing more beautiful, picked them up." },
      { la: "Ita Hippomenes primus ad metam venit.", de: "So kam Hippomenes als Erster ans Ziel.", en: "So Hippomenes reached the finish first." },
      { la: "Atalanta ridens dixit: „Non velocissimus es, sed callidissimus!“", de: "Atalante sagte lachend: „Du bist nicht der Schnellste, aber der Schlaueste!“", en: "Atalanta said, laughing: “You are not the fastest, but the cleverest!”" }
    ],
    wortangaben: [["Atalanta, -ae", "Atalante", "Atalanta"], ["velox, velocis", "schnell", "fast"], ["certare", "wetteifern, antreten", "to compete"], ["currere, cucurri", "laufen", "to run"], ["Hippomenes, -is", "Hippomenes", "Hippomenes"], ["malum aureum", "goldener Apfel", "golden apple"], ["certamen, -inis", "Wettkampf", "contest"], ["proicere, proieci", "hinwerfen", "to throw away"], ["tollere, sustuli", "aufheben", "to pick up"], ["meta, -ae", "Ziel", "finish"], ["callidus, -a, -um", "schlau", "clever"]] },
  verstehen: [
    F("Was musste ein Bewerber tun, um Atalante zu heiraten?", "What did a suitor have to do to marry Atalanta?", ["sie im Wettlauf besiegen", "ihr Gold schenken", "ein Rätsel lösen", "ein Ungeheuer töten"], ["beat her in a race", "give her gold", "solve a riddle", "kill a monster"]),
    F("Von wem bekam Hippomenes die Äpfel?", "Who gave Hippomenes the apples?", ["von Venus", "von Atalante", "von Jupiter", "von seinem Vater"], ["Venus", "Atalanta", "Jupiter", "his father"]),
    F("Wie gewann Hippomenes?", "How did Hippomenes win?", ["Atalante hob die Äpfel auf und verlor Zeit.", "Er lief schneller als sie.", "Atalante wurde krank.", "Er nahm eine Abkürzung."], ["Atalanta picked up the apples and lost time.", "He ran faster than her.", "Atalanta fell ill.", "He took a shortcut."])
  ],
  uebersetzen: [
    { s: 0, de: ["Atalante war schneller als alle jungen Männer.", "Atalante war die Schnellste aller jungen Männer.", "Alle jungen Männer waren schneller als Atalante.", "Atalante war sehr schnell mit allen jungen Männern."], en: ["Atalanta was faster than all the young men.", "Atalanta was the fastest of all the young men.", "All the young men were faster than Atalanta.", "Atalanta was very fast with all the young men."] },
    { s: 1, de: ["Sie sagte: „Wer kann mich besiegen? Wenn jemand mich besiegt, werde ich ihn heiraten.“", "Sie sagte: „Wen kann ich besiegen? Wenn ich jemanden besiege, werde ich ihn heiraten.“", "Sie sagte: „Irgendwer kann mich besiegen, und ich werde ihn heiraten.“", "Sie sagte: „Niemand kann mich besiegen; ich werde niemanden heiraten.“"], en: ["She said: “Who can beat me? If someone beats me, I will marry him.”", "She said: “Whom can I beat? If I beat someone, I will marry him.”", "She said: “Someone can beat me, and I will marry him.”", "She said: “No one can beat me; I will marry no one.”"] },
    { s: 4, de: ["Im Wettlauf warf er die Äpfel weg; Atalante, die nichts Schöneres gesehen hatte, hob sie auf.", "Im Wettlauf warf Atalante die Äpfel weg, weil sie nichts Schönes gesehen hatte.", "Im Wettlauf hob er die Äpfel auf; Atalante hatte die schönsten gesehen.", "Im Wettlauf warf er die Äpfel weg; Atalante sah nichts und lief weiter."], en: ["In the race he threw the apples away; Atalanta, who had seen nothing more beautiful, picked them up.", "In the race Atalanta threw the apples away because she had seen nothing beautiful.", "In the race he picked up the apples; Atalanta had seen the most beautiful ones.", "In the race he threw the apples away; Atalanta saw nothing and ran on."] }
  ],
  grammatik: [
    F("Bestimme die Steigerungsstufe: velocior", "Identify the degree: velocior", ["Komparativ", "Superlativ", "Positiv", "Adverb im Positiv"], ["comparative", "superlative", "positive", "positive adverb"], "velocior"),
    F("Welcher Superlativ gehört zu „bonus“?", "Which superlative belongs to “bonus”?", ["optimus", "bonissimus", "melior", "maximus"], ["optimus", "bonissimus", "melior", "maximus"], "bonus"),
    F("„celerrime“ ist …", "“celerrime” is …", ["Adverb im Superlativ", "Adjektiv im Komparativ", "Adverb im Positiv", "Verb im Perfekt"], ["a superlative adverb", "a comparative adjective", "a positive adverb", "a perfect verb"], "celerrime"),
    F("Was heißt „aliquis“?", "What does “aliquis” mean?", ["(irgend)jemand", "wer?", "jeder", "niemand"], ["someone", "who?", "everyone", "no one"], "si aliquis me vicerit"),
    F("Welches Fragepronomen fragt nach dem Akkusativ (wen?)?", "Which interrogative pronoun asks for the accusative (whom?)?", ["quem", "quis", "cuius", "cui"], ["quem", "quis", "cuius", "cui"])
  ] });

A({ boss: 10,
  titel: { de: "Lateinarbeit Nr. 2 – Klasse 8", en: "Latin test no. 2 – Year 8" },
  thema: { de: "ferre, quidam, Irrealis, Konjunktiv Präsens und Passiv, ut/ne", en: "ferre, quidam, unreal conditions, present and passive subjunctive, ut/ne" },
  text: { titel: "Midas rex",
    einleitung: { de: "König Midas darf sich vom Gott Bacchus etwas wünschen.", en: "King Midas may wish for something from the god Bacchus." },
    saetze: [
      { la: "Bacchus Midae regi dixit: „Opta, quod vis! Id tibi feram.“", de: "Bacchus sagte zu König Midas: „Wünsche dir, was du willst! Das werde ich dir bringen.“", en: "Bacchus said to King Midas: “Wish for whatever you want! I will bring it to you.”" },
      { la: "Midas optavit, ut omnia, quae tangeret, aurum fierent.", de: "Midas wünschte sich, dass alles, was er berühre, zu Gold werde.", en: "Midas wished that everything he touched would turn to gold." },
      { la: "Primo gaudebat: Ramus quidam et saxum aurea facta sunt.", de: "Zuerst freute er sich: Ein gewisser Zweig und ein Stein wurden golden.", en: "At first he was happy: a certain branch and a stone turned golden." },
      { la: "Sed cum cenare vellet, etiam cibus et vinum aurum fiebant.", de: "Aber als er essen wollte, wurden auch Essen und Wein zu Gold.", en: "But when he wanted to eat, food and wine also turned to gold." },
      { la: "Midas clamavit: „Si hoc donum non optavissem, nunc beatus essem!“", de: "Midas rief: „Wenn ich mir dieses Geschenk nicht gewünscht hätte, wäre ich jetzt glücklich!“", en: "Midas cried: “If I had not wished for this gift, I would be happy now!”" },
      { la: "Bacchum oravit, ne tali poena diutius afficeretur.", de: "Er bat Bacchus, nicht länger mit einer solchen Strafe belegt zu werden.", en: "He begged Bacchus not to be burdened with such a punishment any longer." },
      { la: "Deus eum in flumine Pactolo lavari iussit; ita Midas liberatus est.", de: "Der Gott befahl, dass er im Fluss Paktolos gewaschen werde; so wurde Midas befreit.", en: "The god ordered him to be washed in the river Pactolus; that way Midas was freed." }
    ],
    wortangaben: [["Bacchus, -i", "Bacchus (Gott des Weines)", "Bacchus (god of wine)"], ["Midas, -ae", "Midas (König)", "Midas (king)"], ["optare", "wünschen", "to wish"], ["tangere", "berühren", "to touch"], ["aurum, -i", "Gold", "gold"], ["fieri", "werden", "to become"], ["ramus, -i", "Zweig", "branch"], ["aureus, -a, -um", "golden", "golden"], ["beatus, -a, -um", "glücklich", "happy"], ["afficere", "versehen mit, belegen mit", "to affect, burden"], ["Pactolus, -i", "Paktolos (Fluss)", "Pactolus (river)"], ["lavare", "waschen", "to wash"]] },
  verstehen: [
    F("Was wünschte sich Midas?", "What did Midas wish for?", ["dass alles, was er berührt, Gold wird", "ewiges Leben", "ein größeres Reich", "viel Wein"], ["that everything he touches turns to gold", "eternal life", "a larger kingdom", "lots of wine"]),
    F("Wann wurde der Wunsch zum Problem?", "When did the wish become a problem?", ["als er essen wollte", "als er schlief", "als Feinde kamen", "als er badete"], ["when he wanted to eat", "when he slept", "when enemies came", "when he bathed"]),
    F("Wie wurde Midas befreit?", "How was Midas freed?", ["Er wusch sich im Fluss Paktolos.", "Er gab das Gold zurück.", "Er fastete drei Tage.", "Er opferte Apollo."], ["He washed in the river Pactolus.", "He gave the gold back.", "He fasted for three days.", "He sacrificed to Apollo."])
  ],
  uebersetzen: [
    { s: 1, de: ["Midas wünschte sich, dass alles, was er berühre, zu Gold werde.", "Midas wünschte sich alles, was aus Gold gemacht war.", "Midas berührte alles, damit es zu Gold werde.", "Midas wünschte sich, dass er nichts berühre."], en: ["Midas wished that everything he touched would turn to gold.", "Midas wished for everything that was made of gold.", "Midas touched everything so that it would turn to gold.", "Midas wished that he would touch nothing."] },
    { s: 4, de: ["Midas rief: „Wenn ich mir dieses Geschenk nicht gewünscht hätte, wäre ich jetzt glücklich!“", "Midas rief: „Weil ich mir dieses Geschenk gewünscht habe, bin ich jetzt glücklich!“", "Midas rief: „Wenn ich mir dieses Geschenk wünsche, werde ich glücklich sein!“", "Midas rief: „Ich habe mir kein Geschenk gewünscht und bin glücklich!“"], en: ["Midas cried: “If I had not wished for this gift, I would be happy now!”", "Midas cried: “Because I wished for this gift, I am happy now!”", "Midas cried: “If I wish for this gift, I will be happy!”", "Midas cried: “I wished for no gift and I am happy!”"] },
    { s: 5, de: ["Er bat Bacchus, nicht länger mit einer solchen Strafe belegt zu werden.", "Er bat Bacchus, ihm eine längere Strafe zu geben.", "Bacchus bat ihn, nicht länger zu strafen.", "Er fragte Bacchus, warum er so lange bestraft werde."], en: ["He begged Bacchus not to be burdened with such a punishment any longer.", "He asked Bacchus to give him a longer punishment.", "Bacchus asked him not to punish any longer.", "He asked Bacchus why he was being punished so long."] }
  ],
  grammatik: [
    F("Welche Art von Bedingung ist „si … non optavissem, … essem“?", "What kind of condition is “si … non optavissem, … essem”?", ["Irrealis", "Realis", "Potentialis", "gar keine"], ["unreal (contrary to fact)", "real", "potential", "none"], "si hoc donum non optavissem, nunc beatus essem"),
    F("Bestimme „feram“ (Id tibi feram).", "Identify “feram” (Id tibi feram).", ["1. Pers. Sg. Futur von ferre", "1. Pers. Sg. Präsens von ferre", "1. Pers. Sg. Perfekt von ferre", "Infinitiv von ferre"], ["1st sg. future of ferre", "1st sg. present of ferre", "1st sg. perfect of ferre", "infinitive of ferre"], "feram"),
    F("„ne“ in „oravit, ne … afficeretur“ heißt …", "“ne” in “oravit, ne … afficeretur” means …", ["dass nicht", "damit", "ob", "weil"], ["that … not", "so that", "whether", "because"], "ne"),
    F("Bestimme „afficeretur“.", "Identify “afficeretur”.", ["Konjunktiv Imperfekt Passiv, 3. Pers. Sg.", "Indikativ Präsens Passiv, 3. Pers. Sg.", "Konjunktiv Präsens Aktiv, 3. Pers. Sg.", "Infinitiv Passiv"], ["imperfect subjunctive passive, 3rd sg.", "present indicative passive, 3rd sg.", "present subjunctive active, 3rd sg.", "passive infinitive"], "afficeretur"),
    F("Was bedeutet „ramus quidam“?", "What does “ramus quidam” mean?", ["ein gewisser Zweig", "jeder Zweig", "welcher Zweig?", "derselbe Zweig"], ["a certain branch", "every branch", "which branch?", "the same branch"], "ramus quidam")
  ] });

A({ boss: 11,
  titel: { de: "Lateinarbeit Nr. 3 – Klasse 8", en: "Latin test no. 3 – Year 8" },
  thema: { de: "Indirekte Fragesätze, cum mit Konjunktiv, Konjunktiv im Hauptsatz, PFA", en: "Indirect questions, cum with subjunctive, subjunctive in main clauses, future participle" },
  text: { titel: "Echo et Narcissus",
    einleitung: { de: "Die Nymphe Echo kann nur die letzten Worte anderer wiederholen. Sie verliebt sich in den schönen Narziss.", en: "The nymph Echo can only repeat the last words of others. She falls in love with handsome Narcissus." },
    saetze: [
      { la: "Cum Echo Narcissum in silva vidisset, statim eum amavit.", de: "Als Echo Narziss im Wald gesehen hatte, liebte sie ihn sofort.", en: "When Echo had seen Narcissus in the forest, she loved him at once." },
      { la: "Narcissus, cum amicos amisisset, clamavit: „Ecquis adest?“ Echo respondit: „Adest!“", de: "Als Narziss seine Freunde verloren hatte, rief er: „Ist jemand da?“ Echo antwortete: „Da!“", en: "When Narcissus had lost his friends, he shouted: “Is anyone here?” Echo replied: “Here!”" },
      { la: "Narcissus nesciebat, quis sibi responderet.", de: "Narziss wusste nicht, wer ihm antwortete.", en: "Narcissus did not know who was answering him." },
      { la: "Cum Echo ad eum curreret, ille fugit: „Utinam ne me tangas!“", de: "Als Echo zu ihm lief, floh er: „Fass mich bloß nicht an!“", en: "When Echo ran towards him, he fled: “If only you would not touch me!”" },
      { la: "Postea Narcissus, aquam bibiturus, imaginem suam in fonte vidit.", de: "Später sah Narziss, als er Wasser trinken wollte, sein Spiegelbild in einer Quelle.", en: "Later Narcissus, about to drink water, saw his reflection in a spring." },
      { la: "Imaginem amavit neque intellexit, cuius vultus esset.", de: "Er liebte das Bild und verstand nicht, wessen Gesicht es war.", en: "He loved the image and did not understand whose face it was." },
      { la: "Tandem in florem mutatus est, qui hodie quoque „narcissus“ vocatur.", de: "Schließlich wurde er in eine Blume verwandelt, die auch heute „Narzisse“ heißt.", en: "At last he was changed into a flower which today is still called “narcissus”." }
    ],
    wortangaben: [["Echo, Echus f.", "Echo (Nymphe)", "Echo (nymph)"], ["Narcissus, -i", "Narziss", "Narcissus"], ["ecquis?", "ist (irgend)jemand …?", "is anyone …?"], ["respondere", "antworten", "to answer"], ["tangere", "berühren", "to touch"], ["bibere", "trinken", "to drink"], ["imago, -inis", "Bild, Spiegelbild", "image, reflection"], ["fons, fontis", "Quelle", "spring"], ["vultus, -us", "Gesicht", "face"], ["flos, floris", "Blume", "flower"], ["mutare", "verwandeln", "to change"]] },
  verstehen: [
    F("Was konnte Echo nur tun?", "What could Echo only do?", ["die letzten Worte anderer wiederholen", "singen", "fliegen", "unsichtbar werden"], ["repeat the last words of others", "sing", "fly", "become invisible"]),
    F("Wie reagierte Narziss auf Echo?", "How did Narcissus react to Echo?", ["Er floh vor ihr.", "Er umarmte sie.", "Er lachte.", "Er heiratete sie."], ["He fled from her.", "He hugged her.", "He laughed.", "He married her."]),
    F("Was wurde aus Narziss?", "What became of Narcissus?", ["eine Blume", "ein Baum", "ein Vogel", "ein Stern"], ["a flower", "a tree", "a bird", "a star"])
  ],
  uebersetzen: [
    { s: 2, de: ["Narziss wusste nicht, wer ihm antwortete.", "Narziss wusste nicht, wem er antworten sollte.", "Niemand wusste, wer Narziss war.", "Narziss antwortete nicht, weil er nichts wusste."], en: ["Narcissus did not know who was answering him.", "Narcissus did not know whom he should answer.", "Nobody knew who Narcissus was.", "Narcissus did not answer because he knew nothing."] },
    { s: 3, de: ["Als Echo zu ihm lief, floh er: „Fass mich bloß nicht an!“", "Weil Echo floh, lief er zu ihr: „Fass mich an!“", "Als Echo zu ihm gelaufen war, blieb er: „Du sollst mich anfassen!“", "Echo lief zu ihm, obwohl er rief: „Fass mich nicht an!“"], en: ["When Echo ran towards him, he fled: “If only you would not touch me!”", "Because Echo fled, he ran to her: “Touch me!”", "When Echo had run to him, he stayed: “You shall touch me!”", "Echo ran to him although he shouted: “Don't touch me!”"] },
    { s: 4, de: ["Später sah Narziss, als er Wasser trinken wollte, sein Spiegelbild in einer Quelle.", "Später trank Narziss Wasser und sah sein Spiegelbild im Meer.", "Später hatte Narziss Wasser getrunken, nachdem er sein Bild gesehen hatte.", "Später sah Narziss Echo, die gerade Wasser trank."], en: ["Later Narcissus, about to drink water, saw his reflection in a spring.", "Later Narcissus drank water and saw his reflection in the sea.", "Later Narcissus had drunk water after he had seen his image.", "Later Narcissus saw Echo, who was just drinking water."] }
  ],
  grammatik: [
    F("Welcher Nebensatz ist „quis sibi responderet“?", "What kind of clause is “quis sibi responderet”?", ["indirekter Fragesatz", "Relativsatz", "Finalsatz", "Konsekutivsatz"], ["indirect question", "relative clause", "purpose clause", "result clause"], "nesciebat, quis sibi responderet"),
    F("„cum … vidisset“ ist hier am besten zu übersetzen mit …", "“cum … vidisset” is best translated here as …", ["als / nachdem", "obwohl", "mit", "damit"], ["when / after", "although", "with", "so that"], "Cum Echo Narcissum vidisset"),
    F("Bestimme „bibiturus“.", "Identify “bibiturus”.", ["Partizip Futur Aktiv (PFA)", "Partizip Perfekt Passiv (PPP)", "Partizip Präsens Aktiv (PPA)", "Gerundium"], ["future active participle", "perfect passive participle", "present active participle", "gerund"], "bibiturus"),
    F("Was drückt „Utinam ne me tangas!“ aus?", "What does “Utinam ne me tangas!” express?", ["einen Wunsch", "eine Frage", "eine Bedingung", "eine Feststellung"], ["a wish", "a question", "a condition", "a statement"], "Utinam ne me tangas!"),
    F("Warum steht „esset“ im Konjunktiv?", "Why is “esset” in the subjunctive?", ["Es steht in einem indirekten Fragesatz.", "Es ist ein Irrealis.", "Es ist ein Befehl.", "Es steht nach „neque“."], ["It is in an indirect question.", "It is an unreal condition.", "It is a command.", "It follows “neque”."], "cuius vultus esset")
  ] });

A({ boss: 12,
  titel: { de: "Lateinarbeit Nr. 4 – Klasse 8", en: "Latin test no. 4 – Year 8" },
  thema: { de: "fieri, Gerundium, Gerundivum", en: "fieri, gerund, gerundive" },
  text: { titel: "Pandora",
    einleitung: { de: "Die Götter schenken Pandora, der ersten Frau, ein geheimnisvolles Gefäß.", en: "The gods give Pandora, the first woman, a mysterious jar." },
    saetze: [
      { la: "Iuppiter Pandorae pyxidem dedit et dixit: „Haec pyxis tibi numquam aperienda est!“", de: "Jupiter gab Pandora eine Büchse und sagte: „Diese Büchse darfst du niemals öffnen!“", en: "Jupiter gave Pandora a box and said: “You must never open this box!”" },
      { la: "Sed Pandora cupida videndi erat.", de: "Aber Pandora war begierig zu sehen.", en: "But Pandora was eager to see." },
      { la: "Cotidie de pyxide aperienda cogitabat.", de: "Täglich dachte sie daran, die Büchse zu öffnen.", en: "Every day she thought about opening the box." },
      { la: "Tandem dixit: „Quid fiet, si eam paulum aperuero?“", de: "Schließlich sagte sie: „Was wird geschehen, wenn ich sie ein wenig öffne?“", en: "At last she said: “What will happen if I open it a little?”" },
      { la: "Pyxide aperta omnia mala in terras volaverunt: morbi, labor, bella.", de: "Als die Büchse geöffnet war, flogen alle Übel auf die Erde: Krankheiten, Mühe, Kriege.", en: "When the box was opened, all evils flew out over the earth: diseases, toil, wars." },
      { la: "Ita vita hominum difficilior facta est.", de: "So wurde das Leben der Menschen schwieriger.", en: "So human life became more difficult." },
      { la: "Sola Spes in pyxide mansit – ad homines consolandos.", de: "Nur die Hoffnung blieb in der Büchse – um die Menschen zu trösten.", en: "Only Hope remained in the box – to comfort humans." }
    ],
    wortangaben: [["Pandora, -ae", "Pandora", "Pandora"], ["pyxis, -idis f.", "Büchse, Gefäß", "box, jar"], ["aperire", "öffnen", "to open"], ["cupidus, -a, -um (+ Gen.)", "begierig (nach)", "eager (for)"], ["cogitare de", "nachdenken über", "to think about"], ["paulum", "ein wenig", "a little"], ["morbus, -i", "Krankheit", "disease"], ["difficilis, -e", "schwierig", "difficult"], ["spes, spei", "Hoffnung", "hope"], ["consolari", "trösten", "to comfort"]] },
  verstehen: [
    F("Was verbot Jupiter Pandora?", "What did Jupiter forbid Pandora?", ["die Büchse zu öffnen", "den Olymp zu verlassen", "zu heiraten", "Wein zu trinken"], ["to open the box", "to leave Olympus", "to marry", "to drink wine"]),
    F("Was flog aus der Büchse?", "What flew out of the box?", ["alle Übel", "goldene Vögel", "die Götter", "Musik"], ["all the evils", "golden birds", "the gods", "music"]),
    F("Was blieb in der Büchse?", "What remained in the box?", ["die Hoffnung", "das Glück", "das Gold", "der Frieden"], ["hope", "happiness", "gold", "peace"])
  ],
  uebersetzen: [
    { s: 0, de: ["Jupiter gab Pandora eine Büchse und sagte: „Diese Büchse darfst du niemals öffnen!“", "Jupiter gab Pandora eine Büchse und sagte: „Diese Büchse wirst du immer öffnen!“", "Pandora gab Jupiter eine Büchse und sagte: „Öffne sie niemals!“", "Jupiter öffnete die Büchse und gab sie Pandora."], en: ["Jupiter gave Pandora a box and said: “You must never open this box!”", "Jupiter gave Pandora a box and said: “You will always open this box!”", "Pandora gave Jupiter a box and said: “Never open it!”", "Jupiter opened the box and gave it to Pandora."] },
    { s: 2, de: ["Täglich dachte sie daran, die Büchse zu öffnen.", "Täglich wurde die Büchse von ihr geöffnet.", "Täglich dachte sie an die geöffnete Büchse.", "Täglich öffnete sie die Büchse, um nachzudenken."], en: ["Every day she thought about opening the box.", "Every day the box was opened by her.", "Every day she thought about the opened box.", "Every day she opened the box in order to think."] },
    { s: 6, de: ["Nur die Hoffnung blieb in der Büchse – um die Menschen zu trösten.", "Nur die Hoffnung blieb bei den getrösteten Menschen.", "Die Hoffnung tröstete die Menschen und flog davon.", "Nur die Menschen blieben ohne Hoffnung und Trost."], en: ["Only Hope remained in the box – to comfort humans.", "Only Hope remained with the comforted humans.", "Hope comforted humans and flew away.", "Only humans remained without hope or comfort."] }
  ],
  grammatik: [
    F("„aperienda est“ drückt aus, …", "“aperienda est” expresses …", ["was getan werden muss / (verneint) nicht darf", "was getan wurde", "was getan werden wird", "einen Wunsch"], ["what must (not) be done", "what was done", "what will be done", "a wish"], "Haec pyxis tibi numquam aperienda est!"),
    F("Ist „videndi“ Gerundium oder Gerundivum?", "Is “videndi” a gerund or a gerundive?", ["Gerundium", "Gerundivum", "PPP", "PFA"], ["gerund", "gerundive", "perfect passive participle", "future active participle"], "cupida videndi"),
    F("Warum ist „aperienda“ in „de pyxide aperienda“ ein Gerundivum?", "Why is “aperienda” in “de pyxide aperienda” a gerundive?", ["Es hat ein Bezugswort (pyxide) und richtet sich nach ihm.", "Es steht ohne Bezugswort.", "Es ist ein Imperativ.", "Es steht im Nominativ."], ["It has a noun (pyxide) and agrees with it.", "It has no noun.", "It is an imperative.", "It is in the nominative."], "de pyxide aperienda"),
    F("Bestimme „fiet“.", "Identify “fiet”.", ["3. Pers. Sg. Futur von fieri", "3. Pers. Sg. Präsens von facere", "3. Pers. Sg. Perfekt von fieri", "3. Pers. Sg. Konjunktiv von esse"], ["3rd sg. future of fieri", "3rd sg. present of facere", "3rd sg. perfect of fieri", "3rd sg. subjunctive of esse"], "fiet"),
    F("„ad homines consolandos“ bedeutet …", "“ad homines consolandos” means …", ["um die Menschen zu trösten", "nachdem die Menschen getröstet hatten", "die tröstenden Menschen", "bei den getrösteten Menschen"], ["in order to comfort humans", "after humans had comforted", "the comforting humans", "with the comforted humans"], "ad homines consolandos")
  ] });
})();
