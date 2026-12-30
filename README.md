# Iter ad Olympum – Lateinspiel

Ein Lernspiel für Latein (Lehrwerk prima N, Klasse 6 und 7). Statische Website ohne Build-Schritt: `index.html` im Browser öffnen genügt.

## Aufbau
- `index.html`, `style.css` – Seite und Aussehen (für iPad optimiert, als Web-App auf den Home-Bildschirm legbar)
- `js/spiel.js` – Spiellogik (Karte, Geschichten, 4 Mini-Spiele, Götterkarten, Fortschritt im Browser)
- `js/grab.js` – „Das versiegelte Grab“: Hieroglyphen freischalten (Grundkurs, 4 Kammern, Goldkammer)
- `js/labyrinth.js` – „Das Labyrinth des Minotaurus“: griechisches Alphabet freischalten (Grundkurs, 4 Labyrinthe in Ich-Perspektive, Tonscherbe)
- `js/tempel.js` – „Der Tempel des Jaguars“: Maya-Schrift, Zahlen und Kalender (Grundkurs, 4 Terrassen, Kalenderraum mit Geburtstags-Stele)
- `js/barke.js` – „Die Barke des Ra“: Hieroglyphen für Fortgeschrittene am Ende von Klasse 9 (6 Tore mit Flussfahrt, Waage der Maat, Königsinschrift, Zeichenbuch)
- `schrift/maya.woff2` – Auszug aus der Schrift „Maya“ von George Douros (siehe `schrift/LIZENZ.md`)
- `schrift/hieroglyphen.woff2` – Auszug aus Noto Sans Egyptian Hieroglyphs (nur benutzte Zeichen; neue Zeichen erst dort ergänzen, siehe `schrift/LIZENZ.md`)
- `js/szenen.js` – gezeichnete Hintergründe (forum, thermen, circus, haus, meer, tempel, pferd, stadt, orakel, held)
- `lektionen/plan.js` – Kursplan: alle Stationen der Karte
- `lektionen/L01.js` … – eine Datei pro Lektion (Vokabeln, Grammatik, Geschichte, Formen, Sätze)

## Neue Lektion hinzufügen
1. `lektionen/L01.js` als Vorlage kopieren, z. B. nach `lektionen/L16.js`, und Inhalte ändern.
2. In `lektionen/plan.js` bei der Station `datei: true` setzen (oder eine neue Zeile anlegen).

Die Geschichten sind eigene, abgewandelte Texte; es werden keine Lehrbuchtexte übernommen.

## Veröffentlichen
Vercel-Projekt `lateinspiel`: jeder Push auf `main` wird automatisch unter https://lateinspiel.qi-kleinodd.com veröffentlicht (DNS: CNAME `lateinspiel` → `cname.vercel-dns.com`).
