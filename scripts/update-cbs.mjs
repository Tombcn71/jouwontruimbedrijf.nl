// Haalt de nieuwste CBS-tabellen "Kerncijfers wijken en buurten" op en schrijft app/(site)/data/cbs-wijken.json.
// Het CBS publiceert in stappen: eerst de bevolking, later de woningen. Daarom nemen we per onderdeel de nieuwste tabel waarin het al ingevuld is.
// Gebruik: node scripts/update-cbs.mjs   (elk jaar draaien)
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const UIT = path.join(ROOT, "app/(site)/data/cbs-wijken.json");
const BRON = path.join(ROOT, "app/(site)/data/cbs-bron.json");
const BASIS = "https://opendata.cbs.nl/ODataApi/OData";
const GM = { "den-haag": "0518", rotterdam: "0599", leiden: "0546", dordrecht: "0505", zoetermeer: "0637", delft: "0503", gouda: "0513", "alphen-aan-den-rijn": "0484", schiedam: "0606", vlaardingen: "0622", amsterdam: "0363", haarlem: "0392", zaanstad: "0479", alkmaar: "0361", amstelveen: "0362", hilversum: "0402", purmerend: "0439", haarlemmermeer: "0394", "den-helder": "0400", hoorn: "0405", utrecht: "0344", amersfoort: "0307", houten: "0321", nieuwegein: "0356", zeist: "0355", veenendaal: "0345", soest: "0342", woerden: "0632", ijsselstein: "0353", vijfheerenlanden: "1961" };

const get = async (url, n = 4) => { for (let i = 0; i < n; i++) { try { const r = await fetch(url); if (r.ok) { const j = await r.json(); if (j.value) return j.value; } } catch {} await new Promise((r) => setTimeout(r, 2500)); } throw new Error("Ophalen mislukt: " + url); };
const q = (p) => Object.entries(p).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
const norm = (s) => s.replace(/^(Wijk|Buurt) \d+\s*/, "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");

const ts = fs.readFileSync(path.join(ROOT, "app/(site)/wijken.ts"), "utf8");
const WIJKEN = eval("(" + ts.match(/export const WIJKEN[^=]*=\s*(\{[\s\S]*\});/)[1] + ")");

// De drie nieuwste tabellen
const tabellen = await get("https://opendata.cbs.nl/ODataCatalog/Tables?" + q({ $format: "json", $filter: "substringof('Kerncijfers wijken en buurten',Title)", $select: "Identifier,Title,Period", $orderby: "Period desc", $top: 3 }));
console.log("Tabellen:", tabellen.map((t) => t.Title).join(" | "));

