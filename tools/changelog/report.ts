/**
 * Client-facing change log presentation: one long, editorial page per month.
 * Run: npm run changelog:report -- [--month YYYY-MM]
 *
 * Reads changelog/<YYYY-MM>.md and writes reports/changelog-<YYYY-MM>.html (reports/ is
 * git-ignored). Internal entries and commit hashes are never shown. The page is written as a
 * body fragment (no <html>/<head>) so it publishes as-is as a claude.ai Artifact; it also opens
 * fine in a browser. Design: black ground, Bricolage Grotesque display, Inter text, numbered
 * chapters, one green colour-block chapter, pill buttons. Keep this look for future reports.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const month = args.includes("--month") ? args[args.indexOf("--month") + 1] : new Date().toISOString().slice(0, 7);
if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {
  console.error(`Invalid --month "${month}", expected YYYY-MM`);
  process.exit(2);
}

const file = join("changelog", `${month}.md`);
if (!existsSync(file)) {
  console.error(`No ${file}`);
  process.exit(1);
}

// --- parse -----------------------------------------------------------------------------------

type Entry = { date: string; text: string; value?: number };
const SECTIONS = ["Added", "Updated", "Removed", "Fixed", "Complimentary"] as const;
type Section = (typeof SECTIONS)[number];

const ENTRY = /^- (\d{4}-\d{2}-\d{2}) — (.+?) \(([^()]+)\)(?: — complimentary, worth ₹([\d,]+(?:\.\d+)?))?\s*$/;
const entries = Object.fromEntries(SECTIONS.map((s) => [s, [] as Entry[]])) as Record<Section, Entry[]>;
const notes = { insights: [] as string[], next: [] as string[] };

let current: Section | "insights" | "next" | null = null;
for (const raw of readFileSync(file, "utf8").split("\n")) {
  const h2 = raw.match(/^## (.+)$/);
  const h3 = raw.match(/^### (.+)$/);
  if (h2) current = (SECTIONS as readonly string[]).includes(h2[1].trim()) ? (h2[1].trim() as Section) : null;
  else if (h3) current = /insight/i.test(h3[1]) ? "insights" : /next/i.test(h3[1]) ? "next" : null;
  else if (raw.startsWith("- ") && current) {
    if (current === "insights" || current === "next") notes[current].push(raw.slice(2).trim());
    else {
      const m = raw.match(ENTRY);
      if (m) entries[current].push({ date: m[1], text: m[2], value: m[4] ? Number(m[4].replace(/,/g, "")) : undefined });
    }
  }
}
for (const s of SECTIONS) entries[s].sort((a, b) => a.date.localeCompare(b.date));

// --- helpers ---------------------------------------------------------------------------------

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const [y, mo] = month.split("-").map(Number);
const monthName = new Date(Date.UTC(y, mo - 1, 1)).toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
const day = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

const total = SECTIONS.reduce((n, s) => n + entries[s].length, 0);
const freeValue = entries.Complimentary.reduce((n, e) => n + (e.value ?? 0), 0);

const COPY: Record<Section, { id: string; title: string; head: string; sub: (n: number) => string }> = {
  Added: { id: "added", title: "Added", head: "New on your site.", sub: (n) => `${plural(n, "addition")} this month.` },
  Updated: { id: "updated", title: "Updated", head: "Improved and refreshed.", sub: (n) => `${plural(n, "update")} to pages, photos and wording.` },
  Removed: { id: "removed", title: "Removed", head: "Taken off the site.", sub: (n) => `${plural(n, "change")}, all reversible.` },
  Fixed: { id: "fixed", title: "Fixed", head: "Put right.", sub: (n) => `${plural(n, "fix", "fixes")} to things that were wrong.` },
  Complimentary: { id: "free", title: "Complimentary", head: "On the house.", sub: (n) => `${plural(n, "piece")} of work at no charge.` },
};

const present = SECTIONS.filter((s) => entries[s].length > 0);
const hasNotes = notes.insights.length + notes.next.length > 0;

// --- render ----------------------------------------------------------------------------------

const rows = (list: Entry[]) =>
  `<ol class="rows">${list
    .map((e) => `<li class="row rv"><time datetime="${e.date}">${day(e.date)}</time><p class="copy">${esc(e.text)}</p></li>`)
    .join("")}</ol>`;

const cards = (list: Entry[]) =>
  `<ol class="cards">${list
    .map((e) => `<li class="bcard card"><time datetime="${e.date}">${day(e.date)}</time><p class="copy">${esc(e.text)}</p></li>`)
    .join("")}</ol>`;

const chapter = (s: Section, i: number) => {
  const c = COPY[s];
  const n = entries[s].length;
  const num = `${String(i + 1).padStart(2, "0")} · ${c.title}`;
  if (s === "Updated")
    return `<section id="${c.id}" class="band"><div class="wrap">
      <p class="eyebrow on-band">${num}</p>
      <h2 class="disp h2 rv">${c.head} <span class="band-dim">${c.sub(n)}</span></h2>
      ${cards(entries[s])}
    </div></section>`;
  if (s === "Fixed")
    return `<section id="${c.id}" class="chap"><div class="wrap">
      <p class="eyebrow">${num}</p>
      <h2 class="disp h2 rv">${c.head} <span class="dim">${c.sub(n)}</span></h2>
      <div class="panel">${rows(entries[s])}</div>
    </div></section>`;
  if (s === "Complimentary")
    return `<section id="${c.id}" class="chap"><div class="wrap">
      <p class="eyebrow">${num}</p>
      <h2 class="disp h2 rv">${c.head} <span class="dim">${c.sub(n)}</span></h2>
      <div class="free">
        <div class="free-total"><p class="eyebrow">Value this month</p><p class="disp big">${inr(freeValue)}</p></div>
        <ol class="free-list">${entries[s]
          .map((e) => `<li><time datetime="${e.date}">${day(e.date)}</time><p class="copy">${esc(e.text)}</p><span class="val">${e.value ? inr(e.value) : ""}</span></li>`)
          .join("")}</ol>
      </div>
    </div></section>`;
  return `<section id="${c.id}" class="chap"><div class="wrap">
    <p class="eyebrow">${num}</p>
    <h2 class="disp h2 rv">${c.head} <span class="dim">${c.sub(n)}</span></h2>
    ${rows(entries[s])}
  </div></section>`;
};

const notesChapter = hasNotes
  ? `<section id="next" class="chap"><div class="wrap">
      <p class="eyebrow">${String(present.length + 1).padStart(2, "0")} · Looking ahead</p>
      <h2 class="disp h2 rv">What we learned. <span class="dim">What comes next.</span></h2>
      <div class="split">
        ${notes.insights.length ? `<div><p class="eyebrow mute">Insights</p><ul class="plain">${notes.insights.map((t) => `<li class="lead">${esc(t)}</li>`).join("")}</ul></div>` : ""}
        ${notes.next.length ? `<div><p class="eyebrow mute">Next month</p><ol class="steps">${notes.next.map((t, i) => `<li><span class="n">${i + 1}</span><span class="lead">${esc(t)}</span></li>`).join("")}</ol></div>` : ""}
      </div>
    </div></section>`
  : "";

const stats = present
  .filter((s) => s !== "Complimentary")
  .map((s) => `<a class="stat" href="#${COPY[s].id}"><span class="disp num">${entries[s].length}</span><span class="lbl">${COPY[s].title}</span></a>`)
  .join("");

const marqueeItems = present.map((s) => COPY[s].title).concat(["GreenPulse Wellness"]);
const marqueeRun = marqueeItems.map((t) => `<span>${t}</span><i aria-hidden="true"></i>`).join("");

const html = `<title>GreenPulse ${monthName} ${y} Changes</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Inter:wght@400..700&display=swap">
<style>
/* Layout: single-scroll editorial report, numbered chapters, one full-bleed green colour block. */
:root{
  color-scheme:dark;
  --ink:#000;          /* page ground */
  --paper:#F2F6F3;     /* main text, white panel */
  --mute:#A0A9A4;      /* secondary text */
  --dim:#66706B;       /* headline second clause */
  --line:#1F2723;      /* hairlines */
  --card:#0A100D;      /* dark cards */
  --leaf:#3FDC8C;      /* bright accent: eyebrows, numbers */
  --grove:#0B7444;     /* colour-block chapter */
  --forest:#02170D;    /* cards and headline on the block */
  --mint:#C3EFD8;      /* soft text on the block */
  --panel-ink:#0B120E; /* text on white panel */
  --panel-mute:#3C4741;
  --display:'Bricolage Grotesque','Arial Black',Impact,system-ui,sans-serif;
  --text:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--ink);color:var(--paper);font-family:var(--text);overflow-x:clip}
