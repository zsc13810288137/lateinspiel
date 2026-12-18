// Lektion 2 (prima N: "Sieg im Circus Maximus")
Lateinspiel.lektion({
  nr: 2,
  ort: { de: "Circus Maximus", en: "Circus Maximus" },
  titel: { de: "Sieg im Circus Maximus", en: "Victory at the Circus Maximus" },
  grammatik: {
    de: "Plural! Im Nominativ Plural: amic<b>us</b> → amic<b>i</b>, port<b>a</b> → port<b>ae</b>, praemi<b>um</b> → praemi<b>a</b>, victor → victor<b>es</b>. Das Verb in der 3. Person Plural endet auf <b>-nt</b>: clama<b>nt</b>, curr<b>unt</b>. <b>sunt</b> = sie sind.",
    en: "Plural! Nominative plural: amic<b>us</b> → amic<b>i</b>, port<b>a</b> → port<b>ae</b>, praemi<b>um</b> → praemi<b>a</b>, victor → victor<b>es</b>. Verbs in the 3rd person plural end in <b>-nt</b>: clama<b>nt</b>, curr<b>unt</b>. <b>sunt</b> = they are."
  },
  gott: { name: "Neptun", de: "Gott des Meeres und der Pferde. Er trägt einen Dreizack. Bei den Griechen heißt er Poseidon.", en: "God of the sea and of horses. He carries a trident. The Greeks call him Poseidon." },
  geschichte: {
    titel: { de: "Rot gegen Grün", en: "Red against green" },
    einleitung: { de: "Die Freunde Aulus und Gaius sind beim Wagenrennen. Jeder hält zu einer anderen Mannschaft.", en: "The friends Aulus and Gaius are at the chariot race. Each supports a different team." },
    glossar: { "in": { de: "in", en: "in" }, "circo": { de: "im Circus", en: "in the Circus" }, "maximo": { de: "Maximus (dem größten)", en: "Maximus (the greatest)" }, "aulus": { de: "Aulus (Name)", en: "Aulus (name)" }, "gaius": { de: "Gaius (Name)", en: "Gaius (name)" }, "russati": { de: "die Roten (eine Rennmannschaft)", en: "the Reds (a racing team)" }, "prasini": { de: "die Grünen (eine Rennmannschaft)", en: "the Greens (a racing team)" }, "cras": { de: "morgen", en: "tomorrow" } },
    saetze: [
      { la: "Hodie in Circo Maximo ludi sunt.", de: "Heute sind Spiele im Circus Maximus.", en: "Today there are games in the Circus Maximus." },
      { la: "Aulus et Gaius amici sunt.", de: "Aulus und Gaius sind Freunde.", en: "Aulus and Gaius are friends." },
      { la: "Diu exspectant; tandem portae patent.", de: "Sie warten lange; endlich stehen die Tore offen.", en: "They wait a long time; at last the gates are open." },
      { la: "Equi accedunt, populus surgit et clamat.", de: "Die Pferde kommen heran, das Volk steht auf und schreit.", en: "The horses come near, the people stand up and shout." },
      { la: "Nunc equi currunt.", de: "Jetzt rennen die Pferde.", en: "Now the horses run." },
      { la: "Gaius clamat: „Ecce, Russati victores sunt!“", de: "Gaius ruft: „Schau, die Roten sind Sieger!“", en: "Gaius shouts: “Look, the Reds are the winners!”" },
      { la: "Sed Aulus tacet; nam Prasini non victores sunt.", de: "Aber Aulus schweigt; denn die Grünen sind nicht Sieger.", en: "But Aulus is silent, for the Greens are not the winners." },
      { la: "Denique etiam Aulus ridet: „Hodie Russati, sed cras Prasini!“", de: "Schließlich lacht auch Aulus: „Heute die Roten, aber morgen die Grünen!“", en: "Finally Aulus laughs too: “Today the Reds, but tomorrow the Greens!”" }
    ]
  },
  vokabeln: [
    { la: "amicus", de: "der Freund", en: "friend", art: "n", pl: "amici" },
    { la: "ludus", de: "das Spiel; die Schule", en: "game; school", art: "n", pl: "ludi" },
    { la: "equus", de: "das Pferd", en: "horse", art: "n", pl: "equi" },
    { la: "populus", de: "das Volk", en: "people, nation", art: "n", pl: "populi" },
    { la: "porta", de: "das Tor, die Tür", en: "gate, door", art: "n", pl: "portae" },
    { la: "praemium", de: "die Belohnung, der Preis", en: "reward, prize", art: "n", pl: "praemia" },
    { la: "victor", de: "der Sieger", en: "winner", art: "n", pl: "victores" },
    { la: "exspectare", de: "warten, erwarten", en: "to wait for", art: "v", pr: ["exspectat", "exspectant"] },
    { la: "tacere", de: "schweigen", en: "to be silent", art: "v", pr: ["tacet", "tacent"] },
    { la: "patere", de: "offenstehen", en: "to be open", art: "v", pr: ["patet", "patent"] },
    { la: "accedere", de: "herantreten, herbeikommen", en: "to come near", art: "v", pr: ["accedit", "accedunt"] },
    { la: "currere", de: "laufen, rennen", en: "to run", art: "v", pr: ["currit", "currunt"] },
    { la: "surgere", de: "aufstehen, sich erheben", en: "to stand up", art: "v", pr: ["surgit", "surgunt"] },
    { la: "sunt", de: "sie sind", en: "they are", art: "x" },
    { la: "hodie", de: "heute", en: "today", art: "x" },
    { la: "non", de: "nicht", en: "not", art: "x" },
    { la: "sed", de: "aber, sondern", en: "but", art: "x" },
    { la: "diu", de: "lange", en: "for a long time", art: "x" },
    { la: "tandem", de: "endlich", en: "at last", art: "x" },
    { la: "etiam", de: "auch, sogar", en: "also, even", art: "x" },
    { la: "nunc", de: "jetzt", en: "now", art: "x" },
    { la: "denique", de: "schließlich", en: "finally", art: "x" },
    { la: "ecce", de: "sieh da! schau!", en: "look!", art: "x" }
  ],
  saetze: [
    { la: "Hodie ludi sunt.", de: ["Heute sind Spiele.", "Heute ist ein Spiel.", "Endlich sind Spiele.", "Heute sind Pferde da."], en: ["Today there are games.", "Today there is a game.", "At last there are games.", "Today there are horses."] },
    { la: "Amici diu exspectant.", de: ["Die Freunde warten lange.", "Der Freund wartet lange.", "Die Freunde warten endlich.", "Die Freunde laufen lange."], en: ["The friends wait for a long time.", "The friend waits for a long time.", "The friends finally wait.", "The friends run for a long time."] },
    { la: "Nunc populus tacet.", de: ["Jetzt schweigt das Volk.", "Jetzt schweigen die Völker.", "Jetzt ruft das Volk.", "Heute schweigt das Volk."], en: ["Now the people are silent.", "Now the nations are silent.", "Now the people shout.", "Today the people are silent."] },
    { la: "Portae patent, equi accedunt.", de: ["Die Tore stehen offen, die Pferde kommen heran.", "Das Tor steht offen, das Pferd kommt heran.", "Die Tore stehen offen, die Pferde laufen weg.", "Die Pferde stehen offen, die Tore kommen heran."], en: ["The gates are open, the horses come near.", "The gate is open, the horse comes near.", "The gates are open, the horses run away.", "The horses are open, the gates come near."] },
    { la: "Equi currunt, populus surgit.", de: ["Die Pferde rennen, das Volk steht auf.", "Das Pferd rennt, das Volk steht auf.", "Die Pferde stehen, das Volk rennt.", "Die Pferde rennen, die Völker stehen auf."], en: ["The horses run, the people stand up.", "The horse runs, the people stand up.", "The horses stand, the people run.", "The horses run, the nations stand up."] },
    { la: "Ecce, ibi praemia sunt!", de: ["Schau, dort sind die Preise!", "Schau, hier ist der Preis!", "Wo sind die Preise?", "Schau, dort sind die Sieger!"], en: ["Look, the prizes are there!", "Look, the prize is here!", "Where are the prizes?", "Look, the winners are there!"] },
    { la: "Etiam equi victores sunt.", de: ["Auch die Pferde sind Sieger.", "Auch das Pferd ist Sieger.", "Die Pferde sind keine Sieger.", "Auch die Sieger sind Pferde."], en: ["The horses are winners too.", "The horse is a winner too.", "The horses are not winners.", "The winners are horses too."] },
    { la: "Tandem amicus adest, sed amici non gaudent.", de: ["Endlich ist der Freund da, aber die Freunde freuen sich nicht.", "Endlich sind die Freunde da, aber der Freund freut sich nicht.", "Endlich ist der Freund da, und die Freunde freuen sich.", "Schließlich ist der Freund da, denn die Freunde freuen sich nicht."], en: ["At last the friend is here, but the friends are not happy.", "At last the friends are here, but the friend is not happy.", "At last the friend is here and the friends are happy.", "Finally the friend is here because the friends are not happy."] }
  ]
});
