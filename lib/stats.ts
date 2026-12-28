/**
 * Adoption numbers shown on the homepage, fetched at build/revalidate time.
 *
 * Every number must be reproducible from a public source.
 */

import { REFS } from "../constants/links";

export interface SiteStats {
  stars: number;
  /** Docker Hub: all-time pulls. */
  dockerHubPulls: number;
  /**
   * Quay.io: repository activity over its trailing ~90-day window. Quay does
   * not publish an all-time pull total, and this count includes our own pushes.
   */
  quayActivity: number;
  /** npm: last-month downloads of @authorizerdev/authorizer-js. */
  npmMonthly: number;
  /** Railway: active projects across our two published templates. */
  railwayActive: number;
  /** Latest server release tag, e.g. "2.5.4". */
  version: string;
}

/** Last values seen (28 December 2026). Used per source when a fetch fails. */
const FALLBACK: SiteStats = {
  stars: 2136,
  dockerHubPulls: 58763,
  quayActivity: 4579,
  npmMonthly: 16279,
  railwayActive: 435,
  version: "2.5.4",
};

async function getJson(url: string, headers: Record<string, string> = {}) {
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
}

/** Resolves to `fallback` when the source fails or returns something unusable. */
async function orFallback<T extends number | string>(
  load: () => Promise<unknown>,
  fallback: T
): Promise<T> {
  try {
    const value = await load();
    const usable =
      typeof fallback === "number"
        ? typeof value === "number" && Number.isFinite(value) && value > 0
        : typeof value === "string" && value !== "";
    if (usable) return value as T;
    throw new Error(`unexpected value: ${String(value)}`);
  } catch (err) {
    console.warn("[stats] using fallback:", err);
    return fallback;
  }
}

/** Railway has no public API for this; each template page states it in JSON-LD. */
async function railwayActiveProjects(url: string): Promise<number> {
  const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const match = (await res.text()).match(
    /"userInteractionCount":(\d+),"name":"Active projects deployed from this template"/
  );
  return Number(match?.[1]);
}

export async function getSiteStats(): Promise<SiteStats> {
  const gh: Record<string, string> = { Accept: "application/vnd.github+json" };
  // Optional: raises GitHub's 60 requests/hour limit for shared build IPs.
  if (process.env.GITHUB_TOKEN) gh.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const repo = "https://api.github.com/repos/authorizerdev/authorizer";

  const [stars, dockerHubPulls, quayActivity, npmMonthly, railwayActive, version] = await Promise.all([
    orFallback(async () => (await getJson(repo, gh)).stargazers_count, FALLBACK.stars),
    orFallback(
      async () =>
        (await getJson("https://hub.docker.com/v2/repositories/lakhansamani/authorizer/")).pull_count,
      FALLBACK.dockerHubPulls
    ),
    orFallback(async () => {
      const { stats } = await getJson(
        "https://quay.io/api/v1/repository/authorizer/authorizer?includeStats=true&includeTags=false"
      );
      return stats.reduce((sum: number, day: { count: number }) => sum + day.count, 0);
    }, FALLBACK.quayActivity),
    orFallback(
      async () =>
        (
          await getJson(
            "https://api.npmjs.org/downloads/point/last-month/@authorizerdev/authorizer-js"
          )
        ).downloads,
      FALLBACK.npmMonthly
    ),
    orFallback(async () => {
      // If either page fails, the whole sum falls back instead of under-counting.
      const counts = await Promise.all(REFS.railwayTemplates.map(railwayActiveProjects));
      return counts.reduce((sum, n) => sum + n, 0);
    }, FALLBACK.railwayActive),
    orFallback(
      async () => (await getJson(`${repo}/releases/latest`, gh)).tag_name,
      FALLBACK.version
    ),
  ]);

  return { stars, dockerHubPulls, quayActivity, npmMonthly, railwayActive, version };
}

/** 63342 -> "63k+". Rounds down so the claim is never higher than the count. */
export function compact(n: number): string {
  return n >= 10000 ? `${Math.floor(n / 1000)}k+` : n.toLocaleString("en-US");
}
