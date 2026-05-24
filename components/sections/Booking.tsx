"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { rooms } from "@/lib/rooms";
import gsap from "gsap";

export type BookingHandle = {
  setRoom: (id: string) => void;
};

const TIMES = [
  "12:00", "13:00", "14:00", "15:00", "16:00", "17:00",
  "18:00", "19:00", "20:00", "21:00", "22:00", "23:00", "00:00",
];

export const Booking = forwardRef<BookingHandle>(function Booking(_, ref) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(rooms[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useImperativeHandle(ref, () => ({
    setRoom(id: string) {
      setRoom(id);
      const el = document.querySelector("#booking");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  }));

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-book-anim]", {
        scrollTrigger: { trigger: rootRef.current, start: "top 75%" },
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.08,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const today = new Date().toISOString().slice(0, 10);
  const activeRoom = rooms.find((r) => r.id === room) ?? rooms[0];

  const formatPhone = (raw: string) => {
    const digits = raw.replace(/\D/g, "").replace(/^7?/, "").slice(0, 10);
    const p1 = digits.slice(0, 3);
    const p2 = digits.slice(3, 6);
    const p3 = digits.slice(6, 8);
    const p4 = digits.slice(8, 10);
    let out = "+7";
    if (p1) out += " (" + p1;
    if (p1.length === 3) out += ")";
    if (p2) out += " " + p2;
    if (p3) out += "-" + p3;
    if (p4) out += "-" + p4;
    return out;
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!date) e.date = "Выберите дату";
    if (!time) e.time = "Выберите время";
    if (!phone || phone.replace(/\D/g, "").length < 11) e.phone = "Введите телефон";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSent(true);
  };

  return (
    <section
      ref={rootRef}
      id="booking"
      className="relative bg-ink py-32 md:py-44"
    >
      <div className="absolute inset-0 -z-0 opacity-60">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 0%, rgba(199,107,63,0.10) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container-x relative z-10">
        <div className="mx-auto max-w-3xl text-center" data-book-anim>
          <span className="eyebrow">N° 04 — Бронирование</span>
          <h2 className="display-lg mt-6">
            Соберите вечер{" "}
            <em className="display-italic font-light">за минуту</em>
          </h2>
          <p className="lede mx-auto mt-6 max-w-xl">
            Выберите комнату, дату и время — мы перезвоним в течение 10 минут,
            подтвердим бронь и подскажем по меню.
          </p>
        </div>

        <div className="relative mx-auto mt-16 max-w-4xl" data-book-anim>
          {/* Glow border */}
          <div
            className="pointer-events-none absolute -inset-px rounded-[2rem]"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,197,138,0.3) 0%, rgba(199,107,63,0.05) 35%, rgba(178,148,224,0.18) 70%, rgba(255,197,138,0.18) 100%)",
              filter: "blur(0.5px)",
            }}
          />

          <div className="relative rounded-[2rem] surface p-7 md:p-10">
            {sent ? (
              <SuccessState
                room={activeRoom.name}
                date={date}
                time={time}
                guests={guests}
                onReset={() => {
                  setSent(false);
                }}
              />
            ) : (
              <form onSubmit={onSubmit} className="space-y-7" noValidate>
                <Field
                  label="Комната"
                  hint={`до ${activeRoom.capacity}`}
                >
                  <div className="flex flex-wrap gap-2">
                    {rooms.map((r) => (
                      <button
                        type="button"
                        key={r.id}
                        onClick={() => setRoom(r.id)}
                        className={`rounded-full border px-3.5 py-2 font-mono text-[0.66rem] uppercase tracking-[0.22em] transition-colors ${
                          room === r.id
                            ? "border-ember-300/70 bg-ember-700/30 text-ember-200"
                            : "border-champagne/12 bg-ink/30 text-silver hover:border-champagne/30 hover:text-champagne"
                        }`}

                      >
                        {r.name}
                      </button>
                    ))}
                  </div>
                </Field>

                <div className="grid gap-7 sm:grid-cols-2">
                  <Field label="Дата" error={errors.date}>
                    <input
                      type="date"
                      min={today}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="input"

                    />
                  </Field>
                  <Field label="Время" error={errors.time}>
                    <div className="relative">
                      <select
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="input appearance-none pr-9"

                      >
                        <option value="">Выберите время</option>
                        {TIMES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <svg
                        className="pointer-events-none absolute right-3 top-1/2 h-3 w-3 -translate-y-1/2 text-silver"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </div>
                  </Field>
                </div>

                <div className="grid gap-7 sm:grid-cols-[1fr_2fr]">
                  <Field label="Гостей">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="grid h-10 w-10 place-items-center rounded-full border border-champagne/15 bg-ink/30 text-champagne hover:border-ember-300/50"
                      >
                        −
                      </button>
                      <span className="min-w-[2.5ch] text-center font-display text-2xl">
                        {guests}
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuests((g) => Math.min(30, g + 1))}
                        className="grid h-10 w-10 place-items-center rounded-full border border-champagne/15 bg-ink/30 text-champagne hover:border-ember-300/50"
                      >
                        +
                      </button>
                    </div>
                  </Field>

                  <Field label="Телефон" error={errors.phone}>
                    <input
                      type="tel"
                      inputMode="tel"
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                      placeholder="+7 (___) ___-__-__"
                      className="input"

                    />
                  </Field>
                </div>

                <Field label="Имя (необязательно)">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Как к вам обращаться"
                    className="input"

                  />
                </Field>

                <div className="flex flex-col items-center gap-5 border-t border-champagne/10 pt-7 sm:flex-row sm:justify-between">
                  <p className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-ash">
                    Бронь без предоплаты · подтверждение по звонку
                  </p>
                  <button type="submit" className="btn-ember">
                    Забронировать
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        :global(.input) {
          width: 100%;
          padding: 0.95rem 1rem;
          border-radius: 12px;
          background: rgba(10, 8, 9, 0.5);
          border: 1px solid rgba(242, 233, 217, 0.08);
          color: #f2e9d9;
          font-family: var(--font-body), sans-serif;
          /* 16px minimum prevents iOS Safari auto-zoom on focus */
          font-size: 16px;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }
        :global(.input:focus) {
          outline: none;
          border-color: rgba(255, 197, 138, 0.45);
          box-shadow: 0 0 0 3px rgba(255, 197, 138, 0.06);
        }
        :global(.input::placeholder) {
          color: rgba(192, 179, 162, 0.45);
        }
        :global(.input[type="date"]) {
          color-scheme: dark;
        }
      `}</style>
    </section>
  );
});

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-3">
        <span className="font-mono text-[0.66rem] uppercase tracking-[0.26em] text-silver">
          {label}
        </span>
        {hint && (
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ash">
            {hint}
          </span>
        )}
      </span>
      <div className="mt-3">{children}</div>
      {error && (
        <span className="mt-2 block font-mono text-[0.66rem] uppercase tracking-[0.22em] text-ember-300">
          {error}
        </span>
      )}
    </label>
  );
}

function SuccessState({
  room,
  date,
  time,
  guests,
  onReset,
}: {
  room: string;
  date: string;
  time: string;
  guests: number;
  onReset: () => void;
}) {
  return (
    <div className="grid place-items-center gap-6 py-10 text-center">
      <div className="grid h-20 w-20 place-items-center rounded-full border border-ember-300/40 bg-ember-700/20 text-ember-200 [animation:pulse-glow_2.6s_ease-in-out_infinite]">
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none">
          <path d="M5 12l5 5 9-11" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      <h3 className="display-md">Заявка отправлена</h3>
      <p className="lede max-w-md">
        Перезвоним вам в течение 10 минут — подтвердим{" "}
        <span className="text-champagne">{room}</span>, {date}, {time}, на {guests}{" "}
        {guests === 1 ? "гостя" : guests < 5 ? "гостей" : "гостей"}.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-silver hover:text-ember-300"
      >
        ← создать новую бронь
      </button>
    </div>
  );
}
