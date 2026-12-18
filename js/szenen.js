// Hintergrundbilder für Karte und Lektionen. Jede Szene: Himmel + Motiv.
// Neue Lektion: in lektionen/plan.js eine vorhandene Szene wählen (forum, thermen, circus, haus, meer, tempel, pferd, stadt, orakel, held).
{
const HIMMEL = {
  tag: ["#2aa7b0", "#f6d58a"], abend: ["#e0795a", "#f7cf8a"], nacht: ["#14294a", "#4a6a8f"], morgen: ["#7fc4d8", "#fbe7c6"]
};
const saeulen = (x, y, n, abst, h, b = 12) => Array.from({ length: n }, (_, i) =>
  `<rect x="${x + i * abst}" y="${y}" width="${b}" height="${h}" fill="#fff"/><rect x="${x + i * abst + b * .65}" y="${y}" width="${b * .35}" height="${h}" fill="#d8d4c9"/>`).join("");
const tempel = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 60 L70 20 L140 60Z" fill="#fff"/><path d="M70 20 L140 60 H70Z" fill="#e4e1d8"/>
 <rect x="4" y="60" width="132" height="10" fill="#f2efe7"/>${saeulen(12, 70, 5, 24, 62, 14)}<rect x="0" y="132" width="140" height="12" fill="#e4e1d8"/></g>`;
const baum = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="34" y="60" width="12" height="70" fill="#6b4a2b"/><ellipse cx="40" cy="50" rx="60" ry="38" fill="#5f8f5a"/><ellipse cx="60" cy="40" rx="34" ry="24" fill="#7fae76"/></g>`;
const zypresse = (x, y) => `<path d="M${x} ${y} q14 -60 0 -150 q-14 90 0 150z" fill="#2f5a3a"/><path d="M${x} ${y} q14 -60 0 -150 q4 90 0 150z" fill="#244a2f"/>`;
const meer = `<path d="M0 380 H1200 V520 H0Z" fill="#0d7c86"/><path d="M0 430 H1200 V520 H0Z" fill="#07484f"/>
 <path d="M80 400 h90 M260 420 h140 M520 410 h70 M700 450 h120 M960 415 h90" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/>`;
const boden = (f1 = "#d9b98a", f2 = "#c29e6c") => `<path d="M0 400 H1200 V520 H0Z" fill="${f1}"/><path d="M0 470 H1200 V520 H0Z" fill="${f2}"/>`;
const huegel = (f = "#9cc7b9") => `<path d="M0 320 C200 260 360 290 520 240 C700 190 860 270 1200 220 V420 H0Z" fill="${f}" opacity=".65"/>`;

const MOTIV = {
  tempel: () => huegel() + meer + `<path d="M560 380 C640 250 760 170 860 160 C980 170 1080 260 1200 300 V380Z" fill="#c9a77a"/><path d="M860 160 C980 170 1080 260 1200 300 V380 H900Z" fill="#a8865c"/>` + tempel(790, 70) + baum(120, 250),
  forum: () => huegel() + boden() + tempel(120, 240, 1.15) +
    `<rect x="380" y="290" width="330" height="120" fill="#efe7d6"/><rect x="380" y="290" width="330" height="18" fill="#fff"/>${saeulen(395, 308, 8, 40, 102, 16)}
     <rect x="790" y="250" width="160" height="160" fill="#e6d8bd"/><path d="M830 410 v-70 a40 40 0 0 1 80 0 v70z" fill="#b99a6c"/><rect x="780" y="240" width="180" height="16" fill="#fff"/>
     <rect x="1010" y="180" width="18" height="230" fill="#fff"/><circle cx="1019" cy="170" r="16" fill="#e9b949"/>` + zypresse(1110, 410),
  thermen: () => huegel("#b7d3c7") + boden("#e3cfa9", "#cdb488") +
    `<path d="M300 400 V260 H900 V400Z" fill="#efe2c7"/><path d="M450 260 a150 120 0 0 1 300 0z" fill="#d6c3a0"/><path d="M600 140 a150 120 0 0 1 150 120 h-150z" fill="#c4ae86"/>
     ${[360, 470, 680, 790].map(x => `<path d="M${x} 400 v-80 a30 30 0 0 1 60 0 v80z" fill="#b99a6c"/>`).join("")}
     <rect x="380" y="430" width="440" height="40" rx="20" fill="#5fc3c9"/><rect x="380" y="430" width="440" height="12" rx="6" fill="#9be0e3"/>
     ${[480, 600, 720].map(x => `<path d="M${x} 425 q-14 -30 0 -55 q14 -25 0 -50" stroke="#fff" stroke-width="6" fill="none" opacity=".6" stroke-linecap="round"/>`).join("")}` + zypresse(140, 410) + zypresse(1060, 410),
  circus: () => huegel("#c8b98e") + boden("#d4a86a", "#b98a4e") +
    `<ellipse cx="600" cy="440" rx="520" ry="70" fill="#c98f4f"/><rect x="200" y="430" width="800" height="16" rx="8" fill="#f2efe7"/>
     <path d="M0 400 V300 H1200 V400Z" fill="#e6d8bd" opacity=".9"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${i * 76 + 10} 400 v-60 a28 28 0 0 1 56 0 v60z" fill="#b99a6c"/>`).join("")}
     <g transform="translate(640 400)"><circle cx="0" cy="40" r="22" fill="none" stroke="#6b4a2b" stroke-width="6"/><path d="M-30 10 h60 l-10 30 h-40z" fill="#c8372d"/>
     <path d="M40 30 q30 -50 80 -40 q20 4 20 20 l-10 10 q-10 -8 -20 0 l-10 40 h-10 l-4 -30 q-20 10 -40 0z" fill="#7a5134"/></g>`,
  haus: () => boden("#d8c3a0", "#c2a77c") +
    `<rect x="0" y="120" width="1200" height="290" fill="#c8372d"/><rect x="0" y="120" width="1200" height="30" fill="#8e2a22"/>
     <rect x="150" y="190" width="220" height="220" fill="#e9b949" opacity=".85"/><rect x="830" y="190" width="220" height="220" fill="#e9b949" opacity=".85"/>
     ${saeulen(440, 150, 4, 100, 260, 22)}<rect x="420" y="430" width="360" height="50" fill="#5fc3c9"/><rect x="420" y="430" width="360" height="12" fill="#9be0e3"/>`,
  meer: () => meer.replace('M0 380', 'M0 330').replace('M0 430', 'M0 410') +
    `<path d="M380 360 h420 l-60 70 h-300z" fill="#7a5134"/><path d="M380 360 h420 l-14 16 h-392z" fill="#9b6c46"/>
     <rect x="586" y="120" width="10" height="240" fill="#5a3d26"/><path d="M500 140 h180 q-10 90 0 180 h-180 q14 -90 0 -180z" fill="#f2efe7"/><path d="M590 140 h90 q-10 90 0 180 h-90z" fill="#d8d4c9"/>
     <circle cx="590" cy="230" r="34" fill="#c8372d"/>` + `<path d="M1000 330 l60 -80 l70 80z" fill="#8aa69a"/>`,
  pferd: () => huegel("#c9b48c") + boden() +
    `<path d="M80 400 V230 h220 V400z M60 220 h260 v20 h-260z" fill="#b8a27a"/>${[90, 150, 210, 270].map(x => `<rect x="${x}" y="200" width="26" height="22" fill="#b8a27a"/>`).join("")}
     <g transform="translate(620 140)"><rect x="40" y="120" width="300" height="110" rx="30" fill="#a0703f"/><rect x="40" y="120" width="300" height="30" rx="15" fill="#b98652"/>
     <path d="M300 130 l40 -120 h60 l20 40 l-40 20 l-30 70z" fill="#a0703f"/><path d="M340 10 l-30 -10 l20 30z" fill="#7a5134"/>
     ${[60, 120, 250, 310].map(x => `<rect x="${x}" y="230" width="20" height="60" fill="#7a5134"/>`).join("")}
     <rect x="20" y="290" width="350" height="20" fill="#6b4a2b"/>${[50, 330].map(x => `<circle cx="${x}" cy="315" r="20" fill="#5a3d26"/>`).join("")}</g>`,
  stadt: () => huegel("#a9c3a9") + boden("#cfc29a", "#b7a77b") +
    `${[[100, 300, 160], [280, 260, 200], [500, 320, 150], [680, 280, 180], [880, 300, 170], [1060, 270, 130]].map(([x, y, w]) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${410 - y}" fill="#efe2c7"/><path d="M${x - 10} ${y} l${w / 2 + 10} -36 l${w / 2 + 10} 36z" fill="#c8372d"/>
       <rect x="${x + w / 2 - 14}" y="${y + 50}" width="28" height="40" fill="#8e6d47"/>`).join("")}` + zypresse(240, 410) + zypresse(860, 410),
  orakel: () => `<path d="M0 360 L240 120 L420 300 L640 80 L900 330 L1200 160 V420 H0Z" fill="#8aa69a"/><path d="M640 80 L900 330 H640Z" fill="#6f8c80"/>` + boden("#cdb488", "#b59c70") +
    tempel(470, 250, 1.1) + `<g transform="translate(560 300)"><path d="M0 110 l20 -80 l20 80 M60 110 l-20 -80" stroke="#c9a14a" stroke-width="8" fill="none"/><ellipse cx="20" cy="30" rx="40" ry="10" fill="#e9b949"/>
     <path d="M20 20 q-30 -50 0 -100 q30 -50 0 -110" stroke="#fff" stroke-width="12" fill="none" opacity=".5" stroke-linecap="round"/></g>`,
  held: () => huegel("#b7cf9f") + boden("#d6be8c", "#bea472") +
    `<g transform="translate(540 120)"><circle cx="60" cy="40" r="34" fill="#c98f5f"/><path d="M20 30 q40 -60 84 -4 l-6 -20 q-40 -30 -78 4z" fill="#7a5134"/>
     <path d="M10 90 q50 -30 100 0 l20 160 h-140z" fill="#c8372d"/><path d="M-30 80 q20 -20 40 0 l-10 150 h-40z" fill="#c9a14a"/>
     <path d="M130 70 l60 -60" stroke="#6b4a2b" stroke-width="14" stroke-linecap="round"/><path d="M10 250 h40 v40 h-40z M70 250 h40 v40 h-40z" fill="#7a5134"/></g>` + baum(140, 260) + zypresse(1020, 410)
};

window.szene = (motiv = "tempel", himmel = "tag", label = "") => {
  const [a, b] = HIMMEL[himmel] || HIMMEL.tag, id = "s" + Math.random().toString(36).slice(2, 7);
  const sonne = himmel === "nacht" ? `<circle cx="960" cy="110" r="40" fill="#f4f1de"/><circle cx="975" cy="100" r="36" fill="${a}"/>` +
    Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 197) % 1200}" cy="${(i * 83) % 230 + 10}" r="2" fill="#fff" opacity=".7"/>`).join("")
    : `<circle cx="960" cy="130" r="64" fill="#fff3c4"/><circle cx="960" cy="130" r="104" fill="#fff3c4" opacity=".25"/>`;
  return `<svg viewBox="0 0 1200 520" preserveAspectRatio="${window.innerWidth < 900 ? "xMidYMax" : "xMidYMid"} slice" role="img" aria-label="${label}">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
  <rect width="1200" height="520" fill="url(#${id})"/>${sonne}${(MOTIV[motiv] || MOTIV.tempel)()}</svg>`;
};
}
