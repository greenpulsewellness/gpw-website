/**
 * Client-facing monthly website report (HTML + PDF) for GreenPulse Wellness.
 *
 *   npm run report                                  # last full month
 *   npm run report -- --month 2026-11               # a given month (current month = month to date)
 *   npm run report -- --month 2026-11 --vercel-visitors 176 --vercel-pageviews 576
 *   npm run report -- --json                        # print the collected data, write nothing
 *   npm run report -- --no-inspect                  # skip the per-page Google index check (faster)
 *
 * Output: reports/<YYYY-MM>/GreenPulse-Website-Report-<Month>-<YYYY>.{html,pdf} plus data.json
 * (reports/ is git-ignored). The PDF is printed with the locally installed Google Chrome.
 *
 * Sources:
 *  - Google Analytics 4 and Search Console (./google.ts): visits, sources, products, searches.
 *  - Google URL Inspection: live index status and rich-result errors for every sitemap URL.
 *  - Supabase crm.enquiries (only if .env.local has the Supabase URL + service key): form counts.
 *  - Vercel Analytics: no API on the Hobby plan, so totals are passed in by flag when wanted.
 *  - changelog/<YYYY-MM>.md: the work log, plus the 3 insights and 3 actions written under
 *    "Month-end notes" (### Insights / ### Next month actions). Write those after reading the
 *    data (e.g. from --json), then re-run to produce the final PDF.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  type DateRange,
  type Inspection,
  type Row,
  SITE_URL,
  ga4,
  getAccessToken,
  gsc,
  gscSitemaps,
  inspectUrl,
  pool,
  sitemapUrls,
} from "./google";

/** GA4 and Search Console were set up at the end of October 2026; November is the first full month. */
const FIRST_FULL_MONTH = "2026-11";
const ENQUIRY_EVENTS = { whatsapp_click: "WhatsApp", phone_click: "Phone calls", generate_lead: "Enquiry forms" } as const;
const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

// ---------- args ----------
const args = process.argv.slice(2);
const flag = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const has = (name: string) => args.includes(`--${name}`);

const iso = (d: Date) => d.toISOString().slice(0, 10);
const today = new Date();
const defaultMonth = iso(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - 1, 1))).slice(0, 7);
const month = flag("month") ?? defaultMonth;
if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new Error(`--month must be YYYY-MM, got "${month}"`);

const [year, mon] = month.split("-").map(Number);
const monthStart = new Date(Date.UTC(year, mon - 1, 1));
const monthEnd = new Date(Date.UTC(year, mon, 0));
const yesterday = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - 1));
const isPartial = monthEnd > yesterday;
const range: DateRange = { start: iso(monthStart), end: iso(isPartial ? yesterday : monthEnd) };
const prevRange: DateRange = {
  start: iso(new Date(Date.UTC(year, mon - 2, 1))),
  end: iso(new Date(Date.UTC(year, mon - 1, 0))),
};
const monthName = monthStart.toLocaleString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
const prevMonthName = new Date(prevRange.start).toLocaleString("en-GB", { month: "long", timeZone: "UTC" });
const compare = month > FIRST_FULL_MONTH;
const vercel = {
  visitors: flag("vercel-visitors") ? Number(flag("vercel-visitors")) : undefined,
  pageviews: flag("vercel-pageviews") ? Number(flag("vercel-pageviews")) : undefined,
};

// ---------- helpers ----------
const sum = (rows: Row[], key: string) => rows.reduce((t, r) => t + Number(r[key] ?? 0), 0);
const n = (v: unknown) => Number(v ?? 0);
const titleCase = (slug: string) =>
  slug.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\b(Led|Gy|Hl|Ms\d+|Yg|Pemf|Ems)\b/gi, (m) => m.toUpperCase());
const pathOf = (url: string) => url.replace(/^https?:\/\/[^/]+/, "") || "/";
const cleanTitle = (t: string) => t.split(/\s[|–—-]\s/)[0].trim();

/** Groups a GA4 session source/medium into a channel a business owner recognises. */
function sourceLabel(source: string, medium: string): string {
  const s = source.toLowerCase();
  const m = medium.toLowerCase();
  if (s === "(direct)") return "Direct (typed the address or a saved link)";
  if (/instagram|^ig$/.test(s)) return "Instagram";
  if (/facebook|^fb$/.test(s)) return "Facebook";
  if (/whatsapp|^wa$|wl\.co/.test(s)) return "WhatsApp";
  if (/linkedin|lnkd/.test(s)) return "LinkedIn";
  if (/youtube/.test(s)) return "YouTube";
  if (/chatgpt|openai|perplexity|gemini|claude|copilot|doubao|deepseek/.test(s)) return "AI assistants (ChatGPT etc.)";
  if (s === "google" && (m === "cpc" || m === "paid")) return "Google Ads";
  if (/business|gbp/.test(s)) return "Google Business Profile";
  if (s === "google" || m === "organic") return s === "google" ? "Google search" : "Other search engines";
  if (/flyer|print|qr|event|expo/.test(s) || /print|offline/.test(m)) return "Flyers, QR codes & events";
  if (m === "email" || /mail/.test(s)) return "Email";
  return "Other websites";
}

