import { useState } from "react";
import { ArrowUpRight, Gamepad2, Menu, X } from "lucide-react";
import { LogoMark } from "@/components/ui";
import { useDialog, useScrolled } from "@/lib/hooks";
import type { Identity, NavItem } from "@/lib/types";
import { cn } from "@/utils/cn";

export interface HeaderProps {
  identity: Identity;
  items: NavItem[];
  activeId: string;
  ctaLabel: string;
  onCta: () => void;
}

export function Header({ identity, items, activeId, ctaLabel, onCta }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(16);
  const menuRef = useDialog<HTMLDivElement>(menuOpen, () => setMenuOpen(false));
  const year = new Date().getFullYear();

  const handleCta = () => {
    setMenuOpen(false);
    onCta();
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-void/82 backdrop-blur-xl transition-colors duration-300",
          scrolled ? "border-chalk/15" : "border-chalk/[0.06]"
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-[72px]">
          <a
            href="#top"
            className="group flex min-w-0 items-center gap-3"
            aria-label={`${identity.name} — back to top`}
          >
            <LogoMark />
            <span className="flex min-w-0 flex-col">
              <span className="truncate font-display text-[16px] font-bold uppercase leading-none tracking-[0.04em] text-chalk">
                {identity.name}
              </span>
              <span className="mt-1.5 hidden items-center gap-1.5 truncate font-mono text-[9px] uppercase leading-none tracking-[0.16em] text-chalk/62 sm:flex">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-1.5 shrink-0 rounded-full",
                    identity.isLive ? "pulse-dot bg-volt" : "bg-cyan"
                  )}
                />
                {identity.isLive ? `Online // @${identity.handle ?? ""}` : `P1 // SZN ${year}`}
              </span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-7">
            {items.map((item, index) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "group/nav relative flex items-baseline gap-1.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-[color] duration-200",
                    active ? "text-volt" : "text-chalk/68 hover:text-chalk"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "text-[9px] transition-colors duration-200",
                      active ? "text-volt/80" : "text-chalk/40 group-hover/nav:text-volt/70"
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-0.5 inset-x-0 h-[2px] bg-volt shadow-[0_0_10px_color-mix(in_srgb,var(--color-volt)_75%,transparent)] transition-opacity duration-200",
                      active ? "opacity-100" : "opacity-0"
                    )}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={handleCta} className="btn btn-volt btn-sm hidden sm:inline-flex">
              <Gamepad2 className="size-3.5" aria-hidden="true" />
              {ctaLabel}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-11 place-items-center rounded-[6px] border border-chalk/20 bg-panel text-chalk transition-[background-color,border-color,color] duration-200 hover:border-volt hover:text-volt lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fade-in fixed inset-0 z-[80] flex flex-col overflow-hidden bg-void lg:hidden"
        >
          <div aria-hidden="true" className="tac-grid pointer-events-none absolute inset-0 opacity-60" />

          <div className="shell relative flex h-16 shrink-0 items-center justify-between gap-4 border-b border-chalk/12">
            <a
              href="#top"
              onClick={() => setMenuOpen(false)}
              className="flex min-w-0 items-center gap-3"
              aria-label={`${identity.name} — back to top`}
            >
              <LogoMark />
              <span className="truncate font-display text-[16px] font-bold uppercase leading-none tracking-[0.04em]">
                {identity.name}
              </span>
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="grid size-11 shrink-0 place-items-center rounded-[6px] border border-chalk/20 bg-panel text-chalk transition-[background-color,border-color,color] duration-200 hover:border-volt hover:text-volt"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="shell no-scrollbar relative flex min-h-0 flex-1 flex-col justify-center overflow-y-auto overscroll-contain py-6"
          >
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-volt">
              // Select destination
            </p>
            {items.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="group flex items-baseline justify-between gap-4 border-b border-chalk/12 py-4"
              >
                <span className="font-display text-[clamp(2.3rem,10vw,3.3rem)] font-bold italic uppercase leading-[0.95] tracking-[0.01em] text-chalk transition-colors duration-200 group-hover:text-volt">
                  {item.label}
                </span>
                <span className="shrink-0 font-mono text-[11px] uppercase leading-none tracking-[0.16em] text-volt/75">
                  [{String(index + 1).padStart(2, "0")}]
                </span>
              </a>
            ))}
          </nav>

          <div className="shell relative shrink-0 border-t border-chalk/12 pb-8 pt-5">
            <button type="button" onClick={handleCta} className="btn btn-volt w-full">
              <Gamepad2 className="size-4" aria-hidden="true" />
              {ctaLabel}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
            <p className="mt-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.16em] text-chalk/62">
              {identity.gamertag} // {identity.role}
              {identity.location ? ` · ${identity.location}` : ""}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
