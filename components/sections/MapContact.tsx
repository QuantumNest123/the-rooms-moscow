"use client";

import dynamic from "next/dynamic";
import { contact } from "@/lib/rooms";

/* Leaflet needs window — load client-only. */
const MapLeaflet = dynamic(
  () => import("../MapLeaflet").then((m) => m.MapLeaflet),
  { ssr: false },
);

export function MapContact() {
  return (
    <section id="contact" className="relative bg-ink py-32 md:py-44">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
          <div>
            <span className="eyebrow">N° 05 — Контакты</span>
            <h2 className="display-lg mt-6">
              Москва,{" "}
              <em className="display-italic font-light">проспект</em>{" "}
              Вернадского, 29
            </h2>

            <dl className="mt-12 space-y-9">
              <Row label="Телефон">
                <a
                  href={contact.phoneHref}
                  className="link-underline font-display text-3xl text-champagne"

                >
                  {contact.phone}
                </a>
              </Row>

              <Row label="Часы работы">
                <ul className="space-y-2 text-champagne">
                  {contact.hours.map((h) => (
                    <li key={h.d} className="flex items-baseline gap-5">
                      <span className="w-16 font-mono text-[0.72rem] uppercase tracking-[0.28em] text-silver">
                        {h.d}
                      </span>
                      <span className="font-display text-xl">{h.t}</span>
                    </li>
                  ))}
                </ul>
              </Row>

              <Row label="Социальные">
                <div className="flex flex-wrap gap-3">
                  {contact.social.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-champagne/15 bg-ink/40 px-4 py-2 font-mono text-[0.7rem] uppercase tracking-[0.26em] text-champagne backdrop-blur transition-colors hover:border-ember-300/50 hover:text-ember-200"

                    >
                      {s.label} →
                    </a>
                  ))}
                </div>
              </Row>
            </dl>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-champagne/10 sm:aspect-[5/4] md:aspect-auto md:min-h-[480px]">
            {/* Interactive Leaflet map — gold pin is geo-anchored to the real address.
                User can zoom + pan; pin stays nailed to проспект Вернадского, 29. */}
            <MapLeaflet />

            {/* Subtle warm overlay — sits above tiles, BELOW Leaflet pin/controls.
                Pointer-events disabled so map gestures pass through. */}
            <div
              className="pointer-events-none absolute inset-0 z-[400]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(5,4,5,0.10) 0%, rgba(5,4,5,0) 25%, rgba(5,4,5,0) 70%, rgba(46,19,6,0.18) 100%)",
                mixBlendMode: "multiply",
              }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 z-[400] ring-1 ring-inset ring-champagne/8"
              aria-hidden
            />

            {/* CTA chip — sits above Leaflet controls (z 1100) so it's always clickable */}
            <a
              href={contact.yandexMapRoute}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 left-4 right-4 z-[1100] flex items-center justify-between gap-3 rounded-full bg-ink/85 px-5 py-3 font-mono text-[0.7rem] uppercase tracking-[0.24em] text-champagne shadow-[0_10px_28px_-10px_rgba(0,0,0,0.85)] backdrop-blur transition-colors hover:text-ember-200 sm:right-auto"
            >
              <span>Построить маршрут</span>
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-t border-champagne/10 pt-7">
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-ember-300">
        {label}
      </span>
      <div>{children}</div>
    </div>
  );
}
