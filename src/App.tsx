import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check } from "lucide-react";
import { ConnectDrawer } from "@/components/ConnectDrawer";
import { GithubSection } from "@/components/GithubSection";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About, Contact, Experience, Footer } from "@/components/Sections";
import { Work } from "@/components/Work";
import { demoGithub, profile } from "@/data/profile";
import {
  cleanGithubUsername,
  fetchGithubPortfolio,
  formatMonthYear,
  formatStat,
  getDemoCalendar,
  type GithubSnapshot,
  type LiveData,
} from "@/lib/github";
import { useActiveSection } from "@/lib/hooks";
import { computeProgression } from "@/lib/progression";
import type {
  AboutRow,
  ConnectDraft,
  ConnectFocus,
  HeroNote,
  Identity,
  NavItem,
  ToolkitGroup,
} from "@/lib/types";
import { cn } from "@/utils/cn";

type StoredState = {
  connection: ConnectDraft;
  data: LiveData;
  savedAt: string;
};

const STORAGE_KEY = "atlas-portfolio:v1";
const KONAMI = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
];

/* ------------------------------------------------------------- utilities */

function readStorage(): StoredState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredState> | null;
    if (!parsed || typeof parsed !== "object") return null;

    const connection = parsed.connection as Partial<ConnectDraft> | undefined;
    const data = parsed.data as Partial<LiveData> | undefined;
    if (!connection || typeof connection.github !== "string") return null;
    if (
      !data ||
      !data.user ||
      typeof data.user.login !== "string" ||
      !Array.isArray(data.repos) ||
      !data.snapshot ||
      typeof data.snapshot !== "object"
    ) {
      return null;
    }

    return {
      connection: {
        github: connection.github,
        gamertag: typeof connection.gamertag === "string" ? connection.gamertag : "",
        linkedin: typeof connection.linkedin === "string" ? connection.linkedin : "",
        role: typeof connection.role === "string" ? connection.role : "",
        email: typeof connection.email === "string" ? connection.email : "",
      },
      data: data as LiveData,
      savedAt: typeof parsed.savedAt === "string" ? parsed.savedAt : "",
    };
  } catch {
    return null;
  }
}

function writeStorage(state: StoredState) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The portfolio still works for this session when storage is unavailable or full.
  }
}

function clearStorage() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors.
  }
}

function splitName(raw: string): { name: string; firstName: string; monogram: string } {
  const name = raw.trim() || "Player 01";
  const parts = name.split(/\s+/).filter(Boolean);
  const firstName = parts[0] ?? name;
  const last = parts.length > 1 ? parts[parts.length - 1] : "";
  const monogram = (parts.length > 1 ? `${firstName[0]}${last[0]}` : firstName.slice(0, 2)).toUpperCase();
  return { name, firstName, monogram };
}

function describeError(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return "Something went wrong while talking to GitHub. Please try again.";
}