body::before{content:"";position:fixed;inset:0 0 auto;height:env(safe-area-inset-top,0px);z-index:60;background:var(--ink)}
*,*::before,*::after{box-sizing:border-box}
a{color:inherit;text-decoration:none}
a:focus-visible{outline:2px solid var(--leaf);outline-offset:4px;border-radius:6px}
ol,ul{list-style:none;margin:0;padding:0}
section[id]{scroll-margin-top:64px}
.disp{font-family:var(--display);font-weight:800;letter-spacing:-.035em;line-height:.96;margin:0;text-wrap:balance}
.eyebrow{font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--leaf);margin:0}
.eyebrow.mute{color:var(--mute)}
.lead{font-size:clamp(18px,1.9vw,24px);line-height:1.45;margin:0;text-wrap:pretty}
.copy{font-size:17px;line-height:1.62;margin:0;text-wrap:pretty}
.dim{color:var(--dim)}
.wrap{max-width:1240px;margin:0 auto;padding-left:max(clamp(20px,5vw,64px),env(safe-area-inset-left,0px));padding-right:max(clamp(20px,5vw,64px),env(safe-area-inset-right,0px))}
.h2{font-size:clamp(38px,6.2vw,88px);margin-top:24px;max-width:1120px}

/* header */
header{position:sticky;top:env(safe-area-inset-top,0px);z-index:50;background:rgba(0,0,0,.74);backdrop-filter:saturate(180%) blur(20px);-webkit-backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(255,255,255,.08)}
header .wrap{display:flex;align-items:center;justify-content:space-between;gap:4px 28px;flex-wrap:wrap;padding-block:6px}
.word{font-family:var(--display);font-weight:800;letter-spacing:-.02em;font-size:19px;padding:10px 0}
.word span{color:var(--leaf)}
nav{display:flex;gap:0 26px;flex-wrap:wrap}
.nl{display:inline-block;padding:13px 2px;color:var(--mute);font-size:13px;font-weight:500;transition:color .2s ease}
.nl:hover{color:var(--paper)}

