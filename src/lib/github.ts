/* Public GitHub data, mapped into small view-ready shapes. No auth, no backend. */

export type CalendarLevel = 0 | 1 | 2 | 3 | 4;

export interface CalendarDay {
  date: string;
  count: number;
  level: CalendarLevel;
}

export interface CalendarData {
  /** Columns of seven days, starting on a Sunday. */
  weeks: CalendarDay[][];
  total: number;
}

export interface LanguageSlice {
  name: string;
  pct: number;
  color: string;
}

export interface GithubStats {
  repos: number;
  stars: number;
  followers: number;
  following: number;
}

export interface GithubRepoSummary {
  name: string;
  description: string | null;
  url: string | null;
  language: string | null;
  color: string;
  stars: number;
  pushedAt: string;
}

export interface GithubSnapshot {
  stats: GithubStats;
  calendar: CalendarData | null;
  languages: LanguageSlice[];
  recent: GithubRepoSummary[];
}

export interface GithubUser {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  location: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
  htmlUrl: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
  updatedAt: string;
  fork: boolean;
  archived: boolean;
}

export interface LiveData {
  user: GithubUser;
  repos: GithubRepo[];
  snapshot: GithubSnapshot;
  fetchedAt: string;
}

export class GithubLookupError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GithubLookupError";
  }
}

/* ---------- language colours (close to GitHub's linguist palette) ---------- */

const LANGUAGE_COLORS: Record<string, string> = {
  typescript: "#3178c6",
  javascript: "#f1e05a",
  python: "#3572a5",
  go: "#00add8",
  rust: "#dea584",
  html: "#e34c26",
  css: "#563d7c",
  scss: "#c6538c",
  shell: "#89e051",
  java: "#b07219",
  "c++": "#f34b7d",
  c: "#555555",
  "c#": "#178600",
  ruby: "#701516",
  php: "#4f5d95",
  swift: "#f05138",
  kotlin: "#a97bff",
  dart: "#00b4ab",
  vue: "#41b883",
  svelte: "#ff3e00",
  astro: "#ff5a03",
  elixir: "#6e4a7e",
  haskell: "#5e5086",
  lua: "#000080",
  r: "#198ce7",
  zig: "#ec915c",
  md: "#083fa1",
  mdx: "#fcb32c",
  dockerfile: "#384d54",
  makefile: "#427819",
  nix: "#7e7eff",
  jupyter: "#da5b0b",
  jupyterNotebook: "#da5b0b",
  luau: "#00a2ff",
  apex: "#1797c0",
  solidity: "#aa6746",
  cuda: "#3a4e3a",
  vala: "#a56de2",
};

export function getLanguageColor(language: string | null | undefined): string {
  if (!language) return "#8b949e";
  return LANGUAGE_COLORS[language.toLowerCase()] ?? "#8b949e";
}

/* ---------- helpers ---------- */

const DAY_MS = 86_400_000;
const GITHUB_API = "https://api.github.com";
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";

class HttpStatusError extends Error {
  status: number;
  constructor(status: number) {
    super(`Request failed with status ${status}`);
    this.name = "HttpStatusError";
    this.status = status;
  }
}

async function getJson<T>(url: string, timeoutMs = 15000): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) throw new HttpStatusError(response.status);
    return (await response.json()) as T;
  } finally {
    window.clearTimeout(timer);
  }
}

function clampLevel(value: number): CalendarLevel {
  if (!Number.isFinite(value)) return 0;
  const rounded = Math.round(value);
  if (rounded <= 0) return 0;
  if (rounded === 1) return 1;
  if (rounded === 2) return 2;
  if (rounded === 3) return 3;
  return 4;
}

function utcMs(isoDate: string): number {
  return Date.UTC(
    Number(isoDate.slice(0, 4)),
    Number(isoDate.slice(5, 7)) - 1,
    Number(isoDate.slice(8, 10))
  );
}

