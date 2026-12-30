{
const T = {
  de: { gefahr:"Gefahrenzone", gefahrd:"Setzt deinen ganzen Fortschritt auf null zurück: Münzen, Sterne, Karten, Kleidung, Bosse und Arbeiten – hier und in der Cloud.", zuruecksetzen:"Fortschritt zurücksetzen", gefahr2:"Bist du ganz sicher? Das lässt sich nicht rückgängig machen.", verstanden:"Ja, ich verstehe", abbrechen:"Abbrechen", gefahr3:"Tippe zur Bestätigung deinen Namen „{n}“ ein:", endgueltig:"Endgültig zurücksetzen", wahlfrage:"Auf diesem Gerät gibt es schon einen Spielstand ohne Konto. Was soll passieren?", nurwolke:"Nur meinen Cloud-Stand laden", zusammen:"Diesen Stand zu meinem Konto hinzufügen", wolke:"Cloud-Speicher", wolked:"Speichere deinen Fortschritt online. Dann kannst du auf jedem Gerät weiterspielen – du brauchst nur deinen Namen und deine PIN.", angemeldet:"Angemeldet als", gesichert:"Zuletzt gesichert um", wolkefehler:"Die Cloud ist gerade nicht erreichbar. Dein Fortschritt ist trotzdem auf diesem Gerät gespeichert.", jetztsichern:"Jetzt sichern", abmelden:"Abmelden", spielername:"Dein Name", pin:"Geheime PIN (4 Ziffern)", pind:"Merk dir die PIN gut! Mit Name und PIN findest du deinen Spielstand auf jedem Gerät.", anmelden:"Anmelden", neuanlegen:"Zu diesem Namen und dieser PIN gibt es noch keinen Spielstand. Stimmen Name und PIN? Dann lege einen neuen an.", janeu:"Ja, neu anlegen", galerie:"Bildergalerie", galeried:"Mit deinen Sternen schaltest du echte Bilder aus der Antike frei – aus Rom, Griechenland und Ägypten. Tippe auf ein Bild, um es groß zu sehen.", nochsterne:"noch % Sterne", bildquelle:"Fotos: Wikimedia Commons (Lizenzen siehe bilder/LIZENZEN.md).", schliessen:"Schließen", kleiderschrank:"Kleiderschrank", bib:"Bibliothek", bibd:"Zu fast jeder Lektion gibt es eine Schriftrolle mit einer zusätzlichen Geschichte. Die erste ist gleich offen, und jede gelesene Rolle öffnet die nächste. Lies sie und beantworte drei Fragen – dafür gibt es Münzen. Wer alle Rollen eines Schuljahres schafft, bekommt einen Bonus!", rollezu:"Erst die Rolle davor lesen", zufragen:"Zu den Fragen", rollefrage:"Frage", rollefertig:"Schriftrolle geschafft!", jahrbonus:"Alle Rollen von % gelesen: +100 Münzen Bonus!", lesen:"Lesen", rolle:"Schriftrolle", galeriek:"Galerie", k_kleid:"Kleidung", k_umhang:"Umhänge", k_kopf:"Kopfschmuck", k_schmuck:"Schmuck", shop:"Kleiderschrank & Laden", ladend:"Mit deinen Münzen kaufst du antike Kleidung aus Rom, Griechenland und Ägypten – für Mädchen und Jungen. Tippe auf etwas, um es zu kaufen oder anzuziehen.", traegt:"trägst du", anziehen:"anziehen", haut:"Haut", haar:"Haare", frisur:"Frisur", dutt:"Dutt", lang:"Lang", figur:"Figur", maedchen:"Mädchen", junge:"Junge", kurz:"Kurz", locken:"Locken", muenzen:"Münzen", bosskampf:"Bosskampf", bossd:"Wiederholung Lektion", besiegt:"besiegt ✓", treffer:["Treffer!","Volltreffer!","Optime!","Das sitzt!"], sieg:"Sieg!", niederlage:"Oh nein!", siegd:"Du hast % besiegt!", niederlaged:"Das Monster war diesmal stärker. Wiederhole die Lektionen und versuch es nochmal!", nochmalkampf:"Nochmal kämpfen", karten:"Karten", reise:"Deine Reise zum Olymp", intro:"Löse an jeder Station die Aufgaben der Götter. Für jede geschaffte Lektion bekommst du eine Götterkarte.",
    lektion:"Lektion", bald:"kommt bald", grammatik:"Grammatik", vokabeln:"Vokabeln dieser Lektion",
    g1:"Vokabel-Orakel", g1d:"Latein → Deutsch", g2:"Hermes' Botschaft", g2d:"Deutsch → Latein",
    g3:"Formen-Schmiede", g3d:"Singular, Plural und Endungen", g4:"Satz-Rätsel", g4d:"Sätze übersetzen", uwTitel:"Die Unterwelt des Pluto", uwText:"Hier am Fluss Styx wartet der Fährmann Charon, und Kerberos bewacht das Tor. Nur wer alle Prüfungen besteht, kehrt als Held zurück ans Licht.", vorlesen:"Vorlesen", allesvorlesen:"Ganze Geschichte vorlesen", stopp:"Stopp", probe:"Probe-Klassenarbeit", besteNote:"beste Note", thema:"Thema", wortangaben:"Wortangaben", tVerstehen:"Textverständnis", tUebersetzen:"Übersetzung", tGrammatik:"Grammatik", tVokabeln:"Vokabeln", tKasus:"Formen bestimmen: Nomen", tVerben:"Formen bestimmen: Verben", abgeben:"Abgeben", offen:"noch offen", note:"Note", noten:["sehr gut","gut","befriedigend","ausreichend","mangelhaft","ungenügend"], korrektur:"Scroll nach oben: Grün ist die richtige Lösung, Rot war deine Antwort.", g5:"Kasus-Labyrinth", g5d:"Deklination: Fälle bestimmen und bilden", g6:"Zeit-Orakel", g6d:"Konjugation: Person und Zeit", bestimme:"Welche Form ist das?", bilde:"Bilde:",
    was:"Was bedeutet …", wie:"Wie heißt auf Latein …", plural:"Plural von", sing:"Singular von", form:"Welche Form passt?",
    er:"er/sie/es", sie:"sie (Plural)", bed:"Was heißt:", uebers:"Übersetze:", richtig:["Optime!","Recte!","Bene!","Perfekt!"],
    falsch:"Leider nicht. Richtig ist:", weiter:"Weiter", frage:"Frage", von:"von", fertig:"Geschafft!", nochmal:"Nochmal",
    zurueck:"Zur Lektion", punkte:"Punkte", neueKarte:"Neue Götterkarte!", sammlung:"Deine Götterkarten",
    sammlungd:"Schließe alle vier Spiele einer Lektion mit mindestens einem Stern ab, um ihre Karte zu bekommen.",
    gesperrt:"Noch versteckt", vokhinweis:"Neue Wörter aus dem Lektionstext von prima N.", vokstand:"✓ = schon einmal richtig. Die Vokabelspiele fragen zuerst Wörter, die noch fehlen oder falsch waren.",
    karte:"Zur Karte", beenden:"Beenden", musik:"Musik", aus:"Aus", roma:"Rom", graecia:"Griechenland", aegyptus:"Ägypten", toene:"Klänge bei Antworten", musikd:"Tippe auf eine Musik. Freie Musik (CC0) von OpenGameArt.", sichern:"Fortschritt sichern oder übertragen", sichernd:"Kopiere diesen Code und bewahre ihn auf. Auf einem anderen Gerät fügst du ihn unten ein und tippst auf Laden.", kopieren:"Code kopieren", einfuegen:"Code hier einfügen", laden:"Laden", gesch:"Geschichte", geschd:"Lies zuerst die Geschichte dieser Lektion. Tippe auf ein Wort, um es zu übersetzen.", lesen:"Lesen", uebersetzung:"Übersetzung", gelesen:"Fertig gelesen", zuUebungen:"Zu den Übungen", unbekannt:"(nicht in der Vokabelliste)" },
  en: { gefahr:"Danger zone", gefahrd:"Resets all your progress to zero: coins, stars, cards, clothes, bosses and tests – here and in the cloud.", zuruecksetzen:"Reset progress", gefahr2:"Are you absolutely sure? This cannot be undone.", verstanden:"Yes, I understand", abbrechen:"Cancel", gefahr3:"To confirm, type your name “{n}”:", endgueltig:"Reset for good", wahlfrage:"This device already has progress that belongs to no account. What should happen?", nurwolke:"Load only my cloud progress", zusammen:"Add this progress to my account", wolke:"Cloud save", wolked:"Save your progress online so you can keep playing on any device – all you need is your name and PIN.", angemeldet:"Signed in as", gesichert:"Last saved at", wolkefehler:"The cloud can't be reached right now. Your progress is still saved on this device.", jetztsichern:"Save now", abmelden:"Sign out", spielername:"Your name", pin:"Secret PIN (4 digits)", pind:"Remember your PIN! With your name and PIN you can find your progress on any device.", anmelden:"Sign in", neuanlegen:"There is no saved game for this name and PIN yet. Are they correct? Then create a new one.", janeu:"Yes, create it", galerie:"Picture gallery", galeried:"Your stars unlock real pictures from the ancient world – from Rome, Greece and Egypt. Tap a picture to see it large.", nochsterne:"% more stars", bildquelle:"Photos: Wikimedia Commons (licences in bilder/LIZENZEN.md).", schliessen:"Close", kleiderschrank:"Wardrobe", bib:"Library", bibd:"Almost every lesson has a scroll with an extra story. The first one is open from the start, and each scroll you finish opens the next. Read it and answer three questions to earn coins. Finish all the scrolls of a school year for a bonus!", rollezu:"Read the scroll before it first", zufragen:"To the questions", rollefrage:"Question", rollefertig:"Scroll completed!", jahrbonus:"All scrolls of % read: +100 coins bonus!", lesen:"Read", rolle:"Scroll", galeriek:"Gallery", k_kleid:"Clothes", k_umhang:"Cloaks", k_kopf:"Headwear", k_schmuck:"Jewellery", shop:"Wardrobe & shop", ladend:"Spend your coins on ancient clothes from Rome, Greece and Egypt – for girls and boys. Tap something to buy it or put it on.", traegt:"wearing", anziehen:"put on", haut:"Skin", haar:"Hair", frisur:"Hairstyle", dutt:"Bun", lang:"Long", figur:"Character", maedchen:"Girl", junge:"Boy", kurz:"Short", locken:"Curls", muenzen:"coins", bosskampf:"Boss fight", bossd:"Review of lessons", besiegt:"defeated ✓", treffer:["Hit!","Direct hit!","Optime!","Got it!"], sieg:"Victory!", niederlage:"Oh no!", siegd:"You defeated %!", niederlaged:"The monster was stronger this time. Review the lessons and try again!", nochmalkampf:"Fight again", karten:"Cards", reise:"Your journey to Olympus", intro:"Solve the gods' tasks at every station. Each lesson you finish earns you a god card.",
    lektion:"Lesson", bald:"coming soon", grammatik:"Grammar", vokabeln:"Words in this lesson",
    g1:"Word Oracle", g1d:"Latin → English", g2:"Hermes' Message", g2d:"English → Latin",
    g3:"Form Forge", g3d:"Singular, plural and endings", g4:"Sentence Riddle", g4d:"Translate sentences", uwTitel:"The Underworld of Pluto", uwText:"Here by the river Styx the ferryman Charon waits, and Cerberus guards the gate. Only those who pass every trial return to the light as heroes.", vorlesen:"Read aloud", allesvorlesen:"Read the whole story aloud", stopp:"Stop", probe:"Practice test", besteNote:"best grade", thema:"Topic", wortangaben:"Vocabulary help", tVerstehen:"Comprehension", tUebersetzen:"Translation", tGrammatik:"Grammar", tVokabeln:"Vocabulary", tKasus:"Identify forms: nouns", tVerben:"Identify forms: verbs", abgeben:"Hand in", offen:"left", note:"Grade", noten:["very good","good","satisfactory","sufficient","poor","fail"], korrektur:"Scroll up: green is the right answer, red was your answer.", g5:"Case Labyrinth", g5d:"Declension: identify and build cases", g6:"Time Oracle", g6d:"Conjugation: person and tense", bestimme:"Which form is this?", bilde:"Build:",
    was:"What does this mean …", wie:"What is the Latin for …", plural:"Plural of", sing:"Singular of", form:"Which form fits?",
    er:"he/she/it", sie:"they", bed:"What does this mean:", uebers:"Translate:", richtig:["Optime!","Recte!","Well done!","Perfect!"],
    falsch:"Not quite. The answer is:", weiter:"Next", frage:"Question", von:"of", fertig:"Done!", nochmal:"Play again",
    zurueck:"Back to lesson", punkte:"points", neueKarte:"New god card!", sammlung:"Your god cards",
    sammlungd:"Finish all four games of a lesson with at least one star to win its card.",
    gesperrt:"Still hidden", vokhinweis:"New words from the prima N lesson text.", vokstand:"✓ = answered correctly at least once. The word games ask missing or wrong words first.",
    karte:"To the map", beenden:"Quit", musik:"Music", aus:"Off", roma:"Rome", graecia:"Greece", aegyptus:"Egypt", toene:"Sounds for answers", musikd:"Tap a style of music. Free music (CC0) from OpenGameArt.", sichern:"Back up or move your progress", sichernd:"Copy this code and keep it safe. On another device, paste it below and tap Load.", kopieren:"Copy code", einfuegen:"Paste code here", laden:"Load", gesch:"Story", geschd:"Read the story of this lesson first. Tap a word to translate it.", lesen:"Read", uebersetzung:"Translation", gelesen:"Finished reading", zuUebungen:"To the exercises", unbekannt:"(not in the word list)" }
};
const KEY = "lateinspiel.v1";
let S = { lang:"de", xp:0, sterne:{}, karten:[] };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) {}
if (!("musik" in S)) S.musik = "roma"; // Standard: Musik an (startet beim ersten Tippen)
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} if (S.konto) wolkePlan(); };
const t = k => T[S.lang][k];
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => mix(a).slice(0, n);
const LEK = window.Lateinspiel.daten, lek = nr => LEK[nr];
const STAT = KURS.stationen, stat = nr => STAT.find(x => x.nr === nr);
const bg = nr => { const x = stat(nr) || {}; $("#bg").innerHTML = nr ? szene(x.szene, x.himmel) : ""; document.body.classList.toggle("mitbg", !!nr); };
const sterneVon = (nr, g) => S.sterne[nr + "-" + g] || 0;
const sternText = n => "★".repeat(n) + "☆".repeat(3 - n);