/* hero */
.hero .wrap{padding-block:clamp(64px,9vw,128px) clamp(48px,6vw,80px);text-align:center}
.pill{display:inline-block;padding:10px 20px;border:1px solid rgba(255,255,255,.2);border-radius:999px;color:var(--paper);letter-spacing:.14em}
.h1{font-size:clamp(50px,9.6vw,140px);margin:34px auto 0;max-width:1200px}
.h1 span{color:var(--leaf)}
.hero .lead{max-width:700px;margin:34px auto 0;color:var(--mute)}
.btns{display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:42px}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 30px;border-radius:999px;font-size:16px;font-weight:600;transition:transform .25s ease}
.btn:hover{transform:translateY(-2px)}
.btn.solid{background:var(--paper);color:var(--ink);border:1px solid var(--paper)}
.btn.ghost{color:var(--paper);border:1px solid rgba(255,255,255,.3)}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:1px;margin-top:clamp(56px,7vw,96px);background:var(--line);border:1px solid var(--line);border-radius:24px;overflow:hidden;text-align:left}
.stat{background:var(--ink);padding:26px 28px;display:flex;flex-direction:column;gap:10px;transition:background .25s ease}
.stat:hover{background:var(--card)}
.num{font-size:clamp(48px,6vw,80px);font-variant-numeric:tabular-nums}
.lbl{font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--mute)}

/* marquee */
.marq-wrap{overflow:hidden;border-block:1px solid var(--line);padding-block:22px}
.marq{display:flex;width:max-content;animation:marq 42s linear infinite}
.marq div{display:flex;align-items:center}
.marq span{font-family:var(--display);font-weight:800;letter-spacing:-.03em;font-size:clamp(28px,4vw,52px);color:var(--dim);padding:0 28px;white-space:nowrap}
.marq i{width:14px;height:14px;border-radius:50%;background:var(--leaf);flex:none}
@keyframes marq{from{transform:translateX(0)}to{transform:translateX(-50%)}}

/* chapters */
.chap{padding-block:clamp(88px,12vw,160px) 0}
.chap:last-of-type{padding-bottom:clamp(88px,12vw,160px)}
.rows{margin-top:clamp(40px,5vw,72px);border-top:1px solid var(--line)}
.row{display:grid;grid-template-columns:110px minmax(0,1fr);gap:8px 32px;padding:22px 0;border-bottom:1px solid var(--line)}
.row time,.bcard time,.free-list time{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--leaf);padding-top:4px;font-variant-numeric:tabular-nums}
.row .copy{max-width:72ch}
@media (max-width:560px){.row{grid-template-columns:1fr}}

