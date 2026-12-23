// Cloud-Spielstand: speichert und lädt den Fortschritt (Name + 4-stellige PIN) in Vercel Blob (privat).
const crypto = require("crypto");
const { put, get } = require("@vercel/blob");

const SALZ = "iter-ad-olympum-v1";
const pfad = (name, pin) => "staende/" + crypto.createHash("sha256").update(SALZ + ":" + name + ":" + pin).digest("hex") + ".json";

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET" && req.query && req.query.selbsttest === "1") {
    try {
      const z = String(Date.now());
      await put("test/selbsttest.json", z, { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
      const r = await get("test/selbsttest.json", { access: "private", useCache: false });
      const t = r ? await new Response(r.stream).text() : null;
      return res.status(200).json({ ok: t === z });
    } catch (e) { return res.status(500).json({ fehler: String(e.message || e) }); }
  }
  if (req.method !== "POST") return res.status(405).json({ fehler: "nur POST" });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  const name = String(b?.name || "").trim().toLowerCase().replace(/\s+/g, " ");
  const pin = String(b?.pin || "");
  if (!name || name.length > 30 || !/^\d{4}$/.test(pin)) return res.status(400).json({ fehler: "name/pin" });
  const p = pfad(name, pin);
  try {
    if (b.aktion === "laden") {
      const r = await get(p, { access: "private", useCache: false });
      if (!r) return res.status(200).json({ stand: null });
      const text = await new Response(r.stream).text();
      return res.status(200).json({ stand: JSON.parse(text) });
    }
    if (b.aktion === "speichern") {
      const text = JSON.stringify(b.stand || {});
      if (text.length > 100000) return res.status(413).json({ fehler: "zu groß" });
      await put(p, text, { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
      // Einmal am Tag eine Kopie unter verlauf/, damit sich ein Stand nach einem Fehler wiederherstellen lässt
      if (b.tagessicherung) {
        const tag = new Date().toISOString().slice(0, 10);
        await put(p.replace(/^staende\//, "verlauf/").replace(/\.json$/, "/" + tag + ".json"), text, { access: "private", contentType: "application/json", addRandomSuffix: false, allowOverwrite: true });
      }
      return res.status(200).json({ ok: true });
    }
    return res.status(400).json({ fehler: "aktion" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ fehler: "speicher" });
  }
};
