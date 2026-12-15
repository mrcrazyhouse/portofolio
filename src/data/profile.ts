import type { GithubRepoSummary, GithubStats, LanguageSlice } from "@/lib/github";
import type { AboutRow, HeroNote, ToolkitGroup } from "@/lib/types";

export type ProjectCategory = "Product" | "Open source" | "Experiment";
export type ArtKey = "drift" | "savepoint" | "atlas" | "relay" | "notes";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  label: string;
  year: string;
  tier: string;
  tagline: string;
  blurb: string;
  tags: string[];
  art: ArtKey;
  featured?: boolean;
  role: string;
  timeline: string;
  stack: string[];
  metric?: { value: string; label: string };
  caseStudy: {
    context: string;
    approach: string;
    outcome: string;
  };
}

export interface ExperienceEntry {
  act: string;
  status: "ACTIVE" | "CLEARED";
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  tags: string[];
}

/**
 * The sample profile shown until a GitHub account is connected.
 * Edit these fields for a hand-written portfolio, or use the in-page importer
 * (top-right "Make it yours") to pull a real GitHub profile and its repositories.
 */
export const profile = {
  name: "Avery Lane",
  firstName: "Avery",
  gamertag: "AVERY.GG",
  monogram: "AL",
  role: "Software engineer & designer",
  location: "Lisbon, Portugal",
  availability: "LFG // Open to select builds",

  hero: {
    intro:
      "I'm a full-stack engineer and designer crafting fast, responsive products with real game feel — from the first prototype to launch day, with zero wasted frames.",
  },

  about: {
    headingLead: "I turn fuzzy ideas into software that feels",
    headingEm: "unfairly crisp.",
    paragraphs: [
      "For the past seven years I've helped small squads turn half-formed ideas into products people reach for on instinct. I work across the stack, and I'm happiest where product thinking, sharp UI craft and low-latency front-end engineering collide.",
      "Great games taught me almost everything I know about interfaces: instant feedback, clear hierarchy under pressure, and zero clutter. I ship the thinnest playable slice first, then tune the details until every interaction clicks.",
    ],
    signatureNote: "EU-West // Lisbon · Powered by espresso & 144Hz",
  },

  atAGlance: [
    { label: "Active quest", value: "Building Drift GG; open to select co-op projects" },
    { label: "Server", value: "Lisbon, Portugal (EU-West) — remote worldwide" },
    { label: "Class", value: "Product engineering & interface design" },
    { label: "Off-duty", value: "Tactical FPS, indie RPGs, custom mech keyboards" },
  ] satisfies AboutRow[],

  toolkit: [
    {
      label: "Primary",
      items: ["TypeScript", "React", "Next.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    },
    {
      label: "Tactical",
      items: ["Figma", "Design systems", "HUD / UI", "WebGL", "Prototyping"],
    },
    {
      label: "Support",
      items: ["Vercel", "AWS", "Docker", "GitHub Actions", "Sentry"],
    },
  ] satisfies ToolkitGroup[],

  heroNotes: [
    { label: "Active quest", value: "Building Drift GG & queueing for select projects." },
    { label: "Off-duty", value: "Tactical shooters, indie RPGs, custom keyboards." },
  ] satisfies HeroNote[],

  projects: [
    {
      id: "drift-gg",
      title: "Drift GG",
      category: "Product",
      label: "Match telemetry & squad HUD",
      year: "2026",
      tier: "S-TIER",
      tagline: "Match telemetry that reads the lobby before the next round.",
      blurb:
        "A low-overhead gaming analytics workspace that turns raw match demos, frame-time spikes and round momentum into sharp post-game callouts — built for competitive stacks with no dedicated analyst.",
      tags: ["TypeScript", "Next.js", "PostgreSQL", "D3"],
      art: "drift",
      featured: true,
      role: "Product design & engineering",
      timeline: "12 weeks · 2026",
      stack: ["Next.js", "TypeScript", "PostgreSQL", "D3", "Vercel"],
      metric: { value: "−38%", label: "post-match VOD review time" },
      caseStudy: {
        context:
          "Competitive five-stacks drown in bloated tracker overlays packed with ads, pop-ups and meaningless raw tables. Between matches you have ninety seconds — not an hour to scrub through a spreadsheet.",
        approach:
          "I designed and built Drift GG around round-winning questions instead of noisy charts: an instant match recap, momentum swings plotted against economy, frame-time diagnostics, and a shareable squad briefing. Every screen was prototyped live in the browser to stay snappy at 144Hz.",
        outcome:
          "A crisp telemetry workspace a squad can set up before their next queue. Early playtest teams called it “the first tracker we actually check between games”, running on a lean stack with minimal overhead.",
      },
    },
    {
      id: "savepoint",
      title: "Savepoint",
      category: "Product",
      label: "Backlog & session companion",
      year: "2025",
      tier: "A-TIER",
      tagline: "A calmer quest log for your game backlog.",
      blurb:
        "A handheld-friendly companion app that replaces endless library guilt with three active slots, gentle playtime recaps, and a personal trophy shelf.",
      tags: ["React Native", "Expo", "Supabase"],
      art: "savepoint",
      role: "Design & front-end",
      timeline: "Side quest · 2025",
      stack: ["React Native", "Expo", "Supabase", "TypeScript"],
      metric: { value: "3 slots", label: "focused active rotation" },
      caseStudy: {
        context:
          "Most backlog trackers turn playing games into a second job — hundreds of unplayed rows, completion percentages and constant decision fatigue on a Friday night.",
        approach:
          "Savepoint caps your active rotation to three save slots: one main campaign, one co-op pick and one cozy palate cleanser. It tracks short session logs and celebrates rolled credits instead of shaming unfinished carts.",
        outcome:
          "A focused companion a circle of friends and I use every weekend. The three-slot constraint became the whole hook — and actually helped us finish more games.",
      },
    },
    {
      id: "atlas-hud",
      title: "Atlas HUD",
      category: "Open source",
      label: "Open-source HUD & UI kit",
      year: "2025",
      tier: "OSS",
      tagline: "Tactical primitives for game-inspired web interfaces.",
      blurb:
        "A lightweight React component kit for launchers, companion apps and developer tools — keyboard-first, accessible by default, and themed with crisp HUD tokens.",
      tags: ["React", "TypeScript", "Radix UI", "Tailwind CSS"],
      art: "atlas",
      role: "Creator & maintainer",
      timeline: "Ongoing since 2024",
      stack: ["React", "TypeScript", "Radix UI", "Tailwind CSS", "Storybook"],
      caseStudy: {
        context:
          "Game-styled web UIs usually look awesome in a screenshot and fall apart under keyboard navigation, screen readers or high-DPI scaling. Every project I built started by rebuilding the same accessible primitives.",
        approach:
          "Atlas HUD wraps rock-solid accessible dialogs, keycap hints, telemetry bars, toggles and beveled frames in composable tokens — with full reduced-motion support and crisp focus rings out of the box.",
        outcome:
          "Maintained in the open with contributors from four countries. It powers this portfolio, Drift GG and a handful of indie studio sites — and stays lean with every release.",
      },
    },
    {
      id: "relay",
      title: "Relay",
      category: "Product",
      label: "Realtime squad strat-board",
      year: "2024",
      tier: "CO-OP",
      tagline: "A shared tactical board for squads who call plays live.",
      blurb:
        "A multiplayer planning canvas where teams sketch executes, drag callout cards and lock in round plans together with zero-lag live cursors.",
      tags: ["React", "Yjs", "WebSockets", "Canvas"],
      art: "relay",
      role: "Co-founder & engineer",
      timeline: "2024",
      stack: ["React", "TypeScript", "Yjs", "WebSockets", "Canvas"],
      metric: { value: "12", label: "scrim teams in beta" },
      caseStudy: {
        context:
          "Generic whiteboards are clunky during scrim prep: great for doodling arrows, terrible for turning a chaotic voice-chat brainstorm into a repeatable playbook.",
        approach:
          "Relay pairs a CRDT-powered multiplayer board with structured phase lanes — early, mid-round and post-plant. Every session outputs a crisp, readable strat card instead of a messy screenshot.",
        outcome:
          "Shipped to a dozen beta teams and product squads. Building it was a crash course in conflict-free realtime state, canvas rendering budgets and making multiplayer feel truly instant.",
      },
    },
    {
      id: "patch-notes",
      title: "Patch Notes",
      category: "Experiment",
      label: "Devlog & changelog zine",
      year: "2026",
      tier: "INDIE",
      tagline: "A sharp place to ship devlogs in public.",
      blurb:
        "Half engineering notebook, half release changelog. A fast publishing tool where tiny prototypes, UI tweaks and essays ship like numbered game patches.",
      tags: ["Astro", "MDX", "SQLite"],
      art: "notes",
      role: "Design & engineering",
      timeline: "Weekend jam · 2026",
      stack: ["Astro", "MDX", "SQLite", "Cloudflare"],
      caseStudy: {
        context:
          "Traditional blogs feel stiff, so half-finished experiments never get written down. Game patch notes, on the other hand, are endlessly fun to read because they are concise, numbered and honest.",
        approach:
          "Patch Notes frames every post as a versioned release with BUFF, FIX and NOTE tags, interactive micro-demos, and bold zine-like typography backed by plain MDX and SQLite.",
        outcome:
          "A fast, zero-bloat site I actually publish to — and a playground for testing shaders, input-feel experiments and layout ideas with no roadmap except curiosity.",
      },
    },
  ] satisfies Project[],

  experience: [
    {
      act: "ACT III",
      status: "ACTIVE",
      period: "2024 — Now",
      role: "Senior product engineer",
      company: "Northstar Studio",
      location: "Lisbon · Remote",
      description:
        "Lead engineer on a tight-knit product squad building tools for independent creators and teams. I move between UI design, front-end architecture and infrastructure, setting the tempo for every release.",
      tags: ["Product engineering", "Design systems", "0→1 launches"],
    },
    {
      act: "ACT II",
      status: "CLEARED",
      period: "2021 — 2024",
      role: "Product engineer",
      company: "Monogram Labs",
      location: "Berlin · Remote",
      description:
        "Built and shipped the interfaces behind two realtime B2B apps, from rough playable prototypes to a shared component library used by four squads. Learned to make 60fps speed and accessibility coexist.",
      tags: ["Front-end architecture", "Accessibility", "Prototyping"],
    },
    {
      act: "ACT I",
      status: "CLEARED",
      period: "2019 — 2021",
      role: "Front-end developer",
      company: "Fieldwork",
      location: "Porto",
      description:
        "Teamed up with designers and clients on interactive launches and web apps. Obsessed over typography, frame budgets, micro-interactions and the final ten percent of polish.",
      tags: ["Interactive web", "Performance", "Motion"],
    },
  ] satisfies ExperienceEntry[],

  education: [
    { label: "Origin // BSc, Computer Science", detail: "University of Porto · 2019" },
    { label: "Side quests // Mentor & jams", detail: "ADPList, local game jams & code clubs" },
  ],
};

/** Content for the GitHub section while the sample profile is showing. */
export const demoGithub: {
  stats: GithubStats;
  languages: LanguageSlice[];
  recent: GithubRepoSummary[];
} = {
  stats: { repos: 28, stars: 1120, followers: 640, following: 18 },
  languages: [
    { name: "TypeScript", pct: 46, color: "#00e5ff" },
    { name: "CSS", pct: 18, color: "#a97bff" },
    { name: "Astro", pct: 14, color: "#ff3b5c" },
    { name: "Go", pct: 12, color: "#b8ff2c" },
    { name: "Python", pct: 10, color: "#ffb800" },
  ],
  recent: [
    {
      name: "drift-gg",
      description: "Low-overhead match telemetry and squad analytics HUD.",
      url: null,
      language: "TypeScript",
      color: "#00e5ff",
      stars: 412,
      pushedAt: "2026-11-24T09:12:00Z",
    },
    {
      name: "atlas-hud",
      description: "Accessible, tactical HUD & UI primitives for React.",
      url: null,
      language: "TypeScript",
      color: "#00e5ff",
      stars: 286,
      pushedAt: "2026-10-30T16:40:00Z",
    },
    {
      name: "patch-notes",
      description: "Versioned devlog & changelog publishing template.",
      url: null,
      language: "Astro",
      color: "#ff3b5c",
      stars: 94,
      pushedAt: "2026-09-18T08:05:00Z",
    },
  ],
};
