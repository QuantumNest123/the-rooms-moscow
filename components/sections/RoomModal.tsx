"use client";

import { useEffect } from "react";
import type { Room } from "@/lib/rooms";
import { RoomMotif } from "./RoomMotif";

type Props = {
  room: Room | null;
  onClose: () => void;
  onBook: (id: string) => void;
};

export function RoomModal({ room, onClose, onBook }: Props) {
  useEffect(() => {
    if (!room) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [room, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!room}
      className={`fixed inset-0 z-[120] grid place-items-center px-3 py-6 transition-opacity duration-500 ${
        room ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Закрыть"
        onClick={onClose}
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
      />

      {room && (
        <div
          className="relative grid max-h-[92vh] w-full max-w-5xl grid-rows-[auto_1fr] overflow-hidden rounded-3xl surface-solid"
          style={{
            background: `radial-gradient(80% 70% at 30% 0%, ${room.palette.b} 0%, ${room.palette.a} 60%, #050405 100%)`,
            transform: room ? "translateY(0) scale(1)" : "translateY(40px) scale(0.96)",
            transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Visual top */}
          <div className="relative h-56 overflow-hidden border-b border-champagne/10 sm:h-80">
            {room.image ? (
              <img
                src={room.image}
                alt={room.name}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ filter: "saturate(0.95) brightness(0.82) contrast(1.05)" }}
              />
            ) : (
              <div className="absolute inset-0 opacity-90">
                <RoomMotif motif={room.motif} palette={room.palette} />
              </div>
            )}
            <div
              className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-40"
              style={{
                background: `linear-gradient(180deg, ${room.palette.b}77 0%, transparent 50%, ${room.palette.a}aa 100%)`,
              }}
            />
            <div className="noise" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0) 35%, rgba(5,4,5,0.75) 100%)",
              }}
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрыть"
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-champagne/20 bg-ink/40 text-champagne backdrop-blur transition-colors hover:border-ember-300/60 hover:text-ember-200"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            <div className="absolute bottom-5 left-6 flex items-baseline gap-3 sm:left-10">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-champagne/65">
                N° {String(room.index).padStart(2, "0")}
              </span>
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.3em] text-ember-300">
                {room.capacity}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="relative overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
            <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h3 className="display-lg leading-none">{room.name}</h3>
                <p className="mt-3 max-w-md font-display text-xl italic text-champagne/80">
                  {room.tagline}
                </p>
                <p className="lede mt-7 max-w-prose">{room.description}</p>

                <ul className="mt-9 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {room.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-silver">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember-300" />
                      <span className="text-sm">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="space-y-6">
                <div className="rounded-2xl border border-champagne/10 bg-ink/40 p-6 backdrop-blur">
                  <div className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-champagne/55">
                    Стоимость аренды
                  </div>
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-4 border-b border-champagne/8 pb-3">
                      <dt className="text-silver">ВС–ЧТ</dt>
                      <dd className="font-display text-2xl text-champagne">
                        {room.price.weekday.toLocaleString("ru-RU")} ₽
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-silver">ПТ–СБ</dt>
                      <dd className="font-display text-2xl text-champagne">
                        {room.price.weekend.toLocaleString("ru-RU")} ₽
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-4 text-xs text-ash">за час · от 2 часов</div>
                </div>

                <button
                  type="button"
                  onClick={() => onBook(room.id)}
                  className="btn-ember w-full justify-center"
                >
                  Забронировать {room.name}
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>

                <p className="text-xs text-ash">
                  Подтвердим по телефону в течение 10 минут.
                </p>
              </aside>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