const BILDER = { eule: `<svg viewBox="0 0 200 150" aria-hidden="true"><ellipse cx="100" cy="90" rx="46" ry="52" fill="#b08a5a"/><ellipse cx="100" cy="104" rx="30" ry="36" fill="#e8d3b0"/>
<circle cx="82" cy="72" r="17" fill="#fff"/><circle cx="118" cy="72" r="17" fill="#fff"/><circle cx="84" cy="74" r="8" fill="#10282b"/><circle cx="116" cy="74" r="8" fill="#10282b"/>
<path d="M94 86 L100 98 L106 86Z" fill="#e9b949"/><path d="M60 50 L74 60 L66 40Z M140 50 L126 60 L134 40Z" fill="#8a6a42"/>
<rect x="50" y="138" width="100" height="6" rx="3" fill="#6b4a2b"/></svg>` };

const medaille = n => `<svg viewBox="0 0 200 150" aria-hidden="true"><circle cx="100" cy="75" r="58" fill="#e9b949"/><circle cx="100" cy="75" r="46" fill="#f6d58a"/>
<path d="M58 110 q-20 -40 4 -78 M142 110 q20 -40 -4 -78" stroke="#5f8f5a" stroke-width="8" fill="none" stroke-linecap="round"/>
<text x="100" y="94" text-anchor="middle" font-family="Cinzel,serif" font-size="52" font-weight="800" fill="#07484f">${esc(n[0])}</text></svg>`;

function hud() {
  $("#mus").classList.toggle("an", !!S.musik);
  $("#nxp").textContent = muenzen();
  $("#kontoname").textContent = S.konto ? (S.konto.anzeige || S.konto.name) : t("anmelden");
  const h = location.hash.slice(1);
  [["xp", "laden"], ["stars", "galerie"], ["cards", "karten"], ["bib", "bibliothek"], ["konto", "konto"]].forEach(([id, r]) => $("#" + id).classList.toggle("aktiv", h === r));
  $("#nstars").textContent = alleSterne();
  $("#ncards").textContent = S.karten.length;
  $("#nbib").textContent = Object.keys(S.rollen || {}).length;
  $("#lang").textContent = S.lang === "de" ? "EN" : "DE";
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
}

function karte() {
  const done = nr => S.karten.includes(nr);
  document.body.classList.add("home");
  bg(0);
  let jahr = 0;
  app.innerHTML = `<section class="scene">${szene("tempel", "tag", t("reise"))}<div class="cap"><h1>${t("reise")}</h1><p>${t("intro")}</p></div><button class="meinav" id="meinav" aria-label="${t("shop")}">${avatarSvg(av(), 1)}</button></section>
  ${STAT.map(({ nr, de, en, jahr: j }) => {
    const offen = !!lek(nr), kopf = j !== jahr ? `${jahr ? "</div>" : ""}<h3 class="jahr">${esc(KURS.jahre[j]?.[S.lang] || j)}</h3><div class="path">` : "";
    // das versiegelte Grab liegt in der Mitte von Klasse 6, nach dem zweiten Boss
    const grab = nr === 8 ? `</div>${dasGrab.banner()}<div class="path">` : "";
    // das Labyrinth des Minotaurus liegt in der Mitte von Klasse 7
    const laby = nr === 23 ? `</div>${dasLabyrinth.banner()}<div class="path">` : "";
    // der Tempel des Jaguars liegt in der Mitte von Klasse 8
    const tempel = nr === 38 ? `</div>${derTempel.banner()}<div class="path">` : "";
    // die Barke des Ra (Hieroglyphen für Fortgeschrittene) liegt am Ende von Klasse 9, nach dem letzten Boss
    const barke = nr === 50 ? `</div>${dieBarke.banner()}<div class="path">` : "";
    jahr = j;
    return kopf + `<button class="stop ${offen ? "" : "locked"} ${done(nr) ? "done" : ""}" ${offen ? `data-l="${nr}"` : "disabled"}>
      <span class="num">${nr}</span><span><b>${esc(S.lang === "de" ? de : en)}</b><small>${t("lektion")} ${nr}${offen ? "" : " · " + t("bald")}</small></span></button>` + bossStop(nr) + grab + laby + tempel + barke;
  }).join("")}</div>${unterwelt()}`;
  app.querySelectorAll("[data-l]").forEach(b => b.onclick = () => geh("lektion-" + b.dataset.l));
  app.querySelectorAll("[data-boss]").forEach(b => b.onclick = () => geh("boss-" + b.dataset.boss));
  app.querySelectorAll("[data-arbeit]").forEach(b => b.onclick = () => geh("arbeit-" + b.dataset.arbeit));
  $("#meinav").onclick = () => geh("laden");
  $("#grabtor").onclick = () => geh("grab");
  $("#labtor").onclick = () => geh("labyrinth");
  $("#tempeltor").onclick = () => geh("tempel");
  $("#barketor").onclick = () => geh("barke");
  hud(); scrollTo(0, 0);
}

const SPIELE = ["g1", "g2", "g3", "g4", "g5", "g6"];
const KARTEN_SPIELE = ["g1", "g2", "g3", "g4"];
// Deklination ab Lektion 3 (Akkusativ), Konjugation ab Lektion 5 (alle Personen)
const SPIEL_AB = { g5: 3, g6: 5 };
const spieleVon = nr => SPIELE.filter(g => nr >= (SPIEL_AB[g] || 1));
// von sanft (erste Bosse) bis wild (letzte Bosse)
// Bossfarben: eine Reise vom Morgenhimmel über Meer und Feuer bis in die Unterwelt (alle dunkel genug für weiße Schrift)
const BOSSFARBE = [["#1f7a86", "#3aa39a"], ["#1d6a96", "#3b93c4"], ["#2f55a0", "#5b78cc"], ["#4a3f9e", "#7a62c8"], ["#6a3192", "#a052b0"], ["#8e2f74", "#c74e86"], ["#a83a3a", "#da6b3e"], ["#b8521a", "#e3922a"], ["#8f2216", "#c9401c"], ["#5e1418", "#a3201e"], ["#3a0f2c", "#7d1838"], ["#140818", "#4a1036"], ["#05050a", "#3d2a6e"]];
// Ende der Karte: die Unterwelt des Pluto (Hades) mit Styx, Charons Boot, Kerberos-Tor und aufsteigenden Seelen
function unterwelt() {
  const seelen = Array.from({ length: 9 }, (_, i) => `<i class="seele" style="left:${8 + i * 10.5}%;--d:${(i * 0.9) % 5}s;--t:${5 + (i % 3)}s"></i>`).join("");
  return `<section class="unterwelt"><svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="uwh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1f3d"/><stop offset=".6" stop-color="#120c1c"/><stop offset="1" stop-color="#050307"/></linearGradient>
  <linearGradient id="styx" x1="0" x2="1"><stop offset="0" stop-color="#0d3b36"/><stop offset=".5" stop-color="#1f7a5e"/><stop offset="1" stop-color="#0d3b36"/></linearGradient>
  <radialGradient id="feuer"><stop offset="0" stop-color="#ffcf6a"/><stop offset=".4" stop-color="#e0561c"/><stop offset="1" stop-color="#e0561c" stop-opacity="0"/></radialGradient></defs>
  <rect width="1200" height="420" fill="url(#uwh)"/>
  <path d="M0 120 L80 60 L150 110 L230 40 L320 100 L400 50 L480 105 L560 30 L640 95 L720 45 L800 100 L880 55 L960 110 L1040 50 L1120 100 L1200 70 L1200 0 L0 0Z" fill="#0b0712"/>
  <g class="tor" fill="#1d1428" stroke="#5b3f7a" stroke-width="2"><rect x="760" y="150" width="34" height="170"/><rect x="900" y="150" width="34" height="170"/><path d="M740 150 L955 150 L955 132 Q847 70 740 132Z"/><rect x="794" y="200" width="106" height="120" fill="#07040b"/></g>
  <circle cx="847" cy="260" r="70" fill="url(#feuer)" class="glut"/>
  <g fill="#07040b"><path d="M610 300 q10-40 30-44 q8-14 18-4 q12-12 20 2 q16 2 20 20 q10 6 6 26 Z"/><circle cx="628" cy="252" r="12"/><circle cx="652" cy="242" r="13"/><circle cx="678" cy="252" r="12"/></g>
  <g fill="#ff3a1a" class="augen"><circle cx="624" cy="250" r="2.2"/><circle cx="631" cy="250" r="2.2"/><circle cx="648" cy="240" r="2.2"/><circle cx="656" cy="240" r="2.2"/><circle cx="674" cy="250" r="2.2"/><circle cx="681" cy="250" r="2.2"/></g>
  <path d="M0 330 Q300 300 600 330 T1200 330 V420 H0Z" fill="url(#styx)" class="fluss"/>
  <path d="M0 352 Q300 336 600 352 T1200 352" stroke="#5fe0b0" stroke-opacity=".35" stroke-width="2" fill="none"/>
  <g class="boot"><path d="M210 330 L380 330 L350 352 L240 352 Z" fill="#1a1010" stroke="#4a3020"/><path d="M300 330 L300 268" stroke="#3a2a20" stroke-width="4"/><path d="M285 330 l-6 -62 q15 -10 30 0 l-6 62Z" fill="#0b0808"/><circle cx="294" cy="262" r="9" fill="#0b0808"/><path d="M318 300 L388 250" stroke="#3a2a20" stroke-width="3"/><circle cx="392" cy="246" r="7" fill="#ffd36a" class="laterne"/></g>
  <g fill="#cfc6e8" opacity=".55"><path d="M90 330 l4 -26 l4 26Z"/><circle cx="94" cy="302" r="4"/><path d="M1080 330 l4 -24 l4 24Z"/><circle cx="1084" cy="304" r="4"/><path d="M1120 330 l4 -28 l4 28Z"/><circle cx="1124" cy="300" r="4"/></g>
  </svg>${seelen}<div class="cap"><h2>${t("uwTitel")}</h2><p class="latein">„Facilis descensus Averno“ <small>– Vergil</small></p><p>${t("uwText")}</p></div></section>`;
}
function bossStop(nr) {
  const B = (KURS.bosse || []).find(b => b.bis === nr); if (!B) return "";
  const offen = !!lek(B.bis), besiegt = (S.bosse || {})[B.nr];
  const [c1, c2] = BOSSFARBE[(B.nr - 1) % BOSSFARBE.length];
  return `<button class="stop boss ${offen ? "" : "locked"} ${besiegt ? "done" : ""}" style="background:linear-gradient(100deg,${c1},${c2})" ${offen ? `data-boss="${B.nr}"` : "disabled"}><span class="mon">${monsterSvg(B)}</span><span class="num">⚔</span><span><b>${t("bosskampf")}: ${esc(B[S.lang])}</b><small>${t("bossd")} ${B.von}–${B.bis}${besiegt ? " · " + t("besiegt") : ""}</small></span></button>${arbeitStop(B, offen)}`;
}
function arbeitStop(B, offen) {
  if (!window.Lateinspiel.arbeiten[B.nr]) return "";
  const best = (S.arbeiten || {})[B.nr];
  return `<button class="stop arbeit ${offen ? "" : "locked"}" ${offen ? `data-arbeit="${B.nr}"` : "disabled"}><span class="num">📝</span><span><b>${t("probe")}</b><small>${t("lektion")} ${B.von}–${B.bis}${best ? " · " + t("besteNote") + " " + note(best).n : ""}</small></span></button>`;
}
function lektion(nr) {
  const L = lek(nr); if (!L) return karte();
  bg(nr);
  const st = stat(nr) || {};
  app.innerHTML = `<section class="scene">${szene(st.szene, st.himmel, L.ort[S.lang]).replace(/xMidYMax/, "xMidYMid")}<div class="cap"><h1>${t("lektion")} ${nr}: ${esc(L.titel[S.lang])}</h1><p>${esc(L.ort[S.lang])}</p></div></section><div style="height:22px"></div>
  <div class="gram"><b>${t("grammatik")}:</b> ${L.grammatik[S.lang]}</div>
  ${L.geschichte ? `<button class="story" id="story"><span><h3>${t("gesch")}: ${esc(L.geschichte.titel[S.lang])}</h3><p>${t("geschd")}</p></span><span class="stars">${S.gelesen?.includes(nr) ? "★" : "☆"}</span></button>` : ""}
  <div class="games">${spieleVon(nr).map(g => `<button class="game" data-g="${g}"><h3>${t(g)}</h3><p>${t(g + "d")}</p><span class="stars">${sternText(sterneVon(nr, g))}</span></button>`).join("")}</div>
  <section class="vocab"><h3>${t("vokabeln")} · ${L.vokabeln.filter(v => vokGelernt(nr, v)).length}/${L.vokabeln.length} ✓</h3><p class="note">${t("vokhinweis")} ${t("vokstand")}</p>
  <div class="scroll"><table>${L.vokabeln.map(v => `<tr${vokGelernt(nr, v) ? ' class="gelernt"' : ""}><td>${esc(v.la)}${v.pl ? ", Pl. " + esc(v.pl) : ""}</td><td>${esc(v[S.lang])}</td></tr>`).join("")}</table></div></section>`;
  app.querySelectorAll("[data-g]").forEach(b => b.onclick = () => geh(`spiel-${nr}-${b.dataset.g}`));
  if (L.geschichte) $("#story").onclick = () => geh("geschichte-" + nr);
  hud(); scrollTo(0, 0);
}

