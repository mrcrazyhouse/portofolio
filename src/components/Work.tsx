import { useMemo, useState } from "react";
import { ArrowUpRight, GitFork, Star, X } from "lucide-react";
import { ProjectArt, RepoArt } from "@/components/ProjectArt";
import { HudCorners, SectionHeading } from "@/components/ui";
import { profile, type ArtKey, type Project } from "@/data/profile";
import { useDialog } from "@/lib/hooks";
import type { GithubRepo } from "@/lib/github";
import { formatMonthYear, formatStat } from "@/lib/github";
import { cn } from "@/utils/cn";

type ArtSpec =
  | { type: "project"; art: ArtKey }
  | { type: "repo"; name: string; language: string | null; seed: number };

interface WorkItem {
  id: string;
  kind: "project" | "repo";
  title: string;
  category: string;
  label: string;
  year: string;
  tier: string;
  tagline: string;
  blurb: string;
  tags: string[];
  artSpec: ArtSpec;
  featured: boolean;
  metric?: { value: string; label: string };
  caseStudy?: Project["caseStudy"];
  role?: string;
  timeline?: string;
  stack?: string[];
  meta?: {
    stars: number;
    forks: number;
    language: string | null;
    pushedAt: string;
    url: string;
    homepage: string | null;
    topics: string[];
  };
}

const FILTERS = [
  { label: "All", value: "All" },
  { label: "Product", value: "Product" },
  { label: "Open source", value: "Open source" },
  { label: "Experiments", value: "Experiment" },
];

function toProjectItem(project: Project): WorkItem {
  return {
    id: project.id,
    kind: "project",
    title: project.title,
    category: project.category,
    label: project.label,
    year: project.year,
    tier: project.tier,
    tagline: project.tagline,
    blurb: project.blurb,
    tags: project.tags,
    artSpec: { type: "project", art: project.art },
    featured: Boolean(project.featured),
    metric: project.metric,
    caseStudy: project.caseStudy,
    role: project.role,
    timeline: project.timeline,
    stack: project.stack,
  };
}

function toRepoItem(repo: GithubRepo, index: number): WorkItem {
  const tags = (repo.topics.length > 0 ? repo.topics : repo.language ? [repo.language] : []).slice(0, 4);
  return {
    id: `repo-${repo.id}`,
    kind: "repo",
    title: repo.name,
    category: "Repository",
    label: repo.language ?? "Repository",
    year: `Updated ${formatMonthYear(repo.pushedAt)}`,
    tier: index === 0 ? "TOP REPO" : "OSS",
    tagline: repo.description ?? "A public repository on GitHub.",
    blurb: "",
    tags,
    artSpec: { type: "repo", name: repo.name, language: repo.language, seed: repo.id },
    featured: index === 0,
    meta: {
      stars: repo.stars,
      forks: repo.forks,
      language: repo.language,
      pushedAt: repo.pushedAt,
      url: repo.htmlUrl,
      homepage: repo.homepage,
      topics: repo.topics,
    },
  };
}

function ArtFor({ item }: { item: WorkItem }) {
  if (item.artSpec.type === "project") return <ProjectArt kind={item.artSpec.art} />;
  return <RepoArt name={item.artSpec.name} language={item.artSpec.language} seed={item.artSpec.seed} />;
}

