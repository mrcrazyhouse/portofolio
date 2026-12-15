import { useId } from "react";
import type { ArtKey } from "@/data/profile";
import { cn } from "@/utils/cn";

/**
 * Hand-built gamer/HUD product previews, rendered purely from DOM + SVG.
 * Every dimension uses container-query units (`cqw`) so cards stay crisp at any
 * width. All artwork is decorative and hidden from assistive technology.
 */

/* --------------------------------------------------------------- Drift GG */

function DriftArt() {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const gradientId = `${uid}-drift-volt`;

  const stats = [
    { label: "K / D / A", value: "24/11/8", delta: "2.18 KD · MVP", tone: "text-[#b8ff2c]" },
    { label: "Headshot", value: "38.6%", delta: "+6.1% vs avg", tone: "text-[#00e5ff]" },
    { label: "Avg FPS", value: "240", delta: "0.4ms jitter", tone: "text-[#b8ff2c]" },
  ];

  const rounds = ["W", "W", "L", "W", "W", "W", "L", "W", "L", "W", "W", "W"];

  return (
    <div
      aria-hidden="true"
      className="art-root absolute inset-0 select-none overflow-hidden bg-[#070b12] text-[#f2f5fa]"
    >
      <div className="tac-grid-sm absolute inset-0 opacity-45" />
      <div className="scanlines absolute inset-0 opacity-70" />
      <div className="absolute -right-[10%] -top-[34%] size-[70%] rounded-full bg-[#b8ff2c]/14 blur-[7cqw]" />
      <div className="absolute -bottom-[30%] left-[12%] size-[50%] rounded-full bg-[#00e5ff]/12 blur-[7cqw]" />

      {/* left tactical rail */}
      <div className="absolute bottom-[6.5%] left-[3.5%] top-[6.5%] w-[14.5%] rounded-[1cqw] border border-white/12 bg-[#0d1320]/90 p-[1.4cqw]">
        <div className="flex items-center gap-[0.7cqw]">
          <span className="grid size-[2.3cqw] place-items-center rounded-[0.4cqw] bg-[#b8ff2c] font-display text-[1.1cqw] font-bold text-[#070b12]">
            D
          </span>
          <span className="font-display text-[1.25cqw] font-bold tracking-[0.06em] text-white/90">
            GG
          </span>
        </div>
        <div className="mt-[2.6cqw] space-y-[1.1cqw]">
          {["HUD", "Matches", "Aim", "Econ", "Squad"].map((item, index) => (
            <div
              key={item}
              className={cn(
                "flex items-center gap-[0.75cqw] rounded-[0.5cqw] px-[0.7cqw] py-[0.65cqw]",
                index === 0
                  ? "border-l-[0.3cqw] border-[#b8ff2c] bg-[#b8ff2c]/12 text-[#b8ff2c]"
                  : "text-white/45"
              )}
            >
              <span
                className={cn(
                  "size-[0.7cqw] shrink-0 rotate-45",
                  index === 0 ? "bg-[#b8ff2c]" : "bg-white/25"
                )}
              />
              <span className="font-mono text-[0.82cqw] uppercase tracking-[0.08em]">{item}</span>
            </div>
          ))}
        </div>
        <div className="absolute bottom-[1.3cqw] left-[1.2cqw] right-[1.2cqw] flex items-center justify-between rounded-[0.5cqw] bg-[#b8ff2c] px-[0.95cqw] py-[0.85cqw] text-[#070b12]">
          <span className="font-display text-[0.95cqw] font-bold uppercase leading-none tracking-[0.08em]">
            Queue
          </span>
          <span className="size-[0.85cqw] rounded-full bg-[#070b12]" />
        </div>
      </div>

      {/* main HUD panel */}
      <div className="absolute bottom-[6.5%] left-[20.5%] right-[4%] top-[6.5%] flex flex-col">
        <div className="flex items-start justify-between gap-[1.5cqw]">
          <div className="min-w-0">
            <p className="font-mono text-[0.95cqw] uppercase tracking-[0.18em] text-[#00e5ff]/85">
              Match #408 // Ascent · Ranked
            </p>
            <div className="mt-[0.55cqw] flex items-baseline gap-[1.2cqw]">
              <p className="font-display text-[3.1cqw] font-bold italic uppercase leading-none tracking-[0.01em] text-white">
                Victory
              </p>
              <span className="font-display text-[2.4cqw] font-bold leading-none text-[#b8ff2c]">
                13 — 9
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-[0.8cqw]">
            <span className="rounded-[0.45cqw] border border-[#00e5ff]/35 bg-[#00e5ff]/10 px-[1.1cqw] py-[0.55cqw] font-mono text-[0.85cqw] uppercase tracking-[0.1em] text-[#00e5ff]">
              11ms · 240Hz
            </span>
          </div>
        </div>

        {/* KPI tiles */}
        <div className="mt-[1.8cqw] grid grid-cols-3 gap-[1.1cqw]">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="relative rounded-[0.8cqw] border border-white/12 bg-[#0d1320]/85 px-[1.3cqw] py-[1.1cqw]"
            >
              <span className="absolute left-0 top-0 h-[0.25cqw] w-[3.2cqw] bg-[#b8ff2c]/80" />
              <p className="font-mono text-[0.78cqw] uppercase tracking-[0.14em] text-white/50">
                {stat.label}
              </p>
              <p className="mt-[0.65cqw] font-display text-[2.3cqw] font-bold leading-none tracking-[0.01em]">
                {stat.value}
              </p>
              <p className={cn("mt-[0.55cqw] font-mono text-[0.78cqw] uppercase", stat.tone)}>
                {stat.delta}
              </p>
            </div>
          ))}
        </div>

        {/* momentum chart */}
        <div className="mt-[1.2cqw] flex min-h-0 flex-1 flex-col rounded-[0.9cqw] border border-white/12 bg-[#0d1320]/80 p-[1.4cqw]">
          <div className="flex items-center justify-between gap-[1.2cqw]">
            <span className="font-mono text-[0.9cqw] uppercase tracking-[0.14em] text-white/80">
              Round momentum // MMR +26
            </span>
            <div className="flex items-center gap-[1.4cqw] font-mono text-[0.76cqw] uppercase text-white/55">
              <span className="flex items-center gap-[0.45cqw]">
                <span className="size-[0.6cqw] bg-[#b8ff2c]" />
                Squad
              </span>
              <span className="flex items-center gap-[0.45cqw]">
                <span className="size-[0.6cqw] bg-[#ff3b5c]" />
                1v3 Clutch
              </span>
            </div>
          </div>

          <div className="relative mt-[0.9cqw] min-h-0 flex-1">
            <svg
              viewBox="0 0 420 116"
              preserveAspectRatio="none"
              className="block size-full overflow-visible"
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#b8ff2c" stopOpacity="0.34" />
                  <stop offset="1" stopColor="#b8ff2c" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[18, 48, 78, 104].map((y) => (
                <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
              ))}
              <path
                d="M0 96 L38 82 L76 88 L114 64 L152 72 L190 52 L228 60 L266 40 L304 46 L342 26 L380 31 L420 14 L420 116 L0 116 Z"
                fill={`url(#${gradientId})`}
              />
              <path
                d="M0 78 L38 74 L76 66 L114 78 L152 60 L190 68 L228 54 L266 64 L304 56 L342 62 L380 48 L420 52"
                fill="none"
                stroke="rgba(0,229,255,0.45)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M0 96 L38 82 L76 88 L114 64 L152 72 L190 52 L228 60 L266 40 L304 46 L342 26 L380 31 L420 14"
                fill="none"
                stroke="#b8ff2c"
                strokeWidth="2.4"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
              <line x1="342" x2="342" y1="26" y2="104" stroke="rgba(255,59,92,0.45)" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            </svg>
            {/* Rendered as HTML so it stays a true circle despite preserveAspectRatio="none" */}
            <span
              className="pointer-events-none absolute size-[1.7cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.38cqw] border-[#ff3b5c] bg-[#070b12] shadow-[0_0_1.2cqw_#ff3b5c]"
              style={{ left: "81.43%", top: "22.41%" }}
            />
          </div>

          {/* round streak strip */}
          <div className="mt-[0.9cqw] flex items-center gap-[0.45cqw]">
            {rounds.map((result, index) => (
              <span
                key={index}
                className={cn(
                  "h-[0.75cqw] flex-1 rounded-[0.15cqw]",
                  result === "W" ? "bg-[#b8ff2c]/85" : "bg-[#ff3b5c]/65"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Savepoint */

function SavepointArt() {
  const slots = [
    { name: "Elden Ring", note: "Slot 01 · 84%", pct: 84, color: "#b8ff2c" },
    { name: "Hades II", note: "Slot 02 · 62%", pct: 62, color: "#00e5ff" },
    { name: "Hollow Knight", note: "Slot 03 · 96%", pct: 96, color: "#ff3b5c" },
  ];

  return (
    <div
      aria-hidden="true"
      className="art-root absolute inset-0 select-none overflow-hidden bg-[#131026] text-[#f2f5fa]"
    >
      <div className="dotgrid-hud absolute inset-0 opacity-30" />
      <div className="absolute -left-[12%] top-[10%] size-[50%] rounded-full bg-[#7c3aed]/35 blur-[6cqw]" />
      <div className="absolute -bottom-[18%] right-[24%] size-[42%] rounded-full bg-[#00e5ff]/18 blur-[6cqw]" />

      <div className="absolute left-[6%] top-[9%]">
        <p className="font-mono text-[1.05cqw] uppercase tracking-[0.2em] text-[#00e5ff]/85">
          Savepoint // Companion
        </p>
        <p className="mt-[2.8cqw] max-w-[34cqw] font-display text-[5.6cqw] font-bold italic uppercase leading-[0.88] tracking-[-0.01em]">
          Finish
          <br />
          what you
          <br />
          <span className="text-[#b8ff2c]">started.</span>
        </p>
      </div>

      <div className="absolute bottom-[9%] left-[6%] flex items-center gap-[0.9cqw] font-mono text-[0.95cqw] uppercase tracking-[0.16em] text-white/65">
        <span className="size-[0.75cqw] rotate-45 bg-[#b8ff2c]" />
        3 Active Slots · iOS + Deck
      </div>

      {/* handheld / phone frame */}
      <div className="absolute right-[7.5%] top-[14%] h-[80%] w-[33%] rotate-[3deg] overflow-hidden rounded-[2.6cqw] border border-white/20 bg-[#0a0d16] p-[2cqw] shadow-[0_2.5cqw_6cqw_rgba(0,0,0,0.65)]">
        <div className="mx-auto h-[0.65cqw] w-[6.5cqw] rounded-full bg-white/20" />
        <p className="mt-[2cqw] font-mono text-[0.82cqw] uppercase tracking-[0.16em] text-[#00e5ff]">
          ● Now playing
        </p>
        <p className="mt-[0.8cqw] font-display text-[3.8cqw] font-bold leading-none tracking-[-0.01em]">
          42h <span className="text-[2.2cqw] text-white/55">15m</span>
        </p>
        <p className="mt-[0.4cqw] font-mono text-[0.76cqw] uppercase tracking-[0.12em] text-white/45">
          Logged this month
        </p>

        <div className="mt-[1.8cqw] rounded-[1cqw] border border-white/10 bg-[#141a29] p-[1.4cqw]">
          <div className="flex items-center justify-between font-mono text-[0.75cqw] uppercase tracking-[0.12em] text-white/55">
            <span>Weekly</span>
            <span className="text-[#b8ff2c]">9.4h</span>
          </div>
          <div className="mt-[1.2cqw] flex h-[3.2cqw] items-end gap-[0.5cqw]">
            {[32, 54, 28, 72, 48, 92, 66].map((height, index) => (
              <span
                key={index}
                className={cn(
                  "flex-1 rounded-[0.25cqw]",
                  index === 5 ? "bg-[#b8ff2c]" : "bg-[#00e5ff]/30"
                )}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>

        <div className="mt-[1.8cqw] space-y-[1.35cqw]">
          {slots.map((slot) => (
            <div key={slot.name}>
              <div className="flex items-baseline justify-between gap-[0.6cqw]">
                <p className="truncate font-display text-[1.45cqw] font-semibold leading-none">
                  {slot.name}
                </p>
                <span className="shrink-0 font-mono text-[0.7cqw] text-white/50">{slot.pct}%</span>
              </div>
              <div className="mt-[0.55cqw] h-[0.55cqw] overflow-hidden rounded-full bg-white/10">
                <span
                  className="block h-full rounded-full"
                  style={{ width: `${slot.pct}%`, backgroundColor: slot.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* floating achievement toast */}
      <div className="absolute bottom-[12%] right-[30%] w-[28%] rotate-[-4deg] rounded-[1cqw] border border-[#b8ff2c]/50 bg-[#0d121f]/95 p-[1.4cqw] shadow-[0_1.8cqw_4cqw_rgba(0,0,0,0.65)]">
        <div className="flex items-center gap-[1cqw]">
          <span className="grid size-[3cqw] shrink-0 place-items-center rounded-[0.5cqw] bg-[#b8ff2c] font-display text-[1.4cqw] font-bold text-[#090b10]">
            ★
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[0.68cqw] uppercase tracking-[0.14em] text-[#b8ff2c]">
              Trophy unlocked
            </p>
            <p className="mt-[0.3cqw] truncate font-display text-[1.35cqw] font-bold leading-none">
              Credits Rolled
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- Atlas HUD */

function AtlasArt() {
  const swatches = ["#090b10", "#161d2b", "#b8ff2c", "#00e5ff", "#ff3b5c"];

  return (
    <div
      aria-hidden="true"
      className="art-root absolute inset-0 select-none overflow-hidden bg-[#071a22] text-[#f2f5fa]"
    >
      <div className="tac-grid-sm absolute inset-0 opacity-80" />
      <div className="absolute -left-[10%] -bottom-[24%] size-[55%] rounded-full bg-[#00e5ff]/18 blur-[6cqw]" />

      <p className="absolute left-[6%] top-[9%] font-mono text-[1.05cqw] uppercase tracking-[0.18em] text-[#00e5ff]/85">
        Atlas HUD // v2.4
      </p>

      <div className="absolute left-[5.5%] top-[19%] font-display text-[19cqw] font-bold italic uppercase leading-[0.78] tracking-[-0.03em] text-white">
        HUD
      </div>

      {/* WASD keycap cluster */}
      <div className="absolute bottom-[9%] left-[6%]">
        <div className="flex flex-col items-center gap-[0.65cqw]">
          <span className="grid size-[4.2cqw] place-items-center rounded-[0.6cqw] border border-[#b8ff2c]/70 border-b-[0.45cqw] bg-[#0d1f29] font-mono text-[1.4cqw] font-medium text-[#b8ff2c]">
            W
          </span>
          <div className="flex gap-[0.65cqw]">
            {["A", "S", "D"].map((key) => (
              <span
                key={key}
                className="grid size-[4.2cqw] place-items-center rounded-[0.6cqw] border border-white/25 border-b-[0.45cqw] bg-[#0d1f29] font-mono text-[1.4cqw] text-white/80"
              >
                {key}
              </span>
            ))}
          </div>
        </div>
        <p className="mt-[1.3cqw] font-mono text-[0.8cqw] uppercase tracking-[0.16em] text-white/60">
          Keyboard-first // A11y
        </p>
      </div>

      {/* component specimen */}
      <div className="absolute right-[6%] top-[20%] w-[41%] rotate-[2deg] rounded-[1.1cqw] border border-[#00e5ff]/40 bg-[#090d16] p-[2.1cqw] shadow-[0_2.2cqw_5cqw_rgba(0,0,0,0.65)]">
        <p className="font-mono text-[0.78cqw] uppercase tracking-[0.16em] text-[#00e5ff]/75">
          Action // Primary
        </p>
        <div className="mt-[1.5cqw] flex flex-wrap gap-[0.9cqw]">
          <span className="rounded-[0.45cqw] bg-[#b8ff2c] px-[1.6cqw] py-[1cqw] font-display text-[1.15cqw] font-bold uppercase leading-none tracking-[0.08em] text-[#090b10]">
            Play now
          </span>
          <span className="rounded-[0.45cqw] border border-white/25 px-[1.5cqw] py-[1cqw] font-display text-[1.15cqw] font-semibold uppercase leading-none tracking-[0.08em] text-white/85">
            Loadout
          </span>
        </div>
        <div className="mt-[1.8cqw] flex items-center justify-between rounded-[0.6cqw] border border-white/12 bg-white/[0.03] px-[1.3cqw] py-[1cqw]">
          <span className="font-mono text-[0.82cqw] uppercase tracking-[0.08em] text-white/70">
            120Hz V-Sync
          </span>
          <span className="h-[2.1cqw] w-[4.2cqw] rounded-[0.4cqw] bg-[#00e5ff] p-[0.3cqw]">
            <span className="ml-auto block h-full w-[45%] rounded-[0.25cqw] bg-[#090b10]" />
          </span>
        </div>
      </div>

      {/* token swatches */}
      <div className="absolute bottom-[9%] right-[6%]">
        <div className="flex justify-end gap-[0.75cqw]">
          {swatches.map((color) => (
            <span
              key={color}
              className="size-[3.6cqw] rounded-[0.5cqw] border border-white/25"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <p className="mt-[1cqw] text-right font-mono text-[0.8cqw] uppercase tracking-[0.14em] text-white/60">
          Tokens // OLED ready
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Relay */

function RelayArt() {
  const columns = [
    {
      title: "Early",
      dot: "#00e5ff",
      cards: [
        { title: "Smoke mid window + recon", tag: "Mia", bg: "#b8ff2c", fg: "#090b10" },
        { title: "Hold A-main jump peek", tag: "Jo", bg: "#1a2238", fg: "#f2f5fa" },
      ],
      add: true,
    },
    {
      title: "Execute",
      dot: "#ff3b5c",
      cards: [
        { title: "Flash lane on 0:52 call", tag: "Ava", bg: "#ff3b5c", fg: "#090b10" },
        { title: "Trade entry & clear rafters", tag: "Sam", bg: "#1a2238", fg: "#f2f5fa" },
      ],
      add: false,
    },
    {
      title: "Post-plant",
      dot: "#b8ff2c",
      cards: [
        { title: "Crossfire default box", tag: "Mia", bg: "#1a2238", fg: "#f2f5fa" },
        { title: "Lineup from A-lobby", tag: "Jo", bg: "#00e5ff", fg: "#090b10" },
      ],
      add: false,
    },
  ];

  return (
    <div
      aria-hidden="true"
      className="art-root absolute inset-0 select-none overflow-hidden bg-[#0e1229] text-[#f2f5fa]"
    >
      <div className="tac-grid-sm absolute inset-0 opacity-30" />
      <div className="absolute -bottom-[24%] -left-[10%] size-[60%] rounded-full bg-[#ff3b5c]/22 blur-[7cqw]" />
      <div className="absolute -right-[8%] -top-[20%] size-[42%] rounded-full bg-[#00e5ff]/18 blur-[6cqw]" />

      <div className="absolute inset-x-[5%] bottom-[8%] top-[16%] overflow-hidden rounded-[1.2cqw] border border-white/15 bg-[#090d1c]/92 shadow-[0_2.5cqw_5cqw_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-[1.2cqw] border-b border-white/12 px-[1.8cqw] py-[1.15cqw]">
          <div className="flex shrink-0 gap-[0.5cqw]">
            <span className="size-[0.75cqw] rounded-full bg-[#ff3b5c]" />
            <span className="size-[0.75cqw] rounded-full bg-[#ffb800]" />
            <span className="size-[0.75cqw] rounded-full bg-[#b8ff2c]" />
          </div>
          <span className="mx-auto truncate rounded-[0.4cqw] bg-white/[0.06] px-[1.6cqw] py-[0.45cqw] font-mono text-[0.78cqw] tracking-[0.06em] text-white/60">
            relay // scrim-14 // site-a-exec
          </span>
          <div className="flex shrink-0 -space-x-[0.65cqw]">
            {["#b8ff2c", "#ff3b5c", "#00e5ff"].map((color, index) => (
              <span
                key={color}
                className="grid size-[2.1cqw] place-items-center rounded-full border-2 border-[#090d1c] font-mono text-[0.68cqw] font-medium text-[#090b10]"
                style={{ backgroundColor: color }}
              >
                {["M", "J", "A"][index]}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-[1.2cqw] p-[1.6cqw]">
          {columns.map((column) => (
            <div key={column.title} className="rounded-[0.8cqw] border border-white/10 bg-white/[0.03] p-[1.1cqw]">
              <div className="flex items-center justify-between px-[0.2cqw]">
                <span className="font-mono text-[0.78cqw] uppercase tracking-[0.15em] text-white/65">
                  {column.title}
                </span>
                <span className="size-[0.6cqw] rotate-45" style={{ backgroundColor: column.dot }} />
              </div>
              <div className="mt-[1.1cqw] space-y-[0.9cqw]">
                {column.cards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-[0.6cqw] border border-white/10 p-[1.05cqw]"
                    style={{ backgroundColor: card.bg, color: card.fg }}
                  >
                    <p className="font-display text-[1.2cqw] font-semibold leading-[1.2]">{card.title}</p>
                    <div className="mt-[1cqw] flex items-center justify-between">
                      <span className="font-mono text-[0.68cqw] uppercase tracking-[0.12em] opacity-75">
                        {card.tag}
                      </span>
                      <span className="size-[1.1cqw] rotate-45 border border-current/40" />
                    </div>
                  </div>
                ))}
                {column.add ? (
                  <div className="rounded-[0.6cqw] border border-dashed border-white/20 py-[0.8cqw] text-center font-mono text-[0.7cqw] uppercase tracking-[0.12em] text-white/45">
                    + Callout
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <span className="absolute left-[33%] top-[54%] inline-flex items-center gap-[0.45cqw] rounded-[0.4cqw] bg-[#b8ff2c] px-[1cqw] py-[0.45cqw] font-mono text-[0.75cqw] font-medium leading-none text-[#090b10] shadow-lg">
          ▸ MIA
        </span>
      </div>

      <p className="absolute left-[5.5%] top-[6.5%] font-mono text-[0.98cqw] uppercase tracking-[0.18em] text-white/65">
        Relay // Live Lobby · 3 Online
      </p>
    </div>
  );
}

/* ------------------------------------------------------------- Patch Notes */

function PatchNotesArt() {
  const lines = ["92%", "82%", "95%", "64%"];

  return (
    <div
      aria-hidden="true"
      className="art-root absolute inset-0 select-none overflow-hidden bg-[#ff3b5c] text-[#090b10]"
    >
      <div className="hazard-dark absolute inset-0 opacity-65" />
      <div className="grain absolute inset-0 opacity-20" />

      <p className="absolute left-[6%] top-[9%] font-mono text-[1.05cqw] font-medium uppercase tracking-[0.2em] text-[#090b10]/85">
        Patch Notes // v1.06
      </p>
      <p className="absolute bottom-[9%] left-[6%] max-w-[29cqw] font-display text-[5.1cqw] font-bold italic uppercase leading-[0.88]">
        Ship the
        <br />
        devlog.
      </p>

      {/* back sheet */}
      <div className="absolute right-[34%] top-[20%] h-[66%] w-[34%] rotate-[-7deg] rounded-[0.9cqw] border border-[#090b10]/30 bg-[#b8ff2c] shadow-[0_2cqw_4cqw_rgba(9,11,16,0.28)]" />

      {/* front dark zine sheet */}
      <div className="absolute bottom-[7%] right-[6.5%] top-[15%] w-[45%] rotate-[3.5deg] overflow-hidden rounded-[0.9cqw] border border-white/15 bg-[#090b10] p-[2.5cqw] text-[#f2f5fa] shadow-[0_2.5cqw_5cqw_rgba(9,11,16,0.5)]">
        <div className="flex items-center justify-between border-b border-white/12 pb-[1cqw] font-mono text-[0.75cqw] uppercase tracking-[0.14em]">
          <span className="rounded-[0.3cqw] bg-[#b8ff2c] px-[0.7cqw] py-[0.25cqw] font-medium text-[#090b10]">
            BUFF
          </span>
          <span className="text-white/55">4 min read</span>
        </div>
        <p className="mt-[1.8cqw] font-display text-[3.45cqw] font-bold uppercase leading-[0.92] tracking-[-0.01em]">
          On coyote
          <br />
          time &amp; <span className="italic text-[#b8ff2c]">crisp</span>
          <br />
          <span className="italic text-[#b8ff2c]">input</span>
        </p>
        <div className="mt-[1.9cqw] space-y-[0.95cqw]">
          {lines.map((width, index) => (
            <div key={index} className="h-[0.58cqw] rounded-full bg-white/20" style={{ width }} />
          ))}
        </div>
        <p className="mt-[1.9cqw] font-mono text-[0.95cqw] leading-[1.35] text-[#00e5ff]/90">
          +14% jump forgiveness · 0 dropped frames
        </p>
        <div className="absolute bottom-[2cqw] left-[2.5cqw] right-[2.5cqw] flex items-center justify-between border-t border-white/12 pt-[0.95cqw] font-mono text-[0.72cqw] uppercase tracking-[0.14em] text-white/55">
          <span>AVERY.GG</span>
          <span className="text-[#b8ff2c]">Read →</span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ Repository */

const REPO_PALETTES = [
  { bg: "#0b1420", fg: "#f2f5fa", accent: "#b8ff2c", accentText: "#090b10" },
  { bg: "#071b24", fg: "#f2f5fa", accent: "#00e5ff", accentText: "#090b10" },
  { bg: "#180d18", fg: "#f2f5fa", accent: "#ff3b5c", accentText: "#090b10" },
  { bg: "#11132a", fg: "#f2f5fa", accent: "#b8ff2c", accentText: "#090b10" },
  { bg: "#b8ff2c", fg: "#090b10", accent: "#090b10", accentText: "#b8ff2c" },
];

function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function repoInitials(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9\s-_]/g, " ").split(/[\s\-_]+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return (words[0] ?? "GG").slice(0, 2).toUpperCase();
}

export function RepoArt({
  name,
  language,
  seed,
}: {
  name: string;
  language: string | null;
  seed: number;
}) {
  const palette = REPO_PALETTES[hashString(`${name}-${language ?? ""}-${seed}`) % REPO_PALETTES.length];

  return (
    <div
      aria-hidden="true"
      className="art-root absolute inset-0 select-none overflow-hidden"
      style={{ backgroundColor: palette.bg, color: palette.fg }}
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: `linear-gradient(to right, ${palette.fg}14 1px, transparent 1px), linear-gradient(to bottom, ${palette.fg}14 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      />
      <div className="scanlines absolute inset-0 opacity-60" />

      {/* angled tactical block */}
      <div
        className="absolute -bottom-[14%] -left-[8%] h-[68%] w-[64%] -skew-x-12"
        style={{ backgroundColor: palette.accent }}
      />
      <div
        className="absolute -bottom-[14%] left-[58%] h-[68%] w-[3.2%] -skew-x-12 opacity-60"
        style={{ backgroundColor: palette.accent }}
      />
      <div
        className="absolute right-[7%] top-[24%] size-[28cqw] rounded-full border border-dashed opacity-35"
        style={{ borderColor: palette.accent }}
      />

      {/* top-left label only — keeps top-right clear for the card's status pill */}
      <p className="absolute left-[6%] top-[8.5%] max-w-[56%] truncate font-mono text-[1.05cqw] uppercase tracking-[0.18em] opacity-75">
        REPO // {language ?? "CODE"}
      </p>

      <p
        className="absolute bottom-[6%] left-[5.5%] font-display text-[21cqw] font-bold italic uppercase leading-[0.8] tracking-[-0.03em]"
        style={{ color: palette.accentText }}
      >
        {repoInitials(name)}
      </p>

      <p className="absolute bottom-[8%] right-[6%] max-w-[34%] truncate text-right font-mono text-[0.95cqw] uppercase leading-[1.5] tracking-[0.14em] opacity-75">
        {name}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------- switch */

export function ProjectArt({ kind }: { kind: ArtKey }) {
  switch (kind) {
    case "drift":
      return <DriftArt />;
    case "savepoint":
      return <SavepointArt />;
    case "atlas":
      return <AtlasArt />;
    case "relay":
      return <RelayArt />;
    case "notes":
      return <PatchNotesArt />;
    default:
      return null;
  }
}
