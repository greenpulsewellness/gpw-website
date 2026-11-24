/**
 * One combined traffic report from Google Analytics 4 and Google Search Console.
 *
 *   npm run analytics                      # last 28 days
 *   npm run analytics -- --days 7
 *   npm run analytics -- --start 2026-10-01 --end 2026-10-31
 *   npm run analytics -- --json            # raw JSON instead of the text report
 *
 * Auth and API helpers live in ./google.ts. For the client-facing monthly PDF, see ./monthly.ts.
 *
 * Note: GA4 only loads after cookie consent on the site, so its user counts are a consented
 * sample. Vercel Analytics (cookieless) is the better source for raw visitor totals.
 */
import { ga4 as ga4Query, getAccessToken, gsc as gscQuery, type Row } from "./google";

// ---------- args ----------
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const asJson = args.includes("--json");
const isoDate = (d: Date) => d.toISOString().slice(0, 10);
const daysAgo = (n: number) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};
const days = Number(flag("days") ?? 28);
const start = flag("start") ?? isoDate(daysAgo(days));
const end = flag("end") ?? isoDate(daysAgo(1));
for (const [k, v] of Object.entries({ start, end })) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new Error(`--${k} must be YYYY-MM-DD, got "${v}"`);
}

const range = { start, end };
const ga4 = (token: string, dimensions: string[], metrics: string[], limit = 10, orderBy?: string) =>
  ga4Query(token, range, dimensions, metrics, { limit, orderBy });
const gsc = (token: string, dimensions: string[], rowLimit = 10) => gscQuery(token, range, dimensions, rowLimit);

// ---------- formatting ----------
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const num = (n: number) => n.toLocaleString("en-IN");
const pos = (n: number) => n.toFixed(1);
const shortUrl = (u: string) => {
  const path = u.replace(/^https?:\/\/(www\.)?greenpulsewellness\.com/, "") || "/";
  return /^https?:\/\/www\./.test(u) ? path : `${path} (no-www)`;
};
const byClicksThenImpr = (a: Row, b: Row) =>
  (b.clicks as number) - (a.clicks as number) || (b.impressions as number) - (a.impressions as number);

function table(rows: Row[], cols: [string, string, (v: never) => string][]) {
  if (!rows.length) return "  (no data)\n";
  const cells = rows.map((r) => cols.map(([key, , fmt]) => fmt(r[key] as never)));
  const widths = cols.map(([, h], i) => Math.max(h.length, ...cells.map((c) => c[i].length)));
  const line = (vals: string[]) =>
    "  " + vals.map((v, i) => (i === 0 ? v.padEnd(widths[i]) : v.padStart(widths[i]))).join("   ");
  return [line(cols.map(([, h]) => h)), line(widths.map((w) => "-".repeat(w))), ...cells.map(line)].join("\n") + "\n";
}
const str = (v: string) => String(v);
const int = (v: number) => num(v);