/* colour block */
.band{background:var(--grove);color:#fff;padding-block:clamp(80px,11vw,150px);margin-top:clamp(88px,12vw,160px)}
.band + .chap{padding-top:clamp(88px,12vw,160px)}
.eyebrow.on-band{color:#fff}
.band .h2{color:var(--forest)}
.band-dim{color:var(--mint)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr));gap:16px;margin-top:clamp(40px,5vw,64px)}
.bcard{background:var(--forest);border-radius:24px;padding:26px 28px;display:flex;flex-direction:column;gap:12px;min-width:0}
.bcard time{color:var(--leaf)}
.bcard .copy{color:var(--mint);font-size:16px}
.card{transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.card:hover{transform:translateY(-6px)}

/* white panel */
.panel{background:var(--paper);color:var(--panel-ink);border-radius:32px;padding:clamp(20px,4vw,56px);margin-top:clamp(40px,5vw,64px)}
.panel .rows{margin-top:0;border-top:0}
.panel .row{border-color:rgba(0,0,0,.12)}
.panel .row:last-child{border-bottom:0}
.panel time{color:var(--grove)}
.panel .copy{color:var(--panel-mute)}

/* complimentary */
.free{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:20px;margin-top:clamp(40px,5vw,64px)}
.free-total{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:30px;display:flex;flex-direction:column;justify-content:space-between;gap:24px}
.big{font-size:clamp(56px,7vw,96px);color:var(--leaf);font-variant-numeric:tabular-nums}
.free-list li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 20px;padding:20px 0;border-bottom:1px solid var(--line)}
.free-list time{grid-column:1/-1}
.val{font-family:var(--display);font-weight:700;font-size:20px;font-variant-numeric:tabular-nums}

/* notes */
.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:40px clamp(28px,5vw,72px);margin-top:clamp(40px,5vw,72px)}
.plain,.steps{display:flex;flex-direction:column;gap:20px;margin-top:22px}
.plain li{padding-left:22px;position:relative}
.plain li::before{content:"";position:absolute;left:0;top:.6em;width:8px;height:8px;border-radius:50%;background:var(--leaf)}
.steps li{display:flex;gap:16px;align-items:baseline}
.steps .n{font-size:13px;font-weight:600;color:var(--leaf);width:16px;flex:none}

footer{border-top:1px solid var(--line)}
footer .wrap{padding-block:56px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;color:var(--mute);font-size:14px}

@keyframes rv{from{opacity:.001;transform:translateY(48px)}to{opacity:1;transform:none}}
@supports (animation-timeline:view()){.rv{animation:rv linear both;animation-timeline:view();animation-range:entry 0% entry 45%}}
@media (prefers-reduced-motion:reduce){.marq,.rv{animation:none}.card,.btn{transition:none}}
</style>

<header><div class="wrap">
  <a href="#top" class="word" aria-label="Back to the top">GreenPulse<span>.</span></a>
  <nav aria-label="Sections">${present.map((s) => `<a href="#${COPY[s].id}" class="nl">${COPY[s].title}</a>`).join("")}${hasNotes ? `<a href="#next" class="nl">What's next</a>` : ""}</nav>
</div></header>

<section id="top" class="hero"><div class="wrap">
  <p class="eyebrow pill">Website report · ${monthName} ${y}</p>
  <h1 class="disp h1">${monthName}, in <span>${total} changes.</span></h1>
  <p class="lead">Everything we added, improved and fixed on the GreenPulse Wellness website this month, in plain words.</p>
  <div class="btns">
    <a href="#${present[0] ? COPY[present[0]].id : "top"}" class="btn solid">Read the report</a>
    ${hasNotes ? `<a href="#next" class="btn ghost">What's next</a>` : freeValue ? `<a href="#free" class="btn ghost">Free extras</a>` : ""}
  </div>
  <div class="stats">${stats}</div>
</div></section>

<div class="marq-wrap" aria-hidden="true"><div class="marq"><div>${marqueeRun}${marqueeRun}</div><div>${marqueeRun}${marqueeRun}</div></div></div>

${present.map(chapter).join("\n")}
${notesChapter}

<footer><div class="wrap">
  <span class="word">GreenPulse<span>.</span></span>
  <span>${monthName} ${y} website change log</span>
</div></footer>
`;

mkdirSync("reports", { recursive: true });
const out = join("reports", `changelog-${month}.html`);
writeFileSync(out, html);
console.log(`${out}  (${total} entries: ${present.map((s) => `${entries[s].length} ${s.toLowerCase()}`).join(", ")})`);
