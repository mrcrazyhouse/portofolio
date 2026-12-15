export type ConnectFocus = "all" | "github" | "linkedin";

export interface ConnectDraft {
  github: string;
  gamertag: string;
  linkedin: string;
  role: string;
  email: string;
}

/** A view-ready identity, built either from the sample content or from a live GitHub lookup. */
export interface Identity {
  name: string;
  firstName: string;
  gamertag: string;
  monogram: string;
  role: string;
  location: string;
  bio: string | null;
  avatarUrl: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  email: string | null;
  handle: string | null;
  joinedLabel: string | null;
  isLive: boolean;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface AboutRow {
  label: string;
  value: string;
}

export interface ToolkitGroup {
  label: string;
  items: string[];
}

export interface HeroNote {
  label: string;
  value: string;
}

export type AchievementIcon = "forge" | "star" | "polyglot" | "squad";

export interface Achievement {
  id: string;
  title: string;
  detail: string;
  unlocked: boolean;
  icon: AchievementIcon;
}

export interface PlayerProgression {
  level: number;
  rank: string;
  xp: number;
  progressPct: number;
  achievements: Achievement[];
}