// ---------- main ----------
async function main() {
  const token = await getAccessToken();

  const [gaTotals, gaPages, gaChannels, gaCountries, gaDevices, gaEvents, scTotals, scAllPages, scCountries, scCandidates] =
    await Promise.all([
      ga4(token, [], ["activeUsers", "newUsers", "sessions", "screenPageViews", "engagementRate", "averageSessionDuration", "keyEvents"], 1),
      ga4(token, ["pagePath"], ["screenPageViews", "activeUsers"], 10, "screenPageViews"),
      ga4(token, ["sessionDefaultChannelGroup"], ["sessions", "activeUsers"], 10, "sessions"),
      ga4(token, ["country"], ["activeUsers"], 8, "activeUsers"),
      ga4(token, ["deviceCategory"], ["activeUsers"], 5, "activeUsers"),
      ga4(token, ["eventName"], ["eventCount"], 15, "eventCount"),
      gsc(token, [], 1),
      gsc(token, ["page"], 500),
      gsc(token, ["country"], 5),
      gsc(token, ["query"], 500),
    ]);

  // The API's default order breaks ties alphabetically, so rank locally.
  const scQueries = [...scCandidates].sort(byClicksThenImpr).slice(0, 15);
  const scPages = [...scAllPages].sort(byClicksThenImpr).slice(0, 10);

  // Page-1/2 searches with impressions but few clicks: titles/descriptions worth improving.
  const opportunities = scCandidates
    .filter((r) => (r.position as number) <= 15 && (r.impressions as number) >= 10)
    .sort((a, b) => (b.impressions as number) - (a.impressions as number))
    .slice(0, 10);

  const data = {
    range: { start, end },
    ga4: { totals: gaTotals[0] ?? {}, pages: gaPages, channels: gaChannels, countries: gaCountries, devices: gaDevices, events: gaEvents },
    searchConsole: { totals: scTotals[0] ?? {}, queries: scQueries, pages: scPages, countries: scCountries, opportunities },
  };

  if (asJson) {
    console.log(JSON.stringify(data, null, 2));
    return;
  }

  const t = data.ga4.totals as Row;
  const s = data.searchConsole.totals as Row;
  const out: string[] = [];
  out.push(`\nGreen Pulse Wellness — traffic report  ${start} → ${end}\n${"=".repeat(60)}\n`);

  out.push("GOOGLE SEARCH (Search Console)\n");
  out.push(
    `  Clicks ${int(Number(s.clicks ?? 0))}   Impressions ${int(Number(s.impressions ?? 0))}   ` +
      `CTR ${pct(Number(s.ctr ?? 0))}   Avg position ${pos(Number(s.position ?? 0))}\n`,
  );
  out.push("\n  Top searches\n");
  out.push(table(scQueries, [["query", "Query", str], ["clicks", "Clicks", int], ["impressions", "Impr.", int], ["position", "Pos.", pos]]));
  out.push("\n  Quick wins (page 1–2, ≥10 impressions — improve title/description to earn clicks)\n");
  out.push(table(opportunities, [["query", "Query", str], ["clicks", "Clicks", int], ["impressions", "Impr.", int], ["position", "Pos.", pos]]));
  out.push("\n  Top pages from Google\n");
  out.push(table(scPages.map((r) => ({ ...r, page: shortUrl(r.page as string) })), [["page", "Page", str], ["clicks", "Clicks", int], ["impressions", "Impr.", int], ["position", "Pos.", pos]]));
  out.push("\n  Countries\n");
  out.push(table(scCountries, [["country", "Country", (v: string) => v.toUpperCase()], ["clicks", "Clicks", int], ["impressions", "Impr.", int]]));

  out.push(`\nWEBSITE VISITS (GA4 — visitors who accepted cookies only)\n\n`);
  out.push(
    `  Users ${int(Number(t.activeUsers ?? 0))} (new ${int(Number(t.newUsers ?? 0))})   Sessions ${int(Number(t.sessions ?? 0))}   ` +
      `Page views ${int(Number(t.screenPageViews ?? 0))}\n  Engagement rate ${pct(Number(t.engagementRate ?? 0))}   ` +
      `Avg session ${Math.round(Number(t.averageSessionDuration ?? 0))}s   Key events (leads) ${int(Number(t.keyEvents ?? 0))}\n`,
  );
  out.push("\n  Top pages\n");
  out.push(table(gaPages, [["pagePath", "Page", str], ["screenPageViews", "Views", int], ["activeUsers", "Users", int]]));
  out.push("\n  Traffic sources\n");
  out.push(table(gaChannels, [["sessionDefaultChannelGroup", "Channel", str], ["sessions", "Sessions", int], ["activeUsers", "Users", int]]));
  out.push("\n  Countries\n");
  out.push(table(gaCountries, [["country", "Country", str], ["activeUsers", "Users", int]]));
  out.push("\n  Devices\n");
  out.push(table(gaDevices, [["deviceCategory", "Device", str], ["activeUsers", "Users", int]]));
  out.push("\n  Events\n");
  out.push(table(gaEvents, [["eventName", "Event", str], ["eventCount", "Count", int]]));

  out.push(
    "\nNotes: Search Console data lags 2–3 days. For total visitor counts use Vercel Analytics " +
      "(no cookie banner), since GA4 only sees consenting visitors.\n",
  );
  console.log(out.join(""));
}

main().catch((err) => {
  console.error(`\nAnalytics report failed: ${err instanceof Error ? err.message : err}\n`);
  process.exit(1);
});