// Fragen bauen: {ask, big, opts:[...], ok:index}
function frage(ask, big, richtig, falsche) {
  const opts = mix([richtig, ...[...new Set(falsche)].filter(x => x && x !== richtig).slice(0, 3)]);
  return { ask, big, opts, ok: opts.indexOf(richtig) };
}
// Vokabel-Lernstand: S.vok["nr|la"] = { r: richtig, f: falsch }. Neue und falsch beantwortete Wörter kommen zuerst dran.
const vokKey = (nr, v) => nr + "|" + v.la;
const vokGelernt = (nr, v) => ((S.vok || {})[vokKey(nr, v)] || {}).r > 0;
function vokWahl(nr, V, n) {
  const st = v => (S.vok || {})[vokKey(nr, v)] || { r: 0, f: 0 };
  const W = mix(V), schwach = W.filter(v => st(v).f > st(v).r).sort((a, b) => (st(a).r - st(a).f) - (st(b).r - st(b).f));
  const neu = W.filter(v => !st(v).r && !st(v).f), rest = W.filter(v => !schwach.includes(v) && !neu.includes(v)).sort((a, b) => st(a).r - st(b).r);
  return [...new Set([...schwach.slice(0, 4), ...neu, ...schwach, ...rest])].slice(0, n);
}
// Deklination (g5) und Konjugation (g6): Form bestimmen oder Form bilden. Wörter der Lektion zuerst, sonst frühere.
const KASUSNAME = { de: { nom: "Nom.", gen: "Gen.", dat: "Dat.", akk: "Akk.", abl: "Abl.", sg: "Sg.", pl: "Pl." }, en: { nom: "nom.", gen: "gen.", dat: "dat.", akk: "acc.", abl: "abl.", sg: "sg.", pl: "pl." } };
const TEMPUSNAME = { de: { praes: "Präsens", impf: "Imperfekt", perf: "Perfekt", plqpf: "Plusquamperfekt", fut: "Futur" }, en: { praes: "present", impf: "imperfect", perf: "perfect", plqpf: "pluperfect", fut: "future" } };
const PERSNAME = { de: ["1. Pers. Sg.", "2. Pers. Sg.", "3. Pers. Sg.", "1. Pers. Pl.", "2. Pers. Pl.", "3. Pers. Pl."], en: ["1st sg.", "2nd sg.", "3rd sg.", "1st pl.", "2nd pl.", "3rd pl."] };
function formenFragen(L, g) {
  const nr = L.nr, lg = S.lang, F = window.Formen;
  const kas = F.kasusAb(nr), mehrTempora = nr >= F.TEMPUS_AB.perf;
  const name = k => { const [a, b] = k.split("."); return g === "g5" ? KASUSNAME[lg][a] + " " + KASUSNAME[lg][b] : PERSNAME[lg][+b] + (mehrTempora ? " " + TEMPUSNAME[lg][a] : ""); };
  const para = v => { if (g === "g6") return F.verb(v, nr); const p = F.nomen(v); if (!p) return null; const o = {}; for (const k in p) { const [c, n] = k.split("."); if (kas.includes(c) && (n === "sg" || nr >= 2)) o[k] = p[k]; } return o; };
  const lek = Object.values(LEK).filter(l => l.nr <= nr).sort((a, b) => b.nr - a.nr);
  const woerter = []; lek.forEach(l => l.vokabeln.forEach(v => { if (woerter.length < 40 && (l.nr === nr || woerter.length < 14) && para(v)) woerter.push(v); }));
  const qs = [];
  for (const v of [...mix(woerter), ...mix(woerter)]) {
    const P = para(v), grund = g === "g5" ? v.la.replace(/\s*\+.*$/, "").replace(/\s*\((.*?)\)/, ", $1") : v.la.split(/\s*\(/)[0];
    const gruppen = {}; for (const k in P) (gruppen[P[k]] = gruppen[P[k]] || []).push(k);
    const formen = Object.keys(gruppen);
    if (formen.length < 4) continue;
    if (Math.random() < .5) { // bestimmen
      const f = mix(formen)[0], ok = gruppen[f].map(name).join(" / ");
      qs.push(frage(t("bestimme") + " (" + grund + ")", f, ok, mix(formen.filter(x => x !== f)).map(x => gruppen[x].map(name).join(" / "))));
    } else { // bilden
      const k = mix(Object.keys(P))[0];
      qs.push(frage(t("bilde") + " " + name(k), grund, P[k], mix(formen.filter(x => x !== P[k]))));
    }
    if (qs.length >= 10) break;
  }
  return qs;
}
function fragen(L, g) {
  const V = L.vokabeln, lg = S.lang, mitKey = (v, q) => Object.assign(q, { vk: vokKey(L.nr, v) });
  const andere = (v, f) => mix(V.filter(w => w !== v && w[lg] !== v[lg])).sort((a, b) => (b.art === v.art) - (a.art === v.art)).map(f);
  if (g === "g1") return mix(vokWahl(L.nr, V, 10)).map(v => mitKey(v, frage(t("was"), v.la, v[lg], andere(v, w => w[lg]))));
  if (g === "g2") return mix(vokWahl(L.nr, V, 10)).map(v => mitKey(v, frage(t("wie"), v[lg], v.la, andere(v, w => w.la))));
  if (g === "g5" || g === "g6") return formenFragen(L, g);
  if (g === "g4") return mix(L.saetze).map(s => frage(t("uebers"), s.la, s[lg][0], s[lg].slice(1)));
  // g3 Formen
  const qs = [];
  const mitPl = L.plural !== false;
  V.filter(v => v.art === "v" && v.pr).forEach(v => {
    const [sg, pl] = v.pr, inf = v.la.split(" ")[0], plural = mitPl && Math.random() < .5, f = plural ? pl : sg;
    const fake = x => x.replace(/(a|e|i|u)(n?t)$/, (m, vok, e) => (vok === "a" ? "e" : "a") + e);
    qs.push(frage(t("form") + " " + (plural ? t("sie") : t("er")), inf, f, [...(mitPl ? [plural ? sg : pl] : []), ...mix([fake(f), inf, f + "s", f.replace(/t$/, "o")])]));
    const bed = v[lg].split(",")[0].replace(/^to /, "");
    qs.push(frage(t("bed"), f, (plural ? t("sie") : t("er")) + ": " + bed,
      [...(mitPl ? [(plural ? t("er") : t("sie")) + ": " + bed] : []), ...andere(v, w => (plural ? t("sie") : t("er")) + ": " + w[lg].split(",")[0].replace(/^to /, "")).slice(0, 3)]));
  });
  V.filter(v => v.art === "n" && v.pl).forEach(v => {
    const stamm = v.la.replace(/(us|a)$/, "");
    const end = v.la.endsWith("or") ? ["i", "ae", "us", "a"] : ["i", "ae", "es", "us", "a"];
    const falsch = mix(end.map(e => (v.la.endsWith("or") ? v.la : stamm) + e).filter(x => x !== v.pl && x !== v.la));
    if (Math.random() < .6 || V.filter(w => w.art === "n" && w.pl).length < 4) qs.push(frage(t("plural"), v.la, v.pl, falsch));
    else qs.push(frage(t("sing"), v.pl, v.la, mix(V.filter(w => w.art === "n" && w !== v && w.pl).map(w => w.la))));
  });
  (L.formen || []).forEach(f => qs.push(frage(f.frage[lg], f.la, f.ok, mix(f.falsch))));
  return pick(qs, 10);
}

function quiz(nr, g) {
  const L = lek(nr); if (!L) return karte();
  const Q = fragen(L, g); bg(nr);
  let i = 0, richtig = 0, serie = 0, punkte = 0;
  const zeig = () => {
    const q = Q[i];
    app.innerHTML = `<div class="quiz"><div class="bar"><i style="width:${i / Q.length * 100}%"></i></div>
    <div class="meta"><button class="exit" id="exit">✕ ${t("beenden")}</button><span>${t(g)}</span><span>${t("frage")} ${i + 1} ${t("von")} ${Q.length}</span></div>
    <div class="q"><p class="ask">${esc(q.ask)}</p><p class="big">${esc(q.big)}</p>
    <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>
    <p class="fb" id="fb" aria-live="polite"></p></div></div>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => antwort(+b.dataset.k));
    $("#exit").onclick = () => geh("lektion-" + nr);
    scrollTo(0, 0);
  };
  const antwort = k => {
    const q = Q[i], bs = app.querySelectorAll(".opt");
    bs.forEach(b => b.disabled = true);
    bs[q.ok].classList.add("right");
    const fb = $("#fb");
    if (S.toene !== false) Musik.effekt(k === q.ok);
    if (q.vk) { S.vok = S.vok || {}; const w = S.vok[q.vk] = S.vok[q.vk] || { r: 0, f: 0 }; k === q.ok ? w.r++ : w.f++; }
    if (k === q.ok) { richtig++; serie++; const p = 10 + Math.min(serie - 1, 5) * 2; punkte += p;
      fb.textContent = mix(t("richtig"))[0] + "  +" + p; fb.style.color = "var(--ok)"; }
    else { serie = 0; bs[k].classList.add("wrong"); fb.textContent = t("falsch") + " " + q.opts[q.ok]; fb.style.color = "var(--red)"; }
    const n = document.createElement("button"); n.className = "next"; n.textContent = t("weiter");
    n.onclick = () => { i++; i < Q.length ? zeig() : ende(); };
    fb.after(n); n.focus();
  };
  const ende = () => {
    const quote = richtig / Q.length, st = quote >= .9 ? 3 : quote >= .7 ? 2 : quote >= .5 ? 1 : 0;
    const k = nr + "-" + g; S.sterne[k] = Math.max(S.sterne[k] || 0, st); S.xp += punkte;
    let neu = false;
    if (!S.karten.includes(nr) && KARTEN_SPIELE.every(x => sterneVon(nr, x) > 0)) { S.karten.push(nr); neu = true; }
    save(); hud();
    app.innerHTML = `<div class="result"><h2>${t("fertig")}</h2><p class="stars pop">${sternText(st)}</p>
    <p>${richtig} / ${Q.length} · +${punkte} ${t("punkte")}</p>
    ${neu ? `<h3 class="pop">${t("neueKarte")} ${esc(L.gott.name)}</h3>` : ""}
    <div class="row"><button class="next" id="again">${t("nochmal")}</button><button class="next ghost" id="back">${t("zurueck")}</button>
    ${neu ? `<button class="next ghost" id="show">${t("karten")}</button>` : ""}</div></div>`;
    $("#again").onclick = () => quiz(nr, g); $("#back").onclick = () => geh("lektion-" + nr);
    if (neu) $("#show").onclick = () => geh("karten");
  };
  zeig();
}

function sammlung() {
  app.innerHTML = `<div class="lesson-head"><h2>${t("sammlung")}</h2><p>${t("sammlungd")}</p></div>
  <div class="deck">${STAT.map(({ nr }) => {
    const L = lek(nr);
    if (L && S.karten.includes(nr)) return `<div class="gcard">${BILDER[L.gott.bild] || medaille(L.gott.name)}<h3>${esc(L.gott.name)}</h3><p>${esc(L.gott[S.lang])}</p><small>${t("lektion")} ${nr}</small></div>`;
    return `<div class="gcard locked"><h3>?</h3><p>${t("gesperrt")}</p><small>${t("lektion")} ${nr}</small></div>`;
  }).join("")}</div><div class="row"><button class="next" id="tomap">${t("karte")}</button></div>
  <details class="backup"><summary>${t("sichern")}</summary><p class="note">${t("sichernd")}</p>
  <textarea id="code" rows="3" readonly>${esc(btoa(unescape(encodeURIComponent(JSON.stringify(S)))))}</textarea>
  <div class="row"><button class="next ghost" id="copy">${t("kopieren")}</button></div>
  <textarea id="imp" rows="3" placeholder="${t("einfuegen")}"></textarea>
  <div class="row"><button class="next ghost" id="load">${t("laden")}</button></div></details>`;
  $("#tomap").onclick = () => geh("");
  $("#copy").onclick = () => { const c = $("#code"); c.select(); navigator.clipboard?.writeText(c.value).catch(() => {}); };
  $("#load").onclick = () => { try { const d = JSON.parse(decodeURIComponent(escape(atob($("#imp").value.trim())))); if (d && d.sterne) { S = Object.assign({ lang: "de", xp: 0, sterne: {}, karten: [] }, d); save(); sammlung(); } } catch (e) { $("#imp").value = "?"; } }; bg(0); hud(); scrollTo(0, 0);
}

// Ansichten über den Hash: #lektion-3, #spiel-3-g2, #karten. Zurück-Taste im Browser funktioniert.
// Wörterbuch aus allen Lektionen bis nr (Grundform, Plural, Verbformen) + glossar der Geschichte
function woerterbuch(nr) {
  const W = {}, rein = x => x.toLowerCase().replace(/\(.*?\)|[?!.,;:„“‚‘"…–]/g, "").trim();
  Object.values(LEK).filter(L => L.nr <= nr).forEach(L => L.vokabeln.forEach(v => {
    const keys = [...(v.la.match(/\((.*?)\)/)?.[1] || "").split(/[\/,\s]+/), ...rein(v.la).split(/[\/,\s]+/), v.pl, ...(v.pr || [])].filter(Boolean).map(rein);
    const adj = v.la.match(/^(\w+?)(us|er), (-a|\w+a), (-um|\w+um)/);
    if (adj) { const st = adj[2] === "er" && !adj[3].startsWith("-") ? adj[3].slice(0, -1) : adj[1] + (adj[2] === "er" ? "er" : ""); ["us", "a", "um", "i", "ae", "o", "os", "as", "am", "is", "orum", "arum", "e"].forEach(e => keys.push(st + e)); }
    keys.forEach(k => k && !W[k] && (W[k] = v));
  }));
  return { W, rein };
}
function geschichte(nr) {
  const L = lek(nr); if (!L || !L.geschichte) return karte();
  leser(L.geschichte, nr, t("gesch"), () => geh("lektion-" + nr), t("gelesen"), () => { S.gelesen = S.gelesen || []; if (!S.gelesen.includes(nr)) { S.gelesen.push(nr); S.xp += 20; save(); } geh("lektion-" + nr); });
}
// ===== Vorlesen: Browser-Sprachausgabe. Latein klingt mit einer italienischen Stimme am natürlichsten;
// die Schreibung wird an die Schulaussprache angepasst (c und g immer hart, ae/oe wie ä/ö → e).
const Stimme = {
  ok: "speechSynthesis" in window,
  wahl() { const v = speechSynthesis.getVoices(); return v.find(x => /^it/i.test(x.lang)) || v.find(x => /^es/i.test(x.lang)) || v.find(x => /^de/i.test(x.lang)) || null; },
  latein(txt) {
    return txt.replace(/[„“‚‘"]/g, "").toLowerCase()
      .replace(/ae|oe/g, "e").replace(/y/g, "i")
      .replace(/c(?=[ei])/g, "ch").replace(/g(?=[ei])/g, "gh");
  },
  sprich(txt, fertig) {
    if (!this.ok) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(this.latein(txt)), v = this.wahl();
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "it-IT";
    u.rate = 0.8; u.onend = () => fertig && fertig(); u.onerror = () => fertig && fertig(false);
    speechSynthesis.speak(u);
  },
  stop() { if (this.ok) speechSynthesis.cancel(); }
};
if (Stimme.ok) speechSynthesis.getVoices();
window.addEventListener("hashchange", () => Stimme.stop());
// Lesansicht mit antippbaren Wörtern (für Lektionsgeschichten und Schriftrollen)
function leser(G, nr, art, zurueck, fertigText, fertig) {
  const { W, rein } = woerterbuch(nr), gl = Object.assign({}, KURS.glossar, G.glossar);
  bg(nr);
  const finde = w => {
    let k = rein(w); if (!k) return null;
    if (!gl[k] && !W[k] && k.endsWith("que") && k.length > 5) k = k.slice(0, -3);
    if (gl[k]) return { la: k, de: gl[k].de, en: gl[k].en };
    if (W[k]) return W[k];
    let best = null, bl = 0;
    for (const x in W) { let i = 0; while (i < x.length && x[i] === k[i]) i++; if ((i >= 4 || (i >= 3 && x.length <= 4 && k.length - i <= 2)) && i > bl && x.length - i <= 4 && k.length - i <= 5) { best = W[x]; bl = i; } }
    return best;
  };
  app.innerHTML = `<div class="quiz"><div class="meta"><button class="exit" id="exit">✕ ${t("beenden")}</button><span>${art}</span></div>
  <article class="q story-text"><h2>${esc(G.titel[S.lang])}</h2><p class="ask">${esc(G.einleitung[S.lang])}</p>
  ${G.saetze.map((z, i) => `<p class="satz">${z.la.split(/\s+/).map(w => `<button class="wort">${esc(w)}</button>`).join(" ")}
   ${Stimme.ok ? `<button class="sp" data-i="${i}" aria-label="${t("vorlesen")}">🔊</button>` : ""}<button class="tr" data-i="${i}" aria-label="${t("uebersetzung")}">⇄</button><span class="trans" hidden>${esc(z[S.lang])}</span></p>`).join("")}
  ${Stimme.ok ? `<div class="row"><button class="next ghost" id="alle">▶ ${t("allesvorlesen")}</button></div>` : ""}
  <div class="pop-wort" id="pw" aria-live="polite">${t("geschd")}</div>
  <div class="row"><button class="next" id="done">${fertigText}</button></div></article></div>`;
  app.querySelectorAll(".wort").forEach(b => b.onclick = () => {
    app.querySelectorAll(".wort.on").forEach(x => x.classList.remove("on")); b.classList.add("on");
    const v = finde(b.textContent);
    if (Stimme.ok && S.wortton !== false) Stimme.sprich(b.textContent);
    $("#pw").innerHTML = v ? `<b>${esc(v.la)}</b>${v.pl ? ", Pl. " + esc(v.pl) : ""}: ${esc(v[S.lang])}` : `<b>${esc(rein(b.textContent))}</b> ${t("unbekannt")}`;
  });
  app.querySelectorAll(".tr").forEach(b => b.onclick = () => { const s = b.nextElementSibling; s.hidden = !s.hidden; });
  if (Stimme.ok) {
    const saetze = app.querySelectorAll(".satz"), markiere = i => saetze.forEach((p, k) => p.classList.toggle("liest", k === i));
    let laeuft = false;
    const ende = () => { laeuft = false; markiere(-1); $("#alle").textContent = "▶ " + t("allesvorlesen"); };
    app.querySelectorAll(".sp").forEach(b => b.onclick = () => { laeuft = false; $("#alle").textContent = "▶ " + t("allesvorlesen"); const i = +b.dataset.i; markiere(i); Stimme.sprich(G.saetze[i].la, () => markiere(-1)); });
    $("#alle").onclick = () => {
      if (laeuft) { Stimme.stop(); return ende(); }
      laeuft = true; $("#alle").textContent = "■ " + t("stopp");
      const weiter = i => { if (!laeuft || i >= G.saetze.length) return ende(); markiere(i); saetze[i].scrollIntoView({ block: "center", behavior: "smooth" }); Stimme.sprich(G.saetze[i].la, ok => ok === false ? ende() : setTimeout(() => weiter(i + 1), 350)); };
      weiter(0);
    };
  }
  $("#exit").onclick = zurueck;
  $("#done").onclick = fertig;
  hud(); scrollTo(0, 0);
}

// ===== Bibliothek: Zusatzgeschichten als Schriftrollen =====
const ROLLEN = window.Lateinspiel.rollen, rollenListe = () => Object.values(ROLLEN).sort((a, b) => a.nr - b.nr);
const rolleDone = nr => (S.rollen || {})[nr] !== undefined;
// Der Reihe nach: Die erste Rolle ist offen, jede geschaffte öffnet die nächste.
// Rollen zu geschafften Lektionen (alte Regel) und schon gelesene bleiben offen.
const rolleFrei = nr => { const L = rollenListe(), i = L.findIndex(r => r.nr === nr); return i === 0 || (i > 0 && rolleDone(L[i - 1].nr)) || rolleDone(nr) || S.karten.includes(nr); };
function bibliothek() {
  bg(0); let jahr = 0;
  app.innerHTML = `<div class="lesson-head"><h2>📜 ${t("bib")}</h2><p>${t("bibd")}</p></div>
  ${rollenListe().map(r => {
    const j = (stat(r.nr) || {}).jahr, kopf = j !== jahr ? `${jahr ? "</div>" : ""}<h3 class="jahr">${esc(KURS.jahre[j]?.[S.lang] || j)} · ${rollenListe().filter(x => (stat(x.nr) || {}).jahr === j && rolleDone(x.nr)).length}/${rollenListe().filter(x => (stat(x.nr) || {}).jahr === j).length}</h3><div class="regal-rollen">` : "";
    jahr = j; const frei = rolleFrei(r.nr), done = rolleDone(r.nr);
    return kopf + `<button class="rolle-btn ${frei ? "" : "locked"} ${done ? "done" : ""}" ${frei ? `data-r="${r.nr}"` : "disabled"}>
      <span class="rolle-ic">${frei ? "📜" : "🔒"}</span><b>${esc(r.titel[S.lang])}</b>
      <small>${t("lektion")} ${r.nr} · ${frei ? (done ? "★".repeat(S.rollen[r.nr]) + "☆".repeat(3 - S.rollen[r.nr]) : t("lesen")) : t("rollezu")}</small></button>`;
  }).join("")}${jahr ? "</div>" : ""}<div class="row"><button class="next" id="tomap">${t("karte")}</button></div>`;
  app.querySelectorAll("[data-r]").forEach(b => b.onclick = () => geh("rolle-" + b.dataset.r));
  $("#tomap").onclick = () => geh(""); hud(); scrollTo(0, 0);
}
function rolle(nr) {
  const R = ROLLEN[nr]; if (!R || !rolleFrei(nr)) return bibliothek();
  leser(R, nr, "📜 " + t("rolle"), () => geh("bibliothek"), t("zufragen"), () => rollenFragen(nr));
}
function rollenFragen(nr) {
  const R = ROLLEN[nr], F = R.fragen.map(f => { const o = f; const opts = mix(o.a[S.lang].map((x, k) => ({ x, k }))); return { ask: o[S.lang], opts: opts.map(y => y.x), ok: opts.findIndex(y => y.k === 0) }; });
  let i = 0, richtig = 0;
  const zeig = () => {
    const q = F[i];
    app.innerHTML = `<div class="quiz"><div class="meta"><button class="exit" id="exit">✕ ${t("beenden")}</button><span>📜 ${esc(R.titel[S.lang])} · ${t("rollefrage")} ${i + 1}/${F.length}</span></div>
    <div class="q"><p class="big" style="font-size:1.2rem">${esc(q.ask)}</p>
    <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div><p class="fb" id="fb" aria-live="polite"></p></div></div>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const k = +b.dataset.k, bs = app.querySelectorAll(".opt"), fb = $("#fb");
      bs.forEach(x => x.disabled = true); bs[q.ok].classList.add("right");
      if (S.toene !== false) Musik.effekt(k === q.ok);
      if (k === q.ok) { richtig++; fb.textContent = mix(t("treffer"))[0]; fb.style.color = "var(--ok)"; }
      else { bs[k].classList.add("wrong"); fb.textContent = t("falsch") + " " + q.opts[q.ok]; fb.style.color = "var(--red)"; }
      const n = document.createElement("button"); n.className = "next"; n.textContent = t("weiter");
      n.onclick = () => { i++; i < F.length ? zeig() : ende(); }; fb.after(n); n.focus();
    });
    $("#exit").onclick = () => geh("bibliothek"); scrollTo(0, 0);
  };
  const ende = () => {
    const erst = !rolleDone(nr); let plus = richtig * 10 + (erst ? 20 : 0), extra = "";
    S.rollen = Object.assign({}, S.rollen, { [nr]: Math.max(richtig, (S.rollen || {})[nr] || 0) });
    const j = (stat(nr) || {}).jahr; S.rollenJahr = S.rollenJahr || [];
    if (!S.rollenJahr.includes(j) && rollenListe().filter(x => (stat(x.nr) || {}).jahr === j).every(x => rolleDone(x.nr))) { S.rollenJahr.push(j); plus += 100; extra = `<p><b>${esc(t("jahrbonus").replace("%", KURS.jahre[j]?.[S.lang] || j))}</b></p>`; }
    S.xp += plus; save(); hud();
    app.innerHTML = `<div class="result"><h2>📜 ${t("rollefertig")}</h2><p class="stars">${"★".repeat(richtig)}${"☆".repeat(F.length - richtig)}</p><p>🪙 +${plus}</p>${extra}
    <div class="row"><button class="next" id="again">${t("nochmal")}</button><button class="next ghost" id="back">${t("bib")}</button></div></div>`;
    $("#again").onclick = () => rollenFragen(nr); $("#back").onclick = () => geh("bibliothek");
  };
  zeig();
}

