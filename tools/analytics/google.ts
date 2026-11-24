/**
 * Read-only access to Google Analytics 4 and Google Search Console for the report scripts.
 *
 * Auth is a service account whose JSON key lives at `.google-key.json` in the repo root
 * (git-ignored) or at GOOGLE_APPLICATION_CREDENTIALS. It has Viewer on the GA4 property and
 * Restricted access on the Search Console property. No dependencies: the JWT is signed with
 * node:crypto and both APIs are called over REST.
 */
import { createSign } from "node:crypto";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export const GA4_PROPERTY_ID = "561633403";
export const GSC_SITE = "sc-domain:greenpulsewellness.com";
export const SITE_URL = "https://www.greenpulsewellness.com";

const SCOPES = [
  "https://www.googleapis.com/auth/analytics.readonly",
  "https://www.googleapis.com/auth/webmasters.readonly",
];

export type Row = Record<string, string | number>;
export type DateRange = { start: string; end: string };

type ServiceAccountKey = { client_email: string; private_key: string; token_uri?: string };

export async function getAccessToken(): Promise<string> {
  const keyPath = resolve(process.env.GOOGLE_APPLICATION_CREDENTIALS ?? ".google-key.json");
  let key: ServiceAccountKey;
  try {
    key = JSON.parse(readFileSync(keyPath, "utf8"));
  } catch {
    throw new Error(`Could not read the service-account key at ${keyPath}`);
  }
  const tokenUri = key.token_uri ?? "https://oauth2.googleapis.com/token";
  const now = Math.floor(Date.now() / 1000);
  const b64 = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const unsigned = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({
    iss: key.client_email,
    scope: SCOPES.join(" "),
    aud: tokenUri,
    iat: now,
    exp: now + 3600,
  })}`;
  const signature = createSign("RSA-SHA256").update(unsigned).sign(key.private_key, "base64url");

  const res = await fetch(tokenUri, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsigned}.${signature}`,
    }),
  });
  const body = (await res.json()) as { access_token?: string; error_description?: string };
  if (!body.access_token) throw new Error(`Token request failed: ${body.error_description ?? res.status}`);
  return body.access_token;
}

async function call<T>(token: string, url: string, payload?: object): Promise<T> {
  const res = await fetch(url, {
    method: payload ? "POST" : "GET",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    ...(payload ? { body: JSON.stringify(payload) } : {}),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`${url} → ${res.status}: ${body?.error?.message ?? JSON.stringify(body)}`);
  return body as T;
}

// ---------- GA4 ----------

type Ga4Response = {
  rows?: { dimensionValues?: { value: string }[]; metricValues: { value: string }[] }[];
};

export type Ga4Options = {
  limit?: number;
  orderBy?: string;
  /** Only rows whose dimension matches one of these exact values. */
  inList?: { dimension: string; values: string[] };
  /** Only rows whose dimension starts with this prefix. */
  beginsWith?: { dimension: string; value: string };
};

export async function ga4(
  token: string,
  range: DateRange,
  dimensions: string[],
  metrics: string[],
  { limit = 10, orderBy, inList, beginsWith }: Ga4Options = {},
): Promise<Row[]> {
  const dimensionFilter = inList
    ? { filter: { fieldName: inList.dimension, inListFilter: { values: inList.values } } }
    : beginsWith
      ? { filter: { fieldName: beginsWith.dimension, stringFilter: { matchType: "BEGINS_WITH", value: beginsWith.value } } }
      : undefined;
  const res = await call<Ga4Response>(
    token,
    `https://analyticsdata.googleapis.com/v1beta/properties/${GA4_PROPERTY_ID}:runReport`,
    {
      dateRanges: [{ startDate: range.start, endDate: range.end }],
      dimensions: dimensions.map((name) => ({ name })),
      metrics: metrics.map((name) => ({ name })),
      limit,
      ...(orderBy ? { orderBys: [{ metric: { metricName: orderBy }, desc: true }] } : {}),
      ...(dimensionFilter ? { dimensionFilter } : {}),
    },
  );
  return (res.rows ?? []).map((r) => {
    const row: Row = {};
    dimensions.forEach((d, i) => (row[d] = r.dimensionValues?.[i]?.value ?? ""));
    metrics.forEach((m, i) => (row[m] = Number(r.metricValues[i]?.value ?? 0)));
    return row;
  });
}

// ---------- Search Console ----------

type GscRow = { keys?: string[]; clicks: number; impressions: number; ctr: number; position: number };

export async function gsc(token: string, range: DateRange, dimensions: string[], rowLimit = 10): Promise<Row[]> {
  const res = await call<{ rows?: GscRow[] }>(
    token,
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/searchAnalytics/query`,
    { startDate: range.start, endDate: range.end, dimensions, rowLimit, dataState: "all" },
  );
  return (res.rows ?? []).map((r) => ({
    ...(r.keys ? Object.fromEntries(dimensions.map((d, i) => [d, r.keys![i]])) : {}),
    clicks: r.clicks,
    impressions: r.impressions,
    ctr: r.ctr,
    position: r.position,
  })) as Row[];
}

export type Sitemap = { path: string; lastDownloaded?: string; errors?: string; warnings?: string; contents?: { submitted?: string }[] };

export async function gscSitemaps(token: string): Promise<Sitemap[]> {
  const res = await call<{ sitemap?: Sitemap[] }>(
    token,
    `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(GSC_SITE)}/sitemaps`,
  );
  return res.sitemap ?? [];
}

export type Inspection = {
  url: string;
  verdict?: string;
  coverageState?: string;
  richIssues: string[];
  error?: string;
};

/** Google's live index status for one URL (URL Inspection API, 2,000 calls/day). */
export async function inspectUrl(token: string, url: string): Promise<Inspection> {
  try {
    const res = await call<{
      inspectionResult?: {
        indexStatusResult?: { verdict?: string; coverageState?: string };
        richResultsResult?: { detectedItems?: { richResultType?: string; items?: { issues?: { issueMessage?: string; severity?: string }[] }[] }[] };
      };
    }>(token, "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", {
      inspectionUrl: url,
      siteUrl: GSC_SITE,
    });
    const r = res.inspectionResult;
    const richIssues = (r?.richResultsResult?.detectedItems ?? []).flatMap((d) =>
      (d.items ?? []).flatMap((i) =>
        (i.issues ?? []).filter((x) => x.severity === "ERROR").map((x) => `${d.richResultType}: ${x.issueMessage}`),
      ),
    );
    return { url, verdict: r?.indexStatusResult?.verdict, coverageState: r?.indexStatusResult?.coverageState, richIssues };
  } catch (err) {
    return { url, richIssues: [], error: err instanceof Error ? err.message : String(err) };
  }
}

/** All page URLs listed in the live sitemap. */
export async function sitemapUrls(): Promise<string[]> {
  const xml = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

/** Runs `fn` over `items` with at most `limit` in flight. */
export async function pool<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(items.length);
  let next = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (next < items.length) {
        const i = next++;
        out[i] = await fn(items[i]);
      }
    }),
  );
  return out;
}
