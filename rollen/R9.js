// Schriftrollen Klasse 9: Zusatzgeschichten zu den Lektionen (frei nacherzählt nach den Z-Texten von prima N)
(() => {
const GL = {"moses": {"de": "Mose (Anführer der Israeliten)", "en": "Moses (leader of the Israelites)"}, "aegyptiis": {"de": "von den Ägyptern", "en": "by the Egyptians"}, "aegypto": {"de": "aus Ägypten", "en": "from Egypt"}, "vexari": {"de": "gequält werden", "en": "to be oppressed"}, "vidisset": {"de": "er gesehen hatte", "en": "he had seen"}, "desertum": {"de": "in die Wüste", "en": "into the desert"}, "oves": {"de": "Schafe", "en": "sheep"}, "pascebat": {"de": "er hütete", "en": "he tended"}, "conspexit": {"de": "er erblickte", "en": "he caught sight of"}, "rubum": {"de": "den Dornbusch", "en": "the bush"}, "rubo": {"de": "aus dem Dornbusch", "en": "from the bush"}, "sonuit": {"de": "erklang", "en": "rang out"}, "patrum": {"de": "der Väter", "en": "of the fathers"}, "terram": {"de": "Land (Akk.)", "en": "land (acc.)"}, "duc": {"de": "führe!", "en": "lead!"}, "eos": {"de": "sie (Akk.)", "en": "them"}, "pharaonem": {"de": "den Pharao", "en": "Pharaoh"}, "helena": {"de": "Helena (Kaisermutter)", "en": "Helena (emperor's mother)"}, "hierosolyma": {"de": "nach Jerusalem", "en": "to Jerusalem"}, "fecit": {"de": "machte (iter fecit: reiste)", "en": "made (iter fecit: travelled)"}, "crucem": {"de": "das Kreuz", "en": "the cross"}, "cruces": {"de": "Kreuze", "en": "crosses"}, "christi": {"de": "Christi", "en": "of Christ"}, "sciebat": {"de": "wusste", "en": "knew"}, "collem": {"de": "den Hügel", "en": "the hill"}, "operarii": {"de": "die Arbeiter", "en": "the workers"}, "foderunt": {"de": "sie gruben", "en": "they dug"}, "fama": {"de": "die Sage, das Gerücht", "en": "the story, rumour"}, "tres": {"de": "drei", "en": "three"}, "nero": {"de": "Nero (Kaiser)", "en": "Nero (emperor)"}, "christianos": {"de": "die Christen", "en": "the Christians"}, "persecutus est": {"de": "hat verfolgt", "en": "persecuted"}, "persecutus": {"de": "verfolgt", "en": "persecuted"}, "culpam": {"de": "die Schuld", "en": "the blame"}, "hostem": {"de": "zum Feind", "en": "enemy"}, "publicum": {"de": "öffentlich, Staats-", "en": "public"}, "omnibus": {"de": "allen", "en": "everyone"}, "lactantius": {"de": "Laktanz (Schriftsteller)", "en": "Lactantius (writer)"}, "tyranni": {"de": "die Tyrannen", "en": "the tyrants"}, "alios": {"de": "andere", "en": "others"}, "vexaverunt": {"de": "sie quälten", "en": "they tormented"}, "dederunt": {"de": "sie gaben (poenas dare: bestraft werden)", "en": "they gave (poenas dare: be punished)"}, "aelio": {"de": "zu Aelius", "en": "to Aelius"}, "aelius": {"de": "Aelius (Name)", "en": "Aelius (name)"}, "dixerunt": {"de": "sie sagten", "en": "they said"}, "serpens": {"de": "die Schlange", "en": "the snake"}, "sacer": {"de": "heilig", "en": "sacred"}, "deo": {"de": "dem Gott", "en": "to the god"}, "egit": {"de": "er sagte (gratias egit: dankte)", "en": "he gave (gratias egit: thanked)"}, "tabulam": {"de": "die Tafel", "en": "the tablet"}, "aesculapius": {"de": "Asklepios (Heilgott)", "en": "Asclepius (god of healing)"}, "sanavit": {"de": "hat geheilt", "en": "healed"}, "salutari": {"de": "rettend", "en": "saving"}, "ago": {"de": "ich sage (gratias ago: ich danke)", "en": "I give (gratias ago: I thank)"}};
const R = r => Lateinspiel.rolle(Object.assign(r, { glossar: Object.assign({}, GL, r.glossar) }));
const F = (de, en, ade, aen) => ({ de, en, a: { de: ade, en: aen } });

R({ nr: 46, titel: { de: "Der brennende Dornbusch", en: "The burning bush" },
  einleitung: { de: "Mose ist am Hof des Pharao aufgewachsen. Doch sein Volk, die Israeliten, muss in Ägypten hart arbeiten.", en: "Moses grew up at Pharaoh's court. But his people, the Israelites, have to do hard labour in Egypt." },
  glossar: {},
  saetze: [
    { la: "Moses, cum gentem suam a Aegyptiis vexari vidisset, in desertum fugit.", de: "Als Mose gesehen hatte, dass sein Volk von den Ägyptern gequält wurde, floh er in die Wüste.", en: "When Moses had seen his people being oppressed by the Egyptians, he fled into the desert." },
    { la: "Ibi oves pascebat. Subito rubum ardentem conspexit, qui tamen non consumebatur.", de: "Dort hütete er Schafe. Plötzlich erblickte er einen brennenden Dornbusch, der dennoch nicht verbrannte.", en: "There he tended sheep. Suddenly he saw a burning bush that was nevertheless not consumed." },
    { la: "E rubo vox Dei sonuit: „Ego sum Deus patrum tuorum.“", de: "Aus dem Busch erklang die Stimme Gottes: „Ich bin der Gott deiner Väter.“", en: "From the bush the voice of God rang out: “I am the God of your fathers.”" },
    { la: "„Vidi miseriam populi mei. Duc eos ex Aegypto in terram liberam!“", de: "„Ich habe das Elend meines Volkes gesehen. Führe sie aus Ägypten in ein freies Land!“", en: "“I have seen the misery of my people. Lead them out of Egypt into a free land!”" },
    { la: "Moses timebat, sed tandem ad Pharaonem rediit.", de: "Mose hatte Angst, aber schließlich kehrte er zum Pharao zurück.", en: "Moses was afraid, but at last he went back to Pharaoh." }
  ],
  fragen: [
    F("Warum floh Mose in die Wüste?", "Why did Moses flee into the desert?", ["weil sein Volk gequält wurde", "weil er reisen wollte", "weil er Schafe kaufen wollte", "weil der Pharao ihn schickte"], ["because his people were oppressed", "because he wanted to travel", "because he wanted to buy sheep", "because Pharaoh sent him"]),
    F("Was war seltsam am Dornbusch?", "What was strange about the bush?", ["Er brannte, verbrannte aber nicht.", "Er war aus Gold.", "Er sprach Griechisch.", "Er wuchs im Wasser."], ["It burned but wasn't consumed.", "It was made of gold.", "It spoke Greek.", "It grew in water."]),
    F("Welchen Auftrag bekam Mose?", "What task did Moses receive?", ["sein Volk aus Ägypten führen", "eine Stadt bauen", "König werden", "Schafe verkaufen"], ["lead his people out of Egypt", "build a city", "become king", "sell sheep"])
  ] });

R({ nr: 47, titel: { de: "Helena sucht das Kreuz", en: "Helena searches for the cross" },
  einleitung: { de: "Die Legende erzählt: Helena, die Mutter Kaiser Konstantins, reist im hohen Alter nach Jerusalem.", en: "The legend says: Helena, mother of Emperor Constantine, travels to Jerusalem in her old age." },
  glossar: {},
  saetze: [
    { la: "Helena, quamquam iam senex erat, Hierosolyma iter fecit.", de: "Obwohl Helena schon alt war, reiste sie nach Jerusalem.", en: "Although Helena was already old, she travelled to Jerusalem." },
    { la: "Crucem Christi invenire cupiebat.", de: "Sie wollte das Kreuz Christi finden.", en: "She wanted to find the cross of Christ." },
    { la: "Multos homines interrogavit, sed nemo locum sciebat.", de: "Sie fragte viele Menschen, aber niemand kannte den Ort.", en: "She asked many people, but no one knew the place." },
    { la: "Tandem senex quidam eam ad collem duxit, ubi operarii terram foderunt.", de: "Schließlich führte ein alter Mann sie zu einem Hügel, wo Arbeiter die Erde aufgruben.", en: "At last an old man led her to a hill where workers dug up the earth." },
    { la: "Ibi – ut fama est – tres cruces invenerunt.", de: "Dort fanden sie – so erzählt man – drei Kreuze.", en: "There – so the story goes – they found three crosses." }
  ],
  fragen: [
    F("Wer war Helena?", "Who was Helena?", ["die Mutter Kaiser Konstantins", "die Frau des Nero", "eine Priesterin", "eine Kaufmannsfrau"], ["the mother of Emperor Constantine", "Nero's wife", "a priestess", "a merchant's wife"]),
    F("Was wollte sie in Jerusalem finden?", "What did she want to find in Jerusalem?", ["das Kreuz Christi", "einen Schatz", "ihren Sohn", "einen Tempel"], ["the cross of Christ", "a treasure", "her son", "a temple"]),
    F("Wer half ihr schließlich?", "Who finally helped her?", ["ein alter Mann", "ein Soldat", "der Kaiser", "ein Kind"], ["an old man", "a soldier", "the emperor", "a child"])
  ] });

R({ nr: 48, titel: { de: "Ein Urteil über Nero", en: "A verdict on Nero" },
  einleitung: { de: "Nachdem Kaiser Konstantin das Christentum erlaubt hat, schreibt Laktanz über die Kaiser, die Christen verfolgt hatten. Er beginnt mit Nero.", en: "After Emperor Constantine allowed Christianity, Lactantius writes about the emperors who had persecuted Christians. He begins with Nero." },
  glossar: {},
  saetze: [
    { la: "Nero primus Christianos persecutus est.", de: "Nero hat als Erster die Christen verfolgt.", en: "Nero was the first to persecute the Christians." },
    { la: "Cum Roma arsisset, culpam in Christianos contulit.", de: "Als Rom gebrannt hatte, schob er die Schuld auf die Christen.", en: "When Rome had burned, he put the blame on the Christians." },
    { la: "Sed postea senatus eum hostem publicum iudicavit.", de: "Aber später erklärte ihn der Senat zum Staatsfeind.", en: "But later the senate declared him a public enemy." },
    { la: "Nero, ab omnibus relictus, ex urbe fugit et solus mortuus est.", de: "Nero, von allen verlassen, floh aus der Stadt und starb allein.", en: "Nero, abandoned by everyone, fled the city and died alone." },
    { la: "Lactantius scribit: „Ita tyranni, qui alios vexaverunt, ipsi poenas dederunt.“", de: "Laktanz schreibt: „So wurden die Tyrannen, die andere gequält haben, selbst bestraft.“", en: "Lactantius writes: “Thus the tyrants who tormented others were punished themselves.”" }
  ],
  fragen: [
    F("Wem gab Nero die Schuld am Brand Roms?", "Whom did Nero blame for the fire of Rome?", ["den Christen", "den Germanen", "dem Senat", "den Göttern"], ["the Christians", "the Germanic peoples", "the senate", "the gods"]),
    F("Wozu erklärte der Senat Nero?", "What did the senate declare Nero?", ["zum Staatsfeind", "zum Gott", "zum Konsul", "zum Helden"], ["a public enemy", "a god", "a consul", "a hero"]),
    F("Was will Laktanz zeigen?", "What does Lactantius want to show?", ["Tyrannen werden selbst bestraft.", "Nero war ein guter Kaiser.", "Rom war nie in Gefahr.", "Brände sind harmlos."], ["Tyrants are punished themselves.", "Nero was a good emperor.", "Rome was never in danger.", "Fires are harmless."])
  ] });

R({ nr: 49, titel: { de: "Asklepios heilt auch die Augen", en: "Asclepius heals eyes too" },
  einleitung: { de: "Aelius hat eine schmerzhafte Augenentzündung. Er reist zum Heiligtum des Heilgottes Asklepios nach Epidauros.", en: "Aelius has a painful eye infection. He travels to the sanctuary of the healing god Asclepius at Epidaurus." },
  glossar: {},
  saetze: [
    { la: "Sacerdotes Aelio dixerunt: „Nocte in templo dormi! Deus tibi in somno apparebit.“", de: "Die Priester sagten zu Aelius: „Schlaf nachts im Tempel! Der Gott wird dir im Traum erscheinen.“", en: "The priests said to Aelius: “Sleep in the temple at night! The god will appear to you in a dream.”" },
    { la: "Aelius in templo dormivit. In somno serpens sacer oculos eius lingua tetigit.", de: "Aelius schlief im Tempel. Im Traum berührte eine heilige Schlange seine Augen mit der Zunge.", en: "Aelius slept in the temple. In his dream a sacred snake touched his eyes with its tongue." },
    { la: "Mane oculi non iam dolebant.", de: "Am Morgen schmerzten die Augen nicht mehr.", en: "In the morning his eyes no longer hurt." },
    { la: "Aelius deo gratias egit et tabulam in templo posuit:", de: "Aelius dankte dem Gott und stellte eine Tafel im Tempel auf:", en: "Aelius thanked the god and set up a tablet in the temple:" },
    { la: "„Aesculapius me sanavit. Deo salutari gratias ago.“", de: "„Asklepios hat mich geheilt. Dem rettenden Gott danke ich.“", en: "“Asclepius healed me. I give thanks to the saving god.”" }
  ],
  fragen: [
    F("Was sollte Aelius im Tempel tun?", "What was Aelius supposed to do in the temple?", ["dort schlafen", "dort singen", "dort fasten", "dort tanzen"], ["sleep there", "sing there", "fast there", "dance there"]),
    F("Wer berührte im Traum seine Augen?", "Who touched his eyes in the dream?", ["eine heilige Schlange", "ein Priester", "ein Hund", "Apollo"], ["a sacred snake", "a priest", "a dog", "Apollo"]),
    F("Wie dankte Aelius dem Gott?", "How did Aelius thank the god?", ["mit einer Tafel im Tempel", "mit einem Fest", "mit Gold", "mit einem Lied"], ["with a tablet in the temple", "with a feast", "with gold", "with a song"])
  ] });
})();
