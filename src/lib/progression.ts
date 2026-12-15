import type { GithubSnapshot } from "@/lib/github";
import type { Achievement, PlayerProgression } from "@/lib/types";

/**
 * Derives a deterministic gamer-card level, rank and achievement set straight
 * from a GitHub snapshot (either the sample profile or a live import).
 */
export function computeProgression(snapshot: GithubSnapshot): PlayerProgression {
  const { repos, stars, followers } = snapshot.stats;
  const contributions = snapshot.calendar?.total ?? 0;

  // Weighted XP curve with gentle logarithmic scaling so both new devs and
  // massive open-source maintainers get a satisfying, legible level (1..99).
  const xp = Math.max(
    120,
    Math.round(repos * 85 + stars * 12 + followers * 15 + contributions * 4)
  );

  const rawLevel = 1 + Math.log2(1 + xp / 250) * 6.4;
  const level = Math.min(99, Math.max(1, Math.floor(rawLevel)));
  const progressPct =
    level >= 99 ? 100 : Math.min(96, Math.max(10, Math.round((rawLevel - Math.floor(rawLevel)) * 100)));

  let rank = "ROOKIE";
  if (level >= 75) rank = "RADIANT";
  else if (level >= 55) rank = "MYTHIC";
  else if (level >= 38) rank = "DIAMOND";
  else if (level >= 24) rank = "PLATINUM";
  else if (level >= 14) rank = "GOLD";
  else if (level >= 6) rank = "SILVER";

  const achievements: Achievement[] = [
    {
      id: "forge",
      title: "Repo Forge",
      detail: "5+ repos",
      unlocked: repos >= 5,
      icon: "forge",
    },
    {
      id: "star",
      title: "Star Magnet",
      detail: "50+ stars",
      unlocked: stars >= 50,
      icon: "star",
    },
    {
      id: "polyglot",
      title: "Polyglot",
      detail: "3+ languages",
      unlocked: snapshot.languages.length >= 3,
      icon: "polyglot",
    },
    {
      id: "squad",
      title: "Squad Lead",
      detail: "25+ followers",
      unlocked: followers >= 25,
      icon: "squad",
    },
  ];

  return { level, rank, xp, progressPct, achievements };
}