function externalUrl(value: string): string {
  const trimmed = value.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

/* ------------------------------------------------------------- feature */

function FeatureCard({
  item,
  position,
  onOpen,
}: {
  item: WorkItem;
  position: number;
  onOpen: (item: WorkItem) => void;
}) {
  const isRepo = item.kind === "repo" && Boolean(item.meta);
  const previewLabel = `${item.title.toLowerCase().replace(/\s+/g, "-")} // live-hud`;

  return (
    <article className="relative overflow-hidden rounded-[18px] border border-chalk/16 bg-panel text-chalk shadow-[0_32px_90px_-44px_rgba(0,0,0,0.95)] md:rounded-[22px]">
      <HudCorners size="size-3" inset="inset-3.5" tone="volt" />
      <div aria-hidden="true" className="tac-grid pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[12%] -top-[34%] size-[56%] rounded-full bg-flare/18 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[30%] right-[10%] size-[48%] rounded-full bg-volt/12 blur-[100px]"
      />
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 opacity-15" />

      <div className="relative grid grid-cols-1 gap-10 p-6 md:p-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-12 lg:p-12 xl:p-14">
        <div className="flex min-w-0 flex-col items-start">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="rounded-[3px] bg-volt/15 px-2 py-1 font-mono text-[10px] font-medium tracking-[0.14em] text-volt ring-1 ring-volt/40">
              {String(position + 1).padStart(3, "0")} // {item.tier}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/90">{item.label}</span>
            <span aria-hidden="true" className="size-1 rotate-45 bg-chalk/35" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/62">{item.year}</span>
          </div>

          <h3 className="mt-6 break-words font-display text-[clamp(2.9rem,5.4vw,5.1rem)] font-bold italic uppercase leading-[0.9] tracking-[-0.02em] text-chalk">
            {item.title}
          </h3>

          <p className="mt-5 max-w-[36ch] text-xl leading-[1.35] text-chalk/92 md:text-[1.38rem]">
            {item.tagline}
          </p>
          {item.blurb ? (
            <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-chalk/68">{item.blurb}</p>
          ) : null}

          {item.tags.length > 0 ? (
            <div className="mt-7 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-chalk/16 bg-void/55 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-chalk/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {isRepo && item.meta ? (
              <a
                href={item.meta.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-volt btn-sm"
              >
                View repository
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ) : (
              <button type="button" className="btn btn-volt btn-sm" onClick={() => onOpen(item)}>
                Read case study
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            )}

            {item.metric ? (
              <p className="flex items-center gap-3">
                <span className="font-display text-[2rem] font-bold italic leading-none text-volt">
                  {item.metric.value}
                </span>
                <span className="max-w-[16ch] font-mono text-[10px] uppercase leading-[1.45] tracking-[0.12em] text-chalk/65">
                  {item.metric.label}
                </span>
              </p>
            ) : null}

            {isRepo && item.meta ? (
              <p className="flex items-center gap-2 font-mono text-[11px] text-chalk/70">
                <Star className="size-3.5 text-volt" aria-hidden="true" />
                {formatStat(item.meta.stars)}
                <span className="mx-1 h-3 w-px bg-chalk/20" />
                <GitFork className="size-3.5 text-cyan" aria-hidden="true" />
                {formatStat(item.meta.forks)} forks
              </p>
            ) : null}
          </div>
        </div>

        <div className="relative min-w-0 lg:pl-4">
          <div className="relative overflow-hidden rounded-[12px] border border-chalk/18 bg-[#070b12] shadow-[0_36px_90px_-30px_rgba(0,0,0,0.95),0_0_40px_-20px_rgba(0,229,255,0.4)] transition-transform duration-500 ease-out md:rounded-[14px] lg:rotate-[-1.2deg] lg:hover:rotate-0">
            <div className="flex items-center gap-2 border-b border-chalk/12 bg-panel-2/80 px-4 py-2.5">
              <span className="size-2 rounded-full bg-flare" />
              <span className="size-2 rounded-full bg-amber" />
              <span className="size-2 rounded-full bg-volt" />
              <span className="mx-auto truncate px-2 font-mono text-[10px] uppercase tracking-[0.08em] text-chalk/60">
                {previewLabel}
              </span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] text-volt sm:inline">
                ● REC
              </span>
            </div>
            <div className="relative aspect-[16/11] w-full">
              <ArtFor item={item} />
            </div>
          </div>

          <div className="absolute -bottom-4 -left-2 hidden rotate-[-2.5deg] items-center gap-2 rounded-[4px] border border-void bg-volt px-3.5 py-2 text-void shadow-[0_18px_36px_-14px_rgba(0,0,0,0.85)] md:inline-flex">
            <span className="size-1.5 rotate-45 bg-void" />
            <span className="font-mono text-[10px] font-medium uppercase leading-none tracking-[0.14em]">
              {isRepo ? "Featured repo" : "Featured build"}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/* --------------------------------------------------------------- grid */

function GridCard({ item, onOpen }: { item: WorkItem; onOpen: (item: WorkItem) => void }) {
  return (
    <article className="group relative flex h-full flex-col rounded-[14px] border border-chalk/12 bg-panel/70 p-3.5 transition-[border-color,background-color,box-shadow] duration-300 hover:border-volt/50 hover:bg-panel hover:shadow-[0_24px_60px_-34px_color-mix(in_srgb,var(--color-volt)_32%,transparent)] md:p-4">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-chalk/12 bg-void">
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <ArtFor item={item} />
        </div>
        <div className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-[4px] border border-chalk/20 bg-void/85 px-2.5 py-1.5 font-mono text-[9px] uppercase leading-none tracking-[0.14em] text-chalk/90 backdrop-blur-sm">
          <span className="size-1.5 rotate-45 bg-volt" />
          {item.kind === "repo" ? "Repository" : item.tier}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="min-w-0 break-words font-display text-[1.85rem] font-bold uppercase leading-none tracking-[0.01em] text-chalk transition-colors duration-200 group-hover:text-volt md:text-[2.1rem]">
            {item.title}
          </h3>
          <span className="shrink-0 font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-chalk/60">
            {item.kind === "repo" ? formatMonthYear(item.meta?.pushedAt) : item.year}
          </span>
        </div>
        <p className="mt-2 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-cyan">
          // {item.label}
        </p>
        <p className="mt-3.5 max-w-[48ch] text-[15px] leading-relaxed text-chalk/68">
          {item.blurb || item.tagline}
        </p>

        {item.tags.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-[4px] border border-chalk/14 bg-void/55 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-chalk/70"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}

        <div className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-4 border-t border-chalk/12 pt-4">
            <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-chalk/68">
              {item.kind === "repo" ? (
                <>
                  <Star className="size-3.5 shrink-0 text-volt" aria-hidden="true" />
                  {formatStat(item.meta?.stars ?? 0)}
                  <span className="truncate">stars</span>
                </>
              ) : (
                <>
                  <span className="text-volt" aria-hidden="true">
                    ▸
                  </span>
                  {item.category}
                </>
              )}
            </span>
            <span className="grid size-9 shrink-0 place-items-center rounded-[6px] border border-chalk/18 bg-void/60 text-chalk transition-[background-color,border-color,color] duration-200 group-hover:border-volt group-hover:bg-volt group-hover:text-void">
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label={
          item.kind === "repo" ? `Open repository details for ${item.title}` : `Read the ${item.title} case study`
        }
        className="absolute inset-0 z-10 rounded-[14px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
        onClick={() => onOpen(item)}
      >
        <span className="sr-only">Open {item.title}</span>
      </button>
    </article>
  );
}

/* -------------------------------------------------------------- modal */

function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close dialog"
      className="inline-flex h-10 shrink-0 items-center gap-2 rounded-[6px] border border-chalk/20 bg-panel-2 px-3 text-chalk transition-[background-color,border-color,color] duration-200 hover:border-volt hover:bg-volt hover:text-void"
    >
      <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] sm:inline">ESC</span>
      <X className="size-4" aria-hidden="true" />
    </button>
  );
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/85">{label}</dt>
      <dd className="mt-2 break-words text-[15px] font-medium leading-snug text-chalk/90">{value}</dd>
    </div>
  );
}

