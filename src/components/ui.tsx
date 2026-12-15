import { cn } from "@/utils/cn";

/** Tactical D-pad / reticle emblem used in the header, drawer and footer. */
export function LogoMark({
  className,
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid size-9 shrink-0 place-items-center rounded-[6px] border border-volt/50 bg-panel text-volt shadow-[0_0_20px_-6px_var(--color-volt)] transition-[transform,border-color,box-shadow] duration-300 group-hover:border-volt group-hover:shadow-[0_0_24px_-3px_var(--color-volt)]",
        className
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className={cn("size-[18px] transition-transform duration-500 group-hover:rotate-90", iconClassName)}
        fill="none"
      >
        <path
          d="M9.2 3.5h5.6v5.7h5.7v5.6h-5.7v5.7H9.2v-5.7H3.5V9.2h5.7V3.5Z"
          fill="currentColor"
        />
        <circle cx="12" cy="12" r="2" fill="#090b10" />
      </svg>
    </span>
  );
}

/** Crisp inset 4-corner tactical HUD viewfinder brackets (never clipped by border-radius). */
export function HudCorners({
  className,
  size = "size-2.5",
  inset = "inset-3",
  tone = "volt",
}: {
  className?: string;
  size?: string;
  inset?: string;
  tone?: "volt" | "cyan" | "chalk" | "flare" | "void";
}) {
  const color =
    tone === "cyan"
      ? "border-cyan/60"
      : tone === "flare"
        ? "border-flare/65"
        : tone === "chalk"
          ? "border-chalk/30"
          : tone === "void"
            ? "border-void/40"
            : "border-volt/65";

  return (
    <span aria-hidden="true" className={cn("pointer-events-none absolute", inset, className)}>
      <span className={cn("absolute left-0 top-0 border-l-[1.5px] border-t-[1.5px]", size, color)} />
      <span className={cn("absolute right-0 top-0 border-r-[1.5px] border-t-[1.5px]", size, color)} />
      <span className={cn("absolute bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]", size, color)} />
      <span className={cn("absolute bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]", size, color)} />
    </span>
  );
}

export function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4 shrink-0", className)} fill="currentColor">
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-4 shrink-0", className)} fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function SectionHeading({
  index,
  title,
  note,
  accent = "volt",
}: {
  index: string;
  title: string;
  note?: string;
  accent?: "volt" | "cyan";
}) {
  const isCyan = accent === "cyan";
  return (
    <div className="relative flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-chalk/15 pb-4">
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-px left-0 h-[2px] w-16",
          isCyan ? "bg-cyan" : "bg-volt"
        )}
      />
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "font-mono text-[11px] font-medium tracking-[0.14em]",
            isCyan ? "text-cyan" : "text-volt"
          )}
        >
          [{index}]
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/85">
          {title}
        </span>
      </div>
      {note ? (
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-chalk/62">
          {note}
        </span>
      ) : null}
    </div>
  );
}
