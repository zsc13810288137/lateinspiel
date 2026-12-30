# Schrift

`hieroglyphen.woff2` ist ein Auszug aus **Noto Sans Egyptian Hieroglyphs** (Google, SIL Open Font License 1.1, siehe `OFL.txt`).
Neue Zeichen ergänzen: `window.Grab.alleZeichen` und `window.Barke.alleZeichen` in eine Textdatei schreiben und
`pyftsubset NotoSansEgyptianHieroglyphs-Regular.ttf --text-file=zeichen.txt --flavor=woff2 --output-file=hieroglyphen.woff2`.
Danach die Tabelle `MASS` in `js/barke.js` ergänzen (Umriss jedes Zeichens: links, unten, rechts, oben).

`maya.woff2` ist ein Auszug aus der Schrift **Maya** 1.06 von George Douros (Unicode Fonts for Ancient Scripts, 2010),
bezogen aus dem Ubuntu-Paket `ttf-ancient-fonts` 2.57-1. Lizenz laut Paket: „Fonts are free for any use; they may be opened,
edited, modified, regenerated, packaged and redistributed.“
Geändert: nur die benutzten Zeichen (`window.Tempel.alleZeichen`), jedes auf ein gleich großes Quadrat gebracht und zentriert;
`wa` (U+F26C) um 90° in die waagerechte Form gedreht. Die Codes (U+F200 …) sind die der Originalschrift, kein Unicode-Standard.
Silben geprüft an der Zeichenliste L2/23-020 (G. Vail, unicode.org); `tzu` steht dort nicht und folgt Knorosows Lesung (Thompson 559).
