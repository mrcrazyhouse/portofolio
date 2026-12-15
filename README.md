# Portfolio — Gamer-themed, built from your GitHub & LinkedIn

Reizi's portfolio.

A single-page, tactical-HUD / gamer-themed developer portfolio (React + Vite + Tailwind CSS 4) that can build itself from a public GitHub account.

## Make it yours

1. Open the built site.
2. Click **Make it yours** (header, hero chip or contact banner).
3. Enter your **GitHub username** (or a `github.com/...` URL), and optionally a **gamertag / callsign**,
   your **LinkedIn URL**, a role/class and a contact email. Press **Import my portfolio**.

What is imported live from GitHub (no login, no backend):
- name, avatar, bio and location (rendered on the interactive Player Card)
- public repositories (the most-starred originals become the Selected Work showcase)
- repository count, total stars, followers/following
- last 12 months of contributions and primary languages
- dynamically calculated player level, rank, XP bar and achievement badges (`src/lib/progression.ts`)

LinkedIn profiles cannot be read without their API partnership, so LinkedIn is used as a verified
outbound link (the Experience section becomes a LinkedIn dossier card once a URL is saved).

Everything is kept in this browser's `localStorage` under `atlas-portfolio:v1`.
Use **Edit profile → Use the sample profile instead** to reset.

## Extras

- **Overdrive HUD**: press the Konami code (`↑↑↓↓←→←→BA`) or click the badge in the footer to toggle
  the alternate cyan/crimson HUD palette.
- **Hand-written content**: edit `src/data/profile.ts` for a custom-authored portfolio. Design tokens
  live in `src/index.css`.
- **Fonts**: `Chakra Petch`, `Inter Tight` and `JetBrains Mono` are self-hosted and inlined at build time.
- **Commands**: `npm run dev`, `npm run build`, `npm run preview`.