function isEmailLike(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function normalizeLinkedinUrl(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "";

  let candidate = value.replace(/^www\./i, "");
  if (!/^https?:\/\//i.test(candidate)) candidate = `https://${candidate}`;

  try {
    const url = new URL(candidate);
    if (!/^(?:[a-z0-9-]+\.)*linkedin\.com$/i.test(url.hostname)) return null;
    return url.toString();
  } catch {
    return null;
  }
}

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

/* ------------------------------------------------------------------- app */

export default function App() {
  const [restored] = useState<StoredState | null>(() => readStorage());
  const [live, setLive] = useState<LiveData | null>(() => restored?.data ?? null);
  const [connection, setConnection] = useState<ConnectDraft | null>(() =>
    restored ? { ...restored.connection } : null
  );

  const isLive = Boolean(live && connection);
  const isDemo = !isLive;

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerFocus, setDrawerFocus] = useState<ConnectFocus>("all");
  const [importing, setImporting] = useState(false);
  const [quickError, setQuickError] = useState<string | null>(null);
  const [overdrive, setOverdrive] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 4400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const toggleOverdrive = useCallback(() => {
    const next = !overdrive;
    setOverdrive(next);
    showToast(next ? "OVERDRIVE HUD unlocked // GG WP." : "Standard Volt HUD restored.");
  }, [overdrive, showToast]);

  useEffect(() => {
    document.documentElement.dataset.overdrive = overdrive ? "true" : "false";
  }, [overdrive]);

  // Classic Konami code easter egg to swap into the Overdrive cyan/crimson HUD.
  useEffect(() => {
    let cursor = 0;
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      const key = event.key.toLowerCase();
      if (key === KONAMI[cursor]) {
        cursor += 1;
        if (cursor === KONAMI.length) {
          cursor = 0;
          toggleOverdrive();
        }
      } else {
        cursor = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleOverdrive]);

  const openConnect = useCallback((focus: ConnectFocus = "all") => {
    setDrawerFocus(focus);
    setDrawerOpen(true);
  }, []);

  const closeConnect = useCallback(() => setDrawerOpen(false), []);

  const initialDraft = useMemo<ConnectDraft | null>(
    () => (connection ? { ...connection } : null),
    [connection]
  );

  /* ---------------------------------------------------------- view model */

  const demoSnapshot = useMemo<GithubSnapshot>(
    () => ({
      stats: demoGithub.stats,
      calendar: getDemoCalendar(),
      languages: demoGithub.languages,
      recent: demoGithub.recent,
    }),
    []
  );

  const snapshot = live ? live.snapshot : demoSnapshot;
  const progression = useMemo(() => computeProgression(snapshot), [snapshot]);

  const identity = useMemo<Identity>(() => {
    if (live && connection) {
      const displayName = live.user.name?.trim() || live.user.login;
      const parts = splitName(displayName);
      const customTag = connection.gamertag.trim();
      return {
        name: parts.name,
        firstName: parts.firstName,
        gamertag: customTag ? customTag.toUpperCase() : `@${live.user.login.toUpperCase()}`,
        monogram: parts.monogram,
        role: connection.role.trim() || "Software engineer",
        location: live.user.location?.trim() || "",
        bio: live.user.bio?.trim() || null,
        avatarUrl: live.user.avatarUrl || null,
        githubUrl: live.user.htmlUrl || `https://github.com/${live.user.login}`,
        linkedinUrl: connection.linkedin || null,
        email: connection.email || null,
        handle: live.user.login,
        joinedLabel: live.user.createdAt ? formatMonthYear(live.user.createdAt) || null : null,
        isLive: true,
      };
    }

    return {
      name: profile.name,
      firstName: profile.firstName,
      gamertag: profile.gamertag,
      monogram: profile.monogram,
      role: profile.role,
      location: profile.location,
      bio: profile.hero.intro,
      avatarUrl: null,
      githubUrl: null,
      linkedinUrl: null,
      email: null,
      handle: null,
      joinedLabel: null,
      isLive: false,
    };
  }, [live, connection]);

  const showExperience = isDemo || Boolean(identity.linkedinUrl);

  const navItems = useMemo<NavItem[]>(() => {
    const items: NavItem[] = [
      { id: "about", label: "About" },
      { id: "work", label: "Work" },
      { id: "github", label: "GitHub" },
    ];
    if (showExperience) items.push({ id: "experience", label: isDemo ? "Experience" : "LinkedIn" });
    items.push({ id: "contact", label: "Contact" });
    return items;
  }, [isDemo, showExperience]);

  const sectionIds = useMemo(() => navItems.map((item) => item.id), [navItems]);
  const activeId = useActiveSection(sectionIds);

  const heroNotes = useMemo<HeroNote[]>(() => {
    if (live && connection) {
      const stats = live.snapshot.stats;
      const languages = live.snapshot.languages
        .slice(0, 3)
        .map((language) => language.name)
        .join(" · ");
      return [
        {
          label: "Public loot",
          value: `${formatStat(stats.repos)} repos · ${formatStat(stats.stars)} stars earned`,
        },
        { label: "Main loadout", value: languages || "Curious across the stack." },
      ];
    }
    return profile.heroNotes;
  }, [live, connection]);

  const aboutRows = useMemo<AboutRow[]>(() => {
    if (live && connection) {
      const rows: AboutRow[] = [];
      if (identity.location) rows.push({ label: "Server", value: identity.location });
      if (identity.joinedLabel) rows.push({ label: "Spawned", value: `GitHub · ${identity.joinedLabel}` });
      rows.push({
        label: "Rank",
        value: `LVL ${progression.level} · ${progression.rank} (${formatStat(progression.xp)} XP)`,
      });
      rows.push({
        label: "Repos",
        value: `${formatStat(live.snapshot.stats.repos)} public`,
      });
      rows.push({ label: "Class", value: identity.role });
      return rows;
    }
    return profile.atAGlance;
  }, [live, connection, identity, progression]);

  const toolkit = useMemo<ToolkitGroup[]>(() => {
    if (live && connection) {
      const languages = live.snapshot.languages.map((language) => language.name);
      return languages.length > 0 ? [{ label: "Languages", items: languages }] : [];
    }
    return profile.toolkit;
  }, [live, connection]);

  /* ------------------------------------------------------------ behavior */

  const handleConnect = useCallback(
    async (draft: ConnectDraft): Promise<{ ok: boolean; error?: string }> => {
      setQuickError(null);

      let login: string;
      try {
        login = cleanGithubUsername(draft.github);
      } catch (error) {
        return { ok: false, error: describeError(error) };
      }

      const linkedin = normalizeLinkedinUrl(draft.linkedin);
      if (linkedin === null) {
        return {
          ok: false,
          error: "That LinkedIn address doesn't look right. Use a profile URL such as linkedin.com/in/your-name.",
        };
      }

      const email = draft.email.trim();
      if (email && !isEmailLike(email)) {
        return { ok: false, error: "That email address doesn't look right. Check it, or leave the field empty." };
      }

      const role = draft.role.trim() || "Software engineer";
      const gamertag = draft.gamertag.trim().slice(0, 24);

      try {
        const data = await fetchGithubPortfolio(login);
        const next: ConnectDraft = { github: data.user.login, gamertag, linkedin, role, email };
        writeStorage({ connection: next, data, savedAt: new Date().toISOString() });
        setLive(data);
        setConnection(next);
        showToast(`Save synced from @${data.user.login}.`);
        return { ok: true };
      } catch (error) {
        return { ok: false, error: describeError(error) };
      }
    },
    [showToast]
  );

  const handleQuickImport = useCallback(
    async (raw: string): Promise<boolean> => {
      setQuickError(null);
      setImporting(true);
      try {
        const data = await fetchGithubPortfolio(raw);
        const next: ConnectDraft = {
          github: data.user.login,
          gamertag: connection?.gamertag ?? "",
          linkedin: connection?.linkedin ?? "",
          role: connection?.role?.trim() || "Software engineer",
          email: connection?.email ?? "",
        };
        writeStorage({ connection: next, data, savedAt: new Date().toISOString() });
        setLive(data);
        setConnection(next);
        showToast(`Imported @${data.user.login}. Use Edit profile to add LinkedIn or a gamertag.`);
        return true;
      } catch (error) {
        setQuickError(describeError(error));
        return false;
      } finally {
        setImporting(false);
      }
    },
    [connection, showToast]
  );

  const handleReset = useCallback(() => {
    clearStorage();
    setLive(null);
    setConnection(null);
    setQuickError(null);
    setDrawerOpen(false);
    showToast("Back to the sample profile.");
  }, [showToast]);

  const handleHeaderCta = useCallback(() => {
    if (isDemo) {
      openConnect("all");
    } else {
      scrollToSection("contact");
    }
  }, [isDemo, openConnect]);

  /* Keep the tab title and description in step with the identity on screen. */
  useEffect(() => {
    document.title = isDemo ? `${profile.name} — ${profile.role}` : `${identity.name} — ${identity.role}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        "content",
        isDemo
          ? "Gamer-themed developer portfolio — selected builds, live GitHub telemetry, experience and links."
          : `Portfolio of ${identity.name}${identity.role ? `, ${identity.role.toLowerCase()}` : ""} — selected builds, open-source repositories and GitHub telemetry.`
      );
    }
  }, [identity.name, identity.role, isDemo]);

  const contactIndex = showExperience ? "05" : "04";

  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-[6px] focus:bg-volt focus:px-5 focus:py-3 focus:font-display focus:text-sm focus:font-bold focus:uppercase focus:tracking-[0.08em] focus:text-void"
      >
        Skip to content
      </a>

      <Header
        identity={identity}
        items={navItems}
        activeId={activeId}
        ctaLabel={isDemo ? "Make it yours" : "Let's talk"}
        onCta={handleHeaderCta}
      />

      <main>
        <Hero
          identity={identity}
          isDemo={isDemo}
          notes={heroNotes}
          progression={progression}
          onOpenConnect={openConnect}
        />
        <About identity={identity} isDemo={isDemo} rows={aboutRows} toolkit={toolkit} />
        <Work isDemo={isDemo} repos={live?.repos ?? []} />
        <GithubSection
          isDemo={isDemo}
          snapshot={snapshot}
          progression={progression}
          handle={identity.handle}
          githubUrl={identity.githubUrl}
          joinedLabel={identity.joinedLabel}
          onQuickImport={handleQuickImport}
          importing={importing}
          importError={quickError}
          onEdit={() => openConnect("all")}
        />
        {showExperience ? (
          <Experience
            index="04"
            isDemo={isDemo}
            identity={identity}
            onOpenConnect={openConnect}
          />
        ) : null}
        <Contact index={contactIndex} isDemo={isDemo} identity={identity} onOpenConnect={openConnect} />
      </main>

      <Footer
        identity={identity}
        items={navItems}
        isDemo={isDemo}
        overdrive={overdrive}
        onToggleOverdrive={toggleOverdrive}
        onOpenConnect={openConnect}
      />

      <ConnectDrawer
        open={drawerOpen}
        focus={drawerFocus}
        initial={initialDraft}
        isLive={!isDemo}
        onClose={closeConnect}
        onConnect={handleConnect}
        onReset={handleReset}
      />

      <div
        role="status"
        aria-live="polite"
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-6 z-[120] flex justify-center px-4 transition-[transform,opacity] duration-300",
          toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        )}
      >
        {toast ? (
          <div className="inline-flex max-w-full items-center gap-2.5 rounded-[8px] border border-volt/50 bg-void/95 px-4 py-3 font-mono text-[12px] leading-snug text-chalk shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9),0_0_24px_-8px_color-mix(in_srgb,var(--color-volt)_50%,transparent)] backdrop-blur-md">
            <Check className="size-4 shrink-0 text-volt" aria-hidden="true" />
            <span className="min-w-0">{toast}</span>
          </div>
        ) : null}
      </div>
    </>
  );
}
