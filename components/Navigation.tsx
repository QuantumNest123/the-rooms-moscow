"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { navLinks } from "@/lib/rooms";
import { cn } from "@/lib/cn";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div
        className={cn(
          "container-x flex items-center justify-between",
          "transition-all duration-500",
        )}
      >
        <a href="#intro" className="flex items-center gap-3">
          <Logo className="h-10 w-auto md:h-11" />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="link-underline font-mono text-[0.72rem] uppercase tracking-[0.28em] text-silver hover:text-champagne"
                          >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#booking"
            className="hidden md:inline-flex items-center gap-2 rounded-full border border-ember-300/30 bg-ember-700/10 px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-ember-200 transition-colors hover:border-ember-300/70 hover:text-ember-100"
                      >
            <span className="h-1.5 w-1.5 rounded-full bg-ember-300 [animation:pulse-glow_2.6s_ease-in-out_infinite]" />
            Забронировать
          </a>

          <button
            type="button"
            aria-label="Меню"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-champagne/15 bg-ink/70 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute left-0 top-0 block h-px w-full bg-champagne transition-transform",
                  open && "translate-y-1.5 rotate-45",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1.5 block h-px w-full bg-champagne transition-opacity",
                  open && "opacity-0",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-3 block h-px w-full bg-champagne transition-transform",
                  open && "-translate-y-1.5 -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "md:hidden grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.7,0,0.2,1)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <div className="container-x mt-4 flex flex-col gap-4 rounded-3xl surface p-7">
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="font-display text-2xl font-light tracking-tight text-champagne"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="btn-ember mt-2 self-start"
            >
              Забронировать комнату
            </a>
          </div>
        </div>
      </div>

      {/* Atmospheric backdrop when scrolled */}
      <div
        className={cn(
          "absolute inset-x-0 top-0 -z-10 h-full transition-opacity duration-700",
          scrolled ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-ink/85 via-ink/50 to-transparent" />
      </div>
    </header>
  );
}