const COVERAGE: Record<string, string> = {
  "Submitted and indexed": "In Google",
  "Indexed, not submitted in sitemap": "In Google",
  "Crawled - currently not indexed": "Visited by Google, not added yet",
  "Discovered - currently not indexed": "Known to Google, not visited yet",
  "URL is unknown to Google": "Not yet discovered by Google",
  "Duplicate without user-selected canonical": "Seen as a duplicate page",
  "Duplicate, Google chose different canonical than user": "Seen as a duplicate page",
  "Alternate page with proper canonical tag": "Older copy of a page's address (clears on Google's next visit)",
  "Page with redirect": "Redirects to another page",
  "Not found (404)": "Page not found (error)",
  "Server error (5xx)": "Server error",
  "Blocked by robots.txt": "Blocked from Google",
  "Excluded by ‘noindex’ tag": "Hidden from Google on purpose",
};

// ---------- data collection ----------
async function collectPeriod(token: string, r: DateRange) {
  const [totals, events, sources, campaigns, products, countries, cities, devices, landing] = await Promise.all([
    ga4(token, r, [], ["activeUsers", "newUsers", "sessions", "screenPageViews", "engagementRate"], { limit: 1 }),
    ga4(token, r, ["eventName"], ["eventCount"], { inList: { dimension: "eventName", values: Object.keys(ENQUIRY_EVENTS) } }),
    ga4(token, r, ["sessionSource", "sessionMedium"], ["sessions", "activeUsers"], { limit: 100, orderBy: "sessions" }),
    ga4(token, r, ["sessionCampaignName", "sessionSource", "sessionMedium"], ["sessions", "activeUsers"], { limit: 100, orderBy: "sessions" }),
    ga4(token, r, ["pagePath", "pageTitle"], ["screenPageViews", "activeUsers"], {
      limit: 500,
      orderBy: "screenPageViews",
      beginsWith: { dimension: "pagePath", value: "/products/" },
    }),
    ga4(token, r, ["country"], ["activeUsers"], { limit: 10, orderBy: "activeUsers" }),
    ga4(token, r, ["city", "country"], ["activeUsers"], { limit: 15, orderBy: "activeUsers" }),
    ga4(token, r, ["deviceCategory"], ["activeUsers"], { limit: 5, orderBy: "activeUsers" }),
    ga4(token, r, ["landingPage"], ["sessions", "bounceRate"], { limit: 100, orderBy: "sessions" }),
  ]);
  const [scTotals, scQueries, scPages] = await Promise.all([
    gsc(token, r, [], 1),
    gsc(token, r, ["query"], 1000),
    gsc(token, r, ["page"], 1000),
  ]);
  const enquiries = Object.fromEntries(
    Object.keys(ENQUIRY_EVENTS).map((e) => [e, n(events.find((x) => x.eventName === e)?.eventCount)]),
  ) as Record<keyof typeof ENQUIRY_EVENTS, number>;
  return { totals: totals[0] ?? {}, enquiries, sources, campaigns, products, countries, cities, devices, landing, scTotals: scTotals[0] ?? {}, scQueries, scPages };
}

async function supabaseFormCount(r: DateRange): Promise<number | undefined> {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    /* no env file */
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key || key.length < 20) return undefined;
  const endExclusive = iso(new Date(Date.parse(r.end) + 86_400_000));
  try {
    const res = await fetch(
      `${url}/rest/v1/enquiries?select=id&created_at=gte.${r.start}&created_at=lt.${endExclusive}`,
      { headers: { apikey: key, Authorization: `Bearer ${key}`, "Accept-Profile": "crm", Prefer: "count=exact", Range: "0-0" } },
    );
    const total = res.headers.get("content-range")?.split("/")[1];
    return res.ok && total && total !== "*" ? Number(total) : undefined;
  } catch {
    return undefined;
  }
}

type LogEntry = { date: string; text: string; worth?: number };
type ChangeLog = { sections: Record<string, LogEntry[]>; insights: string[]; actions: string[]; found: boolean };

