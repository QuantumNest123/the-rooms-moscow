"use client";

import dynamic from "next/dynamic";
import { MagneticLink } from "../MagneticButton";

const SmokeCanvas = dynamic(
  () => import("../three/SmokeCanvas").then((m) => m.SmokeCanvas),
  { ssr: false },
);

const KEYWORDS = ["Кино", "Игры", "Вечеринки", "Свидания", "Встречи"];

export function Hero() {
  return (
    <section
      id="intro"
      className="relative min-h-[100svh] w-full overflow-hidden bg-ink"
    >
      {/* Atmospheric smoke shader backdrop */}
      <div className="absolute inset-0">
        <SmokeCanvas />
      </div>

      {/* Cinematic vignette and projector light */}
      <div className="vignette" />
      <div className="noise" />

      {/* Soft warm halo + projector cone — single layer, no blur filter (paint-cheap) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(60% 48% at 50% 44%, rgba(255, 178, 98, 0.18) 0%, rgba(184, 84, 38, 0.08) 42%, rgba(20, 10, 6, 0) 85%), radial-gradient(70% 45% at 50% 18%, rgba(255, 197, 138, 0.14) 0%, rgba(255, 197, 138, 0) 65%)",
          animation: "halo-breathe 9s ease-in-out infinite alternate",
        }}
      />

      <style jsx>{`
        @keyframes halo-breathe {
          0% { opacity: 0.78; transform: scale(1); }
          100% { opacity: 1; transform: scale(1.04); }
        }
      `}</style>

      {/* Floating particles */}
      <Particles />

      {/* Content */}
      <div className="container-x relative z-10 grid min-h-[100svh] grid-rows-[1fr_auto] pt-24 pb-10 sm:pt-32 md:pt-44 md:pb-20">
        <div className="mx-auto flex w-full max-w-[64ch] flex-col items-center justify-center gap-7 text-center">
          <span
            className="eyebrow opacity-0"
            style={{ animation: "fade-up 1s 1.6s cubic-bezier(0.2, 0.8, 0.2, 1) forwards" }}
          >
            T H E&nbsp;&nbsp;R O O M S &nbsp;·&nbsp; M O S C O W
          </span>

          <div
            className="opacity-0"
            aria-hidden
            style={{ animation: "fade-up 0.9s 1.7s cubic-bezier(0.2, 0.8, 0.2, 1) forwards" }}
          >
            <span className="block h-px w-16 bg-gradient-to-r from-transparent via-ember-300/70 to-transparent" />
          </div>

          <h1
            className="display-xl opacity-0"
            style={{ animation: "fade-up 1.2s 1.75s cubic-bezier(0.2, 0.8, 0.2, 1) forwards" }}
          >
            <span className="block">Пространство,</span>
            <span className="block">
              которое <em className="display-italic font-light">переворачивает</em>
            </span>
            <span className="block">ваш отдых</span>
          </h1>

          <p
            className="lede opacity-0 mx-auto max-w-[52ch]"
            style={{ animation: "fade-up 1s 2.05s cubic-bezier(0.2, 0.8, 0.2, 1) forwards" }}
          >
            11 уникальных тематических комнат — от частного кинозала с раскладными
            креслами до большого Версаля с панорамным видом. Закрытое пространство
            на проспекте Вернадского.
          </p>

          <ul
            className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 opacity-0"
            style={{ animation: "fade-up 1s 2.25s cubic-bezier(0.2, 0.8, 0.2, 1) forwards" }}
          >
            {KEYWORDS.map((k, i) => (
              <li key={k} className="flex items-center gap-3 text-silver">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-ember-400/70" />}
                <span className="font-mono text-[0.72rem] uppercase tracking-[0.28em]">
                  {k}
                </span>
              </li>
            ))}
          </ul>

          <div
            className="mt-3 flex flex-wrap items-center justify-center gap-4 opacity-0"
            style={{ animation: "fade-up 1s 2.45s cubic-bezier(0.2, 0.8, 0.2, 1) forwards" }}
          >
            <MagneticLink href="#booking" className="btn-ember">
              Забронировать
              <Arrow />
            </MagneticLink>
            <MagneticLink href="#rooms" className="btn-ghost">
              Смотреть комнаты
            </MagneticLink>
          </div>
        </div>

        {/* Bottom row — meta line + scroll cue (centered on mobile, spaced on md+) */}
        <div className="mt-12 flex w-full items-end justify-center gap-4 md:justify-between">
          <div className="hidden flex-col gap-1 md:flex">
            <span className="eyebrow-silver">N° 01 — INTRO</span>
            <span className="font-mono text-[0.7rem] text-ash">
              SCROLL TO ENTER
            </span>
          </div>

          <ScrollCue />

          <div className="hidden md:flex flex-col items-end gap-1 text-right">
            <span className="eyebrow-silver">ESTD MMXXIV</span>
            <span className="font-mono text-[0.7rem] text-ash">
              VERNADSKOGO · 29
            </span>
          </div>
        </div>
      </div>

      {/* Bottom fade to seamlessly blend smoke into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </section>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ScrollCue() {
  return (
    <div className="flex flex-col items-center gap-3 text-silver">
      <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em]">
        войти в комнату
      </span>
      <div className="relative h-12 w-px overflow-hidden bg-champagne/15">
        <span
          className="absolute inset-x-0 top-0 block h-6 bg-ember-300"
          style={{
            animation: "scroll-cue 2.2s ease-in-out infinite",
          }}
        />
      </div>
    </div>
  );
}

function Particles() {
  // 10 floating ember sparks — pure CSS, GPU-composited. Hidden on mobile to save battery.
  const items = Array.from({ length: 10 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
      {items.map((i) => {
        const left = (i * 137) % 100;
        const delay = (i * 0.53) % 8;
        const dur = 20 + (i % 5) * 4;
        const size = 1 + (i % 4) * 0.5;
        const opacity = 0.25 + ((i * 13) % 5) * 0.08;
        return (
          <span
            key={i}
            className="absolute bottom-0 block rounded-full bg-ember-300"
            style={{
              left: `${left}%`,
              width: `${size}px`,
              height: `${size}px`,
              opacity,
              animation: `particle-rise ${dur}s linear ${delay}s infinite`,
              boxShadow: "0 0 6px rgba(255,197,138,0.5)",
              willChange: "transform",
            }}
          />
        );
      })}
      <style jsx>{`
        @keyframes particle-rise {
          0% { transform: translate3d(0, 0, 0) scale(1); opacity: 0; }
          15% { opacity: 0.6; }
          100% { transform: translate3d(20px, -110vh, 0) scale(0.4); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
