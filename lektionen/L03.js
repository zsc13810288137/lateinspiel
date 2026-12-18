// Lektion 3 (prima N: "Aufregung in der Basilika")
Lateinspiel.lektion({
  nr: 3,
  ort: { de: "Basilica Iulia", en: "Basilica Iulia" },
  titel: { de: "Aufregung in der Basilika", en: "Excitement in the basilica" },
  grammatik: {
    de: "Der <b>Akkusativ</b> (wen oder was?) ist meist das Objekt: amic<b>am</b> / amic<b>as</b>, amic<b>um</b> / amic<b>os</b>, mercator<b>em</b> / mercator<b>es</b>, aedifici<b>um</b> / aedifici<b>a</b>. Auch nach <b>ad, per, ante, apud, in</b> (wohin?) steht der Akkusativ.",
    en: "The <b>accusative</b> (whom or what?) is usually the object: amic<b>am</b> / amic<b>as</b>, amic<b>um</b> / amic<b>os</b>, mercator<b>em</b> / mercator<b>es</b>, aedifici<b>um</b> / aedifici<b>a</b>. It also follows <b>ad, per, ante, apud, in</b> (where to?)."
  },
  gott: { name: "Merkur", de: "Gott der Händler und Bote der Götter, mit Flügeln an Hut und Schuhen. Bei den Griechen heißt er Hermes.", en: "God of merchants and messenger of the gods, with wings on his hat and shoes. The Greeks call him Hermes." },
  geschichte: {
    titel: { de: "Die Schlange in der Basilika", en: "The snake in the basilica" },
    einleitung: { de: "Atia und Antonia bummeln durch die Basilica Iulia. Dort gibt es viele Läden, auch einen Händler mit Tieren.", en: "Atia and Antonia stroll through the Basilica Iulia. There are many shops there, including a man who sells animals." },
    glossar: { "atia": { de: "Atia (Name)", en: "Atia (name)" }, "antonia": { de: "Antonia (Name)", en: "Antonia (name)" }, "rutilius": { de: "Rutilius (Name)", en: "Rutilius (name)" }, "basilicam": { de: "die Basilika (Akk.)", en: "the basilica (acc.)" }, "serpens": { de: "die Schlange", en: "snake" }, "serpentem": { de: "die Schlange (Akk.)", en: "the snake (acc.)" }, "tollunt": { de: "sie erheben", en: "they raise" }, "capit": { de: "sie fängt", en: "she catches" }, "tabernam": { de: "den Laden", en: "the shop" }, "tabernas": { de: "die Läden (Akk.)", en: "the shops (acc.)" } },
    saetze: [
      { la: "Atia et Antonia amicae basilicam intrant.", de: "Die Freundinnen Atia und Antonia betreten die Basilika.", en: "The friends Atia and Antonia enter the basilica." },
      { la: "Per basilicam contendunt et tabernas spectant.", de: "Sie eilen durch die Basilika und betrachten die Läden.", en: "They hurry through the basilica and look at the shops." },
      { la: "Ante tabernam Rutilius mercator stat; nam bestias vendit.", de: "Vor einem Laden steht der Händler Rutilius; denn er verkauft Tiere.", en: "The merchant Rutilius stands in front of a shop, for he sells animals." },
      { la: "Subito mulieres clamorem tollunt: „Quid est? Quis clamat?“", de: "Plötzlich erheben Frauen ein Geschrei: „Was ist los? Wer schreit?“", en: "Suddenly women raise a shout: “What is it? Who is shouting?”" },
      { la: "Ecce, serpens per basilicam currit!", de: "Schau, eine Schlange läuft durch die Basilika!", en: "Look, a snake is racing through the basilica!" },
      { la: "Mercatores tabernas relinquunt.", de: "Die Händler verlassen ihre Läden.", en: "The merchants leave their shops." },
      { la: "Antonia autem non clamat, sed serpentem statim capit.", de: "Antonia aber schreit nicht, sondern fängt die Schlange sofort.", en: "But Antonia does not scream; she catches the snake at once." },
      { la: "Itaque Rutilius gaudet, et amicae rident.", de: "Deshalb freut sich Rutilius, und die Freundinnen lachen.", en: "So Rutilius is happy, and the friends laugh." }
    ]
  },
  vokabeln: [
    { la: "amica", de: "die Freundin", en: "friend (female)", art: "n", pl: "amicae" },
    { la: "aedificium", de: "das Gebäude", en: "building", art: "n", pl: "aedificia" },
    { la: "mercator", de: "der Händler, der Kaufmann", en: "merchant", art: "n", pl: "mercatores" },
    { la: "bestia", de: "das (wilde) Tier", en: "(wild) animal", art: "n", pl: "bestiae" },
    { la: "taberna", de: "der Laden, das Wirtshaus", en: "shop, inn", art: "n", pl: "tabernae" },
    { la: "mulier", de: "die Frau", en: "woman", art: "n", pl: "mulieres" },
    { la: "clamor", de: "das Geschrei, der Lärm", en: "shouting, noise", art: "n", pl: "clamores" },
    { la: "petere", de: "aufsuchen, (er)streben", en: "to head for, to seek", art: "v", pr: ["petit", "petunt"] },
    { la: "spectare", de: "betrachten, (hin)sehen", en: "to look at, to watch", art: "v", pr: ["spectat", "spectant"] },
    { la: "intrare", de: "betreten, eintreten", en: "to enter", art: "v", pr: ["intrat", "intrant"] },
    { la: "vendere", de: "verkaufen", en: "to sell", art: "v", pr: ["vendit", "vendunt"] },
    { la: "videre", de: "sehen", en: "to see", art: "v", pr: ["videt", "vident"] },
    { la: "contendere", de: "eilen; sich anstrengen", en: "to hurry; to strive", art: "v", pr: ["contendit", "contendunt"] },
    { la: "relinquere", de: "verlassen, zurücklassen", en: "to leave behind", art: "v", pr: ["relinquit", "relinquunt"] },
    { la: "clamorem tollere", de: "ein Geschrei erheben", en: "to raise a shout", art: "x" },
    { la: "ad (+ Akk.)", de: "zu, bei, an", en: "to, towards", art: "x" },
    { la: "per (+ Akk.)", de: "durch", en: "through", art: "x" },
    { la: "ante (+ Akk.)", de: "vor", en: "in front of", art: "x" },
    { la: "apud (+ Akk.)", de: "bei", en: "at, near", art: "x" },
    { la: "statim", de: "sofort", en: "at once", art: "x" },
    { la: "autem", de: "aber, jedoch", en: "however", art: "x" },
    { la: "itaque", de: "deshalb", en: "therefore", art: "x" },
    { la: "cur?", de: "warum?", en: "why?", art: "x" },
    { la: "non iam", de: "nicht mehr", en: "no longer", art: "x" },
    { la: "quis? quid?", de: "wer? was?", en: "who? what?", art: "x" }
  ],
  formen: [
    { frage: { de: "Akkusativ Singular von", en: "Accusative singular of" }, la: "amica", ok: "amicam", falsch: ["amicas", "amicae", "amicum"] },
    { frage: { de: "Akkusativ Plural von", en: "Accusative plural of" }, la: "amicus", ok: "amicos", falsch: ["amici", "amicum", "amicas"] },
    { frage: { de: "Akkusativ Singular von", en: "Accusative singular of" }, la: "mercator", ok: "mercatorem", falsch: ["mercatores", "mercatorum", "mercatoram"] },
    { frage: { de: "Akkusativ Plural von", en: "Accusative plural of" }, la: "bestia", ok: "bestias", falsch: ["bestiae", "bestiam", "bestios"] },
    { frage: { de: "Akkusativ Plural von", en: "Accusative plural of" }, la: "aedificium", ok: "aedificia", falsch: ["aedificios", "aedificium", "aedificiae"] },
    { frage: { de: "Welcher Fall ist das?", en: "Which case is this?" }, la: "tabernam", ok: "Akkusativ Singular", falsch: ["Nominativ Singular", "Akkusativ Plural", "Nominativ Plural"] },
    { frage: { de: "Welcher Fall ist das?", en: "Which case is this?" }, la: "mulieres", ok: "Nominativ oder Akkusativ Plural", falsch: ["Akkusativ Singular", "Nominativ Singular", "nur Nominativ Plural"] },
    { frage: { de: "Was ist das Objekt?", en: "Which word is the object?" }, la: "Amicae bestias spectant.", ok: "bestias", falsch: ["Amicae", "spectant", "Amicae spectant"] }
  ],
  saetze: [
    { la: "Amicae forum petunt.", de: ["Die Freundinnen gehen zum Forum.", "Die Freundin geht zum Forum.", "Das Forum sucht die Freundinnen.", "Die Freundinnen verlassen das Forum."], en: ["The girls head for the forum.", "The girl heads for the forum.", "The forum looks for the girls.", "The girls leave the forum."] },
    { la: "Mercator bestias vendit.", de: ["Der Händler verkauft Tiere.", "Die Tiere verkaufen den Händler.", "Der Händler verkauft ein Tier.", "Der Händler betrachtet Tiere."], en: ["The merchant sells animals.", "The animals sell the merchant.", "The merchant sells an animal.", "The merchant looks at animals."] },
    { la: "Mulieres tabernam intrant.", de: ["Die Frauen betreten den Laden.", "Die Frau betritt den Laden.", "Die Frauen betreten die Läden.", "Die Frauen verlassen den Laden."], en: ["The women enter the shop.", "The woman enters the shop.", "The women enter the shops.", "The women leave the shop."] },
    { la: "Amicae per basilicam contendunt.", de: ["Die Freundinnen eilen durch die Basilika.", "Die Freundinnen eilen zur Basilika.", "Die Freundin eilt durch die Basilika.", "Die Freundinnen stehen vor der Basilika."], en: ["The girls hurry through the basilica.", "The girls hurry to the basilica.", "The girl hurries through the basilica.", "The girls stand in front of the basilica."] },
    { la: "Mercator ante tabernam stat.", de: ["Der Händler steht vor dem Laden.", "Der Händler steht im Laden.", "Die Händler stehen vor dem Laden.", "Der Händler eilt in den Laden."], en: ["The merchant stands in front of the shop.", "The merchant stands in the shop.", "The merchants stand in front of the shop.", "The merchant hurries into the shop."] },
    { la: "Subito mulieres clamorem tollunt.", de: ["Plötzlich erheben die Frauen ein Geschrei.", "Plötzlich erhebt die Frau ein Geschrei.", "Sofort schweigen die Frauen.", "Plötzlich hören die Frauen ein Geschrei."], en: ["Suddenly the women raise a shout.", "Suddenly the woman raises a shout.", "At once the women fall silent.", "Suddenly the women hear a shout."] },
    { la: "Itaque amicae simias relinquunt.", de: ["Deshalb lassen die Freundinnen die Affen zurück.", "Deshalb lassen die Affen die Freundinnen zurück.", "Aber die Freundinnen sehen die Affen.", "Deshalb sehen die Freundinnen die Affen."], en: ["Therefore the girls leave the monkeys behind.", "Therefore the monkeys leave the girls behind.", "But the girls see the monkeys.", "Therefore the girls see the monkeys."] },
    { la: "Quis clamat? Quid est?", de: ["Wer schreit? Was ist los?", "Was schreit? Wer ist da?", "Warum schreit er? Wo ist er?", "Wer lacht? Was ist los?"], en: ["Who is shouting? What is it?", "What is shouting? Who is it?", "Why is he shouting? Where is he?", "Who is laughing? What is it?"] }
  ]
});