function isoDay(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** Turn a flat list of days into Sunday-first week columns, padding the edges. */
export function buildCalendar(input: CalendarDay[]): CalendarData {
  const days = input
    .filter((day) => /^\d{4}-\d{2}-\d{2}$/.test(day.date))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (days.length === 0) return { weeks: [], total: 0 };

  const first = utcMs(days[0].date);
  const last = utcMs(days[days.length - 1].date);
  const start = first - new Date(first).getUTCDay() * DAY_MS;
  const span = Math.floor((last - start) / DAY_MS) + 1;
  const weekCount = Math.ceil(span / 7);

  const weeks: CalendarDay[][] = Array.from({ length: weekCount }, (_, week) =>
    Array.from({ length: 7 }, (_, weekday) => {
      const ms = start + (week * 7 + weekday) * DAY_MS;
      return { date: isoDay(ms), count: 0, level: 0 as CalendarLevel };
    })
  );

  let total = 0;
  for (const day of days) {
    const index = Math.round((utcMs(day.date) - start) / DAY_MS);
    const week = Math.floor(index / 7);
    const weekday = index % 7;
    if (weeks[week] && weeks[week][weekday]) {
      weeks[week][weekday] = { ...day, level: clampLevel(day.level) };
    }
    total += Math.max(0, day.count);
  }

  return { weeks, total };
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let demoCalendarCache: CalendarData | null = null;

/** A stable, plausible year of activity for the sample profile. */
export function getDemoCalendar(): CalendarData {
  if (demoCalendarCache) return demoCalendarCache;

  const random = mulberry32(20260214);
  const now = new Date();
  const end = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const days: CalendarDay[] = [];

  for (let offset = 364; offset >= 0; offset -= 1) {
    const ms = end - offset * DAY_MS;
    const date = new Date(ms);
    const weekday = date.getUTCDay();
    const weekend = weekday === 0 || weekday === 6;
    const active = random() > (weekend ? 0.72 : 0.43);
    const count = active ? 1 + Math.floor(random() * (weekend ? 4 : 9)) : 0;
    const level: CalendarLevel = count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 7 ? 3 : 4;
    days.push({ date: isoDay(ms), count, level });
  }

  demoCalendarCache = buildCalendar(days);
  return demoCalendarCache;
}

export function formatStat(value: number): string {
  if (!Number.isFinite(value)) return "0";
  if (value >= 10000) {
    return new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);
  }
  return Math.round(value).toLocaleString("en-US");
}

export function formatMonthYear(value: string | null | undefined): string {
  if (!value) return "";
  const date = new Date(value.length <= 10 ? `${value}T00:00:00Z` : value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(date);
}

/* ---------- handle input, lookup and mapping ---------- */

export function cleanGithubUsername(raw: string): string {
  let value = raw.trim();
  if (!value) throw new GithubLookupError("Add your GitHub username to continue.");

  value = value
    .replace(/^https?:\/\/(www\.)?github\.com\//i, "")
    .replace(/^github\.com\//i, "")
    .replace(/^@/, "");
  value = value.split(/[/?#]/)[0] ?? "";
  value = value.trim();

  if (!/^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(value)) {
    throw new GithubLookupError("That doesn't look like a GitHub username. Use the part after github.com/.");
  }
  return value;
}

interface RawUser {
  login?: unknown;
  name?: unknown;
  avatar_url?: unknown;
  bio?: unknown;
  location?: unknown;
  public_repos?: unknown;
  followers?: unknown;
  following?: unknown;
  created_at?: unknown;
  html_url?: unknown;
}

interface RawRepo {
  id?: unknown;
  name?: unknown;
  full_name?: unknown;
  description?: unknown;
  html_url?: unknown;
  homepage?: unknown;
  language?: unknown;
  stargazers_count?: unknown;
  forks_count?: unknown;
  topics?: unknown;
  pushed_at?: unknown;
  updated_at?: unknown;
  fork?: unknown;
  archived?: unknown;
}

interface RawContribution {
  date?: unknown;
  count?: unknown;
  level?: unknown;
}

interface RawContributions {
  contributions?: unknown;
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

async function loadUser(login: string): Promise<GithubUser> {
  try {
    const raw = await getJson<RawUser>(`${GITHUB_API}/users/${encodeURIComponent(login)}`);
    if (!raw || typeof raw.login !== "string") throw new GithubLookupError("GitHub returned an unexpected profile.");
    return {
      login: raw.login,
      name: asString(raw.name),
      avatarUrl: asString(raw.avatar_url) ?? `https://github.com/${raw.login}.png`,
      bio: asString(raw.bio),
      location: asString(raw.location),
      publicRepos: asNumber(raw.public_repos),
      followers: asNumber(raw.followers),
      following: asNumber(raw.following),
      createdAt: asString(raw.created_at) ?? "",
      htmlUrl: asString(raw.html_url) ?? `https://github.com/${raw.login}`,
    };
  } catch (error) {
    if (error instanceof GithubLookupError) throw error;
    if (error instanceof HttpStatusError) {
      if (error.status === 404) {
        throw new GithubLookupError(`No GitHub account found for @${login}. Check the spelling and try again.`);
      }
      if (error.status === 403 || error.status === 429) {
        throw new GithubLookupError(
          "GitHub's public API is rate-limiting requests right now. Give it a minute and try again."
        );
      }
      throw new GithubLookupError("GitHub returned an error while loading that profile. Please try again.");
    }
    throw new GithubLookupError("We couldn't reach GitHub. Check your connection and try again.");
  }
}

function mapRepo(raw: RawRepo): GithubRepo {
  const pushedAt =
    asString(raw.pushed_at) ?? asString(raw.updated_at) ?? new Date().toISOString();
  const topics = Array.isArray(raw.topics)
    ? raw.topics.filter((topic): topic is string => typeof topic === "string" && topic.length > 0)
    : [];
  return {
    id: typeof raw.id === "number" ? raw.id : Math.floor(Math.random() * 1_000_000),
    name: asString(raw.name) ?? "untitled",
    fullName: asString(raw.full_name) ?? asString(raw.name) ?? "untitled",
    description: asString(raw.description),
    htmlUrl: asString(raw.html_url) ?? "https://github.com",
    homepage: asString(raw.homepage),
    language: asString(raw.language),
    stars: asNumber(raw.stargazers_count),
    forks: asNumber(raw.forks_count),
    topics: topics.slice(0, 8),
    pushedAt,
    updatedAt: asString(raw.updated_at) ?? pushedAt,
    fork: raw.fork === true,
    archived: raw.archived === true,
  };
}

function toSummary(repo: GithubRepo): GithubRepoSummary {
  return {
    name: repo.name,
    description: repo.description,
    url: repo.htmlUrl,
    language: repo.language,
    color: getLanguageColor(repo.language),
    stars: repo.stars,
    pushedAt: repo.pushedAt,
  };
}

/**
 * Fetch a public GitHub profile, its repositories and (when available) its
 * contribution calendar. Throws GithubLookupError with a human-readable message.
 */
export async function fetchGithubPortfolio(rawHandle: string): Promise<LiveData> {
  const login = cleanGithubUsername(rawHandle);
  const user = await loadUser(login);

  const [reposResult, contributionsResult] = await Promise.allSettled([
    getJson<RawRepo[]>(
      `${GITHUB_API}/users/${encodeURIComponent(login)}/repos?per_page=100&sort=updated&type=owner`
    ),
    getJson<RawContributions>(
      `${CONTRIBUTIONS_API}/${encodeURIComponent(login)}?y=last`
    ),
  ]);

  if (reposResult.status === "rejected") {
    const reason = reposResult.reason;
    if (reason instanceof HttpStatusError && (reason.status === 403 || reason.status === 429)) {
      throw new GithubLookupError(
        "GitHub's public API is rate-limiting requests right now. Give it a minute and try again."
      );
    }
    throw new GithubLookupError("We found your profile, but couldn't load its repositories. Please try again.");
  }

  const repos = (Array.isArray(reposResult.value) ? reposResult.value : [])
    .filter((repo): repo is RawRepo => Boolean(repo) && typeof repo.id === "number" && typeof repo.name === "string")
    .map(mapRepo);

  const owned = repos.filter((repo) => !repo.fork);

  let calendar: CalendarData | null = null;
  const contributionPayload =
    contributionsResult.status === "fulfilled" ? contributionsResult.value : null;
  if (contributionPayload && Array.isArray(contributionPayload.contributions)) {
    const days: CalendarDay[] = [];
    for (const entry of contributionPayload.contributions as RawContribution[]) {
      if (!entry || typeof entry.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(entry.date)) continue;
      const count = Math.max(0, Math.round(asNumber(entry.count)));
      days.push({ date: entry.date, count, level: clampLevel(asNumber(entry.level)) });
    }
    if (days.length > 0) calendar = buildCalendar(days);
  }

  const stars = owned.reduce((sum, repo) => sum + repo.stars, 0);

  const languageCounts = new Map<string, number>();
  for (const repo of owned) {
    if (!repo.language) continue;
    languageCounts.set(repo.language, (languageCounts.get(repo.language) ?? 0) + 1);
  }
  const languageTotal = [...languageCounts.values()].reduce((sum, value) => sum + value, 0);
  const languages: LanguageSlice[] = [...languageCounts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      pct: languageTotal > 0 ? Math.round((count / languageTotal) * 100) : 0,
      color: getLanguageColor(name),
    }));

  const recent = [...owned]
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
    .slice(0, 3)
    .map(toSummary);

  return {
    user,
    repos,
    snapshot: {
      stats: {
        repos: user.publicRepos,
        stars,
        followers: user.followers,
        following: user.following,
      },
      calendar,
      languages,
      recent,
    },
    fetchedAt: new Date().toISOString(),
  };
}