function readChangelog(m: string): ChangeLog {
  const file = join("changelog", `${m}.md`);
  const empty: ChangeLog = { sections: {}, insights: [], actions: [], found: false };
  if (!existsSync(file)) return empty;
  const sections: Record<string, LogEntry[]> = {};
  const notes: Record<string, string[]> = { insights: [], actions: [] };
  let section = "";
  let inNotes = false;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    if (line.trim() === "---") inNotes = true;
    const h2 = line.match(/^## (.+)/);
    const h3 = line.match(/^### (.+)/);
    if (h2) section = inNotes ? "" : h2[1].trim();
    if (h3) section = /insight/i.test(h3[1]) ? "insights" : /action/i.test(h3[1]) ? "actions" : "";
    if (inNotes) {
      const bullet = line.match(/^\s*(?:[-*]|\d+\.)\s+(.+)/);
      if (bullet && (section === "insights" || section === "actions")) notes[section].push(bullet[1].trim());
      continue;
    }
    if (!section || /internal/i.test(section)) continue;
    const e = line.match(/^- (\d{4}-\d{2}-\d{2}) — (.+?) \([^()]+\)(?: — complimentary, worth ₹([\d,]+))?\s*$/);
    if (e) (sections[section] ??= []).push({ date: e[1], text: e[2], worth: e[3] ? Number(e[3].replace(/,/g, "")) : undefined });
  }
  return { sections, insights: notes.insights, actions: notes.actions, found: true };
}

// ---------- shaping ----------
function shape(cur: Awaited<ReturnType<typeof collectPeriod>>, prev: Awaited<ReturnType<typeof collectPeriod>>, inspections: Inspection[], sitemaps: Awaited<ReturnType<typeof gscSitemaps>>, productUrls: string[], formsDb: number | undefined) {
  const enquiries = { ...cur.enquiries };
  if (formsDb !== undefined) enquiries.generate_lead = Math.max(enquiries.generate_lead, formsDb);
  const enquiryTotal = Object.values(enquiries).reduce((a, b) => a + b, 0);
  const prevEnquiryTotal = Object.values(prev.enquiries).reduce((a, b) => a + b, 0);

  const groupSources = (rows: Row[]) => {
    const map = new Map<string, number>();
    for (const r of rows) {
      const label = sourceLabel(String(r.sessionSource), String(r.sessionMedium));
      map.set(label, (map.get(label) ?? 0) + n(r.sessions));
    }
    return map;
  };
  const curSources = groupSources(cur.sources);
  const prevSources = groupSources(prev.sources);
  const sessionsTotal = [...curSources.values()].reduce((a, b) => a + b, 0) || 1;
  const sources = [...curSources.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([label, sessions]) => ({ label, sessions, share: sessions / sessionsTotal, prev: prevSources.get(label) ?? 0 }));

  const campaigns = cur.campaigns
    .filter((r) => !/^\(.*\)$/.test(String(r.sessionCampaignName))) // GA4 auto labels like (organic), (ai-assistant)
    .map((r) => ({ campaign: String(r.sessionCampaignName), source: String(r.sessionSource), medium: String(r.sessionMedium), sessions: n(r.sessions) }));

  // Products: merge title variants per path; compare with every product in the sitemap.
  const productViews = new Map<string, { title: string; views: number; users: number }>();
  for (const r of cur.products) {
    const path = String(r.pagePath).split("?")[0].replace(/\/$/, "");
    const p = productViews.get(path) ?? { title: cleanTitle(String(r.pageTitle)), views: 0, users: 0 };
    p.views += n(r.screenPageViews);
    p.users += n(r.activeUsers);
    productViews.set(path, p);
  }
  const allProducts = productUrls.map(pathOf).filter((p) => /^\/products\/[^/]+$/.test(p));
  const topProducts = [...productViews.entries()]
    .filter(([path]) => allProducts.length === 0 || allProducts.includes(path))
    .sort((a, b) => b[1].views - a[1].views)
    .slice(0, 10)
    .map(([path, v]) => ({ path, name: v.title || titleCase(path.split("/").pop()!), views: v.views, visitors: v.users }));
  const lowProducts = allProducts
    .filter((p) => (productViews.get(p)?.views ?? 0) <= 1)
    .map((p) => titleCase(p.split("/").pop()!));

  // Searches.
  const byImpr = (a: Row, b: Row) => n(b.impressions) - n(a.impressions) || n(b.clicks) - n(a.clicks);
  const searches = [...cur.scQueries].sort((a, b) => n(b.clicks) - n(a.clicks) || byImpr(a, b)).slice(0, 12);
  const quickWins = cur.scQueries.filter((r) => n(r.position) <= 15 && n(r.impressions) >= 10 && n(r.ctr) < 0.05).sort(byImpr).slice(0, 6);
  const topSearchPages = [...cur.scPages]
    .reduce((acc, r) => {
      const path = pathOf(String(r.page));
      const e = acc.get(path) ?? { path, clicks: 0, impressions: 0 };
      e.clicks += n(r.clicks);
      e.impressions += n(r.impressions);
      return acc.set(path, e);
    }, new Map<string, { path: string; clicks: number; impressions: number }>())
    .values();
  const searchPages = [...topSearchPages].sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions).slice(0, 8);

  // Pages visitors leave quickly (small-sample guard: at least 3 visits, or 2 in a quiet month).
  const minVisits = cur.landing.some((r) => n(r.sessions) >= 3) ? 3 : 2;
  const quickExits = cur.landing
    .filter((r) => n(r.sessions) >= minVisits && n(r.bounceRate) >= 0.5 && String(r.landingPage) !== "(not set)")
    .sort((a, b) => n(b.bounceRate) - n(a.bounceRate) || n(b.sessions) - n(a.sessions))
    .slice(0, 6)
    .map((r) => ({ page: String(r.landingPage).split("?")[0], visits: n(r.sessions), leftRate: n(r.bounceRate) }));

  // Locations and devices.
  const usersTotal = n(cur.totals.activeUsers) || 1;
  const countries = cur.countries.filter((r) => r.country !== "(not set)").map((r) => ({ name: String(r.country), users: n(r.activeUsers) }));
  const cities = cur.cities
    .filter((r) => r.country === "India" && r.city !== "(not set)")
    .map((r) => ({ name: String(r.city), users: n(r.activeUsers) }))
    .slice(0, 8);
  const deviceTotal = sum(cur.devices, "activeUsers") || 1;
  const devices = cur.devices.map((r) => ({ name: titleCase(String(r.deviceCategory)), share: n(r.activeUsers) / deviceTotal }));

  // Google health.
  const checked = inspections.filter((i) => !i.error);
  const statusCounts = new Map<string, number>();
  for (const i of checked) {
    const label = COVERAGE[i.coverageState ?? ""] ?? i.coverageState ?? "Unknown";
    statusCounts.set(label, (statusCounts.get(label) ?? 0) + 1);
  }
  const richErrors = new Map<string, string[]>();
  for (const i of checked) for (const issue of i.richIssues) richErrors.set(issue, [...(richErrors.get(issue) ?? []), pathOf(i.url)]);
  const google = {
    pagesListed: inspections.length,
    pagesChecked: checked.length,
    inspectError: inspections.find((i) => i.error)?.error,
    indexed: statusCounts.get("In Google") ?? 0,
    statuses: [...statusCounts.entries()].sort((a, b) => b[1] - a[1]),
    richErrors: [...richErrors.entries()].map(([issue, pages]) => ({ issue, pages })),
    sitemaps: sitemaps.map((s) => ({ path: pathOf(s.path), errors: n(s.errors), warnings: n(s.warnings), lastRead: s.lastDownloaded?.slice(0, 10) })),
  };

  const key = {
    visitors: { cur: n(cur.totals.activeUsers), prev: n(prev.totals.activeUsers) },
    pageviews: { cur: n(cur.totals.screenPageViews), prev: n(prev.totals.screenPageViews) },
    impressions: { cur: n(cur.scTotals.impressions), prev: n(prev.scTotals.impressions) },
    clicks: { cur: n(cur.scTotals.clicks), prev: n(prev.scTotals.clicks) },
    position: { cur: n(cur.scTotals.position), prev: n(prev.scTotals.position) },
    enquiries: { cur: enquiryTotal, prev: prevEnquiryTotal },
  };

  return {
    key,
    enquiries,
    formsFromDatabase: formsDb,
    engagementRate: n(cur.totals.engagementRate),
    sources,
    campaigns,
    topProducts,
    lowProducts,
    productCount: allProducts.length,
    searches: searches.map((r) => ({ query: String(r.query), clicks: n(r.clicks), impressions: n(r.impressions), position: n(r.position) })),
    quickWins: quickWins.map((r) => ({ query: String(r.query), impressions: n(r.impressions), position: n(r.position) })),
    searchPages,
    quickExits,
    countries: countries.map((c) => ({ ...c, share: c.users / usersTotal })),
    cities,
    devices,
    google,
  };
}

