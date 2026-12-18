// Lektion 24 (prima N: "Ein Opfer für Mars")
Lateinspiel.lektion({
  nr: 24,
  ort: { de: "Auf dem Marsfeld", en: "On the Field of Mars" },
  titel: { de: "Ein Opfer für Mars", en: "A sacrifice for Mars" },
  grammatik: {
    de: "<b>Partizip Perfekt Passiv (PPP)</b>: vocatus, -a, -um (gerufen), ductus (geführt), captus (gefangen) – dekliniert wie bonus, -a, -um. <b>Perfekt Passiv</b> = PPP + Form von esse: vocatus <b>est</b> (er ist gerufen worden / wurde gerufen), vocati <b>sunt</b>. <b>Plusquamperfekt Passiv</b>: vocatus <b>erat</b> (er war gerufen worden). Das PPP richtet sich nach dem Subjekt: hostiae ductae sunt.",
    en: "<b>Perfect passive participle (PPP)</b>: vocatus, -a, -um (called), ductus (led), captus (captured) – declined like bonus, -a, -um. <b>Perfect passive</b> = PPP + form of esse: vocatus <b>est</b> (he was called / has been called), vocati <b>sunt</b>. <b>Pluperfect passive</b>: vocatus <b>erat</b> (he had been called). The PPP agrees with the subject: hostiae ductae sunt."
  },
  gott: { name: "Ceres", de: "Göttin des Getreides und der Ernte, Mutter der Proserpina. Ihr verdanken die Menschen Brot – darum heißen Getreideflocken noch heute „Cerealien“.", en: "Goddess of grain and the harvest, mother of Proserpina. People owe their bread to her – that's why we still say “cereal” today." },
  geschichte: {
    titel: { de: "Die große Opferfeier", en: "The great sacrifice" },
    einleitung: { de: "184 v. Chr.: Die Zensoren Cato und Valerius haben alle Bürger gezählt. Jetzt soll das ganze Volk auf dem Marsfeld durch ein Opfer für Mars gereinigt werden.", en: "184 BC: The censors Cato and Valerius have counted all the citizens. Now the whole people is to be purified on the Field of Mars by a sacrifice to Mars." },
    glossar: { "campum": { de: "Feld (Akk.)", en: "field (acc.)" }, "martium": { de: "des Mars (Akk.)", en: "of Mars (acc.)" }, "martis": { de: "des Mars (Gen.)", en: "of Mars (gen.)" }, "mars": { de: "Mars (Kriegsgott)", en: "Mars (god of war)" }, "cato": { de: "Cato (Name)", en: "Cato (name)" }, "censoribus": { de: "von den Zensoren (Abl.)", en: "by the censors (abl.)" }, "censores": { de: "die Zensoren", en: "the censors" }, "convocati": { de: "zusammengerufen (Pl.)", en: "called together (pl.)" }, "instructi": { de: "aufgestellt (Pl.)", en: "drawn up (pl.)" }, "ductae": { de: "geführt (f. Pl.)", en: "led (f. pl.)" }, "ornata": { de: "geschmückt (n. Pl.)", en: "decorated (n. pl.)" }, "interfectae": { de: "getötet (f. Pl.)", en: "killed (f. pl.)" }, "servata": { de: "bewahrt (n. Pl.)", en: "kept (n. pl.)" }, "debita": { de: "geschuldet (n. Pl.)", en: "owed (n. pl.)" }, "floribus": { de: "mit Blumen (Abl.)", en: "with flowers (abl.)" }, "convenerant": { de: "sie waren zusammengekommen", en: "they had gathered" }, "processerunt": { de: "sie gingen voran", en: "they went forward" }, "oravit": { de: "er betete", en: "he prayed" }, "voce": { de: "mit Stimme (Abl.)", en: "with a voice (abl.)" }, "romanum": { de: "römisch (Akk.)", en: "Roman (acc.)" }, "nobis": { de: "von uns (Abl.)", en: "by us (abl.)" }, "longo": { de: "lang (Abl.)", en: "long (abl.)" } },
    saetze: [
      { la: "Multi cives in Campum Martium convenerant; a censoribus convocati erant.", de: "Viele Bürger waren auf dem Marsfeld zusammengekommen; sie waren von den Zensoren zusammengerufen worden.", en: "Many citizens had gathered on the Field of Mars; they had been called together by the censors." },
      { la: "Cives agmine longo instructi sunt.", de: "Die Bürger wurden in einem langen Zug aufgestellt.", en: "The citizens were drawn up in a long procession." },
      { la: "Tum hostiae a sacerdotibus ductae sunt.", de: "Dann wurden die Opfertiere von den Priestern herbeigeführt.", en: "Then the sacrificial animals were led in by the priests." },
      { la: "Capita hostiarum floribus ornata erant.", de: "Die Köpfe der Opfertiere waren mit Blumen geschmückt worden.", en: "The heads of the animals had been decorated with flowers." },
      { la: "Censores ad aram Martis processerunt.", de: "Die Zensoren gingen zum Altar des Mars.", en: "The censors walked forward to the altar of Mars." },
      { la: "Hostiae interfectae sunt, et sacerdotes signa deorum probaverunt.", de: "Die Opfertiere wurden getötet, und die Priester prüften die Zeichen der Götter.", en: "The animals were killed, and the priests examined the signs of the gods." },
      { la: "Tum Cato magna voce oravit: „Mars, populum Romanum serva et auge eius gloriam!", de: "Dann betete Cato mit lauter Stimme: „Mars, bewahre das römische Volk und vergrößere seinen Ruhm!", en: "Then Cato prayed in a loud voice: “Mars, protect the Roman people and increase its glory!" },
      { la: "Officia tibi debita semper a nobis servata sunt.“", de: "Die Pflichten, die wir dir schulden, sind von uns immer erfüllt worden.“", en: "The duties we owe you have always been kept by us.”" }
    ]
  },
  vokabeln: [
    { la: "civis (civis)", de: "der Bürger", en: "citizen", art: "n", pl: "cives" },
    { la: "agmen (agminis)", de: "der Zug, das Heer (auf dem Marsch)", en: "procession, column", art: "n", pl: "agmina" },
    { la: "ara", de: "der Altar", en: "altar", art: "n", pl: "arae" },
    { la: "hostia", de: "das Opfertier", en: "sacrificial animal", art: "n", pl: "hostiae" },
    { la: "multitudo (multitudinis)", de: "die (Menschen-)Menge", en: "crowd", art: "x" },
    { la: "officium", de: "die Pflicht, der Dienst", en: "duty", art: "n", pl: "officia" },
    { la: "preces (precum) (Pl.)", de: "die Bitten, das Gebet", en: "prayers", art: "x" },
    { la: "religio (religionis)", de: "die Gottesfurcht, der Glaube", en: "religious duty, faith", art: "x" },
    { la: "convocare (convocavi, convocatum)", de: "zusammenrufen", en: "to call together", art: "v", pr: ["convocat", "convocant"] },
    { la: "instruere (instruxi, instructum)", de: "aufstellen, ausrüsten", en: "to draw up, to equip", art: "v", pr: ["instruit", "instruunt"] },
    { la: "ornare (ornavi, ornatum)", de: "schmücken", en: "to decorate", art: "v", pr: ["ornat", "ornant"] },
    { la: "interficere (interfeci, interfectum)", de: "töten", en: "to kill", art: "v", pr: ["interficit", "interficiunt"] },
    { la: "augere (auxi, auctum)", de: "vergrößern, vermehren", en: "to increase", art: "v", pr: ["auget", "augent"] },
    { la: "orare (oravi, oratum)", de: "beten, bitten", en: "to pray, to beg", art: "v", pr: ["orat", "orant"] },
    { la: "probare (probavi, probatum)", de: "prüfen, für gut befinden", en: "to test, to approve", art: "v", pr: ["probat", "probant"] },
    { la: "mandare (mandavi, mandatum)", de: "anvertrauen, übergeben", en: "to entrust", art: "v", pr: ["mandat", "mandant"] },
    { la: "paulatim", de: "allmählich", en: "gradually", art: "x" },
    { la: "palam", de: "öffentlich", en: "openly, in public", art: "x" },
    { la: "complures, complura", de: "mehrere", en: "several", art: "x" },
    { la: "ductus, -a, -um", de: "geführt (PPP von ducere)", en: "led (PPP of ducere)", art: "x" },
    { la: "vocatus est / vocati sunt", de: "er ist gerufen worden / sie sind gerufen worden", en: "he was called / they were called", art: "x" }
  ],
  formen: [
    { frage: { de: "PPP von", en: "PPP of" }, la: "vocare", ok: "vocatus", falsch: ["vocavus", "vocans", "vocavit"] },
    { frage: { de: "PPP von", en: "PPP of" }, la: "ducere", ok: "ductus", falsch: ["ducitus", "duxus", "ducatus"] },
    { frage: { de: "PPP von", en: "PPP of" }, la: "capere", ok: "captus", falsch: ["capitus", "cepus", "capatus"] },
    { frage: { de: "Perfekt Passiv: hostiae … (geführt worden)", en: "Perfect passive: hostiae … (have been led)" }, la: "ducere", ok: "ductae sunt", falsch: ["ductus est", "ducuntur", "ductae erant"] },
    { frage: { de: "Perfekt Passiv: cives … (zusammengerufen worden)", en: "Perfect passive: cives … (were called together)" }, la: "convocare", ok: "convocati sunt", falsch: ["convocaverunt", "convocantur", "convocatae est"] },
    { frage: { de: "Was heißt", en: "What does this mean?" }, la: "vocatus erat", ok: "er war gerufen worden", falsch: ["er ist gerufen worden", "er wird gerufen", "er hatte gerufen"] },
    { frage: { de: "Was heißt", en: "What does this mean?" }, la: "ornata est", ok: "sie ist geschmückt worden", falsch: ["sie schmückt", "sie wird geschmückt werden", "sie hat geschmückt"] }
  ],
  saetze: [
    { la: "Cives a censoribus convocati sunt.", de: ["Die Bürger wurden von den Zensoren zusammengerufen.", "Die Bürger riefen die Zensoren zusammen.", "Die Bürger werden von den Zensoren zusammengerufen.", "Die Zensoren wurden von den Bürgern gerufen."], en: ["The citizens were called together by the censors.", "The citizens called the censors together.", "The citizens are being called together by the censors.", "The censors were called by the citizens."] },
    { la: "Hostiae a sacerdotibus ductae sunt.", de: ["Die Opfertiere wurden von den Priestern geführt.", "Die Priester wurden von den Opfertieren geführt.", "Die Opfertiere werden von den Priestern geführt.", "Das Opfertier wurde vom Priester geführt."], en: ["The animals were led by the priests.", "The priests were led by the animals.", "The animals are being led by the priests.", "The animal was led by the priest."] },
    { la: "Capita hostiarum ornata erant.", de: ["Die Köpfe der Opfertiere waren geschmückt worden.", "Die Opfertiere schmückten ihre Köpfe.", "Der Kopf des Opfertiers wird geschmückt.", "Die Köpfe der Opfertiere sind nicht geschmückt."], en: ["The animals' heads had been decorated.", "The animals decorated their heads.", "The animal's head is being decorated.", "The animals' heads are not decorated."] },
    { la: "Ara Martis in Campo Martio posita erat.", de: ["Der Altar des Mars war auf dem Marsfeld aufgestellt worden.", "Mars hatte einen Altar auf dem Marsfeld aufgestellt.", "Der Altar des Mars wird auf dem Marsfeld aufgestellt.", "Der Tempel des Mars stand auf dem Forum."], en: ["The altar of Mars had been set up on the Field of Mars.", "Mars had set up an altar on the Field of Mars.", "The altar of Mars is being set up on the Field of Mars.", "The temple of Mars stood in the Forum."] },
    { la: "Mars, populum Romanum serva!", de: ["Mars, bewahre das römische Volk!", "Mars, das römische Volk rettet dich!", "Mars, bewahrt das römische Volk!", "Mars hat das römische Volk bewahrt."], en: ["Mars, protect the Roman people!", "Mars, the Roman people is saving you!", "Mars, protect (you all) the Roman people!", "Mars has protected the Roman people."] },
    { la: "Officia a nobis semper servata sunt.", de: ["Die Pflichten sind von uns immer erfüllt worden.", "Wir sind von den Pflichten immer gerettet worden.", "Die Pflichten werden von uns nie erfüllt.", "Die Pflicht ist von euch erfüllt worden."], en: ["The duties have always been kept by us.", "We have always been saved by our duties.", "The duties are never kept by us.", "The duty has been kept by you."] }
  ]
});
