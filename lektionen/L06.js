// Lektion 6 (prima N: "Vorbereitung eines großen Festes")
Lateinspiel.lektion({
  nr: 6,
  ort: { de: "Im Haus des Senators", en: "In the senator's house" },
  titel: { de: "Vorbereitung eines großen Festes", en: "Preparing a big feast" },
  grammatik: {
    de: "Der <b>Imperativ</b> ist ein Befehl. Singular: <b>voca!</b> (ruf!), <b>tace!</b>, <b>mitte!</b>, <b>ades!</b>. Plural: <b>vocate!</b> (ruft!), <b>tacete!</b>, <b>mittite!</b>, <b>adeste!</b>. Der <b>Vokativ</b> ist die Anrede: Marc<b>e</b>!, Fortunat<b>e</b>!, Dav<b>e</b>! (bei -us → -e).",
    en: "The <b>imperative</b> is a command. Singular: <b>voca!</b> (call!), <b>tace!</b>, <b>mitte!</b>, <b>ades!</b>. Plural: <b>vocate!</b> (call, all of you!), <b>tacete!</b>, <b>mittite!</b>, <b>adeste!</b>. The <b>vocative</b> is used to address someone: Marc<b>e</b>!, Fortunat<b>e</b>!, Dav<b>e</b>! (-us → -e)."
  },
  gott: { name: "Vesta", de: "Göttin des Herdfeuers und des Hauses. In ihrem Tempel in Rom brannte immer ein Feuer. Bei den Griechen heißt sie Hestia.", en: "Goddess of the hearth and the home. A fire always burned in her temple in Rome. The Greeks call her Hestia." },
  geschichte: {
    titel: { de: "Chaos in der Küche", en: "Chaos in the kitchen" },
    einleitung: { de: "Heute Abend kommen Gäste. Die Hausherrin Caecilia gibt allen Sklaven Befehle. Doch in der Küche wartet jemand, der nicht eingeladen ist.", en: "Guests are coming tonight. Caecilia, the lady of the house, gives orders to all the slaves. But someone uninvited is waiting in the kitchen." },
    glossar: { "caecilia": { de: "Caecilia (Name)", en: "Caecilia (name)" }, "fortunate": { de: "Fortunatus! (Anrede)", en: "Fortunatus! (calling him)" }, "fortunatus": { de: "Fortunatus (Name)", en: "Fortunatus (name)" }, "davus": { de: "Davus (Name)", en: "Davus (name)" }, "dave": { de: "Davus! (Anrede)", en: "Davus! (calling him)" }, "in": { de: "in", en: "in, into" }, "atrio": { de: "im Atrium (Halle)", en: "in the atrium (hall)" }, "culina": { de: "in der Küche", en: "in the kitchen" }, "culinam": { de: "in die Küche", en: "into the kitchen" }, "coquus": { de: "der Koch", en: "the cook" }, "pisces": { de: "die Fische", en: "the fish (pl.)" }, "piscem": { de: "den Fisch", en: "the fish (acc.)" }, "feles": { de: "die Katze", en: "the cat" }, "mala": { de: "die Äpfel", en: "apples" } },
    saetze: [
      { la: "Caecilia in atrio stat et clamat: „Fortunate, propera!“", de: "Caecilia steht im Atrium und ruft: „Fortunatus, beeil dich!“", en: "Caecilia stands in the atrium and shouts: “Fortunatus, hurry!”" },
      { la: "„Servos voca et in forum mitte!“", de: "„Ruf die Sklaven und schick sie aufs Forum!“", en: "“Call the slaves and send them to the forum!”" },
      { la: "Domina servos vocat: „Emite mala et pisces!“", de: "Die Herrin ruft die Sklaven: „Kauft Äpfel und Fische!“", en: "The mistress calls the slaves: “Buy apples and fish!”" },
      { la: "In culina Davus coquus cum puellis cenam parat.", de: "In der Küche bereitet der Koch Davus mit den Mädchen das Essen vor.", en: "In the kitchen the cook Davus prepares dinner with the girls." },
      { la: "Subito feles culinam intrat et piscem petit.", de: "Plötzlich betritt eine Katze die Küche und will einen Fisch.", en: "Suddenly a cat enters the kitchen and goes for a fish." },
      { la: "Coquus clamat: „Pueri, adeste! Feles piscem portat!“", de: "Der Koch ruft: „Jungen, kommt her! Die Katze trägt einen Fisch weg!“", en: "The cook shouts: “Boys, come here! The cat is carrying off a fish!”" },
      { la: "Pueri currunt, sed feles iam in atrio est.", de: "Die Jungen rennen, aber die Katze ist schon im Atrium.", en: "The boys run, but the cat is already in the atrium." },
      { la: "Caecilia ridet: „Bene, Dave! Etiam feles cenam laudat.“", de: "Caecilia lacht: „Gut gemacht, Davus! Sogar die Katze lobt das Essen.“", en: "Caecilia laughs: “Well done, Davus! Even the cat praises the dinner.”" }
    ]
  },
  vokabeln: [
    { la: "domina", de: "die Herrin", en: "mistress, lady", art: "n", pl: "dominae" },
    { la: "cena", de: "das Essen, die Mahlzeit", en: "dinner", art: "n", pl: "cenae" },
    { la: "puella", de: "das Mädchen", en: "girl", art: "n", pl: "puellae" },
    { la: "puer", de: "der Junge", en: "boy", art: "n", pl: "pueri" },
    { la: "liberi (Pl.)", de: "die Kinder", en: "children", art: "x" },
    { la: "mater", de: "die Mutter", en: "mother", art: "n", pl: "matres" },
    { la: "cubiculum", de: "das Schlafzimmer", en: "bedroom", art: "n", pl: "cubicula" },
    { la: "vestis", de: "das Kleid, die Kleidung", en: "garment, clothes", art: "n", pl: "vestes" },
    { la: "aedes (Pl.)", de: "das Haus", en: "house", art: "x" },
    { la: "vocare", de: "rufen, nennen", en: "to call", art: "v", pr: ["vocat", "vocant"] },
    { la: "mittere", de: "schicken, (los)lassen", en: "to send", art: "v", pr: ["mittit", "mittunt"] },
    { la: "emere", de: "kaufen", en: "to buy", art: "v", pr: ["emit", "emunt"] },
    { la: "parare", de: "vorbereiten; erwerben", en: "to prepare", art: "v", pr: ["parat", "parant"] },
    { la: "laborare", de: "arbeiten", en: "to work", art: "v", pr: ["laborat", "laborant"] },
    { la: "iubere", de: "befehlen, beauftragen", en: "to order", art: "v", pr: ["iubet", "iubent"] },
    { la: "placere", de: "gefallen", en: "to please", art: "v", pr: ["placet", "placent"] },
    { la: "ostendere", de: "zeigen", en: "to show", art: "v", pr: ["ostendit", "ostendunt"] },
    { la: "portare", de: "tragen, bringen", en: "to carry", art: "v", pr: ["portat", "portant"] },
    { la: "tu", de: "du", en: "you", art: "x" },
    { la: "bene", de: "gut", en: "well", art: "x" },
    { la: "iam", de: "schon, bereits", en: "already", art: "x" },
    { la: "paulo post", de: "wenig später", en: "a little later", art: "x" },
    { la: "in (+ Akk.)", de: "in (hinein), nach (wohin?)", en: "into", art: "x" }
  ],
  formen: [
    { frage: { de: "Imperativ Singular von", en: "Imperative singular of" }, la: "vocare", ok: "voca!", falsch: ["vocate!", "vocat", "voce!"] },
    { frage: { de: "Imperativ Plural von", en: "Imperative plural of" }, la: "tacere", ok: "tacete!", falsch: ["tace!", "tacent", "tacite!"] },
    { frage: { de: "Imperativ Singular von", en: "Imperative singular of" }, la: "mittere", ok: "mitte!", falsch: ["mitti!", "mittite!", "mittit"] },
    { frage: { de: "Imperativ Plural von", en: "Imperative plural of" }, la: "emere", ok: "emite!", falsch: ["emete!", "eme!", "emunt"] },
    { frage: { de: "Imperativ Plural von", en: "Imperative plural of" }, la: "adesse", ok: "adeste!", falsch: ["ades!", "adestis", "adsunt"] },
    { frage: { de: "Vokativ von", en: "Vocative of" }, la: "Marcus", ok: "Marce!", falsch: ["Marcus!", "Marci!", "Marca!"] },
    { frage: { de: "Vokativ von", en: "Vocative of" }, la: "Melissa", ok: "Melissa!", falsch: ["Melisse!", "Melissae!", "Melissam!"] },
    { frage: { de: "Wie viele Personen bekommen den Befehl?", en: "How many people get the order?" }, la: "Parate cenam!", ok: "mehrere", falsch: ["eine", "keine", "nur der Sprecher"] }
  ],
  saetze: [
    { la: "Servos in atrium mitte!", de: ["Schick die Sklaven ins Atrium!", "Schickt die Sklaven ins Atrium!", "Er schickt die Sklaven ins Atrium.", "Schick den Sklaven ins Atrium!"], en: ["Send the slaves into the atrium!", "Send the slaves into the atrium, all of you!", "He sends the slaves into the atrium.", "Send the slave into the atrium!"] },
    { la: "Emite panem, puellae!", de: ["Kauft Brot, Mädchen!", "Kauf Brot, Mädchen!", "Die Mädchen kaufen Brot.", "Verkauft Brot, Mädchen!"], en: ["Buy bread, girls!", "Buy bread, girl!", "The girls buy bread.", "Sell bread, girls!"] },
    { la: "Coquus cum servis cenam parat.", de: ["Der Koch bereitet mit den Sklaven das Essen vor.", "Der Koch bereitet das Essen für die Sklaven vor.", "Die Sklaven bereiten mit dem Koch das Essen vor.", "Der Koch kauft mit den Sklaven das Essen."], en: ["The cook prepares dinner with the slaves.", "The cook prepares dinner for the slaves.", "The slaves prepare dinner with the cook.", "The cook buys dinner with the slaves."] },
    { la: "Liberi matrem vocant.", de: ["Die Kinder rufen die Mutter.", "Die Mutter ruft die Kinder.", "Das Kind ruft die Mutter.", "Die Kinder rufen die Mütter."], en: ["The children call their mother.", "The mother calls the children.", "The child calls its mother.", "The children call the mothers."] },
    { la: "Ostende vestes, Melissa!", de: ["Zeig die Kleider, Melissa!", "Zeigt die Kleider, Melissa!", "Melissa zeigt die Kleider.", "Kauf die Kleider, Melissa!"], en: ["Show the clothes, Melissa!", "Show the clothes, everyone!", "Melissa shows the clothes.", "Buy the clothes, Melissa!"] },
    { la: "Vestes dominae non placent.", de: ["Die Kleider gefallen der Herrin nicht.", "Die Herrin gefällt den Kleidern nicht.", "Die Kleider gefallen der Herrin.", "Das Kleid gefällt der Herrin nicht."], en: ["The mistress does not like the clothes.", "The clothes do not like the mistress.", "The mistress likes the clothes.", "The mistress does not like the dress."] },
    { la: "Paulo post servi vestes portant.", de: ["Wenig später tragen Sklaven Kleider herbei.", "Wenig später kaufen Sklaven Kleider.", "Schon tragen Sklaven Kleider herbei.", "Wenig später trägt ein Sklave ein Kleid herbei."], en: ["A little later slaves carry in clothes.", "A little later slaves buy clothes.", "Slaves are already carrying in clothes.", "A little later a slave carries in a dress."] },
    { la: "Adeste, pueri! Ades et tu, Afra!", de: ["Kommt her, Jungen! Komm auch du her, Afra!", "Komm her, Junge! Kommt auch ihr her!", "Die Jungen sind da, und auch Afra ist da.", "Geht weg, Jungen! Geh auch du weg, Afra!"], en: ["Come here, boys! You come too, Afra!", "Come here, boy! You come too, all of you!", "The boys are here, and Afra is here too.", "Go away, boys! You go too, Afra!"] }
  ]
});