// ---------- HTML ----------
const esc = (s: unknown) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const md = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
const fmt = (v: number) => v.toLocaleString("en-IN");
const pct = (v: number) => `${Math.round(v * 100)}%`;
const shortDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });

function delta(cur: number, prev: number, lowerIsBetter = false) {
  if (!compare) return `<span class="delta muted">Starting point</span>`;
  if (prev === 0) return cur > 0 ? `<span class="delta up">New this month</span>` : `<span class="delta muted">No change</span>`;
  const change = lowerIsBetter ? (prev - cur) / prev : (cur - prev) / prev;
  const cls = Math.abs(change) < 0.02 ? "muted" : change > 0 ? "up" : "down";
  const arrow = cls === "muted" ? "→" : change > 0 ? "▲" : "▼";
  const shown = lowerIsBetter ? `${arrow} ${Math.abs(cur - prev).toFixed(1)} places` : `${arrow} ${Math.abs(Math.round(change * 100))}%`;
  return `<span class="delta ${cls}">${shown} vs ${esc(prevMonthName)}</span>`;
}

const bar = (share: number) => `<span class="bar"><span style="width:${Math.max(2, Math.round(share * 100))}%"></span></span>`;
const table = (head: string[], rows: string[][], numericFrom = 1) =>
  rows.length
    ? `<table><thead><tr>${head.map((h, i) => `<th${i >= numericFrom ? ' class="num"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows
        .map((r) => `<tr>${r.map((c, i) => `<td${i >= numericFrom ? ' class="num"' : ""}>${c}</td>`).join("")}</tr>`)
        .join("")}</tbody></table>`
    : `<p class="empty">No data for this month yet.</p>`;

const TRACKING_LINKS: [string, string, string, string][] = [
  ["Instagram bio", "instagram", "social", "bio"],
  ["Instagram posts & stories", "instagram", "social", "post"],
  ["WhatsApp status", "whatsapp", "social", "status"],
  ["WhatsApp broadcasts & chats", "whatsapp", "social", "broadcast"],
  ["Facebook page", "facebook", "social", "page"],
  ["Google Business Profile", "google_business", "organic", "profile"],
  ["Flyers & brochures (QR code)", "flyer", "print", "qr"],
  ["Events & exhibitions", "event", "offline", "expo"],
  ["Email signature", "email", "email", "signature"],
];
const trackingUrl = ([, s, m, c]: (typeof TRACKING_LINKS)[number]) => `${SITE_URL}/?utm_source=${s}&utm_medium=${m}&utm_campaign=${c}`;

function render(d: ReturnType<typeof shape>, log: ChangeLog) {
  const k = d.key;
  const cards: [string, string, string, string][] = [
    vercel.visitors !== undefined
      ? ["Website visitors", fmt(vercel.visitors), `<span class="delta muted">All visitors (site statistics)</span>`, ""]
      : ["Visitors", fmt(k.visitors.cur), delta(k.visitors.cur, k.visitors.prev), "Visitors who accepted cookies"],
    vercel.pageviews !== undefined
      ? ["Pages viewed", fmt(vercel.pageviews), `<span class="delta muted">All visitors (site statistics)</span>`, ""]
      : ["Pages viewed", fmt(k.pageviews.cur), delta(k.pageviews.cur, k.pageviews.prev), ""],
    ["Shown in Google", fmt(k.impressions.cur), delta(k.impressions.cur, k.impressions.prev), "Times the site appeared in search results"],
    ["Clicks from Google", fmt(k.clicks.cur), delta(k.clicks.cur, k.clicks.prev), "People who clicked through from Google"],
    ["Enquiries", fmt(k.enquiries.cur), delta(k.enquiries.cur, k.enquiries.prev), "WhatsApp, calls and forms from the website"],
    d.google.pagesChecked
      ? ["Pages in Google", `${fmt(d.google.indexed)}<small> / ${fmt(d.google.pagesChecked)}</small>`, `<span class="delta muted">Average position ${k.position.cur ? k.position.cur.toFixed(1) : "–"}</span>`, "Pages Google has added to search"]
      : ["Average Google position", k.position.cur ? k.position.cur.toFixed(1) : "–", delta(k.position.cur, k.position.prev, true), "Lower is better; 1–10 is page one"],
  ];

  const placeholder = (what: string) => `<li class="todo">${esc(what)} to be added</li>`;
  const insights = log.insights.length ? log.insights.slice(0, 3).map((s) => `<li>${md(s)}</li>`).join("") : [1, 2, 3].map(() => placeholder("Insight")).join("");
  const actions = log.actions.length ? log.actions.slice(0, 3).map((s) => `<li>${md(s)}</li>`).join("") : [1, 2, 3].map(() => placeholder("Action")).join("");

  const workSections = ["Added", "Updated", "Removed", "Fixed", "Complimentary"]
    .filter((s) => log.sections[s]?.length)
    .map((s) => {
      const items = log.sections[s];
      const worth = items.reduce((t, e) => t + (e.worth ?? 0), 0);
      return `<h3>${esc(s)} <span class="count">${items.length}</span>${worth ? `<span class="worth">Value ₹${fmt(worth)}</span>` : ""}</h3><ul class="log">${items
        .map((e) => `<li><span class="date">${shortDate(e.date)}</span><span>${esc(e.text)}${e.worth ? ` <em>(worth ₹${fmt(e.worth)})</em>` : ""}</span></li>`)
        .join("")}</ul>`;
    })
    .join("");
  const compTotal = (log.sections.Complimentary ?? []).reduce((t, e) => t + (e.worth ?? 0), 0);

  const sitemapIssues = d.google.sitemaps.reduce((t, s) => t + s.errors + s.warnings, 0);
  const googleRows = [
    ...d.google.sitemaps.map((s) => [
      `Site map <code>${esc(s.path)}</code>`,
      s.errors + s.warnings === 0 ? `<span class="ok">✓ No problems</span>` : `<span class="bad">${s.errors} errors, ${s.warnings} warnings</span>`,
    ]),
    ...d.google.statuses.map(([label, count]) => [esc(label), `${fmt(count)} pages`]),
    ...(d.google.pagesChecked
      ? [
          [
            "Search result enhancements (product details, breadcrumbs)",
            d.google.richErrors.length ? `<span class="bad">${d.google.richErrors.length} problem types</span>` : `<span class="ok">✓ No errors</span>`,
          ],
        ]
      : []),
  ];

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>GreenPulse Wellness — Website Report — ${esc(monthName)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet">
<style>
  :root { --ink:#121417; --muted:#5e6670; --line:#e4e7eb; --soft:#f5f7f6; --leaf:#3f9e3d; --teal:#1a9c88; --up:#2f8a2d; --down:#c0392b; }
  @page { size: A4; margin: 16mm 15mm 18mm; }
  * { box-sizing: border-box; }
  body { margin:0; background:#fff; color:var(--ink); font:10.5pt/1.5 "DM Sans", system-ui, sans-serif; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
  main { max-width: 180mm; margin: 0 auto; padding: 24px 0; }
  h1,h2,h3 { font-family: Outfit, system-ui, sans-serif; margin:0; }
  header.cover { border-bottom: 3px solid var(--leaf); padding-bottom: 14px; margin-bottom: 22px; }
  .brand { font: 600 11pt Outfit, sans-serif; letter-spacing:.08em; text-transform:uppercase; color:var(--leaf); }
  h1 { font-size: 24pt; font-weight: 700; margin-top: 6px; }
  .meta { color: var(--muted); margin-top: 4px; }
  h2 { font-size: 14pt; margin: 26px 0 4px; padding-top: 4px; break-after: avoid; }
  h2 .num { color: var(--leaf); margin-right: 6px; }
  .why { color: var(--muted); margin: 0 0 10px; font-size: 9.5pt; }
  h3 { font-size: 11pt; margin: 14px 0 6px; break-after: avoid; }
  .cards { display:grid; grid-template-columns: repeat(3, 1fr); gap:10px; }
  .card { background: var(--soft); border-radius: 10px; padding: 12px 14px; break-inside: avoid; }
  .card .label { font-size: 9pt; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; }
  .card .value { font: 700 22pt/1.15 Outfit, sans-serif; margin: 2px 0; }
  .card .value small { font-size: 12pt; color: var(--muted); font-weight: 500; }
  .card .hint { font-size: 8.5pt; color: var(--muted); }
  .delta { font-size: 9pt; font-weight: 600; }
  .delta.up { color: var(--up); } .delta.down { color: var(--down); } .delta.muted { color: var(--muted); font-weight: 500; }
  ol.points { margin: 0; padding-left: 20px; } ol.points li { margin: 0 0 8px; padding-left: 4px; }
  li.todo { color: #a0a6ad; font-style: italic; }
  .two { display:grid; grid-template-columns: 1fr 1fr; gap: 18px; } .two > div { min-width: 0; }
  table { width:100%; border-collapse: collapse; font-size: 9.5pt; margin: 4px 0 6px; break-inside: auto; }
  th { text-align:left; font-weight:600; color: var(--muted); font-size: 8.5pt; text-transform: uppercase; letter-spacing:.03em; border-bottom: 1.5px solid var(--line); padding: 5px 6px; }
  td { border-bottom: 1px solid var(--line); padding: 5px 6px; vertical-align: top; overflow-wrap:anywhere; }
  tr { break-inside: avoid; }
  .num { text-align: right; white-space: nowrap; }
  .bar { display:inline-block; width: 70px; height: 7px; background: var(--line); border-radius: 4px; vertical-align: middle; margin-right: 6px; }
  .bar span { display:block; height:100%; background: var(--teal); border-radius: 4px; }
  .callout { background: #eef7ee; border-left: 3px solid var(--leaf); padding: 9px 12px; border-radius: 6px; font-size: 9.5pt; margin: 8px 0; break-inside: avoid; }
  .chips { display:flex; flex-wrap: wrap; gap: 5px; margin: 6px 0; } .chip { background: var(--soft); border-radius: 12px; padding: 2px 9px; font-size: 8.5pt; }
  .empty { color: var(--muted); font-style: italic; }
  .ok { color: var(--up); font-weight: 600; } .bad { color: var(--down); font-weight: 600; }
  code { font-size: 8.5pt; background: var(--soft); padding: 1px 4px; border-radius: 3px; overflow-wrap:anywhere; }
  ul.log { list-style:none; padding:0; margin:0 0 4px; } ul.log li { display:flex; gap:10px; padding: 4px 0; border-bottom: 1px solid var(--line); break-inside: avoid; }
  ul.log .date { flex: 0 0 48px; color: var(--muted); font-size: 9pt; }
  h3 .count { display:inline-block; background: var(--soft); color: var(--muted); border-radius: 10px; font-size: 8.5pt; padding: 0 7px; margin-left: 4px; font-family: "DM Sans"; }
  h3 .worth { float:right; font: 600 9pt "DM Sans"; color: var(--leaf); }
  .page-break { break-before: page; }
  footer { margin-top: 28px; color: var(--muted); font-size: 8.5pt; border-top: 1px solid var(--line); padding-top: 8px; }
  @media screen { body { background:#eceeed; } main { background:#fff; padding: 36px 44px; margin: 24px auto; box-shadow: 0 2px 16px rgba(0,0,0,.08); max-width: 210mm; } }
</style></head>
<body><main>
<header class="cover">
  <div class="brand">GreenPulse Wellness</div>
  <h1>Website Performance Report</h1>
  <div class="meta">${esc(monthName)}${isPartial ? ` (1–${new Date(range.end).getUTCDate()}, month to date)` : ""} · www.greenpulsewellness.com · Prepared by Atom SE</div>
</header>

<h2><span class="num">1</span>Key numbers</h2>
<p class="why">The headline figures for the month${compare ? `, compared with ${esc(prevMonthName)}` : ". This is the starting point that future months are compared against"}.</p>
<div class="cards">${cards.map(([label, value, change, hint]) => `<div class="card"><div class="label">${esc(label)}</div><div class="value">${value}</div>${change}${hint ? `<div class="hint">${esc(hint)}</div>` : ""}</div>`).join("")}</div>

<h2><span class="num">2</span>What the numbers mean</h2>
<ol class="points">${insights}</ol>

<h2><span class="num">3</span>Recommended actions for next month</h2>
<ol class="points">${actions}</ol>

<h2 class="page-break"><span class="num">4</span>What people search on Google to find you</h2>
<p class="why">Customers' own words. Use them in posts, product names and sales conversations.</p>
${table(["Search", "Shown", "Clicks", "Position"], d.searches.map((s) => [esc(s.query), fmt(s.impressions), fmt(s.clicks), s.position.toFixed(1)]))}
${d.quickWins.length ? `<div class="callout"><strong>Close to the top:</strong> these searches already show the site near the top of Google but get few clicks. Clearer page titles and descriptions can turn them into visitors.</div>${table(["Search", "Shown", "Position"], d.quickWins.map((s) => [esc(s.query), fmt(s.impressions), s.position.toFixed(1)]))}` : ""}
<h3>Pages that bring visitors from Google</h3>
${table(["Page", "Shown", "Clicks"], d.searchPages.map((p) => [`<code>${esc(p.path)}</code>`, fmt(p.impressions), fmt(p.clicks)]))}

<h2><span class="num">5</span>Most-viewed products</h2>
<p class="why">What to promote, feature and stock.</p>
${table(["Product", "Views", "Visitors"], d.topProducts.map((p) => [esc(p.name), fmt(p.views), fmt(p.visitors)]))}
${d.lowProducts.length ? `<h3>Products with few views (${d.lowProducts.length} of ${d.productCount})</h3><p class="why">Better photos, descriptions, offers or a mention on social media can lift these.</p><div class="chips">${d.lowProducts.slice(0, 30).map((p) => `<span class="chip">${esc(p)}</span>`).join("")}${d.lowProducts.length > 30 ? `<span class="chip">+${d.lowProducts.length - 30} more</span>` : ""}</div>` : ""}

<h2><span class="num">6</span>Where visitors come from</h2>
<p class="why">Which marketing channels are working, and where time is best spent.</p>
${table(["Channel", "Share", "Visits"], d.sources.map((s) => [esc(s.label), `${bar(s.share)}${pct(s.share)}`, `${fmt(s.sessions)}`]))}

<h3>Campaign tracking links</h3>
${d.campaigns.length ? table(["Campaign", "Source", "Visits"], d.campaigns.map((c) => [esc(c.campaign), esc(`${c.source} / ${c.medium}`), fmt(c.sessions)])) : `<p class="why">No visits from tracking links yet. Use the links in the appendix in the Instagram bio, WhatsApp status, flyers and events, and next month's report will show which one brought visitors.</p>`}

