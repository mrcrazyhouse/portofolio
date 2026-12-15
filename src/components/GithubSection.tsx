import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CircleAlert,
  Cpu,
  Flame,
  LoaderCircle,
  Lock,
  Shield,
  Star,
  Trophy,
} from "lucide-react";
import { GitHubIcon, HudCorners, SectionHeading } from "@/components/ui";
import type { CalendarData, CalendarDay, GithubRepoSummary, GithubSnapshot } from "@/lib/github";
import { formatMonthYear, formatStat } from "@/lib/github";
import type { AchievementIcon, PlayerProgression } from "@/lib/types";
import { cn } from "@/utils/cn";

const HEAT_COLORS = [
  "#172030",
  "color-mix(in srgb, var(--color-volt) 24%, #131c2a)",
  "color-mix(in srgb, var(--color-volt) 48%, #131c2a)",
  "color-mix(in srgb, var(--color-volt) 74%, #131c2a)",
  "var(--color-volt)",
];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function MiniPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("min-w-0 rounded-[12px] border border-chalk/14 bg-void/55 p-5 md:p-6", className)}>
      {children}
    </div>
  );
}

function BadgeGlyph({ icon, className }: { icon: AchievementIcon; className?: string }) {
  switch (icon) {
    case "forge":
      return <Flame className={className} aria-hidden="true" />;
    case "star":
      return <Trophy className={className} aria-hidden="true" />;
    case "polyglot":
      return <Cpu className={className} aria-hidden="true" />;
    case "squad":
      return <Shield className={className} aria-hidden="true" />;
  }
}

function Heatmap({ calendar }: { calendar: CalendarData }) {
  const [hovered, setHovered] = useState<CalendarDay | null>(null);
  const { weeks } = calendar;
  if (weeks.length === 0) return null;

  const monthLabels = weeks.map((week, index) => {
    const first = week[0];
    if (!first) return "";
    const month = new Date(`${first.date}T00:00:00Z`).getUTCMonth();
    if (index === 0) return MONTHS[month];
    const previous = weeks[index - 1]?.[0];
    if (!previous) return "";
    const previousMonth = new Date(`${previous.date}T00:00:00Z`).getUTCMonth();
    return month !== previousMonth ? MONTHS[month] : "";
  });

  return (
    <>
      <div className="no-scrollbar mt-5 overflow-x-auto pb-1">
        <div className="min-w-[540px]">
          <div
            aria-hidden="true"
            className="grid gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          >
            {monthLabels.map((label, index) => (
              <span
                key={index}
                className="font-mono text-[9px] uppercase leading-none tracking-[0.06em] text-chalk/60"
                style={{ gridColumn: `${index + 1} / span 1` }}
              >
                {label}
              </span>
            ))}
          </div>

          <div
            role="img"
            aria-label={`Contribution calendar: ${calendar.total} contributions over the last year.`}
            onMouseLeave={() => setHovered(null)}
            className="mt-2 grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))`,
              gridTemplateRows: "repeat(7, minmax(0, 1fr))",
              gridAutoFlow: "column",
            }}
          >
            {weeks.flatMap((week, weekIndex) =>
              week.map((day, dayIndex) => (
                <span
                  key={`${weekIndex}-${dayIndex}-${day.date}`}
                  onMouseEnter={() => setHovered(day)}
                  title={`${day.date}: ${day.count} ${day.count === 1 ? "contribution" : "contributions"}`}
                  className={cn(
                    "aspect-square w-full rounded-[2px] transition-transform duration-150 hover:scale-125 hover:ring-1 hover:ring-chalk/80",
                    day.level === 4 && "shadow-[0_0_8px_-1px_color-mix(in_srgb,var(--color-volt)_65%,transparent)]"
                  )}
                  style={{ backgroundColor: HEAT_COLORS[day.level] ?? HEAT_COLORS[0] }}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-5 gap-y-2">
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-chalk/62">
          {hovered ? (
            <>
              <span className="text-cyan">{hovered.date}</span> //{" "}
              <span className="text-volt">
                {hovered.count} {hovered.count === 1 ? "contribution" : "contributions"}
              </span>
            </>
          ) : (
            "Each cell is a day · hover to inspect"
          )}
        </p>
        <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-chalk/62">
          <span>AFK</span>
          {HEAT_COLORS.map((color, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="size-[9px] rounded-[2px]"
              style={{ backgroundColor: color }}
            />
          ))}
          <span>Peak</span>
        </div>
      </div>
    </>
  );
}

function RepoRow({ repo, linkable }: { repo: GithubRepoSummary; linkable: boolean }) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="min-w-0 truncate font-mono text-[12px] text-chalk/90 transition-colors duration-200 group-hover:text-volt">
          {repo.name}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-chalk/65">
          <Star className="size-3 text-volt/85" aria-hidden="true" />
          {formatStat(repo.stars)}
        </span>
      </div>
      {repo.description ? (
        <p className="mt-1.5 line-clamp-1 text-xs leading-relaxed text-chalk/62">{repo.description}</p>
      ) : null}
      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-chalk/60">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full" style={{ backgroundColor: repo.color }} />
          {repo.language ?? "Code"}
        </span>
        <span className="text-chalk/30">//</span>
        <span>{formatMonthYear(repo.pushedAt)}</span>
      </div>
    </>
  );

  const className =
    "group -mx-2 block rounded-[8px] px-2 py-3 transition-colors duration-200 hover:bg-chalk/[0.045]";

  if (linkable && repo.url) {
    return (
      <a href={repo.url} target="_blank" rel="noopener noreferrer" className={className}>
        {content}
      </a>
    );
  }
  return <div className={className}>{content}</div>;
}

