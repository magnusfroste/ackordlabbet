#!/usr/bin/env node
/* verify.cjs – Ackordlabbet. Oberoende ackordtabell + regler från katalogen.
   Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
const HERE = __dirname;
const PUB = path.join(HERE, "public");
let fel = 0, ok = 0;
function kolla(namn, villkor, extra) {
  if (villkor) { ok++; } else { fel++; console.log("FEL:", namn, extra === undefined ? "" : extra); }
}
const läs = (p) => fs.readFileSync(path.join(PUB, p), "utf8");

/* 1. Oberoende tabell: ackord skrivna för hand, inte lästa ur data.js */
const TABELL = {
  "C": ["C", "E", "G"], "F": ["F", "A", "C"], "G": ["G", "B", "D"],
  "Am": ["A", "C", "E"], "Em": ["E", "G", "B"],
  "D": ["D", "F#", "A"], "A": ["A", "C#", "E"], "E": ["E", "G#", "B"],
  "Bm": ["B", "D", "F#"], "Gm": ["G", "A#", "D"],
  "G7": ["G", "B", "D", "F"], "C7": ["C", "E", "G", "A#"],
  "Dm7": ["D", "F", "A", "C"], "Am7": ["A", "C", "E", "G"], "Fmaj7": ["F", "A", "C", "E"]
};
const SVENSKA = { "C#": "Ciss", "D#": "Dess", "F#": "Fiss", "G#": "Giss", "A#": "Bess" };

/* ladda data.js i en låtsad window */
const vm = require("vm");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(läs("data.js"), ctx);
const D = ctx.window.ACK;

kolla("data.js laddar", !!D && Array.isArray(D.UPPGIFTER));
kolla("15 uppgifter", D.UPPGIFTER.length === 15, D.UPPGIFTER.length);
[1, 2, 3].forEach((n) => kolla("5 uppgifter i nivå " + n,
  D.UPPGIFTER.filter((u) => u.niva === n).length === 5));
kolla("unika ackordsymboler", new Set(D.UPPGIFTER.map((u) => u.symbol)).size === 15);

/* varje uppgift mot den oberoende tabellen */
D.UPPGIFTER.forEach((u) => {
  const rätt = (TABELL[u.symbol] || []).slice().sort().join(",");
  const egen = (u.toner || []).slice().sort().join(",");
  kolla("ackord " + u.symbol + " har rätt toner", rätt !== "" && rätt === egen, "tabell=" + rätt + " data=" + egen);
  kolla("ackord " + u.symbol + " har 3 eller 4 toner", u.toner.length === (u.symbol.match(/7/) ? 4 : 3));
  kolla("ackord " + u.symbol + " har förklaring", typeof u.forklaring === "string" && u.forklaring.length > 25);
  /* förklaringen ska namnge varje ton, med svenskt namn för de svarta */
  u.toner.forEach((t) => {
    const namn = SVENSKA[t] || t;
    kolla("förklaring till " + u.symbol + " nämner " + namn, u.forklaring.includes(namn), u.forklaring);
  });
  kolla("ackord " + u.symbol + " har sagt namn", typeof u.sagd === "string" && u.sagd.length > 1);
  u.toner.forEach((t) => kolla("ton " + t + " finns i MIDI", typeof D.MIDI[t] === "number" && D.MIDI[t] >= 60 && D.MIDI[t] <= 71));
});

/* 2. ingen talsyntes någonstans */
const filer = ["index.html", "app.js", "data.js", "styles.css", "ljud/rosten.js", "ljud/lines.js"];
filer.forEach((f) => kolla("ingen speechSynthesis i " + f, !läs(f).includes("speechSynthesis")));

/* 3. rösten täcker varje rad appen säger */
const lines = {};
vm.runInContext(läs("ljud/lines.js"), Object.assign(ctx, { window: { __ROST: lines } }) && ctx);
const ROST = ctx.window.__ROST || {};
const rader = [];
D.NIVAER.forEach((n) => rader.push(n.intro));
D.UPPGIFTER.forEach((u) => { rader.push(D.FRAGA + " " + u.sagd + "."); rader.push("Rätt! " + u.forklaring); });
rader.push(...D.FEL, D.NIVA_KLAR, D.ALLA_KLARA, D.SLUT_RAD,
  "Välj minst en tangent först.", "Tryck på några tangenter först.");
rader.forEach((r) => {
  const id = ROST[r];
  kolla("röstfil för: " + r.slice(0, 46), !!id, id);
  if (id) {
    const p = path.join(PUB, "ljud", id + ".mp3");
    kolla("mp3 finns: " + id, fs.existsSync(p) && fs.statSync(p).size > 400);
  }
});
kolla("minst 30 röstade rader", Object.keys(ROST).length >= 30, Object.keys(ROST).length);
kolla("frågerader är röstade", rader.filter((r) => r.startsWith(D.FRAGA)).every((r) => !!ROST[r]));

/* 4. index.html */
const html = läs("index.html");
kolla("lang=sv", /<html lang="sv">/.test(html));
kolla("viewport", /name="viewport"[^>]*width=device-width/.test(html));
kolla("manifest", html.includes('rel="manifest"'));
kolla("kotten.js", html.includes("https://www.skolappar.org/kotten.js"));
kolla("touch-action i css", läs("styles.css").includes("touch-action:manipulation"));
kolla("ingen extern länk ut", !/(https?:\/\/)(?!www\.skolappar\.org)[a-z0-9.-]+/i.test(html.replace(/https:\/\/www\.skolappar\.org/g, "")), "");
kolla("prefers-reduced-motion", läs("styles.css").includes("prefers-reduced-motion"));
kolla("vuxen-sektion", html.includes("För dig som är vuxen"));
kolla("Lgr22-citat ordagrant", html.includes("Musiksymboler, grafisk notation, ackordbeteckningar och grundläggande notkännedom."));
kolla("version 1 i meta", /skolappar:version" content="1"/.test(html));
kolla("inga konton/inloggning", !/inlogg|logga in|e-post|password/i.test(html + läs("app.js")));
kolla("klasslägeshändelser", ["round_start", "round_done", "level", "hint", "sound_off"].every((e) => läs("app.js").includes('"' + e + '"')));

/* 5. kortbild */
const kort = path.join(PUB, "kort.png");
if (!fs.existsSync(kort)) { kolla("kort.png finns", false); }
else {
  const b = fs.readFileSync(kort);
  const w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  kolla("kort.png är 1200x900", w === 1200 && h === 900, w + "x" + h);
}

/* 6. ikoner */
["icon-192.png", "icon-512.png", "favicon-48.png", "apple-touch-icon.png", "icon-maskable-512.png", "favicon.svg"]
  .forEach((f) => kolla("ikon finns: " + f, fs.existsSync(path.join(PUB, f))));

console.log(`\n${ok} kontroller ok, ${fel} fel`);
process.exit(fel ? 1 : 0);
