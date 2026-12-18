// Schriftrollen Klasse 6: Zusatzgeschichten zu den Lektionen (frei nacherzählt nach den Z-Texten von prima N)
// Aufbau: nr (Lektion), titel, einleitung, glossar, saetze [{la, de, en}], fragen [{de, en, a: {de: [richtig, falsch, falsch, falsch], en: [...]}}]
(() => {
const R = r => Lateinspiel.rolle(r);

R({ nr: 2, titel: { de: "Siegerehrung", en: "Victory ceremony" },
  einleitung: { de: "Nach dem Wagenrennen laufen Aulus und Gaius zu den Ställen. Sie wollen die Sieger sehen.", en: "After the chariot race Aulus and Gaius run to the stables. They want to see the winners." },
  glossar: { "aulus": { de: "Aulus (Name)", en: "Aulus (name)" }, "gaius": { de: "Gaius (Name)", en: "Gaius (name)" }, "agitatores": { de: "die Wagenlenker", en: "the charioteers" }, "agitator": { de: "der Wagenlenker", en: "charioteer" }, "praemia": { de: "die Siegespreise", en: "the prizes" }, "syrus": { de: "Syrus (Name)", en: "Syrus (name)" }, "io": { de: "Hurra!", en: "Hooray!" }, "victores": { de: "die Sieger", en: "the winners" }, "victor": { de: "der Sieger", en: "the winner" }, "hic": { de: "hier", en: "here" } },
  saetze: [
    { la: "Aulus rogat: „Ubi sunt equi? Ubi sunt agitatores?“", de: "Aulus fragt: „Wo sind die Pferde? Wo sind die Wagenlenker?“", en: "Aulus asks: “Where are the horses? Where are the charioteers?”" },
    { la: "Amici diu exspectant.", de: "Die Freunde warten lange.", en: "The friends wait for a long time." },
    { la: "Tandem equi accedunt. Amici clamant: „Hic victores sunt!“", de: "Endlich kommen die Pferde heran. Die Freunde rufen: „Hier sind die Sieger!“", en: "At last the horses come closer. The friends shout: “Here are the winners!”" },
    { la: "Etiam Syrus agitator accedit.", de: "Auch der Wagenlenker Syrus kommt heran.", en: "Syrus the charioteer comes over too." },
    { la: "Amici: „Io! Syrus victor est!“", de: "Die Freunde: „Hurra! Syrus ist der Sieger!“", en: "The friends: “Hooray! Syrus is the winner!”" }
  ],
  fragen: [
    { de: "Wohin gehen Aulus und Gaius?", en: "Where do Aulus and Gaius go?", a: { de: ["zu den Ställen", "nach Hause", "ins Theater", "auf das Forum"], en: ["to the stables", "home", "to the theatre", "to the forum"] } },
    { de: "Was müssen die Freunde tun?", en: "What do the friends have to do?", a: { de: ["lange warten", "ein Pferd kaufen", "selbst fahren", "nach Hause laufen"], en: ["wait a long time", "buy a horse", "drive themselves", "run home"] } },
    { de: "Wer ist der Sieger?", en: "Who is the winner?", a: { de: ["Syrus", "Aulus", "Gaius", "niemand"], en: ["Syrus", "Aulus", "Gaius", "no one"] } }
  ] });

R({ nr: 4, titel: { de: "Zu zweit auf dem Forum", en: "Two on the forum" },
  einleitung: { de: "Lucius spielt mit Freunden Ball. Aber dann muss er schnell weg – seine Freundin Atia wartet auf dem Forum.", en: "Lucius is playing ball with friends. But then he has to hurry off – his friend Atia is waiting on the forum." },
  glossar: { "atiam": { de: "Atia (Name, Akk.)", en: "Atia (name, acc.)" }, "basilica": { de: "die Basilika (Markthalle)", en: "the basilica (hall)" }, "lucius": { de: "Lucius (Name)", en: "Lucius (name)" }, "lucium": { de: "Lucius (Akk.)", en: "Lucius (acc.)" }, "lucio": { de: "Lucius (Abl.)", en: "Lucius (abl.)" }, "atia": { de: "Atia (Name)", en: "Atia (name)" }, "pila": { de: "mit dem Ball", en: "with a ball" }, "ludunt": { de: "sie spielen", en: "they play" }, "palaestra": { de: "auf dem Sportplatz", en: "at the sports ground" }, "basilicam": { de: "die Markthalle (Akk.)", en: "the hall (acc.)" }, "iuliam": { de: "Julia (Name der Halle)", en: "Julia (name of the hall)" }, "ambulant": { de: "sie spazieren", en: "they stroll" }, "amica": { de: "die Freundin", en: "girlfriend" }, "amicam": { de: "die Freundin (Akk.)", en: "the friend (acc.)" }, "amicum": { de: "den Freund", en: "the friend (acc.)" }, "per": { de: "durch", en: "through" } },
  saetze: [
    { la: "Lucius cum amicis in palaestra pila ludit.", de: "Lucius spielt mit Freunden auf dem Sportplatz Ball.", en: "Lucius plays ball with friends at the sports ground." },
    { la: "Tum amicos relinquit, nam Atia amica in foro est.", de: "Dann verlässt er die Freunde, denn seine Freundin Atia ist auf dem Forum.", en: "Then he leaves his friends, because his friend Atia is on the forum." },
    { la: "Ante basilicam Iuliam stat, sed Atiam non videt.", de: "Er steht vor der Basilica Iulia, aber er sieht Atia nicht.", en: "He stands in front of the Basilica Julia, but he doesn't see Atia." },
    { la: "Tandem Atia adest et Lucium in turba videt.", de: "Endlich ist Atia da und sieht Lucius in der Menge.", en: "At last Atia arrives and sees Lucius in the crowd." },
    { la: "In basilica mercatores clamore basilicam complent.", de: "In der Halle erfüllen Händler die Halle mit Geschrei.", en: "In the hall the merchants fill the hall with shouting." },
    { la: "Tum per forum ambulant; gaudent et rident.", de: "Dann spazieren sie über das Forum; sie freuen sich und lachen.", en: "Then they stroll across the forum; they are happy and laugh." }
  ],
  fragen: [
    { de: "Was macht Lucius am Anfang?", en: "What is Lucius doing at the start?", a: { de: ["Er spielt Ball.", "Er kauft ein.", "Er schläft.", "Er lernt Latein."], en: ["He plays ball.", "He goes shopping.", "He sleeps.", "He studies Latin."] } },
    { de: "Wo wartet Lucius auf Atia?", en: "Where does Lucius wait for Atia?", a: { de: ["vor der Basilica Iulia", "im Circus", "im Tempel", "zu Hause"], en: ["in front of the Basilica Julia", "in the circus", "in the temple", "at home"] } },
    { de: "Wer macht in der Halle Lärm?", en: "Who makes noise in the hall?", a: { de: ["die Händler", "die Senatoren", "die Pferde", "Atia"], en: ["the merchants", "the senators", "the horses", "Atia"] } }
  ] });

R({ nr: 5, titel: { de: "Paul träumt vom Senat", en: "Paul dreams of the Senate" },
  einleitung: { de: "Paul sitzt im Lateinunterricht neben Barbara. Er schaut auf ein Bild vom Forum Romanum – und träumt sich nach Rom.", en: "Paul sits next to Barbara in Latin class. He looks at a picture of the Forum Romanum – and dreams himself to Rome." },
  glossar: { "paul": { de: "Paul (Name)", en: "Paul (name)" }, "nicht": { de: "nicht (deutsch!)", en: "not (German!)" }, "träumen": { de: "träumen (deutsch!)", en: "dream (German!)" }, "aufpassen": { de: "aufpassen (deutsch!)", en: "pay attention (German!)" }, "paulus": { de: "Paul (Name)", en: "Paul (name)" }, "barbara": { de: "Barbara (Name)", en: "Barbara (name)" }, "barbaram": { de: "Barbara (Akk.)", en: "Barbara (acc.)" }, "a": { de: "Ah!", en: "Ah!" }, "sum": { de: "ich bin", en: "I am" }, "ecce": { de: "sieh da!", en: "look!" }, "ibi": { de: "dort", en: "there" }, "patet": { de: "steht offen", en: "is open" }, "sedent": { de: "sie sitzen", en: "they sit" }, "me": { de: "mich", en: "me" }, "salutant": { de: "sie grüßen", en: "they greet" }, "tandem": { de: "endlich", en: "at last" }, "ades": { de: "du bist da", en: "you are here" }, "nicht": { de: "(deutsch:) nicht", en: "(German:) not" }, "träumen,": { de: "(deutsch:) träumen", en: "(German:) dream" }, "paul!": { de: "(deutsch:) Paul!", en: "(German:) Paul!" }, "aufpassen!": { de: "(deutsch:) aufpassen!", en: "(German:) pay attention!" }, "et": { de: "und", en: "and" } },
  saetze: [
    { la: "Subito Paulus forum et curiam videt.", de: "Plötzlich sieht Paul das Forum und die Kurie.", en: "Suddenly Paul sees the forum and the Senate house." },
    { la: "„Ecce, ibi curia est: Porta patet.“", de: "„Sieh da, dort ist die Kurie: Die Tür steht offen.“", en: "“Look, there's the Senate house: the door is open.”" },
    { la: "Senatores in curia sedent et clamant.", de: "Die Senatoren sitzen in der Kurie und rufen.", en: "The senators sit in the Senate house and shout." },
    { la: "Subito surgunt et me salutant: „Tandem ades!“", de: "Plötzlich stehen sie auf und begrüßen mich: „Endlich bist du da!“", en: "Suddenly they stand up and greet me: “At last you're here!”" },
    { la: "„Victores sumus!“ Diu nuntio gaudemus.", de: "„Wir sind Sieger!“ Lange freuen wir uns über die Nachricht.", en: "“We are victorious!” For a long time we rejoice at the news." },
    { la: "Subito Barbara clamat: „Nicht träumen, Paul! Aufpassen!“", de: "Plötzlich ruft Barbara: „Nicht träumen, Paul! Aufpassen!“", en: "Suddenly Barbara shouts: “Stop dreaming, Paul! Pay attention!”" }
  ],
  fragen: [
    { de: "Wo ist Paul wirklich?", en: "Where is Paul really?", a: { de: ["im Lateinunterricht", "in Rom", "in der Kurie", "im Circus"], en: ["in Latin class", "in Rome", "in the Senate house", "in the circus"] } },
    { de: "Was tun die Senatoren, als Paul kommt?", en: "What do the senators do when Paul comes?", a: { de: ["Sie stehen auf und grüßen ihn.", "Sie werfen ihn hinaus.", "Sie schlafen.", "Sie singen."], en: ["They stand up and greet him.", "They throw him out.", "They sleep.", "They sing."] } },
    { de: "Wer weckt Paul aus seinem Traum?", en: "Who wakes Paul from his dream?", a: { de: ["Barbara", "ein Senator", "seine Mutter", "der Lehrer"], en: ["Barbara", "a senator", "his mother", "the teacher"] } }
  ] });

R({ nr: 6, titel: { de: "Ein großer Auftrag", en: "A big job" },
  einleitung: { de: "Die Sklaven Theodorus und Athenodorus stehen in der Küche. Da kommt der Verwalter Fortunatus mit einem Auftrag.", en: "The slaves Theodorus and Athenodorus are in the kitchen. Then the steward Fortunatus comes with a job." },
  glossar: { "theodorus": { de: "Theodorus (Name)", en: "Theodorus (name)" }, "theodore": { de: "Theodorus! (Anrede)", en: "Theodorus! (address)" }, "athenodorus": { de: "Athenodorus (Name)", en: "Athenodorus (name)" }, "athenodoro": { de: "Athenodorus (Abl.)", en: "Athenodorus (abl.)" }, "athenodore": { de: "Athenodorus! (Anrede)", en: "Athenodorus! (address)" }, "fortunatus": { de: "Fortunatus (Verwalter)", en: "Fortunatus (steward)" }, "culina": { de: "in der Küche", en: "in the kitchen" }, "quintus": { de: "Quintus (Name)", en: "Quintus (name)" }, "quintum": { de: "Quintus (Akk.)", en: "Quintus (acc.)" }, "potest": { de: "er kann", en: "he can" }, "amphoras": { de: "Amphoren, Tonkrüge", en: "amphorae, jars" }, "centum": { de: "hundert", en: "a hundred" }, "stupent": { de: "sie staunen", en: "they are amazed" }, "vinum": { de: "den Wein", en: "the wine" }, "aedes": { de: "das Haus", en: "the house" } },
  saetze: [
    { la: "Theodorus cum Athenodoro in culina stat.", de: "Theodorus steht mit Athenodorus in der Küche.", en: "Theodorus is standing in the kitchen with Athenodorus." },
    { la: "Fortunatus intrat: „Accedite! Quintus mercator vinum portare non potest.“", de: "Fortunatus kommt herein: „Kommt her! Der Kaufmann Quintus kann den Wein nicht bringen.“", en: "Fortunatus comes in: “Come here! Quintus the merchant can't carry the wine.”" },
    { la: "„Itaque currite ad Quintum et vinum portate!“", de: "„Lauft deshalb zu Quintus und tragt den Wein!“", en: "“So run to Quintus and carry the wine!”" },
    { la: "Statim servi ad tabernam contendunt.", de: "Sofort eilen die Sklaven zum Laden.", en: "The slaves hurry to the shop at once." },
    { la: "Ibi centum amphoras vident et stupent.", de: "Dort sehen sie hundert Amphoren und staunen.", en: "There they see a hundred amphorae and are amazed." },
    { la: "Quintus ridet: „Cur dubitatis? Portate!“", de: "Quintus lacht: „Warum zögert ihr? Tragt!“", en: "Quintus laughs: “Why are you hesitating? Carry them!”" }
  ],
  fragen: [
    { de: "Wo sind die Sklaven am Anfang?", en: "Where are the slaves at the start?", a: { de: ["in der Küche", "im Garten", "auf dem Markt", "im Bad"], en: ["in the kitchen", "in the garden", "at the market", "in the bath"] } },
    { de: "Was sollen sie tun?", en: "What are they supposed to do?", a: { de: ["Wein vom Kaufmann holen", "Brot backen", "das Haus putzen", "Pferde füttern"], en: ["fetch wine from the merchant", "bake bread", "clean the house", "feed horses"] } },
    { de: "Warum staunen die Sklaven?", en: "Why are the slaves amazed?", a: { de: ["Es sind sehr viele Amphoren.", "Der Laden ist leer.", "Quintus ist weg.", "Der Wein ist blau."], en: ["There are lots of amphorae.", "The shop is empty.", "Quintus is gone.", "The wine is blue."] } }
  ] });

R({ nr: 7, titel: { de: "Shopping in Rom heute", en: "Shopping in Rome today" },
  einleitung: { de: "Eine Geschichte aus unserer Zeit – aber auf Latein! Marcus und Lydia gehen in ein Kaufhaus.", en: "A story from our time – but in Latin! Marcus and Lydia go to a department store." },
  glossar: { "marcus": { de: "Marcus (Name)", en: "Marcus (name)" }, "hodie": { de: "heute", en: "today" }, "lydia": { de: "Lydia (Name)", en: "Lydia (name)" }, "amica": { de: "der Freundin (Abl.)", en: "friend (abl.)" }, "ambulat": { de: "er spaziert", en: "he strolls" }, "bracas": { de: "eine Hose", en: "trousers" }, "emporium": { de: "das Kaufhaus", en: "department store" }, "scalis": { de: "mit der Treppe", en: "by the stairs" }, "versatilibus": { de: "Roll-(treppe)", en: "moving (escalator)" }, "computatra": { de: "Computer", en: "computers" }, "computatrorum": { de: "der Computer", en: "of computers" }, "partitionem": { de: "die Abteilung", en: "the department" }, "isicium": { de: "eine Frikadelle", en: "a patty" }, "hamburgense": { de: "Hamburger-", en: "Hamburg-style" }, "macci": { de: "des Maccus", en: "of Maccus" }, "donaldi": { de: "Donald (Name)", en: "Donald (name)" }, "attingit": { de: "er berührt, fasst an", en: "he touches" }, "probat": { de: "er prüft", en: "he tests" }, "emit": { de: "er kauft", en: "he buys" }, "emunt": { de: "sie kaufen", en: "they buy" }, "paulo": { de: "ein wenig", en: "a little" }, "post": { de: "später", en: "later" } },
  saetze: [
    { la: "Hodie Marcus cum Lydia amica in foro ambulat.", de: "Heute spaziert Marcus mit seiner Freundin Lydia auf dem Marktplatz.", en: "Today Marcus is strolling around the square with his friend Lydia." },
    { la: "Marcus bracas emere vult. Itaque emporium intrant.", de: "Marcus will eine Hose kaufen. Deshalb gehen sie ins Kaufhaus.", en: "Marcus wants to buy trousers. So they go into a department store." },
    { la: "Scalis versatilibus partitionem vestium petunt.", de: "Mit der Rolltreppe fahren sie zur Kleiderabteilung.", en: "They take the escalator to the clothes department." },
    { la: "Marcus bracas spectat, attingit, probat; Lydia autem computatra spectat.", de: "Marcus sieht Hosen an, fasst sie an, prüft sie; Lydia aber schaut sich Computer an.", en: "Marcus looks at trousers, touches them, tries them; but Lydia looks at computers." },
    { la: "Tandem Marcus bracas emit.", de: "Endlich kauft Marcus eine Hose.", en: "At last Marcus buys some trousers." },
    { la: "Paulo post ad tabernam Macci Donaldi properant et isicium Hamburgense emunt.", de: "Wenig später eilen sie zum Laden von „Maccus Donaldus“ und kaufen einen Hamburger.", en: "A little later they hurry to “Maccus Donaldus” and buy a hamburger." }
  ],
  fragen: [
    { de: "Was will Marcus kaufen?", en: "What does Marcus want to buy?", a: { de: ["eine Hose", "einen Computer", "eine Toga", "Schuhe"], en: ["trousers", "a computer", "a toga", "shoes"] } },
    { de: "Wie heißt „Rolltreppe“ auf Latein in der Geschichte?", en: "What is “escalator” in Latin in the story?", a: { de: ["scalae versatiles", "emporium", "computatrum", "isicium"], en: ["scalae versatiles", "emporium", "computatrum", "isicium"] } },
    { de: "Was essen die beiden am Ende?", en: "What do they eat at the end?", a: { de: ["einen Hamburger", "Pizza", "Brot mit Käse", "nichts"], en: ["a hamburger", "pizza", "bread and cheese", "nothing"] } }
  ] });

R({ nr: 8, titel: { de: "Wohnen in der Subura", en: "Living in the Subura" },
  einleitung: { de: "Die Subura ist ein lautes, enges Viertel in Rom. Servius, 14 Jahre alt, erzählt von seinem Zuhause.", en: "The Subura is a loud, crowded district of Rome. Servius, aged 14, tells us about his home." },
  glossar: { "supra": { de: "oben, darüber", en: "above" }, "habitamus": { de: "wir wohnen", en: "we live" }, "magnum": { de: "groß", en: "big" }, "saepe": { de: "oft", en: "often" }, "suburam": { de: "die Subura (Stadtviertel, Akk.)", en: "the Subura (district, acc.)" }, "servius": { de: "Servius (Name)", en: "Servius (name)" }, "subura": { de: "in der Subura (Stadtviertel)", en: "in the Subura (district)" }, "parentibus": { de: "den Eltern", en: "parents" }, "sorore": { de: "der Schwester", en: "sister" }, "pergula": { de: "einem Zwischenstock", en: "a mezzanine" }, "habito": { de: "ich wohne", en: "I live" }, "pater": { de: "der Vater", en: "father" }, "meus": { de: "mein", en: "my" }, "vinum": { de: "Wein", en: "wine" }, "vendit": { de: "er verkauft", en: "he sells" }, "noctu": { de: "nachts", en: "at night" }, "carri": { de: "die Karren", en: "carts" }, "strepitum": { de: "Lärm", en: "noise" }, "faciunt": { de: "sie machen", en: "they make" }, "dormire": { de: "schlafen", en: "to sleep" }, "possum": { de: "ich kann", en: "I can" }, "tamen": { de: "trotzdem", en: "still" }, "amo": { de: "ich liebe", en: "I love" }, "subura": { de: "die Subura", en: "the Subura" }, "nam": { de: "denn", en: "for" }, "ubique": { de: "überall", en: "everywhere" } },
  saetze: [
    { la: "Cum parentibus et sorore in Subura habito.", de: "Ich wohne mit meinen Eltern und meiner Schwester in der Subura.", en: "I live in the Subura with my parents and my sister." },
    { la: "Pater meus in taberna vinum vendit.", de: "Mein Vater verkauft im Laden Wein.", en: "My father sells wine in the shop." },
    { la: "Supra tabernam in pergula habitamus.", de: "Über dem Laden wohnen wir in einem Zwischenstock.", en: "We live in a small upper floor above the shop." },
    { la: "Noctu carri per vias currunt et magnum strepitum faciunt.", de: "Nachts fahren Karren durch die Straßen und machen großen Lärm.", en: "At night carts rattle through the streets and make a lot of noise." },
    { la: "Saepe dormire non possum.", de: "Oft kann ich nicht schlafen.", en: "I often can't sleep." },
    { la: "Tamen Suburam amo, nam ubique amici sunt.", de: "Trotzdem liebe ich die Subura, denn überall sind Freunde.", en: "Still, I love the Subura, because there are friends everywhere." }
  ],
  fragen: [
    { de: "Was verkauft der Vater von Servius?", en: "What does Servius' father sell?", a: { de: ["Wein", "Bücher", "Kleider", "Pferde"], en: ["wine", "books", "clothes", "horses"] } },
    { de: "Warum kann Servius oft nicht schlafen?", en: "Why can't Servius often sleep?", a: { de: ["Nachts fahren laute Karren.", "Seine Schwester singt.", "Er hat Hunger.", "Es ist zu kalt."], en: ["Loud carts drive at night.", "His sister sings.", "He is hungry.", "It is too cold."] } },
    { de: "Warum mag Servius die Subura trotzdem?", en: "Why does Servius still like the Subura?", a: { de: ["Überall sind Freunde.", "Es ist dort ruhig.", "Es gibt einen Garten.", "Sie ist weit weg vom Forum."], en: ["There are friends everywhere.", "It is quiet there.", "There is a garden.", "It is far from the forum."] } }
  ] });

R({ nr: 9, titel: { de: "In der Bäckerei", en: "At the bakery" },
  einleitung: { de: "Valeria und ihre Mutter wohnen in einem kleinen Zimmer. Sie müssen hart arbeiten – Valeria hilft in einer Bäckerei.", en: "Valeria and her mother live in one small room. They have to work hard – Valeria helps in a bakery." },
  glossar: { "it": { de: "er/sie geht", en: "he/she goes" }, "multi": { de: "viele", en: "many" }, "homines": { de: "die Menschen", en: "people" }, "vesperi": { de: "am Abend", en: "in the evening" }, "valeriae": { de: "Valeria (Name, Dat./Gen.)", en: "Valeria (name, dat./gen.)" }, "laeta": { de: "froh", en: "happy" }, "curat": { de: "er/sie sorgt für", en: "he/she takes care of" }, "valeria": { de: "Valeria (Name)", en: "Valeria (name)" }, "pistrinum": { de: "die Bäckerei", en: "the bakery" }, "pistrino": { de: "der Bäckerei", en: "the bakery" }, "pistor": { de: "der Bäcker", en: "the baker" }, "panem": { de: "Brot", en: "bread" }, "panis": { de: "das Brot", en: "bread" }, "farinam": { de: "Mehl", en: "flour" }, "mane": { de: "früh morgens", en: "early in the morning" }, "prima": { de: "der ersten", en: "the first" }, "luce": { de: "Licht (Abl.)", en: "light (abl.)" }, "furnum": { de: "den Ofen", en: "the oven" }, "calidus": { de: "warm", en: "warm" }, "odor": { de: "der Duft", en: "the smell" }, "bonus": { de: "gut", en: "good" }, "emunt": { de: "sie kaufen", en: "they buy" }, "dat": { de: "er gibt", en: "he gives" }, "ei": { de: "ihr", en: "to her" }, "unum": { de: "ein", en: "one" }, "matri": { de: "für die Mutter", en: "for her mother" }, "portat": { de: "sie bringt", en: "she carries" } },
  saetze: [
    { la: "Valeria iam prima luce in pistrinum properat.", de: "Valeria eilt schon im ersten Morgenlicht in die Bäckerei.", en: "Valeria hurries to the bakery at first light." },
    { la: "Ibi pistor farinam parat; Valeria furnum curat.", de: "Dort bereitet der Bäcker das Mehl vor; Valeria kümmert sich um den Ofen.", en: "There the baker prepares the flour; Valeria looks after the oven." },
    { la: "Mox panis calidus est – odor bonus per viam it.", de: "Bald ist das Brot warm – ein guter Duft zieht durch die Straße.", en: "Soon the bread is warm – a lovely smell wafts down the street." },
    { la: "Multi homines accedunt et panem emunt.", de: "Viele Menschen kommen und kaufen Brot.", en: "Many people come and buy bread." },
    { la: "Vesperi pistor Valeriae unum panem dat.", de: "Am Abend gibt der Bäcker Valeria ein Brot.", en: "In the evening the baker gives Valeria a loaf." },
    { la: "Valeria laeta panem matri portat.", de: "Fröhlich bringt Valeria das Brot ihrer Mutter.", en: "Valeria happily takes the bread to her mother." }
  ],
  fragen: [
    { de: "Wann geht Valeria zur Arbeit?", en: "When does Valeria go to work?", a: { de: ["ganz früh am Morgen", "am Mittag", "in der Nacht", "gar nicht"], en: ["very early in the morning", "at noon", "at night", "never"] } },
    { de: "Was ist Valerias Aufgabe?", en: "What is Valeria's job?", a: { de: ["den Ofen versorgen", "Wein verkaufen", "Mehl mahlen", "Pferde putzen"], en: ["tending the oven", "selling wine", "grinding flour", "grooming horses"] } },
    { de: "Was bekommt Valeria am Abend?", en: "What does Valeria get in the evening?", a: { de: ["ein Brot", "viel Geld", "ein Kleid", "nichts"], en: ["a loaf of bread", "lots of money", "a dress", "nothing"] } }
  ] });

R({ nr: 10, titel: { de: "Bücherkauf heute", en: "Buying books today" },
  einleitung: { de: "Wieder in unserer Zeit: Julia sucht in einer Buchhandlung ein Buch über die Römer.", en: "Back in our time: Julia is looking for a book about the Romans in a bookshop." },
  glossar: { "multos": { de: "viele", en: "many" }, "pulchris": { de: "schön (Abl. Pl.)", en: "beautiful (abl. pl.)" }, "iulia": { de: "Julia (Name)", en: "Julia (name)" }, "bibliopolam": { de: "die Buchhandlung", en: "the bookshop" }, "bibliopola": { de: "der Buchhändler", en: "the bookseller" }, "romanis": { de: "den Römern", en: "the Romans" }, "quaerit": { de: "sie sucht", en: "she looks for" }, "imaginibus": { de: "Bildern", en: "pictures" }, "pretium": { de: "der Preis", en: "the price" }, "viginti": { de: "zwanzig", en: "twenty" }, "euronum": { de: "Euro", en: "euros" }, "carus": { de: "teuer", en: "expensive" }, "tamen": { de: "trotzdem", en: "nevertheless" }, "emit": { de: "sie kauft", en: "she buys" }, "domi": { de: "zu Hause", en: "at home" }, "legit": { de: "sie liest", en: "she reads" }, "statim": { de: "sofort", en: "at once" } },
  saetze: [
    { la: "Iulia bibliopolam intrat et librum de Romanis quaerit.", de: "Julia betritt die Buchhandlung und sucht ein Buch über die Römer.", en: "Julia enters the bookshop and looks for a book about the Romans." },
    { la: "Bibliopola multos libros ostendit.", de: "Der Buchhändler zeigt viele Bücher.", en: "The bookseller shows many books." },
    { la: "Iulia librum cum imaginibus pulchris spectat.", de: "Julia betrachtet ein Buch mit schönen Bildern.", en: "Julia looks at a book with beautiful pictures." },
    { la: "„Pretium est viginti euronum.“ – „Liber carus est!“", de: "„Der Preis ist zwanzig Euro.“ – „Das Buch ist teuer!“", en: "“The price is twenty euros.” – “The book is expensive!”" },
    { la: "Tamen Iulia librum emit, nam Romanos amat.", de: "Trotzdem kauft Julia das Buch, denn sie liebt die Römer.", en: "Still, Julia buys the book, because she loves the Romans." },
    { la: "Domi statim legit.", de: "Zu Hause liest sie sofort.", en: "At home she starts reading straight away." }
  ],
  fragen: [
    { de: "Was für ein Buch sucht Julia?", en: "What kind of book does Julia want?", a: { de: ["ein Buch über die Römer", "ein Kochbuch", "ein Wörterbuch", "einen Comic über Pferde"], en: ["a book about the Romans", "a cookbook", "a dictionary", "a comic about horses"] } },
    { de: "Wie viel kostet das Buch?", en: "How much does the book cost?", a: { de: ["zwanzig Euro", "zwei Euro", "hundert Euro", "nichts"], en: ["twenty euros", "two euros", "a hundred euros", "nothing"] } },
    { de: "Warum kauft Julia das Buch trotzdem?", en: "Why does Julia buy the book anyway?", a: { de: ["Sie liebt die Römer.", "Es ist billig.", "Die Mutter will es.", "Der Lehrer zwingt sie."], en: ["She loves the Romans.", "It is cheap.", "Her mother wants it.", "The teacher makes her."] } }
  ] });

R({ nr: 11, titel: { de: "Der Raub der Sabinerinnen", en: "The rape of the Sabine women" },
  einleitung: { de: "Romulus hat Rom gegründet. Aber in der neuen Stadt gibt es fast nur Männer. Da hat er eine List.", en: "Romulus has founded Rome. But the new city has almost only men. So he thinks of a trick." },
  glossar: { "habent": { de: "sie haben", en: "they have" }, "romulus": { de: "Romulus (Gründer Roms)", en: "Romulus (founder of Rome)" }, "sabinos": { de: "die Sabiner (Nachbarvolk)", en: "the Sabines (neighbours)" }, "sabini": { de: "die Sabiner", en: "the Sabines" }, "sabinae": { de: "die Sabinerinnen", en: "the Sabine women" }, "sabinas": { de: "die Sabinerinnen (Akk.)", en: "the Sabine women (acc.)" }, "uxores": { de: "Ehefrauen", en: "wives" }, "invitat": { de: "er lädt ein", en: "he invites" }, "signo": { de: "auf ein Zeichen", en: "at a signal" }, "dato": { de: "gegeben", en: "given" }, "rapiunt": { de: "sie rauben", en: "they seize" }, "postea": { de: "später", en: "later" }, "bellum": { de: "Krieg", en: "war" }, "parant": { de: "sie bereiten vor", en: "they prepare" }, "inter": { de: "zwischen", en: "between" }, "acies": { de: "die Schlachtreihen", en: "the battle lines" }, "currunt": { de: "sie laufen", en: "they run" }, "pacem": { de: "Frieden", en: "peace" }, "faciunt": { de: "sie machen", en: "they make" }, "viri": { de: "die Männer", en: "the men" }, "patres": { de: "die Väter", en: "the fathers" }, "mariti": { de: "die Ehemänner", en: "the husbands" } },
  saetze: [
    { la: "Romani uxores non habent.", de: "Die Römer haben keine Ehefrauen.", en: "The Romans have no wives." },
    { la: "Itaque Romulus Sabinos ad ludos invitat.", de: "Deshalb lädt Romulus die Sabiner zu Spielen ein.", en: "So Romulus invites the Sabines to games." },
    { la: "Sabini cum filiis et filiis Romam veniunt et ludos spectant.", de: "Die Sabiner kommen mit Söhnen und Töchtern nach Rom und sehen die Spiele an.", en: "The Sabines come to Rome with their sons and daughters and watch the games." },
    { la: "Subito signo dato Romani Sabinas rapiunt.", de: "Plötzlich, auf ein Zeichen hin, rauben die Römer die Sabinerinnen.", en: "Suddenly, at a signal, the Romans seize the Sabine women." },
    { la: "Postea Sabini bellum parant.", de: "Später bereiten die Sabiner einen Krieg vor.", en: "Later the Sabines prepare for war." },
    { la: "Sed Sabinae inter acies currunt: „Patres et mariti, pacem facite!“", de: "Aber die Sabinerinnen laufen zwischen die Schlachtreihen: „Väter und Ehemänner, schließt Frieden!“", en: "But the Sabine women run between the battle lines: “Fathers and husbands, make peace!”" }
  ],
  fragen: [
    { de: "Welches Problem hat Rom am Anfang?", en: "What problem does Rome have at first?", a: { de: ["Es gibt kaum Frauen.", "Es gibt kein Wasser.", "Es gibt keinen König.", "Es gibt keine Götter."], en: ["There are hardly any women.", "There is no water.", "There is no king.", "There are no gods."] } },
    { de: "Mit welcher List lockt Romulus die Sabiner nach Rom?", en: "How does Romulus lure the Sabines to Rome?", a: { de: ["Er lädt sie zu Spielen ein.", "Er schenkt ihnen Gold.", "Er schreibt einen Brief.", "Er baut eine Brücke."], en: ["He invites them to games.", "He gives them gold.", "He writes a letter.", "He builds a bridge."] } },
    { de: "Wer beendet den Krieg?", en: "Who ends the war?", a: { de: ["die Sabinerinnen", "Romulus allein", "die Götter", "ein Sturm"], en: ["the Sabine women", "Romulus alone", "the gods", "a storm"] } }
  ] });

R({ nr: 12, titel: { de: "Der Bauch und die Glieder", en: "The belly and the limbs" },
  einleitung: { de: "Das einfache Volk ist wütend auf die Senatoren und verlässt Rom. Der kluge Menenius Agrippa erzählt ihnen eine Fabel.", en: "The common people are angry with the senators and leave Rome. Wise Menenius Agrippa tells them a fable." },
  glossar: { "plebi": { de: "dem Volk (Dat.)", en: "to the people (dat.)" }, "fabulam": { de: "die Geschichte (Akk.)", en: "the story (acc.)" }, "olim": { de: "einst", en: "once" }, "erant": { de: "sie waren", en: "they were" }, "venter": { de: "der Bauch", en: "the belly" }, "os": { de: "der Mund", en: "the mouth" }, "intellegit": { de: "er/sie versteht", en: "he/she understands" }, "menenius": { de: "Menenius (Name)", en: "Menenius (name)" }, "agrippa": { de: "Agrippa (Name)", en: "Agrippa (name)" }, "plebs": { de: "das einfache Volk", en: "the common people" }, "membra": { de: "die Glieder", en: "the limbs" }, "corporis": { de: "des Körpers", en: "of the body" }, "ventri": { de: "dem Bauch", en: "at the belly" }, "venter": { de: "der Bauch", en: "the belly" }, "irata": { de: "zornig", en: "angry" }, "manus": { de: "die Hände", en: "the hands" }, "cibum": { de: "Essen", en: "food" }, "nolunt": { de: "sie wollen nicht", en: "they don't want" }, "mox": { de: "bald", en: "soon" }, "infirma": { de: "schwach", en: "weak" }, "sic": { de: "so", en: "so" }, "concordia": { de: "die Eintracht", en: "harmony" }, "redit": { de: "kehrt zurück", en: "returns" }, "senatus": { de: "der Senat", en: "the Senate" }, "nihil": { de: "nichts", en: "nothing" }, "agit": { de: "er tut", en: "he does" }, "omnia": { de: "alle", en: "all" } },
  saetze: [
    { la: "Plebs irata Romam relinquit.", de: "Das zornige Volk verlässt Rom.", en: "The angry people leave Rome." },
    { la: "Menenius Agrippa plebi fabulam narrat:", de: "Menenius Agrippa erzählt dem Volk eine Fabel:", en: "Menenius Agrippa tells the people a fable:" },
    { la: "„Olim membra corporis ventri irata erant: ‚Venter nihil agit!‘“", de: "„Einst waren die Glieder des Körpers zornig auf den Bauch: ‚Der Bauch tut nichts!‘“", en: "“Once the limbs of the body were angry with the belly: ‘The belly does nothing!’”" },
    { la: "„Itaque manus cibum ad os portare nolunt.“", de: "„Deshalb wollen die Hände kein Essen mehr zum Mund bringen.“", en: "“So the hands refuse to carry food to the mouth.”" },
    { la: "„Sed mox omnia membra infirma sunt.“", de: "„Aber bald sind alle Glieder schwach.“", en: "“But soon all the limbs are weak.”" },
    { la: "Plebs intellegit: Sine concordia Roma non stat. Itaque redit.", de: "Das Volk versteht: Ohne Eintracht hat Rom keinen Bestand. Deshalb kehrt es zurück.", en: "The people understand: without harmony Rome cannot stand. So they return." }
  ],
  fragen: [
    { de: "Warum verlässt das Volk Rom?", en: "Why do the people leave Rome?", a: { de: ["Es ist zornig auf die Senatoren.", "Es gibt eine Flut.", "Es will in Urlaub.", "Die Götter befehlen es."], en: ["They are angry with the senators.", "There is a flood.", "They want a holiday.", "The gods order it."] } },
    { de: "Was machen die Hände in der Fabel?", en: "What do the hands do in the fable?", a: { de: ["Sie bringen kein Essen mehr zum Mund.", "Sie schlagen den Bauch.", "Sie bauen ein Haus.", "Sie schreiben einen Brief."], en: ["They stop bringing food to the mouth.", "They hit the belly.", "They build a house.", "They write a letter."] } },
    { de: "Was ist die Lehre der Fabel?", en: "What is the moral of the fable?", a: { de: ["Alle brauchen einander.", "Der Bauch ist faul.", "Hände sind am wichtigsten.", "Man soll wenig essen."], en: ["Everyone needs each other.", "The belly is lazy.", "Hands matter most.", "You should eat little."] } }
  ] });

R({ nr: 13, titel: { de: "Interview mit Hannibal", en: "Interview with Hannibal" },
  einleitung: { de: "Stell dir vor, eine Reporterin könnte Hannibal treffen, den großen Feind Roms. Sie fragt ihn nach seinem Zug über die Alpen.", en: "Imagine a reporter could meet Hannibal, Rome's great enemy. She asks him about his march across the Alps." },
  glossar: { "italiam": { de: "Italien (Akk.)", en: "Italy (acc.)" }, "mare": { de: "das Meer", en: "the sea" }, "nivem": { de: "den Schnee", en: "the snow" }, "frigus": { de: "die Kälte", en: "the cold" }, "romanorum": { de: "der Römer", en: "of the Romans" }, "patri": { de: "dem Vater", en: "to the father" }, "hannibal": { de: "Hannibal (Feldherr aus Karthago)", en: "Hannibal (general from Carthage)" }, "rogatrix": { de: "die Reporterin", en: "the reporter" }, "alpes": { de: "die Alpen", en: "the Alps" }, "elephantis": { de: "Elefanten", en: "elephants" }, "elephanti": { de: "die Elefanten", en: "the elephants" }, "nive": { de: "dem Schnee", en: "the snow" }, "frigore": { de: "der Kälte", en: "the cold" }, "carthago": { de: "Karthago", en: "Carthage" }, "carthaginem": { de: "Karthago (Akk.)", en: "Carthage (acc.)" }, "puer": { de: "als Junge", en: "as a boy" }, "iuravi": { de: "ich habe geschworen", en: "I swore" }, "semper": { de: "immer", en: "always" }, "hostis": { de: "Feind", en: "enemy" }, "ero": { de: "ich werde sein", en: "I will be" }, "cur": { de: "warum", en: "why" }, "venisti": { de: "bist du gekommen", en: "did you come" }, "multi": { de: "viele", en: "many" }, "periit": { de: "ist umgekommen", en: "died" }, "perierunt": { de: "sind umgekommen", en: "died" } },
  saetze: [
    { la: "Rogatrix: „Hannibal, cur per Alpes in Italiam venisti?“", de: "Reporterin: „Hannibal, warum bist du über die Alpen nach Italien gekommen?“", en: "Reporter: “Hannibal, why did you come to Italy across the Alps?”" },
    { la: "Hannibal: „Romani nos per mare non exspectabant.“", de: "Hannibal: „Die Römer erwarteten uns nicht auf dem Landweg – nur übers Meer.“", en: "Hannibal: “The Romans didn't expect us that way – only by sea.”" },
    { la: "„Cum militibus et elephantis per nivem et frigus contendi.“", de: "„Mit Soldaten und Elefanten zog ich durch Schnee und Kälte.“", en: "“I marched with soldiers and elephants through snow and cold.”" },
    { la: "Rogatrix: „Nonne multi elephanti perierunt?“ – „Ita est.“", de: "Reporterin: „Sind nicht viele Elefanten umgekommen?“ – „So ist es.“", en: "Reporter: “Didn't many elephants die?” – “That's true.”" },
    { la: "„Iam puer patri iuravi: Semper hostis Romanorum ero!“", de: "„Schon als Junge habe ich meinem Vater geschworen: Ich werde immer ein Feind der Römer sein!“", en: "“As a boy I swore to my father: I will always be an enemy of the Romans!”" }
  ],
  fragen: [
    { de: "Woher kommt Hannibal?", en: "Where does Hannibal come from?", a: { de: ["aus Karthago", "aus Athen", "aus Rom", "aus Ägypten"], en: ["from Carthage", "from Athens", "from Rome", "from Egypt"] } },
    { de: "Welche besonderen Tiere hatte Hannibal dabei?", en: "Which special animals did Hannibal bring?", a: { de: ["Elefanten", "Löwen", "Kamele", "Bären"], en: ["elephants", "lions", "camels", "bears"] } },
    { de: "Was hat Hannibal als Junge geschworen?", en: "What did Hannibal swear as a boy?", a: { de: ["immer ein Feind Roms zu sein", "Rom zu lieben", "Bauer zu werden", "nie zu kämpfen"], en: ["always to be Rome's enemy", "to love Rome", "to become a farmer", "never to fight"] } }
  ] });

R({ nr: 14, titel: { de: "Rom oder Karthago?", en: "Rome or Carthage?" },
  einleitung: { de: "Im römischen Senat gibt es Streit: Soll man Karthago ganz zerstören? Der alte Cato hat eine klare Meinung.", en: "There is an argument in the Roman Senate: should Carthage be destroyed completely? Old Cato has a clear opinion." },
  glossar: { "hae": { de: "diese", en: "these" }, "fici": { de: "die Feigen", en: "the figs" }, "carthagine": { de: "in Karthago", en: "in Carthage" }, "sic": { de: "so", en: "so" }, "fortes": { de: "tapfer", en: "brave" }, "cato": { de: "Cato (Senator)", en: "Cato (senator)" }, "scipio": { de: "Scipio (Senator)", en: "Scipio (senator)" }, "carthaginem": { de: "Karthago (Akk.)", en: "Carthage (acc.)" }, "carthago": { de: "Karthago", en: "Carthage" }, "ficos": { de: "Feigen", en: "figs" }, "recentes": { de: "frische", en: "fresh" }, "ostendit": { de: "er zeigt", en: "he shows" }, "abhinc": { de: "von hier entfernt", en: "away from here" }, "tres": { de: "drei", en: "three" }, "dies": { de: "Tage", en: "days" }, "delendam": { de: "muss zerstört werden", en: "must be destroyed" }, "esse": { de: "sein", en: "to be" }, "censeo": { de: "ich meine", en: "I believe" }, "ceterum": { de: "im Übrigen", en: "furthermore" }, "dicit": { de: "er sagt", en: "he says" }, "timere": { de: "fürchten", en: "to fear" }, "debemus": { de: "wir müssen", en: "we must" }, "inimicum": { de: "einen Gegner", en: "a rival" }, "habere": { de: "haben", en: "to have" }, "bonum": { de: "gut", en: "good" } },
  saetze: [
    { la: "Cato in curia ficos recentes ostendit.", de: "Cato zeigt in der Kurie frische Feigen.", en: "In the Senate house Cato shows some fresh figs." },
    { la: "„Hae fici e Carthagine sunt – Carthago tres dies abest!“", de: "„Diese Feigen sind aus Karthago – Karthago ist nur drei Tage entfernt!“", en: "“These figs are from Carthage – Carthage is only three days away!”" },
    { la: "„Carthaginem timere debemus.“", de: "„Wir müssen Karthago fürchten.“", en: "“We must fear Carthage.”" },
    { la: "Scipio autem dicit: „Bonum est inimicum habere – sic Romani fortes manent.“", de: "Scipio aber sagt: „Es ist gut, einen Gegner zu haben – so bleiben die Römer stark.“", en: "But Scipio says: “It's good to have a rival – that way the Romans stay strong.”" },
    { la: "Cato semper dicit: „Ceterum censeo Carthaginem delendam esse.“", de: "Cato sagt immer: „Im Übrigen meine ich, dass Karthago zerstört werden muss.“", en: "Cato always says: “Furthermore, I believe that Carthage must be destroyed.”" }
  ],
  fragen: [
    { de: "Was zeigt Cato im Senat?", en: "What does Cato show in the Senate?", a: { de: ["frische Feigen", "ein Schwert", "eine Landkarte", "Goldmünzen"], en: ["fresh figs", "a sword", "a map", "gold coins"] } },
    { de: "Was will Cato damit zeigen?", en: "What does Cato want to show?", a: { de: ["Karthago ist sehr nah.", "Feigen sind gesund.", "Karthago ist arm.", "Er hat Hunger."], en: ["Carthage is very close.", "Figs are healthy.", "Carthage is poor.", "He is hungry."] } },
    { de: "Was meint Scipio?", en: "What does Scipio think?", a: { de: ["Ein Gegner hält Rom stark.", "Karthago muss sofort zerstört werden.", "Rom soll Karthago Feigen schenken.", "Der Senat soll schweigen."], en: ["A rival keeps Rome strong.", "Carthage must be destroyed at once.", "Rome should give Carthage figs.", "The Senate should be silent."] } }
  ] });

R({ nr: 15, titel: { de: "Cicero wird gejagt", en: "Cicero is hunted" },
  einleitung: { de: "Nach Cäsars Tod hat Cicero gegen Marcus Antonius gesprochen. Jetzt schickt Antonius Soldaten, um ihn zu töten.", en: "After Caesar's death Cicero spoke out against Mark Antony. Now Antony sends soldiers to kill him." },
  glossar: { "celeriter": { de: "schnell", en: "quickly" }, "domino": { de: "dem Herrn", en: "to the master" }, "cicero": { de: "Cicero (Redner)", en: "Cicero (orator)" }, "ciceronem": { de: "Cicero (Akk.)", en: "Cicero (acc.)" }, "antonius": { de: "Antonius (Politiker)", en: "Antony (politician)" }, "lectica": { de: "in einer Sänfte", en: "in a litter" }, "villa": { de: "dem Landhaus", en: "the villa" }, "fugit": { de: "er flieht", en: "he flees" }, "mare": { de: "das Meer", en: "the sea" }, "petit": { de: "er eilt zu", en: "he heads for" }, "milites": { de: "die Soldaten", en: "the soldiers" }, "appropinquant": { de: "sie kommen näher", en: "they approach" }, "servi": { de: "die Sklaven", en: "the slaves" }, "pugnare": { de: "kämpfen", en: "to fight" }, "volunt": { de: "sie wollen", en: "they want" }, "sed": { de: "aber", en: "but" }, "vetat": { de: "er verbietet", en: "he forbids" }, "caput": { de: "den Kopf", en: "his head" }, "praebet": { de: "er hält hin", en: "he offers" }, "mortem": { de: "den Tod", en: "death" }, "non": { de: "nicht", en: "not" }, "timeo": { de: "ich fürchte", en: "I fear" } },
  saetze: [
    { la: "Antonius milites mittit: „Necate Ciceronem!“", de: "Antonius schickt Soldaten: „Tötet Cicero!“", en: "Antony sends soldiers: “Kill Cicero!”" },
    { la: "Cicero in lectica e villa fugit et mare petit.", de: "Cicero flieht in einer Sänfte aus seinem Landhaus und eilt zum Meer.", en: "Cicero flees from his villa in a litter and heads for the sea." },
    { la: "Sed milites celeriter appropinquant.", de: "Aber die Soldaten kommen schnell näher.", en: "But the soldiers are quickly catching up." },
    { la: "Servi pro domino pugnare volunt, sed Cicero vetat.", de: "Die Sklaven wollen für ihren Herrn kämpfen, aber Cicero verbietet es.", en: "The slaves want to fight for their master, but Cicero forbids it." },
    { la: "„Mortem non timeo“, dicit et caput praebet.", de: "„Ich fürchte den Tod nicht“, sagt er und hält seinen Kopf hin.", en: "“I do not fear death,” he says, and offers his head." }
  ],
  fragen: [
    { de: "Wer schickt die Soldaten?", en: "Who sends the soldiers?", a: { de: ["Antonius", "Cäsar", "Hannibal", "Cato"], en: ["Antony", "Caesar", "Hannibal", "Cato"] } },
    { de: "Wohin will Cicero fliehen?", en: "Where does Cicero try to flee?", a: { de: ["ans Meer", "nach Rom", "in die Berge", "nach Karthago"], en: ["to the sea", "to Rome", "to the mountains", "to Carthage"] } },
    { de: "Was tut Cicero am Ende?", en: "What does Cicero do at the end?", a: { de: ["Er verbietet seinen Sklaven zu kämpfen.", "Er kämpft selbst mit dem Schwert.", "Er versteckt sich im Meer.", "Er bittet Antonius um Gnade."], en: ["He forbids his slaves to fight.", "He fights with a sword himself.", "He hides in the sea.", "He begs Antony for mercy."] } }
  ] });
})();
