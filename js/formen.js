// Formen-Generator: Deklination von Nomen und Konjugation von Verben aus den Vokabelangaben (la, pl, pr).
// Liefert nur Formen, die sich sicher bilden lassen; unsichere Wörter (unregelmäßig, Deponens …) werden ausgelassen.
(() => {
const KASUS = ["nom", "gen", "dat", "akk", "abl"];
// Ab welcher Lektion ein Kasus / eine Person / ein Tempus geübt wird (nach der Grammatik der Lektionen)
const KASUS_AB = { nom: 1, akk: 3, abl: 4, gen: 7, dat: 9 };
const TEMPUS_AB = { praes: 1, perf: 11, impf: 19, plqpf: 21, fut: 22 };
const PERSON_AB = n => n >= 5 ? [0, 1, 2, 3, 4, 5] : [2, 5];
const E_DEKL = ["res", "dies", "spes", "fides", "acies", "facies", "species", "meridies"];
const roh = s => s.replace(/\s*\(.*?\)\s*/g, " ").replace(/\s*\+.*$/, "").trim();

// ---------- Deklination ----------
// Gibt { "nom.sg": "amicus", … } zurück. Gen. Pl. der 3. Deklination wird ausgelassen (i-Stämme sind unsicher).
function nomen(v) {
  if (v.art !== "n" || !v.pl || /\(Pl\.?\)|\//.test(v.la) || /\s/.test(roh(v.la)) || roh(v.la) === "domus") return null;
  const la = roh(v.la), pl = v.pl.trim();
  if (/\s/.test(pl) || la !== la.toLowerCase()) return null;
  const P = (sg, pls) => { const o = {}; KASUS.forEach((k, i) => { if (sg[i]) o[k + ".sg"] = sg[i]; if (pls[i]) o[k + ".pl"] = pls[i]; }); return o; };
  const e = (st, end) => end.map(x => x === null ? null : st + x);
  if (E_DEKL.includes(la) && pl === la) { const st = la.slice(0, -2); return P(e(st, ["es", "ei", "ei", "em", "e"]), e(st, ["es", "erum", "ebus", "es", "ebus"])); }
  if (la.endsWith("us") && pl === la) { const st = la.slice(0, -2); return P(e(st, ["us", "us", "ui", "um", "u"]), e(st, ["us", "uum", "ibus", "us", "ibus"])); }
  if (la.endsWith("a") && pl === la.slice(0, -1) + "ae") { const st = la.slice(0, -1); return P(e(st, ["a", "ae", "ae", "am", "a"]), e(st, ["ae", "arum", "is", "as", "is"])); }
  if (la.endsWith("us") && pl === la.slice(0, -2) + "i") { const st = la.slice(0, -2); return P(e(st, ["us", "i", "o", "um", "o"]), e(st, ["i", "orum", "is", "os", "is"])); }
  if (la.endsWith("um") && pl === la.slice(0, -2) + "a") { const st = la.slice(0, -2); return P(e(st, ["um", "i", "o", "um", "o"]), e(st, ["a", "orum", "is", "a", "is"])); }
  if (pl === la + "i") return P([la, ...e(la, ["i", "o", "um", "o"])], e(la, ["i", "orum", "is", "os", "is"]));
  if (la.endsWith("er") && pl.endsWith("i") && pl.startsWith(la.slice(0, -2))) { const st = pl.slice(0, -1); return P([la, ...e(st, ["i", "o", "um", "o"])], e(st, ["i", "orum", "is", "os", "is"])); }
  if (pl.endsWith("es")) { const st = pl.slice(0, -2); if (st.length < 2) return null; return P([la, ...e(st, ["is", "i", "em", "e"])], e(st, ["es", null, "ibus", "es", "ibus"])); }
  if (pl.endsWith("ia") && /(e|al|ar)$/.test(la)) { const st = pl.slice(0, -2); return P([la, ...e(st, ["is", "i"]), la, st + "i"], e(st, ["ia", "ium", "ibus", "ia", "ibus"])); }
  if (pl.endsWith("a") && !la.endsWith("um")) { const st = pl.slice(0, -1); return P([la, ...e(st, ["is", "i"]), la, st + "e"], e(st, ["a", null, "ibus", "a", "ibus"])); }
  return null;
}

// ---------- Konjugation ----------
// Konjugationsklasse aus Infinitiv und 3. Person (pr): a, e, k (konsonantisch), i, m (gemischt, capio)
function verbKlasse(v) {
  if (v.art !== "v" || !v.pr || v.pr.length < 2) return null;
  const inf = roh(v.la), [sg, pl] = v.pr;
  if (/\s/.test(inf) || /(ur|tur)$/.test(sg) || /^(esse|posse|ire|ferre|velle|nolle|malle|fieri|edere)$/.test(inf)) return null;
  if (inf.endsWith("ire")) { const st = inf.slice(0, -3); if (sg === st + "it" && pl === st + "iunt") return { k: "i", st }; return null; }
  if (inf.endsWith("are")) { const st = inf.slice(0, -3); if (sg === st + "at" && pl === st + "ant") return { k: "a", st }; return null; }
  if (inf.endsWith("ere")) {
    const st = inf.slice(0, -3);
    if (sg === st + "et" && pl === st + "ent") return { k: "e", st };
    if (sg === st + "it" && pl === st + "unt") return { k: "k", st };
    if (sg === st + "it" && pl === st + "iunt") return { k: "m", st };
  }
  return null;
}
// Perfektstamm: aus der Klammer (z. B. "(alui)", "(convocavi, convocatum)") oder regelmäßig bei der a-Konjugation
function perfStamm(v, K) {
  const kl = (v.la.match(/\((.*?)\)/) || [])[1];
  if (kl) { const p = kl.split(/[,;\s]+/).find(x => /i$/.test(x) && !/um$/.test(x)); if (p) return p.slice(0, -1); if (/sum/.test(kl)) return null; }
  if (K.k === "a" && !/(dare|stare|iuvare|lavare|secare|domare|sonare|tonare|vetare|crepare|plicare|micare|necare)$/.test(roh(v.la))) return K.st + "av";
  return null;
}
const END = {
  a: { praes: ["o", "as", "at", "amus", "atis", "ant"], impf: "aba", fut: ["abo", "abis", "abit", "abimus", "abitis", "abunt"] },
  e: { praes: ["eo", "es", "et", "emus", "etis", "ent"], impf: "eba", fut: ["ebo", "ebis", "ebit", "ebimus", "ebitis", "ebunt"] },
  k: { praes: ["o", "is", "it", "imus", "itis", "unt"], impf: "eba", fut: ["am", "es", "et", "emus", "etis", "ent"] },
  i: { praes: ["io", "is", "it", "imus", "itis", "iunt"], impf: "ieba", fut: ["iam", "ies", "iet", "iemus", "ietis", "ient"] },
  m: { praes: ["io", "is", "it", "imus", "itis", "iunt"], impf: "ieba", fut: ["iam", "ies", "iet", "iemus", "ietis", "ient"] }
};
const PERS = ["m", "s", "t", "mus", "tis", "nt"];
// Alle Formen eines Verbs bis zur Lektion nr: { "praes.0": "voco", "perf.5": "vocaverunt", … } (0–5 = 1. Sg. … 3. Pl.)
function verb(v, nr) {
  const K = verbKlasse(v); if (!K) return null;
  const E = END[K.k], pf = perfStamm(v, K), o = {}, pers = PERSON_AB(nr);
  const T = { praes: i => K.st + E.praes[i], impf: i => K.st + E.impf.slice(0, -1) + (i === 0 ? "am" : "a" + PERS[i]), fut: i => K.st + E.fut[i] };
  if (pf) { T.perf = i => pf + ["i", "isti", "it", "imus", "istis", "erunt"][i]; T.plqpf = i => pf + "era" + (i === 0 ? "m" : PERS[i]); }
  for (const t in T) if (nr >= TEMPUS_AB[t]) pers.forEach(i => o[t + "." + i] = T[t](i));
  return o;
}
const kasusAb = nr => KASUS.filter(k => nr >= KASUS_AB[k]);
window.Formen = { nomen, verb, verbKlasse, kasusAb, KASUS_AB, TEMPUS_AB };
})();
