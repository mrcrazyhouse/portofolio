import { Fragment, useId, useState, type MouseEvent, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Crosshair, Gamepad2, MapPin, Shield } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui";
import { profile } from "@/data/profile";
import { formatStat } from "@/lib/github";
import type { ConnectFocus, HeroNote, Identity, PlayerProgression } from "@/lib/types";

const MARQUEE_ITEMS = [
  "Product engineering",
  "Game-feel & UI",
  "Design systems",
  "Open source",
  "Realtime multiplayer",
  "Low-latency web",
];

export interface HeroProps {
  identity: Identity;
  isDemo: boolean;
  notes: HeroNote[];
  progression: PlayerProgression;
  onOpenConnect: (focus: ConnectFocus) => void;
}

function RoundSeal() {
  const pathId = `seal-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-4 top-[27%] z-20 hidden size-[92px] rotate-[6deg] place-items-center rounded-full border border-volt/60 bg-void/95 shadow-[0_18px_48px_-12px_rgba(0,0,0,0.85),0_0_28px_-10px_color-mix(in_srgb,var(--color-volt)_55%,transparent)] sm:grid xl:size-[102px]"
    >
      <span className="absolute inset-[6px] rounded-full border border-dashed border-chalk/15" />
      <svg viewBox="0 0 120 120" className="badge-spin absolute inset-0 size-full">
        <defs>
          <path id={pathId} d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
        </defs>
        <text className="fill-chalk/85 font-mono text-[7.6px] uppercase [letter-spacing:0.19em]">
          <textPath href={`#${pathId}`} startOffset="0%" textLength="256">
            OPEN TO CO-OP · PRESS START · GG ·
          </textPath>
        </text>
      </svg>
      <Gamepad2 className="size-6 text-volt" strokeWidth={2} />
    </div>
  );
}

function PortraitDisc({ identity }: { identity: Identity }) {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(identity.avatarUrl) && !imageFailed;

  return (
    <div className="relative grid aspect-square w-[64%] place-items-center">
      {/* outer rotating targeting reticle */}
      <span
        aria-hidden="true"
        className="reticle-spin pointer-events-none absolute inset-0 rounded-full border border-dashed border-cyan/45"
      />
      {/* cardinal crosshair ticks */}
      <span aria-hidden="true" className="pointer-events-none absolute -top-1.5 left-1/2 h-3 w-[2px] -translate-x-1/2 bg-volt" />
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-1.5 left-1/2 h-3 w-[2px] -translate-x-1/2 bg-volt" />
      <span aria-hidden="true" className="pointer-events-none absolute -left-1.5 top-1/2 h-[2px] w-3 -translate-y-1/2 bg-volt" />
      <span aria-hidden="true" className="pointer-events-none absolute -right-1.5 top-1/2 h-[2px] w-3 -translate-y-1/2 bg-volt" />

      {/* inner glowing ring & avatar */}
      <div className="relative grid size-[80%] place-items-center overflow-hidden rounded-full border-2 border-volt bg-volt shadow-[0_0_48px_-10px_color-mix(in_srgb,var(--color-volt)_55%,transparent)] ring-[5px] ring-[#070d15]">
        <span
          aria-hidden="true"
          className="font-display text-[21cqw] font-bold italic leading-none tracking-[-0.03em] text-void"
        >
          {identity.monogram}
        </span>
        {showImage ? (
          <img
            src={identity.avatarUrl ?? ""}
            alt={`${identity.name}'s GitHub avatar`}
            className="absolute inset-0 size-full object-cover"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        ) : null}
      </div>
    </div>
  );
}

function SocialAction({
  label,
  href,
  onClick,
  children,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const className =
    "grid size-11 place-items-center rounded-[6px] border border-chalk/20 bg-panel text-chalk transition-[transform,background-color,border-color,color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-volt hover:bg-volt/10 hover:text-volt hover:shadow-[0_0_20px_-6px_color-mix(in_srgb,var(--color-volt)_60%,transparent)]";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={className}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" aria-label={label} title={label} onClick={onClick} className={className}>
      {children}
    </button>
  );
}

function MarqueeGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((item) => (
        <Fragment key={item}>
          <span className="whitespace-nowrap px-5 font-display text-[1.35rem] font-bold italic uppercase leading-none tracking-[0.06em] text-chalk/85 md:px-7 md:text-[1.65rem]">
            {item}
          </span>
          <Crosshair className="size-4 shrink-0 text-volt md:size-[18px]" strokeWidth={2} aria-hidden="true" />
        </Fragment>
      ))}
    </div>
  );
}

