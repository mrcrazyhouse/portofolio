import {
  ArrowUp,
  ArrowUpRight,
  Crosshair,
  Gamepad2,
  Zap,
} from "lucide-react";
import { HudCorners, LinkedInIcon, LogoMark, SectionHeading } from "@/components/ui";
import { profile, type ExperienceEntry } from "@/data/profile";
import type {
  AboutRow,
  ConnectFocus,
  Identity,
  NavItem,
  ToolkitGroup,
} from "@/lib/types";
import { cn } from "@/utils/cn";

/* ------------------------------------------------------------------ About */

export interface AboutProps {
  identity: Identity;
  isDemo: boolean;
  rows: AboutRow[];
  toolkit: ToolkitGroup[];
}

export function About({ identity, isDemo, rows, toolkit }: AboutProps) {
  return (
    <section id="about" className="shell scroll-mt-20 pt-16 md:pt-24">
      <SectionHeading
        index="01"
        title="About"
        note={isDemo ? "Character sheet // bio" : "Player dossier"}
      />

      <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-12 lg:gap-x-12">
        <div className="min-w-0 lg:col-span-7">
          <h2 className="text-balance font-display text-[clamp(2.2rem,4.2vw,3.9rem)] font-bold uppercase leading-[0.98] tracking-[-0.02em] text-chalk">
            {isDemo ? (
              <>
                {profile.about.headingLead}{" "}
                <em className="italic text-volt">{profile.about.headingEm}</em>
              </>
            ) : (
              <>
                Building for the web, <em className="italic text-volt">in the open.</em>
              </>
            )}
          </h2>

          <div className="mt-7 max-w-[62ch] space-y-5 text-[16px] leading-[1.7] text-chalk/72 md:mt-8 md:text-[17px]">
            {isDemo ? (
              profile.about.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
            ) : (
              <>
                {identity.bio ? <p>{identity.bio}</p> : null}
                <p>
                  This page keeps itself synced — the builds, stats, XP rank and activity below are pulled
                  straight from GitHub, so what you see is what I'm actually shipping.
                </p>
              </>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 md:mt-9">
            <span className="font-display text-[1.45rem] font-bold italic uppercase leading-none tracking-[0.04em] text-volt">
              {identity.gamertag}
            </span>
            <Crosshair className="size-4 shrink-0 text-cyan" strokeWidth={2.2} aria-hidden="true" />
            <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-chalk/62">
              {isDemo ? profile.about.signatureNote : identity.role}
            </span>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[16px] border border-chalk/15 bg-panel p-6 md:p-8">
            <HudCorners size="size-2.5" inset="inset-2.5" tone="volt" />
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-volt">
                // Character sheet
              </p>
              <span className="font-mono text-[9px] uppercase leading-none tracking-[0.14em] text-chalk/55">
                {isDemo ? "ID-001" : "SYNCED"}
              </span>
            </div>

            <dl className="mt-5">
              {rows.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[6rem_minmax(0,1fr)] gap-x-4 gap-y-1 border-t border-chalk/10 py-3.5 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[7rem_minmax(0,1fr)]"
                >
                  <dt className="pt-0.5 font-mono text-[10px] uppercase leading-[1.6] tracking-[0.12em] text-cyan/85">
                    {row.label}
                  </dt>
                  <dd className="text-[14.5px] leading-relaxed text-chalk/85">{row.value}</dd>
                </div>
              ))}
            </dl>

            {toolkit.length > 0 ? (
              <>
                <div className="mt-6 h-px bg-chalk/12" />
                <p className="mt-6 font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-volt">
                  // Equipped loadout
                </p>
                <div className="mt-4 space-y-4">
                  {toolkit.map((group) => (
                    <div
                      key={group.label}
                      className="grid grid-cols-[6rem_minmax(0,1fr)] items-start gap-x-4 gap-y-1.5 sm:grid-cols-[7rem_minmax(0,1fr)]"
                    >
                      <p className="pt-1 font-mono text-[10px] uppercase leading-[1.4] tracking-[0.12em] text-chalk/62">
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {group.items.map((item) => (
                          <span key={item} className="keycap">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Experience */

export interface ExperienceProps {
  index: string;
  isDemo: boolean;
  identity: Identity;
  onOpenConnect: (focus: ConnectFocus) => void;
}

function TimelineEntry({ entry }: { entry: ExperienceEntry }) {
  const active = entry.status === "ACTIVE";
  return (
    <li className="group border-b border-chalk/12 py-7 md:py-8">
      <div className="grid gap-x-6 gap-y-3 md:grid-cols-[10.5rem_minmax(0,1fr)]">
        <div className="flex items-start gap-3">
          <span
            aria-hidden="true"
            className={cn(
              "mt-[5px] size-2.5 shrink-0 rotate-45 border transition-colors duration-200",
              active
                ? "border-volt bg-volt shadow-[0_0_12px_color-mix(in_srgb,var(--color-volt)_85%,transparent)]"
                : "border-cyan/60 bg-void group-hover:border-volt group-hover:bg-volt"
            )}
          />
          <div>
            <p className="font-mono text-[10px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-chalk/80">
              {entry.period}
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase leading-[1.5] tracking-[0.12em] text-chalk/58">
              {entry.location}
            </p>
            <span
              className={cn(
                "mt-2 inline-block rounded-[3px] border px-1.5 py-0.5 font-mono text-[8.5px] uppercase leading-none tracking-[0.14em]",
                active
                  ? "border-volt/45 bg-volt/12 text-volt"
                  : "border-chalk/15 bg-panel text-chalk/62"
              )}
            >
              {entry.act} · {entry.status}
            </span>
          </div>
        </div>

        <div className="min-w-0">
          <h3 className="font-display text-[22px] font-bold uppercase leading-tight tracking-[0.02em] text-chalk md:text-[25px]">
            {entry.role}
          </h3>
          <p className="mt-1 font-display text-[1.15rem] font-semibold italic uppercase leading-tight tracking-[0.03em] text-cyan">
            {entry.company}
          </p>
          <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-chalk/70">{entry.description}</p>
          {entry.tags.length > 0 ? (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-[4px] border border-chalk/14 bg-panel px-2.5 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.1em] text-chalk/68"
                >
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </li>
  );
}

function linkedinLabel(url: string): string {
  const match = url.match(/linkedin\.com\/(?:in|company)\/([^/?#]+)/i);
  return match ? `linkedin.com/in/${decodeURIComponent(match[1])}` : "LinkedIn profile";
}

export function Experience({ index, isDemo, identity, onOpenConnect }: ExperienceProps) {
  if (!isDemo && !identity.linkedinUrl) return null;

  if (isDemo) {
    return (
      <section id="experience" className="shell scroll-mt-20 py-16 md:py-24">
        <SectionHeading index={index} title="Experience" note="Sample campaign log" />

        <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="min-w-0 lg:col-span-4">
            <h2 className="font-display text-[clamp(2.2rem,3.9vw,3.5rem)] font-bold uppercase leading-[0.96] tracking-[-0.02em] text-chalk">
              Squads I've <em className="italic text-volt">shipped with.</em>
            </h2>
            <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-chalk/68">
              The main campaign — roles, squads and the launches we cleared together. The full career
              log, with every side quest, lives on LinkedIn.
            </p>
            <button
              type="button"
              onClick={() => onOpenConnect("linkedin")}
              className="btn btn-outline btn-sm mt-6"
            >
              <LinkedInIcon className="size-4" />
              Connect your LinkedIn
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>

            <div className="mt-8 rounded-[12px] border border-dashed border-chalk/22 bg-panel/50 p-5">
              <p className="font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-cyan/85">
                // System note
              </p>
              <p className="mt-3 text-[14px] leading-relaxed text-chalk/65">
                This timeline is sample content. Once LinkedIn is linked, this section becomes a
                direct dossier card pointing to your real profile.
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <ol className="border-t border-chalk/12">
              {profile.experience.map((entry) => (
                <TimelineEntry key={entry.company} entry={entry} />
              ))}
            </ol>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {profile.education.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[12px] border border-chalk/14 bg-panel/80 p-5"
                >
                  <p className="font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-volt/90">
                    {item.label}
                  </p>
                  <p className="mt-2.5 text-[15px] leading-snug text-chalk/82">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const linkedinUrl = identity.linkedinUrl as string;

  return (
    <section id="experience" className="shell scroll-mt-20 py-16 md:py-24">
      <SectionHeading index={index} title="LinkedIn" note="Full campaign log" />

      <div className="mt-8 grid grid-cols-1 gap-10 md:mt-12 lg:grid-cols-12 lg:items-center lg:gap-x-12">
        <div className="min-w-0 lg:col-span-7">
          <h2 className="text-balance font-display text-[clamp(2.25rem,4.3vw,3.9rem)] font-bold uppercase leading-[0.96] tracking-[-0.02em] text-chalk">
            The full lore lives <em className="italic text-volt">on LinkedIn.</em>
          </h2>
          <p className="mt-6 max-w-[54ch] text-[16px] leading-[1.7] text-chalk/70 md:text-[17px]">
            Roles, squads, education and the side quests in between — I keep the complete career
            record over on LinkedIn. Jump straight in below.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-volt"
            >
              <LinkedInIcon className="size-4" />
              View LinkedIn profile
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onOpenConnect("all")}
              className="btn btn-outline"
            >
              Edit profile
            </button>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[16px] border border-cyan/35 bg-panel p-6 md:p-8">
            <HudCorners size="size-2.5" inset="inset-2.5" tone="cyan" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-14 size-48 rounded-full bg-cyan/15 blur-3xl"
            />
            <div className="relative">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-[10px] border border-[#38bdf8]/40 bg-[#0a66c2] font-display text-[24px] font-bold leading-none text-white"
                >
                  in
                </span>
                <div className="min-w-0">
                  <p className="break-words font-display text-[1.6rem] font-bold uppercase leading-none tracking-[0.02em] text-chalk">
                    {identity.name}
                  </p>
                  <p className="mt-2 truncate text-sm leading-none text-chalk/68">{identity.role}</p>
                </div>
              </div>

              <dl className="mt-7 space-y-3.5 border-t border-chalk/12 pt-5">
                {identity.location ? (
                  <div className="flex items-baseline justify-between gap-5">
                    <dt className="font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-cyan/85">
                      Server
                    </dt>
                    <dd className="text-right text-sm text-chalk/85">{identity.location}</dd>
                  </div>
                ) : null}
                <div className="flex items-baseline justify-between gap-5">
                  <dt className="font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-cyan/85">
                    Profile
                  </dt>
                  <dd className="min-w-0 truncate text-right font-mono text-xs text-chalk/85">
                    {linkedinLabel(linkedinUrl)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-5">
                  <dt className="font-mono text-[10px] uppercase leading-none tracking-[0.14em] text-cyan/85">
                    Status
                  </dt>
                  <dd className="text-right text-sm text-volt">Verified link · GitHub synced</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Contact */

export interface ContactProps {
  index: string;
  isDemo: boolean;
  identity: Identity;
  onOpenConnect: (focus: ConnectFocus) => void;
}

interface PrimaryContact {
  label: string;
  href: string;
  external: boolean;
}

export function Contact({ index, isDemo, identity, onOpenConnect }: ContactProps) {
  const copy = isDemo
    ? "This is a sample save. Yours is already out there — in your repositories, your career log and the builds you're proud of. Sync it in seconds and make it yours."
    : "Got a project, a role or a boss-level problem in mind? Send a party invite — the buttons below go straight to the right place.";

  let primary: PrimaryContact | null = null;
  if (!isDemo) {
    if (identity.email) {
      primary = { label: "Email me", href: `mailto:${identity.email}`, external: false };
    } else if (identity.linkedinUrl) {
      primary = { label: "Message on LinkedIn", href: identity.linkedinUrl, external: true };
    } else if (identity.githubUrl) {
      primary = { label: "Find me on GitHub", href: identity.githubUrl, external: true };
    }
  }

  return (
    <section id="contact" className="scroll-mt-20 px-3 pb-2 pt-6 sm:px-5 md:pt-10 lg:px-8">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[20px] bg-volt text-void shadow-[0_30px_90px_-40px_color-mix(in_srgb,var(--color-volt)_45%,transparent)] md:rounded-[26px]">
        <HudCorners size="size-3.5" inset="inset-4" tone="void" />
        <div
          aria-hidden="true"
          className="hazard-dark pointer-events-none absolute inset-y-0 right-0 w-1/3 opacity-55 [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-12 hidden size-[22rem] rotate-[-14deg] text-void/[0.09] md:block md:size-[27rem]"
        >
          <Gamepad2 className="size-full" strokeWidth={0.9} />
        </div>

        <div className="relative px-6 py-12 md:px-10 md:py-14 lg:px-16 lg:py-16 xl:px-20">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-void/25 pb-4">
            <span className="font-mono text-[11px] font-medium uppercase leading-none tracking-[0.18em] text-void">
              [{index}] Contact // Party invite
            </span>
            <span className="font-mono text-[10px] font-medium uppercase leading-none tracking-[0.16em] text-void/75">
              GG — No pressure, just say hi
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-x-12">
            <div className="min-w-0 lg:col-span-8">
              <h2 className="font-display text-[clamp(2.65rem,6.4vw,5.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.025em] text-void">
                Ready to start
                <br />a new <em className="italic">quest?</em>
              </h2>
            </div>

            <div className="min-w-0 lg:col-span-4">
              <p className="max-w-[38ch] text-[15px] font-medium leading-relaxed text-void/85 md:text-base">
                {copy}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                {primary ? (
                  <a
                    href={primary.href}
                    target={primary.external ? "_blank" : undefined}
                    rel={primary.external ? "noopener noreferrer" : undefined}
                    className="btn btn-dark focus-visible:outline-void"
                  >
                    {primary.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenConnect("all")}
                    className="btn btn-dark focus-visible:outline-void"
                  >
                    <Gamepad2 className="size-4" aria-hidden="true" />
                    Make it yours
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                )}

                {isDemo ? (
                  <a href="#github" className="btn btn-outline-dark focus-visible:outline-void">
                    Try the GitHub import
                    <ArrowUp className="size-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a href="#top" className="btn btn-outline-dark focus-visible:outline-void">
                    Back to top
                    <ArrowUp className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Footer */

export interface FooterProps {
  identity: Identity;
  items: NavItem[];
  isDemo: boolean;
  overdrive: boolean;
  onToggleOverdrive: () => void;
  onOpenConnect: (focus: ConnectFocus) => void;
}

export function Footer({
  identity,
  items,
  isDemo,
  overdrive,
  onToggleOverdrive,
  onOpenConnect,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="shell">
      <div className="mt-6 flex flex-col gap-6 border-t border-chalk/12 py-8 md:mt-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="size-9" />
          <p className="font-mono text-[10px] uppercase leading-[1.8] tracking-[0.14em] text-chalk/62">
            © {year} {identity.name} // {identity.gamertag}
            <br />
            {identity.isLive
              ? "Live save — synced from GitHub."
              : "Demo save — yours in one import."}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="font-mono text-[11px] uppercase leading-none tracking-[0.12em] text-chalk/65 transition-colors duration-200 hover:text-volt"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
          <button
            type="button"
            onClick={onToggleOverdrive}
            aria-pressed={overdrive}
            title="Toggle Overdrive HUD palette (or enter ↑↑↓↓←→←→BA)"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-1 font-mono text-[9px] uppercase leading-none tracking-[0.12em] transition-[background-color,border-color,color] duration-200",
              overdrive
                ? "border-volt bg-volt/15 text-volt"
                : "border-chalk/15 bg-panel text-chalk/60 hover:border-volt/50 hover:text-volt"
            )}
          >
            <Zap className="size-3" aria-hidden="true" />
            {overdrive ? "Overdrive: ON" : "↑↑↓↓←→←→BA"}
          </button>
          <button
            type="button"
            onClick={() => onOpenConnect("all")}
            className="link-underline font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-chalk/68 hover:text-volt"
          >
            {isDemo ? "Connect accounts" : "Edit profile"}
          </button>
          <a
            href="#top"
            className="font-mono text-[10px] uppercase leading-none tracking-[0.16em] text-chalk/68 transition-colors duration-200 hover:text-volt"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