<h2><span class="num">7</span>Enquiries from the website</h2>
<p class="why">How many potential customers reached out through the website.</p>
${table(["Type", "Count"], (Object.keys(ENQUIRY_EVENTS) as (keyof typeof ENQUIRY_EVENTS)[]).map((e) => [esc(ENQUIRY_EVENTS[e]), fmt(d.enquiries[e])]).concat([["<strong>Total</strong>", `<strong>${fmt(d.key.enquiries.cur)}</strong>`]]))}
<p class="why">WhatsApp and call taps are counted for visitors who accept cookies${d.formsFromDatabase !== undefined ? "; enquiry forms are counted from the enquiry inbox, so every form is included" : ""}. The real number of enquiries can be higher.</p>

<div class="two">
<div>
<h2><span class="num">8</span>Visitor locations</h2>
<p class="why">Useful for delivery planning, dealers and promotions.</p>
${table(["Country", "Share"], d.countries.slice(0, 7).map((c) => [esc(c.name), `${bar(c.share)}${pct(c.share)}`]))}
${d.cities.length ? `<h3>Top cities in India</h3>${table(["City", "Visitors"], d.cities.map((c) => [esc(c.name), fmt(c.users)]))}` : ""}
</div>
<div>
<h2><span class="num">9</span>Mobile vs desktop</h2>
<p class="why">How customers browse, so the site stays easy to use on their devices.</p>
${table(["Device", "Share"], d.devices.map((x) => [esc(x.name), `${bar(x.share)}${pct(x.share)}`]))}
</div>
</div>