export interface GithubSectionProps {
  isDemo: boolean;
  snapshot: GithubSnapshot;
  progression: PlayerProgression;
  handle: string | null;
  githubUrl: string | null;
  joinedLabel: string | null;
  onQuickImport: (raw: string) => Promise<boolean>;
  importing: boolean;
  importError: string | null;
  onEdit: () => void;
}

export function GithubSection({
  isDemo,
  snapshot,
  progression,
  handle,
  githubUrl,
  joinedLabel,
  onQuickImport,
  importing,
  importError,
  onEdit,
}: GithubSectionProps) {
  const [handleValue, setHandleValue] = useState("");

  const statItems = [
    { label: "Repositories", value: snapshot.stats.repos, accent: "bg-volt" },
    { label: "Stars earned", value: snapshot.stats.stars, accent: "bg-cyan" },
    { label: "Followers", value: snapshot.stats.followers, accent: "bg-volt" },
    { label: "Following", value: snapshot.stats.following, accent: "bg-flare" },
  ];

  const unlockedCount = progression.achievements.filter((item) => item.unlocked).length;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const ok = await onQuickImport(handleValue);
    if (ok) setHandleValue("");
  };

  return (
    <section id="github" className="scroll-mt-20 px-3 sm:px-5 lg:px-8">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[20px] border border-cyan/25 bg-panel text-chalk shadow-[0_36px_100px_-50px_rgba(0,0,0,0.95)] md:rounded-[26px]">
        <HudCorners size="size-3.5" inset="inset-3.5" tone="cyan" />
        <div aria-hidden="true" className="tac-grid pointer-events-none absolute inset-0 opacity-65" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[12%] -top-[24%] size-[50%] rounded-full bg-volt/10 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[26%] -right-[10%] size-[48%] rounded-full bg-cyan/10 blur-[110px]"
        />
        <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 opacity-15" />

        <div className="relative px-4 py-10 sm:px-6 md:px-10 md:py-14 lg:px-14 lg:py-16 xl:px-16">
          <SectionHeading
            index="03"
            title="GitHub // Telemetry"
            accent="cyan"
            note={isDemo ? "Demo snapshot" : "Live sync // GitHub"}
          />

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-12">
            {/* left: narrative + import + achievements */}
            <div className="min-w-0 lg:col-span-4">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-volt">
                <span className="pulse-dot size-1.5 rounded-full bg-volt" />
                {isDemo ? "Preview telemetry" : `@${handle ?? "github"} // synced`}
              </p>

              <h2 className="mt-4 font-display text-[clamp(2.4rem,4.3vw,4rem)] font-bold uppercase leading-[0.94] tracking-[-0.02em] text-chalk">
                Built in the <em className="italic text-volt">open.</em>
              </h2>

              <p className="mt-5 max-w-[38ch] text-[15px] leading-relaxed text-chalk/68">
                {isDemo
                  ? "Open source is where builds get battle-tested. This is a sample save — drop in your GitHub handle to sync your real stats, level and repos."
                  : `Live public telemetry for @${handle ?? "you"} on GitHub — repositories, stars, XP rank and recent commits, refreshed whenever you re-import.`}
              </p>

              {isDemo ? (
                <form className="mt-7" onSubmit={submit}>
                  <label
                    htmlFor="github-quick"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/90"
                  >
                    // Load your GitHub save
                  </label>
                  <div
                    className={cn(
                      "mt-2.5 flex min-w-0 items-center gap-1 rounded-[8px] border bg-void/80 p-1.5 pl-3.5 transition-colors duration-200 focus-within:border-volt sm:pl-4",
                      importError ? "border-flare/70" : "border-chalk/20"
                    )}
                  >
                    <span className="shrink-0 font-mono text-[12px] text-chalk/55 sm:text-[13px]">
                      github.com/
                    </span>
                    <input
                      id="github-quick"
                      name="github"
                      value={handleValue}
                      onChange={(event) => setHandleValue(event.target.value)}
                      placeholder="your-handle"
                      autoComplete="off"
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      disabled={importing}
                      aria-invalid={Boolean(importError)}
                      aria-describedby={importError ? "github-quick-error" : undefined}
                      className="min-w-0 flex-1 bg-transparent py-2 font-mono text-[16px] text-chalk outline-none placeholder:text-chalk/45 focus-visible:outline-none disabled:opacity-60 md:text-[13px]"
                    />
                    <button
                      type="submit"
                      disabled={importing}
                      aria-label="Import this GitHub profile"
                      className="grid size-10 shrink-0 place-items-center rounded-[6px] bg-volt text-void transition-colors duration-200 hover:bg-volt-2 disabled:opacity-60"
                    >
                      {importing ? (
                        <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="size-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {importError ? (
                    <p
                      id="github-quick-error"
                      role="alert"
                      className="mt-2.5 flex items-start gap-2 text-[13px] leading-relaxed text-[#ff8fa3]"
                    >
                      <CircleAlert className="mt-0.5 size-4 shrink-0 text-flare" aria-hidden="true" />
                      {importError}
                    </p>
                  ) : null}

                  <p className="mt-3 text-xs leading-relaxed text-chalk/60">
                    No login, no backend. Public profile, repositories and contribution data stay in this browser.
                  </p>
                </form>
              ) : (
                <div className="mt-7">
                  <div className="flex flex-wrap items-center gap-3">
                    {githubUrl ? (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-volt btn-sm"
                      >
                        <GitHubIcon className="size-4" />
                        Follow on GitHub
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={onEdit}
                      className="btn btn-outline btn-sm"
                    >
                      Edit profile
                    </button>
                  </div>
                  {joinedLabel ? (
                    <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-chalk/62">
                      Spawned on GitHub // {joinedLabel}
                    </p>
                  ) : null}
                </div>
              )}

              {/* Achievements derived from real snapshot stats */}
              <div className="mt-7 rounded-[12px] border border-chalk/14 bg-void/55 p-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/70">
                    Achievements
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-volt">
                    {unlockedCount}/{progression.achievements.length} · LVL {progression.level}
                  </span>
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {progression.achievements.map((badge) => (
                    <li
                      key={badge.id}
                      className={cn(
                        "flex items-center gap-2 rounded-[8px] border p-2 sm:gap-2.5 sm:p-2.5",
                        badge.unlocked
                          ? "border-volt/30 bg-volt/[0.06] text-chalk"
                          : "border-chalk/10 bg-panel/40 text-chalk/45"
                      )}
                    >
                      <span
                        className={cn(
                          "grid size-6 shrink-0 place-items-center rounded-[5px] sm:size-7",
                          badge.unlocked ? "bg-volt/18 text-volt" : "bg-chalk/[0.05] text-chalk/40"
                        )}
                      >
                        {badge.unlocked ? (
                          <BadgeGlyph icon={badge.icon} className="size-3 sm:size-3.5" />
                        ) : (
                          <Lock className="size-3" aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-[11px] font-bold uppercase leading-tight tracking-[0.02em] sm:text-[12px]">
                          {badge.title}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[8.5px] uppercase tracking-[0.05em] opacity-75">
                          {badge.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* right: HUD dashboard */}
            <div className="min-w-0 lg:col-span-8">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {statItems.map((stat) => (
                  <div
                    key={stat.label}
                    className="relative min-w-0 overflow-hidden rounded-[12px] border border-chalk/14 bg-void/60 p-4 transition-colors duration-200 hover:border-volt/45 md:p-5"
                  >
                    <span aria-hidden="true" className={cn("absolute left-4 top-0 h-[2px] w-8 md:left-5", stat.accent)} />
                    <p className="font-display text-[2.1rem] font-bold leading-none tracking-[-0.01em] tabular-nums text-chalk md:text-[2.5rem]">
                      {formatStat(stat.value)}
                    </p>
                    <p className="mt-2.5 truncate font-mono text-[9px] uppercase leading-none tracking-[0.15em] text-chalk/62">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 min-w-0 rounded-[12px] border border-chalk/14 bg-void/55 p-4 sm:p-5 md:p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/90">
                      Activity matrix // 12 months
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-chalk/65">
                      {isDemo ? "Sample contribution streak, for illustration." : "The last twelve months on GitHub."}
                    </p>
                  </div>
                  {snapshot.calendar ? (
                    <div className="text-left sm:text-right">
                      <p className="font-display text-[2.1rem] font-bold italic leading-none tabular-nums text-volt">
                        {formatStat(snapshot.calendar.total)}
                      </p>
                      <p className="mt-1 font-mono text-[9px] uppercase leading-none tracking-[0.14em] text-chalk/60">
                        contributions
                      </p>
                    </div>
                  ) : null}
                </div>

                {snapshot.calendar ? (
                  <Heatmap calendar={snapshot.calendar} />
                ) : (
                  <div className="mt-5 rounded-[10px] border border-dashed border-chalk/20 p-5 text-sm leading-relaxed text-chalk/65">
                    Contribution history isn't available right now — the public feed can be rate-limited.
                    Your repositories and stats above are still live.
                  </div>
                )}
              </div>

              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                <MiniPanel>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/90">
                      Primary languages
                    </p>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-chalk/55">
                      by repo count
                    </span>
                  </div>
                  {snapshot.languages.length > 0 ? (
                    <ul className="mt-5 space-y-4">
                      {snapshot.languages.map((language) => (
                        <li key={language.name}>
                          <div className="flex items-center justify-between gap-3">
                            <span className="inline-flex min-w-0 items-center gap-2 text-sm font-medium text-chalk/88">
                              <span
                                aria-hidden="true"
                                className="size-2 shrink-0 rotate-45"
                                style={{ backgroundColor: language.color }}
                              />
                              <span className="truncate">{language.name}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[10px] tabular-nums text-chalk/65">
                              {language.pct}%
                            </span>
                          </div>
                          <div className="mt-2 h-1 overflow-hidden rounded-[2px] bg-panel-3">
                            <span
                              className="block h-full rounded-[2px]"
                              style={{
                                width: `${Math.max(4, Math.min(100, language.pct))}%`,
                                backgroundColor: language.color,
                              }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 text-sm text-chalk/62">No language data to show yet.</p>
                  )}
                </MiniPanel>

                <MiniPanel>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/90">
                      Recently shipped
                    </p>
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-chalk/55">
                      {isDemo ? "sample" : "latest patches"}
                    </span>
                  </div>
                  {snapshot.recent.length > 0 ? (
                    <div className="mt-2 divide-y divide-chalk/10">
                      {snapshot.recent.map((repo) => (
                        <RepoRow key={repo.name} repo={repo} linkable={!isDemo} />
                      ))}
                    </div>
                  ) : (
                    <p className="mt-5 text-sm leading-relaxed text-chalk/62">
                      No original public repositories have been pushed yet.
                    </p>
                  )}
                </MiniPanel>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