// ===== Münzen, Avatar & Laden =====
const muenzen = () => S.xp - (S.ausgegeben || 0);
const HAUT = ["#f6d7bf", "#e8b98f", "#c68c5f", "#8d5a3b"], HAAR = ["#3b2416", "#7a4a26", "#d9a441", "#1d1d1d", "#a33b22"];
const LADEN = {
  kleid: [
    { id: "tunica", g: "w", de: "Einfache Tunika", en: "Simple tunic", p: 0, f: "#e8dcc4" },
    { id: "stolarosa", g: "w", de: "Rosa Stola", en: "Pink stola", p: 200, f: "#e7a1b0", rand: "#e9b949" },
    { id: "stolablau", g: "w", de: "Blaue Stola", en: "Blue stola", p: 300, f: "#6f9fd8", rand: "#fff" },
    { id: "chiton", g: "w", de: "Griechischer Chiton", en: "Greek chiton", p: 400, f: "#f4f1ea", rand: "#2f5f9e", maeander: 1 },
    { id: "peplos", g: "w", de: "Safran-Peplos", en: "Saffron peplos", p: 500, f: "#e9a83a", rand: "#b8332a" },
    { id: "kalasiris", g: "w", de: "Ägyptisches Leinenkleid", en: "Egyptian linen dress", p: 600, f: "#fbf7ec", falten: 1, rand: "#3aa3a0" },
    { id: "toga", de: "Toga praetexta", en: "Toga praetexta", p: 800, f: "#f7f5ef", toga: 1 },
    { id: "purpur", g: "w", de: "Kaiserliches Purpurkleid", en: "Imperial purple gown", p: 1500, f: "#6b2d6b", rand: "#e9b949" },
    { id: "tunicakurz", g: "m", de: "Kurze Tunika", en: "Short tunic", p: 0, f: "#e8dcc4", kurz: 1 },
    { id: "chitonkurz", g: "m", de: "Kurzer Chiton", en: "Short chiton", p: 300, f: "#6f9fd8", kurz: 1, rand: "#fff" },
    { id: "schendyt", g: "m", de: "Ägyptischer Schurz", en: "Egyptian kilt", p: 450, f: "#fbf7ec", kurz: 1, brust: 1, falten: 1 },
    { id: "legionaer", g: "m", de: "Legionärs-Tunika", en: "Legionary tunic", p: 600, f: "#b8332a", kurz: 1, guertel: 1 },
    { id: "togavirilis", g: "m", de: "Toga virilis", en: "Toga virilis", p: 700, f: "#f7f5ef", toga: 1, streifen: "#d8d2c2" },
    { id: "togapicta", g: "m", de: "Triumph-Toga", en: "Triumphal toga", p: 1500, f: "#6b2d6b", toga: 1, streifen: "#e9b949" }
  ],
  umhang: [
    { id: "", de: "Kein Umhang", en: "No cloak", p: 0 },
    { id: "pallagruen", g: "w", de: "Grüne Palla", en: "Green palla", p: 250, f: "#5c9e7a" },
    { id: "himation", de: "Blaues Himation", en: "Blue himation", p: 350, f: "#3c6fb0" },
    { id: "pallapurpur", g: "w", de: "Purpur-Palla", en: "Purple palla", p: 700, f: "#8e3b8e" },
    { id: "chlamys", g: "m", de: "Griechische Chlamys", en: "Greek chlamys", p: 300, f: "#c8a05a" },
    { id: "paludamentum", g: "m", de: "Roter Feldherrnmantel", en: "Red general's cloak", p: 650, f: "#a8282c" }
  ],
  kopf: [
    { id: "", de: "Nichts", en: "Nothing", p: 0 },
    { id: "blumen", g: "w", de: "Blumenkranz", en: "Flower wreath", p: 150 },
    { id: "lorbeer", de: "Lorbeerkranz", en: "Laurel wreath", p: 300 },
    { id: "uraeus", g: "w", de: "Ägyptisches Stirnband", en: "Egyptian headband", p: 500 },
    { id: "diadem", g: "w", de: "Goldenes Diadem", en: "Golden diadem", p: 900 },
    { id: "helm", g: "w", de: "Helm der Minerva", en: "Minerva's helmet", p: 1200 },
    { id: "petasos", g: "m", de: "Flügelhut des Merkur", en: "Mercury's winged hat", p: 450 },
    { id: "galea", g: "m", de: "Legionärshelm", en: "Legionary helmet", p: 800 },
    { id: "nemes", g: "m", de: "Pharaonen-Kopftuch", en: "Pharaoh's headcloth", p: 1000 }
  ],
  schmuck: [
    { id: "", de: "Kein Schmuck", en: "No jewellery", p: 0 },
    { id: "perlen", g: "w", de: "Perlenkette", en: "Pearl necklace", p: 200 },
    { id: "reifen", g: "w", de: "Goldene Armreifen", en: "Golden bangles", p: 300 },
    { id: "usekh", de: "Ägyptischer Halskragen", en: "Egyptian collar", p: 700 },
    { id: "bulla", g: "m", de: "Goldene Bulla", en: "Golden bulla", p: 150 }
  ]
};
const AV0 = { g: "w", haut: 0, haar: 0, frisur: "dutt", kleid: "tunica", umhang: "", kopf: "", schmuck: "" };
const av = () => Object.assign({}, AV0, S.avatar);
const hat = id => !id || Object.values(LADEN).some(l => l.some(x => x.id === id && !x.p)) || (S.besitz || []).includes(id);
const ding = (k, id) => LADEN[k].find(x => x.id === id) || LADEN[k][0];
function avatarSvg(a = av(), klein) {
  const haut = HAUT[a.haut] || HAUT[0], haar = HAAR[a.haar] || HAAR[0], K = ding("kleid", a.kleid), U = ding("umhang", a.umhang);
  const h = K.kurz ? 212 : 272, stoff = K.brust ? haut : K.f;
  const kleid = K.kurz ? "M72 118 Q100 110 128 118 L142 212 Q100 220 58 212 Z" : "M72 118 Q100 110 128 118 L150 272 Q100 280 50 272 Z";
  let s = `<svg viewBox="0 0 200 285" class="avatar${klein ? " klein" : ""}" aria-hidden="true">`;
  if (a.frisur === "lang") s += `<path d="M62 70 Q60 30 100 28 Q140 30 138 70 L144 150 Q100 160 56 150 Z" fill="${haar}"/>`;
  s += `<ellipse cx="62" cy="185" rx="11" ry="52" fill="${haut}" transform="rotate(8 62 185)"/><ellipse cx="138" cy="185" rx="11" ry="52" fill="${haut}" transform="rotate(-8 138 185)"/>`;
  if (a.schmuck === "reifen") s += `<g fill="none" stroke="#e9b949" stroke-width="5"><path d="M50 205 q12 5 22 0"/><path d="M128 205 q12 5 22 0"/></g>`;
  if (K.kurz) s += `<rect x="74" y="200" width="18" height="66" rx="8" fill="${haut}"/><rect x="108" y="200" width="18" height="66" rx="8" fill="${haut}"/><path d="M70 262 h26 v8 h-26 Z M104 262 h26 v8 h-26 Z" fill="#7a4a26"/><path d="M78 248 l14 8 M78 256 l14 -8 M112 248 l14 8 M112 256 l14 -8" stroke="#7a4a26" stroke-width="2.5"/>`;
  s += `<rect x="90" y="96" width="20" height="24" fill="${haut}"/><path d="${kleid}" fill="${stoff}"/>`;
  s += `<path d="M72 118 L56 165 L74 168 L80 128 Z M128 118 L144 165 L126 168 L120 128 Z" fill="${stoff}"/>`;
  if (K.brust) s += `<path d="M62 168 Q100 160 138 168 L142 212 Q100 220 58 212 Z" fill="${K.f}"/><path d="M62 166 Q100 158 138 166 L138 174 Q100 166 62 174 Z" fill="#e9b949"/><path d="M100 172 L92 214 L108 214 Z" fill="#e9b949" opacity=".8"/>`;
  if (K.falten) s += `<g stroke="#d8cfb8" stroke-width="2">${[70, 85, 100, 115, 130].map(x => `<line x1="${100 + (x - 100) * .4}" y1="${K.brust ? 175 : 125}" x2="${x - (K.kurz ? (x - 100) * .15 : 0)}" y2="${h - 2}"/>`).join("")}</g>`;
  if (K.rand) s += `<path d="M${K.kurz ? 60 : 53} ${h - 17} Q100 ${h - 9} ${K.kurz ? 140 : 147} ${h - 17} L${K.kurz ? 142 : 149} ${h - 4} Q100 ${h + 4} ${K.kurz ? 58 : 51} ${h - 4} Z" fill="${K.rand}"/><path d="M84 116 Q100 130 116 116" fill="none" stroke="${K.rand}" stroke-width="5"/>`;
  if (K.maeander) s += `<path d="M55 261 ${Array.from({ length: 9 }, (_, i) => `h5 v-5 h5 v5`).join(" ")}" fill="none" stroke="#fff" stroke-width="2"/>`;
  if (K.guertel) s += `<path d="M64 168 Q100 160 136 168 L137 178 Q100 170 63 178 Z" fill="#5a3a1e"/>${[76, 88, 100, 112, 124].map(x => `<circle cx="${x}" cy="171" r="2.5" fill="#e9b949"/>`).join("")}<g stroke="#5a3a1e" stroke-width="4">${[92, 100, 108].map(x => `<line x1="${x}" y1="176" x2="${x}" y2="204"/>`).join("")}</g>`;
  if (K.toga) s += `<path d="M76 118 L92 118 L150 250 L138 262 Z" fill="${K.streifen || "#7b2d7b"}"/><path d="M50 268 Q100 278 150 268" stroke="${K.streifen || "#7b2d7b"}" stroke-width="6" fill="none"/>`;
  if (U.f) s += `<path d="M70 118 Q100 104 132 118 L150 230 Q138 236 128 226 L118 140 Q100 150 82 140 L64 200 Q58 204 52 198 Z" fill="${U.f}" opacity=".95"/>`;
  if (a.schmuck === "bulla") s += `<path d="M86 118 Q100 140 114 118" fill="none" stroke="#7a4a26" stroke-width="2"/><circle cx="100" cy="142" r="8" fill="#e9b949" stroke="#b8862a" stroke-width="2"/>`;
  if (a.schmuck === "perlen") s += `<g fill="#fffdf6" stroke="#cfc6b0">${[86, 92, 100, 108, 114].map((x, i) => `<circle cx="${x}" cy="${123 + (i === 2 ? 6 : i % 4 === 0 ? 0 : 4)}" r="3.5"/>`).join("")}</g>`;
  if (a.schmuck === "usekh") s += `<path d="M76 116 Q100 112 124 116 Q122 146 100 148 Q78 146 76 116 Z" fill="#e9b949"/><path d="M82 120 Q100 138 118 120" fill="none" stroke="#2f5f9e" stroke-width="4"/><path d="M80 126 Q100 148 120 126" fill="none" stroke="#3aa3a0" stroke-width="4"/>`;
  s += `<circle cx="100" cy="66" r="34" fill="${haut}"/>`;
  s += `<path d="M66 64 Q66 30 100 30 Q134 30 134 64 Q124 44 100 44 Q76 44 66 64 Z" fill="${haar}"/>`;
  if (a.frisur === "dutt") s += `<circle cx="100" cy="26" r="15" fill="${haar}"/>`;
  if (a.frisur === "locken") s += [[68, 56], [72, 42], [82, 33], [94, 29], [106, 29], [118, 33], [128, 42], [132, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${haar}"/>`).join("");
  s += `<circle cx="88" cy="68" r="4" fill="#2b2b2b"/><circle cx="112" cy="68" r="4" fill="#2b2b2b"/><circle cx="89.5" cy="66.5" r="1.3" fill="#fff"/><circle cx="113.5" cy="66.5" r="1.3" fill="#fff"/>
  <circle cx="81" cy="80" r="5" fill="#f2a0a0" opacity=".55"/><circle cx="119" cy="80" r="5" fill="#f2a0a0" opacity=".55"/><path d="M91 83 Q100 91 109 83" fill="none" stroke="#9a4a3a" stroke-width="2.5" stroke-linecap="round"/>`;
  if (a.kopf === "lorbeer" || a.kopf === "blumen") {
    const blatt = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.5" transform="rotate(${r} ${x} ${y})" fill="#4f8a3c"/>`;
    s += [[68, 52, -60], [74, 42, -40], [83, 35, -20], [117, 35, 20], [126, 42, 40], [132, 52, 60]].map(p => blatt(...p)).join("");
    if (a.kopf === "blumen") s += [[72, 46, "#f28db2"], [86, 36, "#fff"], [114, 36, "#f6d55c"], [128, 46, "#f28db2"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/><circle cx="${x}" cy="${y}" r="2" fill="#e9a83a"/>`).join("");
  }
  if (a.kopf === "diadem") s += `<path d="M72 48 Q100 30 128 48 L124 40 L114 42 L108 30 L100 38 L92 30 L86 42 L76 40 Z" fill="#e9b949" stroke="#b8862a"/><circle cx="100" cy="36" r="3.5" fill="#d64545"/>`;
  if (a.kopf === "uraeus") s += `<path d="M66 54 Q100 40 134 54" fill="none" stroke="#e9b949" stroke-width="6"/><path d="M100 46 q-6 -10 0 -16 q6 6 0 16" fill="#3aa3a0" stroke="#e9b949" stroke-width="2"/>`;
  if (a.kopf === "petasos") s += `<path d="M70 44 Q100 10 130 44 Z" fill="#8a6a3a"/><ellipse cx="100" cy="44" rx="50" ry="9" fill="#a07a44"/><g fill="#fff" stroke="#cfc6b0">${[[52, -1], [148, 1]].map(([x, d]) => `<path d="M${x} 40 q${-14 * d} -18 ${-24 * d} -12 q${8 * d} 2 ${10 * d} 6 q${-10 * d} -4 ${-16 * d} 2 q${10 * d} 0 ${12 * d} 6 Z" transform="translate(${4 * d} 0)"/>`).join("")}</g>`;
  if (a.kopf === "galea") s += `<path d="M64 62 Q64 24 100 24 Q136 24 136 62 L128 62 Q126 42 100 42 Q74 42 72 62 Z" fill="#b8a46a" stroke="#7a6a3a"/><path d="M64 60 L70 92 L80 90 L76 60 Z M136 60 L130 92 L120 90 L124 60 Z" fill="#b8a46a" stroke="#7a6a3a"/><path d="M66 62 Q100 56 134 62" stroke="#7a6a3a" stroke-width="4" fill="none"/><path d="M76 26 Q100 0 124 26 Q100 18 76 26 Z" fill="#c0282c"/>`;
  if (a.kopf === "nemes") s += `<path d="M64 66 Q62 26 100 26 Q138 26 136 66 L146 132 L126 132 L124 70 Q100 52 76 70 L74 132 L54 132 Z" fill="#e9b949"/><g stroke="#2f5f9e" stroke-width="4" fill="none">${[38, 50].map(y => `<path d="M72 ${y} H128"/>`).join("")}${[82, 94, 106, 118].map(y => `<path d="M58 ${y} H74 M126 ${y} H142"/>`).join("")}</g><path d="M64 66 Q100 54 136 66" stroke="#2f5f9e" stroke-width="5" fill="none"/><path d="M100 54 q-6 -12 0 -18 q6 6 0 18" fill="#3aa3a0" stroke="#e9b949" stroke-width="2"/>`;
  if (a.kopf === "helm") s += `<path d="M64 60 Q64 22 100 22 Q136 22 136 60 L128 60 Q126 40 100 40 Q74 40 72 60 Z" fill="#c9cdd2" stroke="#8a9096"/><path d="M84 22 Q100 -6 116 22 Z" fill="#d64545"/>`;
  return s + "</svg>";
}
const passt = (x, g) => !x.g || x.g === g, FRISUR = { w: ["dutt", "lang", "locken"], m: ["kurz", "locken"] };
function laden() {
  bg(0); const a = av(), lg = S.lang;
  const reihe = (k) => `<h3 class="regal">${t("k_" + k)}</h3><div class="shop">${LADEN[k].filter(x => passt(x, a.g)).sort((x, y) => x.p - y.p).map(x => {
    const besitzt = hat(x.id), an = a[k] === x.id, kann = muenzen() >= x.p;
    const probe = Object.assign({}, a, { [k]: x.id });
    return `<button class="ware ${an ? "on" : ""} ${!besitzt && !kann ? "zuteuer" : ""}" data-k="${k}" data-id="${x.id}">${avatarSvg(probe, 1)}<b>${esc(x[lg])}</b><small>${an ? t("traegt") : besitzt ? t("anziehen") : "🪙 " + x.p}</small></button>`;
  }).join("")}</div>`;
  app.innerHTML = `<div class="lesson-head"><h2>${t("shop")}</h2><p>${t("ladend")}</p></div>
  <div class="ankleide"><div class="spiegel">${avatarSvg(a)}</div><div class="wahl">
  <p><b>${t("figur")}</b> ${[["w", "maedchen"], ["m", "junge"]].map(([g, k]) => `<button class="next ghost klein ${a.g === g ? "on" : ""}" data-figur="${g}">${t(k)}</button>`).join(" ")}</p>
  <p><b>${t("haut")}</b> ${HAUT.map((c, i) => `<button class="farbe ${a.haut === i ? "on" : ""}" style="background:${c}" data-haut="${i}" aria-label="${i}"></button>`).join("")}</p>
  <p><b>${t("haar")}</b> ${HAAR.map((c, i) => `<button class="farbe ${a.haar === i ? "on" : ""}" style="background:${c}" data-haar="${i}" aria-label="${i}"></button>`).join("")}</p>
  <p><b>${t("frisur")}</b> ${FRISUR[a.g].map(f => `<button class="next ghost klein ${a.frisur === f ? "on" : ""}" data-frisur="${f}">${t(f)}</button>`).join(" ")}</p>
  <p class="geld">🪙 ${muenzen()} ${t("muenzen")}</p></div></div>
  ${["kleid", "umhang", "kopf", "schmuck"].map(reihe).join("")}<div class="row"><button class="next" id="tomap">${t("karte")}</button></div>`;
  const setz = o => { S.avatar = Object.assign(av(), o); save(); laden(); };
  app.querySelectorAll("[data-haut]").forEach(b => b.onclick = () => setz({ haut: +b.dataset.haut }));
  app.querySelectorAll("[data-haar]").forEach(b => b.onclick = () => setz({ haar: +b.dataset.haar }));
  app.querySelectorAll("[data-figur]").forEach(b => b.onclick = () => {
    const g = b.dataset.figur, o = { g }; if (g === a.g) return;
    for (const k of ["kleid", "umhang", "kopf", "schmuck"]) { const x = ding(k, a[k]); if (!passt(x, g)) o[k] = k === "kleid" ? (g === "m" ? "tunicakurz" : "tunica") : ""; }
    if (!FRISUR[g].includes(a.frisur)) o.frisur = FRISUR[g][0];
    setz(o);
  });
  app.querySelectorAll("[data-frisur]").forEach(b => b.onclick = () => setz({ frisur: b.dataset.frisur }));
  app.querySelectorAll(".ware").forEach(b => b.onclick = () => {
    const k = b.dataset.k, id = b.dataset.id, x = ding(k, id);
    if (!hat(id)) { if (muenzen() < x.p) { b.classList.add("wackeln"); setTimeout(() => b.classList.remove("wackeln"), 500); return; }
      S.ausgegeben = (S.ausgegeben || 0) + x.p; S.besitz = [...(S.besitz || []), id]; if (S.toene !== false) Musik.effekt(true); }
    setz({ [k]: id });
  });
  $("#tomap").onclick = () => geh(""); hud(); scrollTo(0, 0);
}

// ===== Bosskämpfe (Wiederholung nach je 4 Lektionen) =====
function monsterSvg(m) {
  const c = m.farbe, n = m.koepfe || 1, xs = n === 1 ? [100] : [62, 100, 138], r = n === 1 ? 46 : 28, y = n === 1 ? 78 : 70;
  let s = `<svg viewBox="0 -20 200 240" class="monster" aria-hidden="true">`;
  if (m.tentakel) s += `<g stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round">${[40, 75, 125, 160].map(x => `<path d="M${x} 170 q${x < 100 ? -20 : 20} 20 ${x < 100 ? -10 : 10} 44"/>`).join("")}</g>`;
  s += `<ellipse cx="100" cy="160" rx="70" ry="52" fill="${c}"/><ellipse cx="100" cy="172" rx="42" ry="30" fill="#fff" opacity=".18"/>`;
  xs.forEach((x, k) => {
    const hy = n === 1 ? y : y + (k === 1 ? -14 : 6);
    if (m.maehne) s += `<circle cx="${x}" cy="${hy}" r="${r + 16}" fill="#b8572a"/>`;
    if (m.schlangen) s += `<g stroke="#4f8a3c" stroke-width="7" fill="none" stroke-linecap="round">${[-50, -25, 0, 25, 50].map(d => `<path d="M${x + d * .7} ${hy - r + 6} q${d / 3} -18 ${d / 2} -30 q${d / 4} -6 ${d / 2.2} -2"/>`).join("")}</g>`;
    if (m.ohren) s += `<path d="M${x - r * .8} ${hy - r * .4} l-6 -${r} l${r * .7} ${r * .5} Z M${x + r * .8} ${hy - r * .4} l6 -${r} l-${r * .7} ${r * .5} Z" fill="${c}"/>`;
    if (m.hoerner) s += `<path d="M${x - r * .7} ${hy - r * .6} q-${r * .8} -${r * .2} -${r * .6} -${r * .9} q${r * .3} ${r * .5} ${r * .9} ${r * .5} Z M${x + r * .7} ${hy - r * .6} q${r * .8} -${r * .2} ${r * .6} -${r * .9} q-${r * .3} ${r * .5} -${r * .9} ${r * .5} Z" fill="#f4ead2"/>`;
    if (m.nemes) s += `<path d="M${x - r - 8} ${hy + r} L${x - r} ${hy - r * .7} Q${x} ${hy - r - 14} ${x + r} ${hy - r * .7} L${x + r + 8} ${hy + r} Z" fill="#e9b949"/><g stroke="#2f5f9e" stroke-width="4">${[-.8, -.4, .4, .8].map(d => `<line x1="${x + d * r}" y1="${hy - r * .6}" x2="${x + d * (r + 8)}" y2="${hy + r}"/>`).join("")}</g>`;
    s += `<circle cx="${x}" cy="${hy}" r="${r}" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width="2"/>`;
    const eyes = m.augen === 1 ? [x] : [x - r * .35, x + r * .35], er = m.augen === 1 ? r * .32 : r * .2;
    s += eyes.map(ex => `<circle cx="${ex}" cy="${hy - r * .12}" r="${er}" fill="#fff"/><circle class="pupille" cx="${ex}" cy="${hy - r * .08}" r="${er * .5}" fill="#1d1d1d"/>`).join("");
    s += `<path d="M${x - r * .45} ${hy + r * .38} Q${x} ${hy + r * .7} ${x + r * .45} ${hy + r * .38} Z" fill="#5a1e1e"/><path d="M${x - r * .3} ${hy + r * .42} l${r * .1} ${r * .14} l${r * .1} -${r * .12} M${x + r * .1} ${hy + r * .44} l${r * .1} ${r * .14} l${r * .1} -${r * .14}" fill="#fff"/>`;
  });
  return s + "</svg>";
}
const bossVon = nr => (KURS.bosse || []).find(b => b.nr === nr);
// ===== Probe-Klassenarbeit: Text mit Wortangaben, Verständnis, Übersetzung, Grammatik, Vokabeln, Formen; Punkte und Note =====
const note = proz => { const n = proz >= 92 ? 1 : proz >= 81 ? 2 : proz >= 67 ? 3 : proz >= 50 ? 4 : proz >= 30 ? 5 : 6; return { n, wort: t("noten")[n - 1] }; };
function arbeit(bnr) {
  const A = window.Lateinspiel.arbeiten[bnr], B = bossVon(bnr); if (!A || !B || !lek(B.bis)) return karte();
  const lg = S.lang, X = A.text, block = []; for (let n = B.von; n <= B.bis; n++) if (lek(n)) block.push(lek(n));
  bg(B.bis);
  const mc = (q, a) => frage(q.de ? q[lg] : q.ask, q.big || "", a[0], a.slice(1));
  const auto = (g, n) => { const p = []; block.forEach(l => p.push(...fragen(l, g))); return pick(p, n); };
  const T = [
    { titel: t("tVerstehen"), pkt: 2, Q: A.verstehen.map(q => mc(q, q.a[lg])) },
    { titel: t("tUebersetzen"), pkt: 3, Q: A.uebersetzen.map(u => frage(t("uebers"), (u.s + 1) + ". " + X.saetze[u.s].la, u[lg][0], u[lg].slice(1))) },
    { titel: t("tGrammatik"), pkt: 2, Q: A.grammatik.map(q => mc(q, q.a[lg])) },
    { titel: t("tVokabeln"), pkt: 1, Q: auto("g1", 6) },
    { titel: t("tKasus"), pkt: 1, Q: auto("g5", 4) },
    { titel: t("tVerben"), pkt: 1, Q: auto("g6", 5) }
  ].filter(x => x.Q.length);
  const max = T.reduce((s, x) => s + x.pkt * x.Q.length, 0), wahl = {};
  app.innerHTML = `<div class="arbeitblatt"><div class="meta"><button class="exit" id="exit">✕ ${t("beenden")}</button><span>${t("probe")}</span><span>${t("lektion")} ${B.von}–${B.bis}</span></div>
  <article class="blatt"><h2>${esc(A.titel[lg])}</h2><p class="thema"><b>${t("thema")}:</b> ${esc(A.thema[lg])}</p><p class="thema">${t("punkte")}: ___ / ${max}</p>
  <section class="ab-text"><h3>${esc(X.titel)}</h3><p class="ask">${esc(X.einleitung[lg])}</p><p class="latein">${X.saetze.map((z, i) => `<sup>${i + 1}</sup> ${esc(z.la)}`).join(" ")}</p>
  <table class="wa"><caption>${t("wortangaben")}</caption>${X.wortangaben.map(w => `<tr><td>${esc(w[0])}</td><td>${esc(lg === "de" ? w[1] : w[2])}</td></tr>`).join("")}</table></section>
  ${T.map((x, ti) => `<section class="teil"><h3>${String.fromCharCode(65 + ti)}. ${x.titel} <small>(${x.pkt * x.Q.length} ${t("punkte")})</small></h3>
   ${x.Q.map((q, qi) => `<div class="aufg" data-id="${ti}-${qi}"><p class="ask">${qi + 1}) ${esc(q.ask)}</p>${q.big ? `<p class="big">${esc(q.big)}</p>` : ""}
    <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div></div>`).join("")}</section>`).join("")}
  <div class="row"><button class="next" id="abgeben"></button></div><div id="ergebnis"></div></article></div>`;
  const offen = () => T.reduce((s, x, ti) => s + x.Q.filter((_, qi) => wahl[ti + "-" + qi] === undefined).length, 0);
  const knopf = () => { const o = offen(); $("#abgeben").textContent = t("abgeben") + (o ? ` (${o} ${t("offen")})` : ""); };
  app.querySelectorAll(".aufg").forEach(d => d.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    if (d.closest(".fertig")) return;
    d.querySelectorAll(".opt").forEach(x => x.classList.remove("sel")); b.classList.add("sel"); wahl[d.dataset.id] = +b.dataset.k; knopf();
  }));
  knopf();
  $("#exit").onclick = () => geh("");
  $("#abgeben").onclick = () => {
    let pkt = 0; const fehler = [];
    T.forEach((x, ti) => { x.teilPkt = 0; x.Q.forEach((q, qi) => {
      const d = app.querySelector(`.aufg[data-id="${ti}-${qi}"]`), k = wahl[ti + "-" + qi], bs = d.querySelectorAll(".opt");
      bs.forEach(b => b.disabled = true); bs[q.ok].classList.add("right");
      if (k === q.ok) { pkt += x.pkt; x.teilPkt += x.pkt; } else { if (k !== undefined) bs[k].classList.add("wrong"); fehler.push(x.titel); }
    }); });
    app.querySelector(".blatt").classList.add("fertig");
    const proz = Math.round(pkt / max * 100), N = note(proz), erst = !(S.arbeiten || {})[bnr];
    S.arbeiten = Object.assign({}, S.arbeiten, { [bnr]: Math.max(proz, (S.arbeiten || {})[bnr] || 0) });
    const muenzen = pkt * 2 + (erst ? 30 : 0); S.xp += muenzen; save(); hud();
    $("#abgeben").remove();
    $("#ergebnis").innerHTML = `<div class="result note${N.n}"><h2>${t("note")}: ${N.n}</h2><p class="big">${esc(N.wort)}</p>
     <p>${pkt} / ${max} ${t("punkte")} (${proz} %) · 🪙 +${muenzen}</p>
     <table class="wa">${T.map(x => `<tr><td>${x.titel}</td><td>${x.teilPkt} / ${x.pkt * x.Q.length}</td></tr>`).join("")}</table>
     <p class="ask">${t("korrektur")}</p>
     <div class="row"><button class="next" id="nochmal">${t("nochmal")}</button><button class="next ghost" id="zurk">${t("zurueck")}</button></div></div>`;
    $("#nochmal").onclick = () => arbeit(bnr); $("#zurk").onclick = () => geh("");
    $("#ergebnis").scrollIntoView({ behavior: "smooth" });
  };
  scrollTo(0, 0);
}
function boss(bnr) {
  const B = bossVon(bnr); if (!B) return karte();
  const L = []; for (let n = B.von; n <= B.bis; n++) if (lek(n)) L.push(lek(n));
  if (!L.length) return karte();
  bg(B.bis);
  const pool = []; L.forEach(l => spieleVon(l.nr).forEach(g => pool.push(...pick(fragen(l, g), 2))));
  const Q = mix(pool), TREFFER = 10;
  let i = 0, hp = TREFFER, herzen = 3, richtig = 0;
  const zeig = () => {
    const q = Q[i % Q.length];
    app.innerHTML = `<div class="quiz kampf"><div class="meta"><button class="exit" id="exit">✕ ${t("beenden")}</button><span>${t("bosskampf")}: ${esc(B[S.lang])}</span><span class="herzen">${"❤️".repeat(herzen)}${"🤍".repeat(3 - herzen)}</span></div>
    <div class="arena"><div class="held">${avatarSvg(av(), 1)}</div><div class="gegner" id="gegner">${monsterSvg(B)}<div class="hp"><i style="width:${hp / TREFFER * 100}%"></i></div></div></div>
    <div class="q"><p class="ask">${esc(q.ask)}</p><p class="big">${esc(q.big)}</p>
    <div class="opts">${q.opts.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div><p class="fb" id="fb" aria-live="polite"></p></div></div>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => antwort(+b.dataset.k));
    $("#exit").onclick = () => geh(""); scrollTo(0, 0);
  };
  const antwort = k => {
    const q = Q[i % Q.length], bs = app.querySelectorAll(".opt"), fb = $("#fb"), gg = $("#gegner");
    bs.forEach(b => b.disabled = true); bs[q.ok].classList.add("right");
    if (S.toene !== false) Musik.effekt(k === q.ok);
    if (k === q.ok) { richtig++; hp--; gg.classList.add("getroffen"); gg.querySelector(".hp i").style.width = hp / TREFFER * 100 + "%"; fb.textContent = mix(t("treffer"))[0]; fb.style.color = "var(--ok)"; }
    else { herzen--; bs[k].classList.add("wrong"); app.querySelector(".held").classList.add("getroffen"); fb.textContent = t("falsch") + " " + q.opts[q.ok]; fb.style.color = "var(--red)"; app.querySelector(".herzen").textContent = "❤️".repeat(herzen) + "🤍".repeat(3 - herzen); }
    const n = document.createElement("button"); n.className = "next"; n.textContent = t("weiter");
    n.onclick = () => { i++; hp <= 0 || herzen <= 0 ? ende() : zeig(); };
    fb.after(n); n.focus();
  };
  const ende = () => {
    const sieg = hp <= 0, erst = sieg && !(S.bosse || {})[bnr], bonus = sieg ? (erst ? 300 : 50) : 0;
    if (sieg) { S.bosse = Object.assign({}, S.bosse, { [bnr]: true }); }
    S.xp += richtig * 10 + bonus; save(); hud();
    app.innerHTML = `<div class="result"><h2>${sieg ? t("sieg") : t("niederlage")}</h2>
    <div class="arena klein">${sieg ? avatarSvg(av(), 1) : monsterSvg(B)}</div>
    <p>${sieg ? esc(t("siegd").replace("%", B[S.lang])) : t("niederlaged")}</p><p>🪙 +${richtig * 10 + bonus}</p>
    <div class="row"><button class="next" id="again">${sieg ? t("nochmal") : t("nochmalkampf")}</button><button class="next ghost" id="back">${t("karte")}</button></div></div>`;
    $("#again").onclick = () => boss(bnr); $("#back").onclick = () => geh("");
  };
  zeig();
}

// ===== Galerie: Sterne schalten antike Bilder frei =====
const alleSterne = () => Object.values(S.sterne).reduce((a, b) => a + b, 0);
function galerie() {
  bg(0); const n = alleSterne(), G = (KURS.galerie || []).filter(g => !g.fehlt);
  app.innerHTML = `<div class="lesson-head"><h2>${t("galerie")}</h2><p>${t("galeried")}</p><p class="geld">★ ${n}</p></div>
  <div class="wand">${G.map(g => n >= g.sterne
    ? `<button class="bild" data-id="${g.id}"><img src="bilder/${g.id}.jpg" alt="${esc(g[S.lang])}" loading="lazy"><b>${esc(g[S.lang])}</b><small>${esc(S.lang === "de" ? g.ort : g.ortEn)}</small></button>`
    : `<div class="bild zu"><div class="schloss">🔒<br>★ ${g.sterne}</div><b>?</b><small>${t("nochsterne").replace("%", g.sterne - n)}</small></div>`).join("")}</div>
  <p class="note">${t("bildquelle")}</p><div class="row"><button class="next" id="tomap">${t("karte")}</button></div>`;
  app.querySelectorAll(".bild[data-id]").forEach(b => b.onclick = () => {
    const g = G.find(x => x.id === b.dataset.id);
    const d = document.createElement("div"); d.className = "lupe";
    d.innerHTML = `<div class="lupebox"><img src="bilder/${g.id}.jpg" alt=""><h3>${esc(g[S.lang])}</h3><small>${esc(S.lang === "de" ? g.ort : g.ortEn)}</small><p>${esc(g.text[S.lang])}</p><button class="next">${t("schliessen")}</button></div>`;
    d.onclick = e => { if (e.target === d || e.target.tagName === "BUTTON") d.remove(); };
    document.body.append(d);
  });
  $("#tomap").onclick = () => geh(""); hud(); scrollTo(0, 0);
}
// ===== Cloud-Speicherstand (Name + PIN) =====
async function wolke(aktion, stand, tagessicherung) {
  const k = S.konto, r = await fetch("api/spielstand", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: k.name, pin: k.pin, aktion, stand, tagessicherung: !!tagessicherung }) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
const ohneKonto = () => { const x = Object.assign({}, S); delete x.konto; return x; };
function mischen(a, b) {
  const m = Object.assign({}, b, a), U = k => [...new Set([...(a[k] || []), ...(b[k] || [])])];
  m.sterne = Object.assign({}, b.sterne);
  for (const k in a.sterne || {}) m.sterne[k] = Math.max(a.sterne[k], m.sterne[k] || 0);
  m.xp = Math.max(a.xp || 0, b.xp || 0); m.ausgegeben = Math.max(a.ausgegeben || 0, b.ausgegeben || 0);
  m.karten = U("karten"); m.gelesen = U("gelesen"); m.besitz = U("besitz");
  m.bosse = Object.assign({}, b.bosse, a.bosse);
  m.rollen = Object.assign({}, b.rollen); for (const k in a.rollen || {}) m.rollen[k] = Math.max(a.rollen[k], m.rollen[k] || 0);
  m.rollenJahr = U("rollenJahr");
  m.arbeiten = Object.assign({}, b.arbeiten); for (const k in a.arbeiten || {}) m.arbeiten[k] = Math.max(a.arbeiten[k], m.arbeiten[k] || 0);
  m.vok = Object.assign({}, b.vok); for (const k in a.vok || {}) { const x = a.vok[k], y = m.vok[k] || { r: 0, f: 0 }; m.vok[k] = { r: Math.max(x.r, y.r), f: Math.max(x.f, y.f) }; }
  m.avatar = a.avatar || b.avatar;
  for (const f of ["grab", "labyrinth", "tempel", "barke"]) if (a[f] || b[f]) { const x = a[f] || {}, y = b[f] || {}, V = k => [...new Set([...(x[k] || []), ...(y[k] || [])])]; m[f] = { ...y, ...x, z: V("z"), k: V("k"), schule: x.schule || y.schule }; }
  return m;
}
let wolkeTimer = 0;
function wolkePlan() { clearTimeout(wolkeTimer); wolkeTimer = setTimeout(wolkeJetzt, 2500); }
async function wolkeJetzt() {
  if (!S.konto) return;
  const heute = new Date().toISOString().slice(0, 10), tag = S.konto.tag !== heute;
  try { await wolke("speichern", ohneKonto(), tag); S.konto.zuletzt = Date.now(); if (tag) S.konto.tag = heute; S.konto.fehler = false; }
  catch (e) { S.konto.fehler = true; }
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  hud();
}
// Konten auseinanderhalten: Ein lokaler Spielstand gehört zu höchstens einem Konto (S.besitzer).
// Beim Anmelden wird nur dann zusammengeführt, wenn der Stand auf dem Gerät noch keinem Konto gehört
// und der Spieler das ausdrücklich wählt. Beim Abmelden wird das Gerät geleert (mit lokaler Sicherung).
const kontoId = k => k.name + "|" + k.pin;
const hatFortschritt = x => (x.xp || 0) > 0 || (x.karten || []).length > 0 || Object.keys(x.sterne || {}).length > 0;
const frisch = () => ({ lang: S.lang, xp: 0, sterne: {}, karten: [], musik: S.musik, toene: S.toene });
const sichereLokal = grund => { try { localStorage.setItem("lateinspiel.sicherung", JSON.stringify({ zeit: Date.now(), grund, stand: S })); } catch (e) {} };
if (S.konto && !S.besitzer) S.besitzer = kontoId(S.konto);
async function wolkeStart() {
  if (!S.konto) return;
  try { const { stand } = await wolke("laden"); if (stand) { const k = S.konto; S = Object.assign(mischen(ohneKonto(), stand), { konto: k }); } await wolkeJetzt(); route(); } catch (e) {}
}
function konto() {
  bg(0); const k = S.konto;
  app.innerHTML = `<div class="lesson-head"><h2>☁ ${t("wolke")}</h2><p>${t("wolked")}</p></div><div class="ankleide konto">${k
    ? `<div><p class="geld">✓ ${t("angemeldet")}: ${esc(k.anzeige || k.name)}</p><p class="note">${k.fehler ? t("wolkefehler") : k.zuletzt ? t("gesichert") + " " + new Date(k.zuletzt).toLocaleTimeString() : ""}</p>
       <div class="row"><button class="next" id="jetzt">${t("jetztsichern")}</button><button class="next ghost" id="ab">${t("abmelden")}</button></div>
       <div class="gefahr"><h3>⚠ ${t("gefahr")}</h3><p>${t("gefahrd")}</p><div id="gz"><button class="next rot" id="z1">${t("zuruecksetzen")}</button></div></div></div>`
    : `<form id="f"><label>${t("spielername")}<input id="kn" maxlength="30" autocomplete="off" required></label>
       <label>${t("pin")}<input id="kp" inputmode="numeric" pattern="\\d{4}" maxlength="4" autocomplete="off" required></label>
       <p class="note">${t("pind")}</p><div class="row"><button class="next">${t("anmelden")}</button></div><p id="msg" class="fb"></p></form>`}</div>
  <div class="row"><button class="next ghost" id="tomap">${t("karte")}</button></div>`;
  $("#tomap").onclick = () => geh("");
  if (k) {
    $("#jetzt").onclick = async () => { await wolkeJetzt(); konto(); };
    // Gefahrenzone: drei Schritte (Knopf → Warnung bestätigen → Namen eintippen), wie bei GitHub
    $("#z1").onclick = () => {
      $("#gz").innerHTML = `<p class="fb rot">${t("gefahr2")}</p><div class="row"><button class="next rot" id="z2">${t("verstanden")}</button><button class="next ghost" id="zx">${t("abbrechen")}</button></div>`;
      $("#zx").onclick = () => konto();
      $("#z2").onclick = () => {
        const n = k.anzeige || k.name;
        $("#gz").innerHTML = `<label>${t("gefahr3").replace("{n}", esc(n))}<input id="zn" autocomplete="off"></label>
          <div class="row"><button class="next rot" id="z3" disabled>${t("endgueltig")}</button><button class="next ghost" id="zx">${t("abbrechen")}</button></div><p id="zm" class="fb"></p>`;
        $("#zx").onclick = () => konto();
        $("#zn").oninput = e => { $("#z3").disabled = e.target.value.trim().toLowerCase() !== n.toLowerCase(); };
        $("#z3").onclick = async () => {
          $("#z3").disabled = true; $("#zm").textContent = "…";
          sichereLokal("zuruecksetzen");
          const alt = S; S = Object.assign(frisch(), { konto: k, besitzer: kontoId(k) });
          try { await wolke("speichern", ohneKonto()); save(); hud(); konto(); }
          catch (e) { S = alt; $("#zm").style.color = "var(--red)"; $("#zm").textContent = t("wolkefehler"); $("#z3").disabled = false; }
        };
      };
    };
    $("#ab").onclick = async () => {
      try { await wolkeJetzt(); } catch (e) {}
      sichereLokal("abmelden"); S = frisch(); save(); hud(); konto();
    };
  } else $("#f").onsubmit = async e => {
    e.preventDefault();
    const anzeige = $("#kn").value.trim(), pin = $("#kp").value.trim(), msg = $("#msg");
    if (!/^\d{4}$/.test(pin)) { msg.textContent = t("pind"); return; }
    S.konto = { name: anzeige.toLowerCase(), anzeige, pin };
    msg.textContent = "…";
    try {
      const { stand } = await wolke("laden");
      const neuK = S.konto, id = kontoId(neuK), fremd = S.besitzer && S.besitzer !== id;
      const fertig = async x => { S = Object.assign(x, { konto: neuK, besitzer: id }); await wolkeJetzt(); save(); hud(); konto(); };
      if (stand && fremd) { sichereLokal("kontowechsel"); await fertig(Object.assign(frisch(), stand)); }
      else if (stand && !S.besitzer && hatFortschritt(S) && !$("#f").dataset.wahl) {
        // Gerät hat einen Stand ohne Konto: fragen, ob er dazukommen soll
        delete S.konto; $("#f").dataset.wahl = 1; msg.style.color = "";
        msg.innerHTML = `${t("wahlfrage")}<br><button type="button" class="next" id="nurwolke">${t("nurwolke")}</button> <button type="button" class="next ghost" id="zusammen">${t("zusammen")}</button>`;
        $("#nurwolke").onclick = () => { sichereLokal("nurwolke"); fertig(Object.assign(frisch(), stand)); };
        $("#zusammen").onclick = () => fertig(mischen(ohneKonto(), stand));
      }
      else if (stand) await fertig(S.besitzer === id ? mischen(ohneKonto(), stand) : Object.assign(frisch(), stand));
      else if ($("#f").dataset.neu) { if (fremd) { sichereLokal("neueskonto"); await fertig(frisch()); } else await fertig(ohneKonto()); }
      else {
        delete S.konto; $("#f").dataset.neu = 1;
        msg.style.color = "var(--red)"; msg.textContent = t("neuanlegen");
        $("#f button").textContent = t("janeu");
      }
    } catch (err) { delete S.konto; msg.style.color = "var(--red)"; msg.textContent = t("wolkefehler"); }
  };
  hud(); scrollTo(0, 0);
}

// ===== Geheime Seiten (js/grab.js, js/labyrinth.js, js/tempel.js, js/barke.js): Fragen kommen aus schon geschafften Lektionen =====
function geheimFrage() {
  const nr = mix(S.karten.filter(n => lek(n)))[0] || 1, q = fragen(lek(nr), Math.random() < .5 ? "g1" : "g2")[0];
  q.merke = ok => { S.vok = S.vok || {}; const w = S.vok[q.vk] = S.vok[q.vk] || { r: 0, f: 0 }; ok ? w.r++ : w.f++; };
  return q;
}
const umfeld = { stand: () => S, save, geh, hud, app, esc, mix, frage: geheimFrage };
const dasGrab = window.Grab(umfeld), dasLabyrinth = window.Labyrinth(umfeld), derTempel = window.Tempel(umfeld), dieBarke = window.Barke(umfeld);
// Seite und eigene Musik je geheimem Ort
const GEHEIM = { grab: [dasGrab, "aegyptus"], labyrinth: [dasLabyrinth, "graecia"], tempel: [derTempel, "aegyptus"], barke: [dieBarke, "aegyptus"] };
let geheimOrt = "";
function geheimSeite(ort, h) {
  const [seite, musik] = GEHEIM[ort];
  bg(0); if (geheimOrt !== ort && S.musik) Musik.spielen(musik);
  geheimOrt = ort; seite.seite(h);
}
function route() {
  document.querySelectorAll(".lupe").forEach(x => x.remove());
  document.body.classList.remove("home");
  const h = location.hash.slice(1), m = h.match(/^(lektion|spiel|geschichte)-(\d+)(?:-(g\d))?$/);
  const b = h.match(/^boss-(\d+)$/);
  const ort = h.split("-")[0];
  if (geheimOrt && !GEHEIM[ort]) { geheimOrt = ""; if (S.musik) Musik.spielen(S.musik); }
  if (GEHEIM[ort]) geheimSeite(ort, h);
  else if (h === "karten") sammlung();
  else if (h === "laden") laden();
  else if (h === "galerie") galerie();
  else if (h === "konto") konto();
  else if (h === "bibliothek") bibliothek();
  else if (/^rolle-\d+$/.test(h)) rolle(+h.slice(6));
  else if (b) boss(+b[1]);
  else if (/^arbeit-\d+$/.test(h)) arbeit(+h.slice(7));
  else if (m && m[1] === "spiel") quiz(+m[2], m[3]);
  else if (m && m[1] === "geschichte") geschichte(+m[2]);
  else if (m) lektion(+m[2]);
  else karte();
}
function geh(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
addEventListener("hashchange", route);
// Musikmenü
function musikmenu() {
  const m = $("#musikmenu"), an = S.musik || "aus";
  m.innerHTML = `<b>${t("musik")}</b>${["aus", ...Musik.stile].map(x => `<button class="mopt ${x === an ? "on" : ""}" data-m="${x}">${t(x)}</button>`).join("")}
  <label class="mtoene"><input type="checkbox" id="toene" ${S.toene !== false ? "checked" : ""}> ${t("toene")}</label><p class="note">${t("musikd")}</p>`;
  m.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { S.musik = b.dataset.m === "aus" ? null : b.dataset.m; save(); S.musik ? Musik.spielen(S.musik) : Musik.aus(); musikmenu(); hud(); });
  $("#toene").onchange = e => { S.toene = e.target.checked; save(); };
}
$("#mus").onclick = e => { e.stopPropagation(); const m = $("#musikmenu"); m.hidden = !m.hidden; $("#mus").setAttribute("aria-expanded", !m.hidden); if (!m.hidden) musikmenu(); };
document.addEventListener("click", e => { const m = $("#musikmenu"); if (!m.hidden && !m.contains(e.target)) { m.hidden = true; $("#mus").setAttribute("aria-expanded", "false"); } });
// Browser erlauben Ton erst nach einer Berührung: gespeicherte Musik beim ersten Tippen starten
document.addEventListener("pointerdown", e => { const b = e.target.closest("button"); if (b && !b.disabled && S.toene !== false && !b.closest(".opts")) Musik.klick(); });
addEventListener("pointerdown", function erst() { removeEventListener("pointerdown", erst); if (S.musik) Musik.spielen(S.musik); }, { once: true });
$("#home").onclick = () => geh("");
$("#cards").onclick = () => geh("karten");
$("#xp").onclick = () => geh("laden");
$("#stars").onclick = () => geh("galerie");
$("#konto").onclick = () => geh("konto");
$("#bib").onclick = () => geh("bibliothek");
$("#lang").onclick = () => { S.lang = S.lang === "de" ? "en" : "de"; save(); route(); };
// Lektionsdateien laden (nur die in plan.js mit datei: true)
Promise.all([...STAT.filter(x => x.datei).map(x => `lektionen/L${String(x.nr).padStart(2, "0")}.js`), ...(KURS.rollenDateien || []), ...(KURS.arbeitDateien || [])].map(src => new Promise(ok => {
  const el = document.createElement("script"); el.src = src;
  el.onload = el.onerror = ok; document.body.append(el);
}))).then(() => { route(); wolkeStart(); });
}