<h2><span class="num">10</span>Pages visitors leave quickly</h2>
<p class="why">Pages where visitors arrived and left without doing anything else. These are the first candidates for improvement.</p>
${table(["Page", "Visits", "Left quickly"], d.quickExits.map((q) => [`<code>${esc(q.page)}</code>`, fmt(q.visits), pct(q.leftRate)]))}

<h2><span class="num">11</span>Google health check</h2>
<p class="why">Problems caught early, before they affect visibility or customers.${d.google.pagesChecked ? ` Every page in the site map (${d.google.pagesChecked}) was checked with Google on ${shortDate(iso(today))}. Results reflect each page as Google last saw it, so problems already fixed clear once Google revisits.` : ""}</p>
${table(["Check", "Result"], googleRows)}
${d.google.richErrors.length ? `<h3>Problems to fix</h3>${table(["Problem", "Pages"], d.google.richErrors.map((e) => [esc(e.issue), fmt(e.pages.length)]))}` : ""}
${sitemapIssues === 0 && !d.google.richErrors.length ? `<div class="callout">No Google errors found this month.</div>` : ""}

<h2 class="page-break"><span class="num">12</span>Work log: ${esc(monthName)}</h2>
<p class="why">Everything added, changed or removed on the website this month${compTotal ? `, including complimentary work worth ₹${fmt(compTotal)}` : ""}. Together these logs are a complete record of the website's history.</p>
${workSections || `<p class="empty">No website changes recorded this month.</p>`}

