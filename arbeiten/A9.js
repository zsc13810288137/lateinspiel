// Probe-Klassenarbeit Klasse 9 (eigener Text nach dem Stoff der Lektionen 46–50)
(() => {
const A = a => Lateinspiel.arbeit(a);
const F = (de, en, ade, aen, big) => ({ de, en, big, a: { de: ade, en: aen } });

A({ boss: 13,
  titel: { de: "Lateinarbeit – Klasse 9", en: "Latin test – Year 9" },
  thema: { de: "Potentialis und Prohibitiv, Gerundium / Gerundivum, Gerundivum mit esse (Dativus auctoris), Deponentien und ihre Partizipien", en: "Potential and prohibitive subjunctive, gerund / gerundive, gerundive with esse (dative of agent), deponent verbs and their participles" },
  text: { titel: "Ulixes et Sirenes",
    einleitung: { de: "Odysseus muss mit seinen Gefährten an der Insel der Sirenen vorbeisegeln. Ihr Gesang lockt Seeleute in den Tod.", en: "Odysseus must sail past the island of the Sirens with his companions. Their song lures sailors to their death." },
    saetze: [
      { la: "Circe Ulixem monuit: „Insula Sirenum tibi vitanda est.“", de: "Circe warnte Odysseus: „Die Insel der Sirenen musst du meiden.“", en: "Circe warned Odysseus: “You must avoid the island of the Sirens.”" },
      { la: "Ulixes autem, cupidus cantus audiendi, sociis dixit:", de: "Odysseus aber, begierig, den Gesang zu hören, sagte zu seinen Gefährten:", en: "But Odysseus, eager to hear the song, said to his companions:" },
      { la: "„Aures vestrae cera claudendae sunt; ne cantum audiveritis!", de: "„Eure Ohren müssen mit Wachs verschlossen werden; hört den Gesang ja nicht!", en: "“Your ears must be closed with wax; do not listen to the song!" },
      { la: "Me autem ad malum ligate; ne me solveritis, etiamsi vos hortabor!“", de: "Mich aber bindet an den Mast; bindet mich ja nicht los, auch wenn ich euch auffordern werde!“", en: "But tie me to the mast; do not untie me, even if I urge you!”" },
      { la: "Sirenes, navem conspicatae, dulcissime cantare coeperunt.", de: "Die Sirenen begannen, nachdem sie das Schiff erblickt hatten, sehr lieblich zu singen.", en: "The Sirens, having caught sight of the ship, began to sing very sweetly." },
      { la: "Ulixes clamavit: „Solvite me! Quis tali cantui resistat?“", de: "Odysseus rief: „Bindet mich los! Wer könnte einem solchen Gesang widerstehen?“", en: "Odysseus shouted: “Untie me! Who could resist such a song?”" },
      { la: "Socii autem, iussa eius secuti, eum non solverunt; ita omnes servati sunt.", de: "Die Gefährten aber folgten seinen Befehlen und banden ihn nicht los; so wurden alle gerettet.", en: "But the companions, following his orders, did not untie him; so everyone was saved." }
    ],
    wortangaben: [["Circe, -es", "Kirke (Zauberin)", "Circe (sorceress)"], ["Sirenes, -um", "die Sirenen", "the Sirens"], ["vitare", "meiden", "to avoid"], ["cantus, -us", "Gesang", "song"], ["auris, -is f.", "Ohr", "ear"], ["cera, -ae", "Wachs", "wax"], ["claudere", "verschließen", "to close"], ["malus, -i m.", "Mast", "mast"], ["ligare", "festbinden", "to tie"], ["solvere, solvi", "lösen, losbinden", "to untie"], ["conspicari, conspicatus sum", "erblicken", "to catch sight of"], ["resistere (+ Dat.)", "widerstehen", "to resist"], ["iussum, -i", "Befehl", "order"]] },
  verstehen: [
    F("Wer warnte Odysseus vor den Sirenen?", "Who warned Odysseus about the Sirens?", ["Kirke", "Athene", "Penelope", "Poseidon"], ["Circe", "Athena", "Penelope", "Poseidon"]),
    F("Warum verschlossen die Gefährten ihre Ohren?", "Why did the companions close their ears?", ["damit sie den Gesang nicht hörten", "weil es kalt war", "weil Odysseus zu laut war", "wegen eines Sturms"], ["so they wouldn't hear the song", "because it was cold", "because Odysseus was too loud", "because of a storm"]),
    F("Warum wurde Odysseus an den Mast gebunden?", "Why was Odysseus tied to the mast?", ["Er wollte den Gesang hören, ohne zu den Sirenen zu springen.", "Er war ein Gefangener.", "Er war seekrank.", "Die Gefährten wollten ihn bestrafen."], ["He wanted to hear the song without jumping to the Sirens.", "He was a prisoner.", "He was seasick.", "The companions wanted to punish him."])
  ],
  uebersetzen: [
    { s: 0, de: ["Circe warnte Odysseus: „Die Insel der Sirenen musst du meiden.“", "Circe warnte Odysseus: „Die Insel der Sirenen wird dich meiden.“", "Odysseus warnte Circe: „Du darfst die Insel nicht meiden.“", "Circe warnte Odysseus, dass die Sirenen die Insel meiden."], en: ["Circe warned Odysseus: “You must avoid the island of the Sirens.”", "Circe warned Odysseus: “The island of the Sirens will avoid you.”", "Odysseus warned Circe: “You must not avoid the island.”", "Circe warned Odysseus that the Sirens avoid the island."] },
    { s: 4, de: ["Die Sirenen begannen, nachdem sie das Schiff erblickt hatten, sehr lieblich zu singen.", "Die Sirenen wurden vom Schiff erblickt und sangen lieblich.", "Das Schiff erblickte die Sirenen, die sehr lieblich sangen.", "Die Sirenen werden das Schiff erblicken und lieblich singen."], en: ["The Sirens, having caught sight of the ship, began to sing very sweetly.", "The Sirens were seen from the ship and sang sweetly.", "The ship caught sight of the Sirens, who sang very sweetly.", "The Sirens will catch sight of the ship and sing sweetly."] },
    { s: 5, de: ["Odysseus rief: „Bindet mich los! Wer könnte einem solchen Gesang widerstehen?“", "Odysseus rief: „Bindet mich fest! Niemand widersteht einem solchen Gesang.“", "Odysseus rief: „Löst die Segel! Wer hat dem Gesang widerstanden?“", "Odysseus rief: „Ich binde euch los, weil ihr dem Gesang widersteht.“"], en: ["Odysseus shouted: “Untie me! Who could resist such a song?”", "Odysseus shouted: “Tie me tight! No one resists such a song.”", "Odysseus shouted: “Loosen the sails! Who has resisted the song?”", "Odysseus shouted: “I untie you because you resist the song.”"] }
  ],
  grammatik: [
    F("„tibi vitanda est“: Was ist „tibi“?", "“tibi vitanda est”: what is “tibi”?", ["Dativus auctoris (von dir)", "Dativ des Besitzers", "Akkusativ", "Ablativ des Mittels"], ["dative of agent (by you)", "dative of possession", "accusative", "ablative of means"], "Insula Sirenum tibi vitanda est."),
    F("„ne cantum audiveritis!“ ist …", "“ne cantum audiveritis!” is …", ["ein Prohibitiv (verneinter Befehl)", "ein Potentialis", "ein Irrealis", "ein Finalsatz"], ["a prohibitive (negative command)", "a potential subjunctive", "an unreal condition", "a purpose clause"], "ne cantum audiveritis!"),
    F("„Quis tali cantui resistat?“ ist …", "“Quis tali cantui resistat?” is …", ["ein Potentialis (Wer könnte …?)", "ein Prohibitiv", "ein Imperativ", "ein Irrealis der Vergangenheit"], ["a potential subjunctive (Who could …?)", "a prohibitive", "an imperative", "a past unreal condition"], "Quis tali cantui resistat?"),
    F("„conspicatae“ ist PPP eines Deponens. Welche Bedeutung hat es?", "“conspicatae” is the perfect participle of a deponent. What does it mean?", ["aktiv und vorzeitig: nachdem sie erblickt hatten", "passiv: erblickt worden", "gleichzeitig: erblickend", "nachzeitig: im Begriff zu erblicken"], ["active and prior: having caught sight of", "passive: having been seen", "simultaneous: seeing", "subsequent: about to see"], "Sirenes, navem conspicatae"),
    F("Ist „audiendi“ in „cupidus cantus audiendi“ Gerundium oder Gerundivum?", "Is “audiendi” in “cupidus cantus audiendi” a gerund or a gerundive?", ["Gerundivum (bezieht sich auf cantus)", "Gerundium (ohne Bezugswort)", "PPA", "Infinitiv"], ["gerundive (agrees with cantus)", "gerund (no noun)", "present participle", "infinitive"], "cupidus cantus audiendi")
  ] });
})();