export function Hero({ identity, isDemo, notes, progression, onOpenConnect }: HeroProps) {
  const year = new Date().getFullYear();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const intro =
    identity.bio?.trim() ||
    (identity.isLive
      ? `I'm ${identity.name} — ${identity.role}, building fast, useful things for the web. This portfolio syncs my latest builds and stats straight from GitHub.`
      : profile.hero.intro);

  const githubConnected = Boolean(identity.githubUrl);
  const linkedinConnected = Boolean(identity.linkedinUrl);

  const handleCardMove = (event: MouseEvent<HTMLDivElement>) => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-py * 7).toFixed(2)), ry: Number((px * 7).toFixed(2)) });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="top" className="relative overflow-x-clip">
      {/* ambient tactical grid + spotlights */}
      <div
        aria-hidden="true"
        className="tac-grid pointer-events-none absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-24 size-[32rem] rounded-full bg-volt/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 size-[30rem] rounded-full bg-cyan/[0.09] blur-[120px]"
      />

      <div className="shell relative pb-12 pt-5 md:pb-14 md:pt-7">
        <div className="rise flex flex-wrap items-center justify-between gap-3" style={{ animationDelay: "0ms" }}>
          {isDemo ? (
            <button
              type="button"
              onClick={() => onOpenConnect("all")}
              className="chip border-volt/35 bg-volt/[0.07] text-volt"
            >
              <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-volt" />
              Sample profile — make it yours
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
          ) : (
            <span className="chip border-volt/40 bg-volt/[0.09] text-volt">
              <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-volt" />
              Live from GitHub
            </span>
          )}

          <p className="hidden font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-chalk/62 sm:block">
            {identity.role}
            {identity.location ? ` // ${identity.location}` : ""}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-12 md:mt-8 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-14">
          {/* left: headline & actions */}
          <div className="min-w-0 lg:col-span-7">
            <p
              className="rise flex flex-wrap items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-chalk/72 md:text-[13px]"
              style={{ animationDelay: "50ms" }}
            >
              <span className="text-volt" aria-hidden="true">
                &gt;
              </span>
              <span className="text-cyan">Player 01</span>
              <span className="text-chalk/35" aria-hidden="true">
                //
              </span>
              <span>
                Hey, I'm <span className="font-medium text-chalk">{identity.name}.</span>
              </span>
              <span aria-hidden="true" className="cursor-blink inline-block h-3.5 w-1.5 bg-volt" />
            </p>

            <h1
              className="rise mt-5 font-display text-[clamp(2.55rem,5.9vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.02em] text-chalk"
              style={{ animationDelay: "100ms" }}
            >
              <span className="block italic">Good software</span>
              <span className="mt-1.5 flex flex-wrap items-center gap-x-[0.2em]">
                <span>hits</span>
                <span className="text-glow-volt italic text-volt">different</span>
                <Crosshair
                  className="size-[0.34em] shrink-0 text-flare"
                  strokeWidth={2.4}
                  aria-hidden="true"
                />
              </span>
            </h1>

            <p
              className="rise mt-6 max-w-[48ch] text-[17px] leading-[1.62] text-chalk/72 md:mt-7 md:text-[19px]"
              style={{ animationDelay: "150ms" }}
            >
              {intro}
            </p>

            <div
              className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ animationDelay: "200ms" }}
            >
              <a href="#work" className="btn btn-volt">
                Explore selected work
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-2.5">
                <span className="mr-1 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/62 sm:inline">
                  Squad links
                </span>
                <SocialAction
                  label={githubConnected ? "GitHub profile (opens in a new tab)" : "Connect your GitHub profile"}
                  href={githubConnected ? identity.githubUrl ?? undefined : undefined}
                  onClick={() => onOpenConnect("github")}
                >
                  <GitHubIcon className="size-[18px]" />
                </SocialAction>
                <SocialAction
                  label={linkedinConnected ? "LinkedIn profile (opens in a new tab)" : "Connect your LinkedIn profile"}
                  href={linkedinConnected ? identity.linkedinUrl ?? undefined : undefined}
                  onClick={() => onOpenConnect("linkedin")}
                >
                  <LinkedInIcon className="size-[18px]" />
                </SocialAction>
              </div>
            </div>
          </div>

          {/* right: collectible Player Card */}
          <div className="min-w-0 lg:col-span-5">
            <div
              className="rise relative mx-auto w-full max-w-[430px] [perspective:1100px]"
              style={{ animationDelay: "180ms" }}
              onMouseMove={handleCardMove}
              onMouseLeave={resetTilt}
            >
              <div
                className="relative overflow-hidden rounded-[18px] border border-volt/60 bg-panel p-3 text-chalk shadow-[0_38px_90px_-40px_rgba(0,0,0,0.95),0_0_52px_-22px_color-mix(in_srgb,var(--color-volt)_48%,transparent)] transition-transform duration-200 ease-out md:p-3.5"
                style={{
                  transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
              >

                {/* top acid-volt card header bar */}
                <div className="flex items-center justify-between gap-3 rounded-[8px] bg-volt px-3.5 py-2 text-void">
                  <span className="font-mono text-[10px] font-medium uppercase leading-none tracking-[0.16em]">
                    Player Card // {year}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-[12px] font-bold uppercase leading-none tracking-[0.1em]">
                    <Shield className="size-3" strokeWidth={2.5} aria-hidden="true" />
                    LVL {String(progression.level).padStart(2, "0")}
                  </span>
                </div>

                {/* tactical radar avatar viewport */}
                <div className="art-root relative mt-3 overflow-hidden rounded-[12px] border border-chalk/12 bg-[#070d15]">
                  <div aria-hidden="true" className="dotgrid-hud absolute inset-0 opacity-45" />
                  <div aria-hidden="true" className="scanlines absolute inset-0 opacity-75" />
                  <div
                    aria-hidden="true"
                    className="absolute -left-16 -top-16 size-52 rounded-full bg-cyan/20 blur-3xl"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-16 -right-14 size-48 rounded-full bg-flare/20 blur-3xl"
                  />
                  {/* subtle center axis lines */}
                  <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-cyan/12" />
                  <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-cyan/12" />

                  <div className="relative flex aspect-[5/4] items-center justify-center">
                    <PortraitDisc key={identity.avatarUrl ?? "monogram"} identity={identity} />
                  </div>

                  <p className="absolute left-3.5 top-3 max-w-[58%] truncate font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-cyan/90">
                    P1 // {identity.gamertag}
                  </p>
                  <span className="absolute right-3.5 top-3 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase leading-none tracking-[0.14em] text-volt">
                    <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-volt" />
                    {identity.isLive ? "Synced" : "Online"}
                  </span>
                  <span className="absolute bottom-3 left-3.5 rounded-[3px] border border-chalk/15 bg-void/75 px-2 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.14em] text-chalk/80">
                    Rank: <span className="text-volt">{progression.rank}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3.5 font-mono text-[9px] uppercase leading-none tracking-[0.14em] text-chalk/60"
                  >
                    {identity.isLive ? "LIVE" : "DEMO"} · 60FPS
                  </span>
                </div>

                {/* player nameplate + XP bar */}
                <div className="mt-3 rounded-[12px] border border-chalk/12 bg-void-2 p-4 md:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="break-words font-display text-[1.7rem] font-bold uppercase leading-[1.02] tracking-[0.01em] text-chalk md:text-[1.9rem]">
                        {identity.name}
                      </p>
                      <p className="mt-1.5 truncate text-[13px] leading-none text-chalk/65">
                        {identity.role}
                      </p>
                    </div>
                    {/* glowing signal / ping bars */}
                    <div aria-hidden="true" className="flex shrink-0 flex-col items-end gap-1 pt-0.5">
                      <div className="flex h-4 items-end gap-[3px]">
                        <span className="h-1.5 w-[3px] rounded-[1px] bg-volt" />
                        <span className="h-2.5 w-[3px] rounded-[1px] bg-volt" />
                        <span className="h-3.5 w-[3px] rounded-[1px] bg-volt" />
                        <span className="h-4 w-[3px] rounded-[1px] bg-cyan" />
                      </div>
                      <span className="font-mono text-[8px] uppercase leading-none tracking-[0.1em] text-chalk/55">
                        12ms
                      </span>
                    </div>
                  </div>

                  {/* XP progress bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-2 font-mono text-[9px] uppercase leading-none tracking-[0.14em]">
                      <span className="text-chalk/65">
                        XP // <span className="text-chalk">{formatStat(progression.xp)}</span>
                      </span>
                      <span className="text-volt">{progression.progressPct}% to next lvl</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={`Level ${progression.level} experience progress`}
                      aria-valuenow={progression.progressPct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="mt-1.5 h-1.5 overflow-hidden rounded-[2px] bg-panel-3"
                    >
                      <span
                        className="block h-full bg-gradient-to-r from-cyan to-volt transition-[width] duration-500"
                        style={{ width: `${progression.progressPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-chalk/12 pt-3 font-mono text-[9px] uppercase leading-none tracking-[0.14em] text-chalk/68">
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <MapPin className="size-3 shrink-0 text-cyan" aria-hidden="true" />
                      <span className="truncate">{identity.location || "Global server"}</span>
                    </span>
                    <span className="shrink-0 text-volt/90">
                      {identity.isLive ? "GitHub import" : profile.availability}
                    </span>
                  </div>
                </div>
              </div>

              <RoundSeal />
            </div>

            <div className="mx-auto mt-7 grid w-full max-w-[430px] grid-cols-2 gap-x-6 gap-y-4 border-t border-chalk/15 pt-5 md:mt-8">
              {notes.map((note) => (
                <div key={note.label} className="min-w-0">
                  <p className="font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-volt/85">
                    // {note.label}
                  </p>
                  <p className="mt-2 text-[13px] leading-snug text-chalk/70">{note.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="marquee-wrap relative overflow-hidden border-y border-chalk/15 bg-void-2/90 py-4 md:py-5"
      >
        <div className="marquee-track">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </section>
  );
}