async function haal(tabel) {
  const props = await get(`${BASIS}/${tabel}/DataProperties?` + q({ $format: "json", $select: "Key,Title", $top: 400 }));
  const zoek = (prefix) => props.find((x) => x.Key.replace(/_\d+$/, "") === prefix)?.Key;
  const oud = zoek("k_65JaarOfOuder") ? [zoek("k_65JaarOfOuder")] : [zoek("k_65JaarTot80Jaar"), zoek("k_80JaarOfOuder")];
  const bevolking = { i: zoek("AantalInwoners"), h: zoek("HuishoudensTotaal"), e: zoek("Eenpersoonshuishoudens"), k: zoek("HuishoudensMetKinderen"), g: zoek("GemiddeldeHuishoudensgrootte"), d: zoek("Bevolkingsdichtheid") };
  const woning = { w: zoek("Woningvoorraad"), z: zoek("GemiddeldeWOZWaardeVanWoningen"), eg: zoek("PercentageEengezinswoning"), mg: zoek("PercentageMeergezinswoning"), ko: zoek("Koopwoningen"), hu: zoek("HuurwoningenTotaal"), co: zoek("InBezitWoningcorporatie"), nb: zoek("BouwjaarAfgelopenTienJaar") };
  const select = ["WijkenEnBuurten", ...Object.values(bevolking), ...Object.values(woning), ...oud].join(",");
  const per = {};
  for (const [stad, lijst] of Object.entries(WIJKEN)) {
    const gm = GM[stad];
    const namen = Object.fromEntries((await get(`${BASIS}/${tabel}/WijkenEnBuurten?` + q({ $format: "json", $select: "Key,Title", $filter: `startswith(Key,'WK${gm}')` }))).map((x) => [x.Key.trim(), x.Title]));
    const wk = Object.fromEntries((await get(`${BASIS}/${tabel}/TypedDataSet?` + q({ $format: "json", $select: select, $filter: `startswith(WijkenEnBuurten,'WK${gm}')` }))).map((x) => [x.WijkenEnBuurten.trim(), x]));
    const bu = await get(`${BASIS}/${tabel}/WijkenEnBuurten?` + q({ $format: "json", $select: "Key,Title", $filter: `startswith(Key,'BU${gm}')` }));
    const buData = Object.fromEntries((await get(`${BASIS}/${tabel}/TypedDataSet?` + q({ $format: "json", $select: `WijkenEnBuurten,${woning.w}`, $filter: `startswith(WijkenEnBuurten,'BU${gm}')` }))).map((x) => [x.WijkenEnBuurten.trim(), x[woning.w]]));
    const cand = Object.fromEntries(Object.entries(namen).map(([k, v]) => [norm(v), k]));
    for (const w of lijst) {
      const n = norm(w.naam); let sl = cand[n];
      if (!sl) for (const [cn, k] of Object.entries(cand)) if (n && (cn.includes(n) || n.includes(cn))) { sl = k; break; }
      const r = sl && wk[sl]; if (!r) continue;
      const pre = "BU" + sl.slice(2);
      const buurten = bu.filter((b) => buData[b.Key.trim()] && b.Key.trim().startsWith(pre)).map((b) => [b.Title.replace(/^Buurt \d+\s*/, ""), buData[b.Key.trim()]]).sort((a, b) => b[1] - a[1]);
      const o = oud.every((c) => r[c] != null) ? oud.reduce((a, c) => a + r[c], 0) : null;
      per[`${stad}/${w.slug}`] = { bev: r[bevolking.i] != null && r[bevolking.h] != null && o != null ? { i: r[bevolking.i], o, h: r[bevolking.h], e: r[bevolking.e], k: r[bevolking.k], g: r[bevolking.g], d: r[bevolking.d] } : null, won: r[woning.w] ? { w: r[woning.w], z: r[woning.z], eg: r[woning.eg], mg: r[woning.mg], ko: r[woning.ko], hu: r[woning.hu], co: r[woning.co], nb: r[woning.nb] } : null, b: buurten.slice(0, 8), bn: buurten.length };
    }
    console.log(tabel, stad, Object.keys(per).filter((k) => k.startsWith(stad + "/")).length + "/" + lijst.length);
  }
  return per;
}

const jaren = {}; const uit = {};
const gehaald = [];
for (const t of tabellen) gehaald.push({ jaar: t.Period.slice(0, 4), per: await haal(t.Identifier) });
for (const [stad, lijst] of Object.entries(WIJKEN)) for (const w of lijst) {
  const k = `${stad}/${w.slug}`;
  const bev = gehaald.find((t) => t.per[k]?.bev); const won = gehaald.find((t) => t.per[k]?.won);
  if (!won) continue; // zonder woningen tonen we de wijk niet met cijfers
  const b = bev?.per[k].bev ?? { i: null, o: null, h: null, e: null, k: null, g: null, d: null };
  const wo = won.per[k].won;
  uit[k] = { ...b, ...wo, b: won.per[k].b, bn: won.per[k].bn };
  if (bev) jaren.bevolking = Math.max(jaren.bevolking ?? 0, +bev.jaar);
  jaren.woningen = Math.max(jaren.woningen ?? 0, +won.jaar);
}
fs.writeFileSync(UIT, JSON.stringify(uit), "utf8");
fs.writeFileSync(BRON, JSON.stringify({ ...jaren, bijgewerkt: new Date().toISOString().slice(0, 10) }), "utf8");
const mist = Object.entries(WIJKEN).flatMap(([s, l]) => l.map((w) => `${s}/${w.slug}`)).filter((k) => !uit[k]);
console.log(`Klaar: ${Object.keys(uit).length} wijken. Bevolking ${jaren.bevolking}, woningen ${jaren.woningen}. Zonder gegevens (${mist.length}): ${mist.join(", ")}`);