function WorkModal({ item, onClose }: { item: WorkItem; onClose: () => void }) {
  const dialogRef = useDialog<HTMLDivElement>(true, onClose);
  const isRepo = item.kind === "repo" && Boolean(item.meta);

  return (
    <div
      className="fade-in fixed inset-0 z-[90] flex items-end justify-center bg-void/80 backdrop-blur-md sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-modal-title"
        className="drawer-up relative flex max-h-[94vh] w-full max-w-[980px] flex-col overflow-hidden rounded-t-[18px] border border-volt/35 bg-panel text-chalk shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] sm:max-h-[90vh] sm:rounded-[18px]"
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-chalk/12 bg-void-2 px-5 py-4 md:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-volt">
              [{item.kind === "repo" ? "REPO BRIEF" : "CASE STUDY"}]
            </span>
            <span className="h-px w-5 shrink-0 bg-chalk/20" />
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-chalk/65">
              {item.label}
            </span>
          </div>
          <CloseButton onClose={onClose} />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="relative overflow-hidden border-b border-chalk/12 bg-void px-4 pt-5 sm:px-8 sm:pt-7">
            <div aria-hidden="true" className="tac-grid pointer-events-none absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-40 w-2/3 -translate-x-1/2 rounded-full bg-volt/10 blur-3xl"
            />
            <div className="relative mx-auto aspect-[16/10] w-full max-w-[600px] overflow-hidden rounded-t-[10px] border border-b-0 border-chalk/18 bg-void shadow-[0_-8px_40px_-10px_rgba(0,0,0,0.85)]">
              <ArtFor item={item} />
            </div>
          </div>

          <div className="px-5 py-7 md:px-10 md:py-10">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
              <span className="chip border-volt/35 text-volt">{item.tier}</span>
              <span className="chip text-chalk/75">{item.category}</span>
              <span className="chip text-chalk/75">
                {isRepo ? `Updated ${formatMonthYear(item.meta?.pushedAt)}` : item.timeline}
              </span>
              <span className="mono-label ml-auto text-[10px] text-chalk/62">{item.year}</span>
            </div>

            <h2
              id="work-modal-title"
              className="mt-6 break-words font-display text-[clamp(2.5rem,5vw,4.2rem)] font-bold italic uppercase leading-[0.92] tracking-[-0.02em] text-chalk"
            >
              {item.title}
            </h2>
            <p className="mt-4 max-w-[56ch] text-xl leading-[1.38] text-chalk/88 md:text-[1.35rem]">
              {item.tagline}
            </p>
            {item.blurb ? (
              <p className="mt-3.5 max-w-[64ch] text-[15px] leading-relaxed text-chalk/68">{item.blurb}</p>
            ) : null}

            {isRepo && item.meta ? (
              <>
                <dl className="mt-9 grid gap-x-8 gap-y-7 border-t border-chalk/12 pt-7 sm:grid-cols-3">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/85">Stars</dt>
                    <dd className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-chalk">
                      <Star className="size-4 text-volt" aria-hidden="true" />
                      {formatStat(item.meta.stars)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyan/85">Forks</dt>
                    <dd className="mt-2 flex items-center gap-2 font-display text-xl font-bold text-chalk">
                      <GitFork className="size-4 text-cyan" aria-hidden="true" />
                      {formatStat(item.meta.forks)}
                    </dd>
                  </div>
                  <DetailStat label="Primary language" value={item.meta.language ?? "Not specified"} />
                </dl>

                {item.meta.topics.length > 0 ? (
                  <div className="mt-7 flex flex-wrap gap-1.5">
                    {item.meta.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-[4px] border border-chalk/15 bg-void/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-chalk/72"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={item.meta.url} target="_blank" rel="noopener noreferrer" className="btn btn-volt btn-sm">
                    View repository
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                  {item.meta.homepage ? (
                    <a
                      href={externalUrl(item.meta.homepage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      Visit project site
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </>
            ) : (
              <>
                <div className="mt-9 grid gap-8 border-t border-chalk/12 pt-7 md:grid-cols-3">
                  {(
                    [
                      { label: "The context", text: item.caseStudy?.context ?? "" },
                      { label: "The approach", text: item.caseStudy?.approach ?? "" },
                      { label: "The outcome", text: item.caseStudy?.outcome ?? "" },
                    ] as const
                  ).map((block, index) => (
                    <div key={block.label} className="rounded-[10px] border border-chalk/10 bg-void-2/70 p-5">
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-volt">
                        [{String(index + 1).padStart(2, "0")}]
                      </p>
                      <h3 className="mt-2.5 font-display text-[18px] font-bold uppercase tracking-[0.03em] text-chalk">
                        {block.label}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-chalk/70">{block.text}</p>
                    </div>
                  ))}
                </div>

                <dl className="mt-9 grid gap-x-8 gap-y-6 border-t border-chalk/12 pt-7 sm:grid-cols-3">
                  <DetailStat label="Role" value={item.role ?? "Design & engineering"} />
                  <DetailStat label="Timeline" value={item.timeline ?? item.year} />
                  <DetailStat label="Loadout" value={item.stack?.join(" · ") ?? item.tags.join(" · ")} />
                </dl>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-chalk/12 pt-6">
                  <p className="max-w-[44ch] text-sm leading-relaxed text-chalk/62">
                    A sample case study from the demo save. Connect GitHub to swap in your own public builds.
                  </p>
                  <button type="button" onClick={onClose} className="btn btn-volt btn-sm">
                    Back to selected work
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- section */

export function Work({ isDemo, repos }: { isDemo: boolean; repos: GithubRepo[] }) {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<WorkItem | null>(null);

  const items = useMemo<WorkItem[]>(() => {
    if (isDemo) return profile.projects.map(toProjectItem);
    return [...repos]
      .filter((repo) => !repo.fork && !repo.archived)
      .sort((a, b) => b.stars - a.stars || b.pushedAt.localeCompare(a.pushedAt))
      .slice(0, 6)
      .map(toRepoItem);
  }, [isDemo, repos]);

  const visible = useMemo<WorkItem[]>(() => {
    if (!isDemo || filter === "All") return items;
    return items.filter((item) => item.category === filter);
  }, [filter, isDemo, items]);

  const features = visible.filter((item) => item.featured || visible.length === 1);
  const rest = visible.filter((item) => !features.includes(item));

  const countFor = (value: string) =>
    value === "All" ? items.length : items.filter((item) => item.category === value).length;

  return (
    <section id="work" className="shell scroll-mt-20 pb-16 pt-16 md:pb-24 md:pt-24">
      <SectionHeading
        index="02"
        title="Selected work"
        note={
          isDemo
            ? filter === "All"
              ? "Five builds // end to end"
              : `${countFor(filter)} ${FILTERS.find((option) => option.value === filter)?.label.toLowerCase()}`
            : "Synced from GitHub"
        }
      />

      <div className="mt-8 flex flex-col gap-7 md:mt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <h2 className="shrink-0 font-display text-[clamp(2.5rem,5.4vw,4.9rem)] font-bold uppercase leading-[0.92] tracking-[-0.02em] text-chalk">
          Selected <em className="italic text-volt">work.</em>
        </h2>

        <div className="max-w-[480px] lg:pb-1">
          <p className="text-base leading-relaxed text-chalk/68 md:text-[17px]">
            {isDemo
              ? "A few builds I've designed, engineered and shipped — from first prototype to playable release. Open any card for the full briefing."
              : "My most-starred public repositories, imported from GitHub. Open a card for the stats, or jump straight to the code."}
          </p>

          {isDemo ? (
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter selected work">
              {FILTERS.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(option.value)}
                    className={cn(
                      "chip",
                      active
                        ? "border-volt bg-volt font-medium text-void hover:!bg-volt-2 hover:!text-void"
                        : "border-chalk/18 text-chalk/72"
                    )}
                  >
                    {option.label}
                    <span
                      className={cn(
                        "font-mono text-[9px] leading-none tracking-normal",
                        active ? "text-void/70" : "text-chalk/50"
                      )}
                    >
                      {countFor(option.value)}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>

      <p className="sr-only" role="status">
        {visible.length} {visible.length === 1 ? "project" : "projects"} shown
      </p>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-[16px] border border-dashed border-chalk/22 bg-panel/60 px-6 py-14 text-center md:px-12">
          <p className="font-display text-3xl font-bold italic uppercase leading-none text-chalk">
            Empty save slot.
          </p>
          <p className="mx-auto mt-4 max-w-[48ch] text-[15px] leading-relaxed text-chalk/65">
            {isDemo
              ? "No projects match this filter."
              : "This GitHub account doesn't have any public, original repositories to show yet. Push something new, or link a different account from the profile editor."}
          </p>
        </div>
      ) : (
        <div className="mt-10 md:mt-12">
          {features.map((item) => (
            <FeatureCard
              key={item.id}
              item={item}
              position={Math.max(0, items.findIndex((candidate) => candidate.id === item.id))}
              onOpen={setSelected}
            />
          ))}

          {rest.length > 0 ? (
            <div
              className={cn(
                "grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7",
                features.length > 0 && "mt-8 md:mt-10"
              )}
            >
              {rest.map((item) => (
                <GridCard key={item.id} item={item} onOpen={setSelected} />
              ))}
            </div>
          ) : null}
        </div>
      )}

      {selected ? <WorkModal item={selected} onClose={() => setSelected(null)} /> : null}
    </section>
  );
}
