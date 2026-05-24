"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type Feature = {
  eye: string;
  title: string;
  body: string;
  /** Per-card background — atmospheric gradient that hints at the theme */
  bg: string;
  /** Inline SVG icon — rendered centered, ember-tinted with glow */
  icon: React.ReactNode;
};

const stroke = {
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const FEATURES: Feature[] = [
  {
    eye: "01",
    title: "Стриминговые сервисы",
    body: "Подписки на всё, что захочется. Доступны прямо с пульта.",
    bg: "radial-gradient(75% 70% at 50% 35%, rgba(255,197,138,0.24), transparent 65%), linear-gradient(160deg, #1a0a06 0%, #0a0809 100%)",
    icon: (
      <svg viewBox="0 0 48 48" {...stroke}>
        <rect x="6" y="9" width="36" height="24" rx="2.5" />
        <path d="M21 16l10 7-10 7z" fill="currentColor" stroke="none" />
        <path d="M16 40h16" />
        <path d="M21 34v6M27 34v6" opacity="0.55" />
      </svg>
    ),
  },
  {
    eye: "02",
    title: "Игровая PS5",
    body: "В каждой комнате с экраном. Геймпады, FIFA, Mortal Kombat, эксклюзивы.",
    bg: "radial-gradient(70% 70% at 30% 30%, rgba(178,148,224,0.20), transparent 60%), radial-gradient(60% 60% at 80% 70%, rgba(255,197,138,0.15), transparent 65%), linear-gradient(160deg, #14111a 0%, #0a0809 100%)",
    icon: (
      <svg viewBox="0 0 48 48" {...stroke}>
        <path d="M16 17h16c5 0 10 4 10 11 0 4-2 6-5 6-2 0-4-1-6-3H17c-2 2-4 3-6 3-3 0-5-2-5-6 0-7 5-11 10-11z" />
        <path d="M11 25h6M14 22v6" />
        <circle cx="31" cy="24" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="35" cy="28" r="1.5" fill="currentColor" stroke="none" opacity="0.6" />
        <circle cx="27" cy="28" r="1.5" fill="currentColor" stroke="none" opacity="0.6" />
        <circle cx="31" cy="32" r="1.5" fill="currentColor" stroke="none" opacity="0.6" />
      </svg>
    ),
  },
  {
    eye: "03",
    title: "Настольные игры",
    body: "Мафия, Монополия, Уно, Крокодил и десятки других — выдаём по запросу.",
    bg: "radial-gradient(60% 60% at 50% 45%, rgba(199,107,63,0.22), transparent 65%), linear-gradient(160deg, #2d1a3d 0%, #1a0f23 60%, #0a0809 100%)",
    icon: (
      <svg viewBox="0 0 48 48" {...stroke}>
        <g transform="rotate(-14 18 26)">
          <rect x="9" y="14" width="18" height="24" rx="2" />
          <path d="M18 22l-3 4 3 4 3-4z" fill="currentColor" stroke="none" />
        </g>
        <g transform="rotate(14 30 26)">
          <rect x="22" y="14" width="18" height="24" rx="2" />
          <circle cx="31" cy="26" r="2.2" fill="currentColor" stroke="none" />
        </g>
      </svg>
    ),
  },
  {
    eye: "04",
    title: "4-метровые экраны",
    body: "Большая диагональ + звук 5.1 — кадр охватывает всё поле зрения.",
    bg: "radial-gradient(80% 55% at 50% 100%, rgba(255,197,138,0.30), transparent 70%), linear-gradient(180deg, #050405 0%, #14111a 100%)",
    icon: (
      <svg viewBox="0 0 48 48" {...stroke}>
        <rect x="3" y="9" width="42" height="24" rx="2" />
        <path d="M14 41h20M22 33v8M26 33v8" opacity="0.55" />
        <path d="M16 17l16 8-16 8z" fill="currentColor" stroke="none" opacity="0.85" />
      </svg>
    ),
  },
  {
    eye: "05",
    title: "Авторская кухня",
    body: "Культовые закуски и авторские блюда от Дымзавода — заказ из комнаты.",
    bg: "radial-gradient(65% 65% at 50% 35%, rgba(255,197,138,0.18), transparent 65%), linear-gradient(160deg, #2e1306 0%, #14111a 60%, #0a0809 100%)",
    icon: (
      <svg viewBox="0 0 48 48" {...stroke}>
        <path d="M16 6v9M12 6v7c0 2 1.6 4 4 4M20 6v7c0 2-1.6 4-4 4M16 17v25" />
        <path d="M30 6h10c0 9-2 14-4 14h-2c-2 0-4-5-4-14zM35 20v22" />
      </svg>
    ),
  },
  {
    eye: "06",
    title: "Панорамные виды",
    body: "Отдельные комнаты с панорамой Москвы — закат становится частью сцены.",
    bg: "radial-gradient(80% 60% at 50% 100%, rgba(255,140,80,0.32), transparent 70%), linear-gradient(180deg, #1a0f23 0%, #4a2a65 55%, #6e2d11 100%)",
    icon: (
      <svg viewBox="0 0 48 48" {...stroke}>
        <circle cx="24" cy="14" r="3.2" fill="currentColor" stroke="none" opacity="0.85" />
        <path d="M2 40h44" />
        <path d="M6 40V28h5v12M11 40V22l6-4 6 4v18M23 40V32h5v8M28 40V25h5v15M33 40V30h5v10M38 40V26h5v14" />
        <path d="M9 33h1M14 28h1M18 32h1M25 36h1M30 32h1M35 35h1M40 30h1" opacity="0.55" />
      </svg>
    ),
  },
  {
    eye: "07",
    title: "Ароматные Дымницы",
    body: "Премиальные паровые коктейли. Подбор под вечер и компанию.",
    bg: "radial-gradient(60% 60% at 50% 70%, rgba(255,197,138,0.34), transparent 65%), linear-gradient(160deg, #2e1306 0%, #14111a 70%, #050405 100%)",
    icon: (
      <svg viewBox="0 0 48 48" {...stroke}>
        <path d="M20 4c-1 1.5-1 3 0 4.5M24 4c-1 1.5-1 3 0 4.5M28 4c-1 1.5-1 3 0 4.5" opacity="0.55" />
        <path d="M24 10v4M20 14h8" />
        <path d="M22 18h4v6c5 0 10 3 10 9s-5 9-12 9-12-3-12-9 5-9 10-9z" />
        <path d="M28 26c2 .5 7 1.5 9 4.5" opacity="0.7" />
      </svg>
    ),
  },
];

export function Features() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-feature]", {
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
        y: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.07,
        ease: "power3.out",
      });
      gsap.from("[data-feature-title]", {
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="features" className="relative bg-ink py-32 md:py-48">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/30 to-transparent" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div data-feature-title>
            <span className="eyebrow">N° 02 — Внутри пространства</span>
            <h2 className="display-lg mt-6">
              Всё, что делает{" "}
              <em className="display-italic font-light">любую встречу</em>{" "}
              ярче
            </h2>
            <p className="lede mt-7 max-w-md">
              Каждая комната работает как отдельный мир: техника подобрана под сценарий
              вечера, кухня — под настроение, свет — под кадр. Выбирайте и заказывайте
              прямо из кресла.
            </p>
            <div className="mt-10 grid max-w-md grid-cols-2 gap-4 border-t border-champagne/10 pt-8 text-silver">
              <div>
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ember-300">
                  Кухня
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>· Культовые закуски</li>
                  <li>· Авторские блюда</li>
                  <li>· Десерты</li>
                </ul>
              </div>
              <div>
                <div className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ember-300">
                  Бар
                </div>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>· Авторские коктейли</li>
                  <li>· Дымницы</li>
                  <li>· Напитки без алкоголя</li>
                </ul>
              </div>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <li
                key={f.eye}
                data-feature
                className="group relative overflow-hidden rounded-2xl surface p-6 transition-colors duration-500 hover:bg-charcoal/80"
              >
                {/* Themed atmospheric composition — gradient + on-brand ember icon */}
                <div className="relative h-24 w-24 overflow-hidden rounded-xl ring-1 ring-champagne/8">
                  {/* Background gradient pulled from the feature theme */}
                  <div
                    className="absolute inset-0 transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                    style={{ background: f.bg }}
                  />
                  {/* Soft top-left highlight */}
                  <div
                    className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-55 transition-opacity duration-700 group-hover:opacity-35"
                    style={{
                      background:
                        "radial-gradient(60% 60% at 28% 22%, rgba(255,232,200,0.32), transparent 72%), linear-gradient(180deg, rgba(10,8,9,0) 55%, rgba(10,8,9,0.55) 100%)",
                    }}
                  />
                  {/* Centered ember-tinted icon — glows softly */}
                  <div
                    className="pointer-events-none absolute inset-0 grid place-items-center text-ember-300/90 transition-all duration-700 group-hover:scale-[1.08] group-hover:text-ember-200"
                    style={{
                      filter:
                        "drop-shadow(0 0 14px rgba(255,197,138,0.42)) drop-shadow(0 6px 14px rgba(0,0,0,0.55))",
                    }}
                  >
                    <div className="h-10 w-10">{f.icon}</div>
                  </div>
                  {/* Inner glow on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{
                      boxShadow:
                        "inset 0 0 24px 2px rgba(255,197,138,0.25)",
                    }}
                  />
                  {/* Grain */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay"
                    style={{
                      backgroundImage:
                        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.7'/></svg>\")",
                    }}
                  />
                  {/* Hairline */}
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-champagne/12" />
                </div>

                <div className="mt-7 flex items-end justify-between gap-3">
                  <h3 className="font-display text-2xl font-light tracking-tight">
                    {f.title}
                  </h3>
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-ash">
                    {f.eye}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-silver">{f.body}</p>
                <span className="pointer-events-none absolute -bottom-24 -right-24 h-44 w-44 rounded-full bg-ember-500/0 blur-3xl transition-colors duration-700 group-hover:bg-ember-500/15" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
