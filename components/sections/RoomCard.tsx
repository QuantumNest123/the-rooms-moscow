"use client";

import { useState } from "react";
import type { Room } from "@/lib/rooms";
import { RoomMotif } from "./RoomMotif";

type Props = {
  room: Room;
  expanded: boolean;
  onOpen: () => void;
};

export function RoomCard({ room, expanded, onOpen }: Props) {
  const [imgOk, setImgOk] = useState(true);
  const hasPhoto = !!room.image && imgOk;

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-3xl hairline"
      style={{
        background: hasPhoto
          ? room.palette.a
          : `radial-gradient(120% 90% at 50% 50%, ${room.palette.b} 0%, ${room.palette.a} 70%, #050405 100%)`,
      }}
    >
      {/* Photo — brightens when expanded, dims to almost-black when collapsed */}
      {room.image && (
        <img
          src={room.image}
          alt={room.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-[filter,transform] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            filter: expanded
              ? "saturate(0.95) brightness(0.82) contrast(1.05)"
              : "saturate(0.55) brightness(0.32) contrast(1.1) blur(1px)",
            transform: expanded ? "scale(1.02)" : "scale(1.08)",
          }}
          onError={() => setImgOk(false)}
        />
      )}

      {!hasPhoto && (
        <div className="pointer-events-none absolute inset-0 opacity-65">
          <RoomMotif motif={room.motif} palette={room.palette} />
        </div>
      )}

      {/* Palette tint */}
      <div
        className="pointer-events-none absolute inset-0 mix-blend-overlay transition-opacity duration-700"
        style={{
          background: `linear-gradient(180deg, ${room.palette.b}cc 0%, transparent 50%, ${room.palette.a}aa 100%)`,
          opacity: expanded ? 0.18 : 0.45,
        }}
      />

      {/* Bottom vignette — stronger when expanded for text legibility */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.65) 70%, rgba(0,0,0,0.95) 100%)",
          opacity: expanded ? 1 : 0.55,
        }}
      />

      {/* Warm ember glow accent from bottom when expanded */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(60% 80% at 25% 100%, rgba(255,170,90,0.18) 0%, transparent 65%)",
          opacity: expanded ? 1 : 0,
        }}
      />

      {/* Static smoke veil at top (no animation — 11 cards = 11 expensive transforms) */}
      <div
        className="pointer-events-none absolute -top-10 left-0 right-0 h-32 opacity-60"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 100%, rgba(242,233,217,0.10) 0%, transparent 70%)",
        }}
      />

      {/* Grain */}
      <div className="noise opacity-30" />

      {/* COLLAPSED content — vertical name + index + dot */}
      <div
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between py-6 transition-opacity duration-300"
        style={{
          opacity: expanded ? 0 : 1,
        }}
        aria-hidden={expanded}
      >
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.28em] text-champagne/55">
          {String(room.index).padStart(2, "0")}
        </span>

        <span
          className="font-display text-2xl font-light text-champagne whitespace-nowrap"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            letterSpacing: "0.02em",
          }}
        >
          {room.name}
        </span>

        <span
          className="block h-1.5 w-1.5 rounded-full bg-ember-300/70"
          style={{ boxShadow: "0 0 12px rgba(255,197,138,0.6)" }}
        />
      </div>

      {/* EXPANDED content — full card */}
      <div
        className="absolute inset-0 flex flex-col justify-between p-6 transition-opacity duration-500 md:p-7"
        style={{
          opacity: expanded ? 1 : 0,
          transitionDelay: expanded ? "180ms" : "0ms",
        }}
        aria-hidden={!expanded}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[0.68rem] uppercase tracking-[0.32em] text-champagne/65">
            {String(room.index).padStart(2, "0")} / 11
          </span>
          <span className="rounded-full border border-champagne/15 bg-ink/30 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-champagne/80 backdrop-blur">
            {room.capacity}
          </span>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="display-md leading-none">{room.name}</h3>
            <p className="mt-2 max-w-[28ch] font-display text-[0.95rem] italic text-champagne/80">
              {room.tagline}
            </p>
            <p className="mt-3 max-w-[36ch] text-[0.82rem] leading-relaxed text-silver">
              {room.mini}
            </p>
          </div>

          <div className="flex items-end justify-between gap-3 border-t border-champagne/12 pt-4">
            <div>
              <div className="font-mono text-[0.62rem] uppercase tracking-[0.26em] text-champagne/55">
                ВС–ЧТ / ПТ–СБ
              </div>
              <div className="mt-1 font-display text-base text-champagne">
                {room.price.weekday.toLocaleString("ru-RU")} ₽
                <span className="text-champagne/45"> · </span>
                {room.price.weekend.toLocaleString("ru-RU")} ₽
              </div>
            </div>

            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-3 rounded-full border border-champagne/20 bg-ink/55 px-5 py-2.5 font-mono text-[0.68rem] uppercase tracking-[0.26em] text-champagne transition-colors hover:border-ember-300/60 hover:text-ember-200"
            >
              Подробнее
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