<h2>Appendix: your tracking links</h2>
<p class="why">Use these instead of the plain website address so each report shows which channel brought visitors. Any of them can be turned into a QR code.</p>
${table(["Where to use it", "Link"], TRACKING_LINKS.map((l) => [esc(l[0]), `<code>${esc(trackingUrl(l))}</code>`]), 9)}

<h2>About these numbers</h2>
<ul class="why">
  <li>A new website takes a few weeks to a few months to be fully indexed and ranked by Google, so the first reports show small numbers. They set the starting point that growth is measured from.</li>
  <li>Visitor and enquiry figures from Google Analytics count only visitors who accept cookies, so actual totals are higher.${vercel.visitors !== undefined ? " Total visitors come from the website's own statistics, which count everyone." : ""}</li>
  <li>Google search figures can take 2–3 days to settle, and "Position" is the average place in Google's results (1–10 is the first page).</li>
</ul>
<footer>GreenPulse Wellness · Website Performance Report · ${esc(monthName)} · Generated ${shortDate(iso(today))} ${today.getUTCFullYear()}</footer>
</main></body></html>`;
}

// ---------- main ----------
async function main() {
  const token = await getAccessToken();
  console.error(`Collecting ${monthName}${isPartial ? " (month to date)" : ""}: ${range.start} → ${range.end}`);

  const urls = await sitemapUrls().catch(() => [] as string[]);
  const [cur, prev, sitemaps, formsDb] = await Promise.all([
    collectPeriod(token, range),
    collectPeriod(token, prevRange),
    gscSitemaps(token).catch(() => []),
    supabaseFormCount(range),
  ]);

  let inspections: Inspection[] = [];
  if (!has("no-inspect") && urls.length) {
    console.error(`Checking ${urls.length} pages with Google…`);
    inspections = await pool(urls, 5, (u) => inspectUrl(token, u));
    const failed = inspections.filter((i) => i.error).length;
    if (failed) console.error(`  ${failed} page checks failed: ${inspections.find((i) => i.error)?.error}`);
  }

  const data = shape(cur, prev, inspections, sitemaps, urls, formsDb);
  const log = readChangelog(month);

  if (has("json")) {
    console.log(JSON.stringify({ month, range, compare, vercel, ...data, changelog: log }, null, 2));
    return;
  }

  const dir = resolve("reports", month);
  mkdirSync(dir, { recursive: true });
  const base = `GreenPulse-Website-Report-${monthName.replace(" ", "-")}`;
  const htmlPath = join(dir, `${base}.html`);
  writeFileSync(htmlPath, render(data, log));
  writeFileSync(join(dir, "data.json"), JSON.stringify({ month, range, ...data }, null, 2));
  console.error(`HTML: ${htmlPath}`);

  if (!has("no-pdf") && existsSync(CHROME)) {
    const pdfPath = join(dir, `${base}.pdf`);
    execFileSync(
      CHROME,
      ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--virtual-time-budget=8000", `--print-to-pdf=${pdfPath}`, `file://${htmlPath}`],
      { stdio: "ignore" },
    );
    console.error(`PDF:  ${pdfPath}`);
  }

  if (!log.found) console.error(`\n! No changelog/${month}.md, so the work log is empty.`);
  if (log.insights.length < 3 || log.actions.length < 3)
    console.error(
      `\n! Insights/actions missing: add 3 bullets each under "### Insights" and "### Next month actions" in changelog/${month}.md, then re-run.`,
    );
}

main().catch((err) => {
  console.error(`\nMonthly report failed: ${err instanceof Error ? err.message : err}\n`);
  process.exit(1);
});
