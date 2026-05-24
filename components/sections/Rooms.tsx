"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { rooms, type Room } from "@/lib/rooms";
import { RoomCard } from "./RoomCard";
import { RoomModal } from "./RoomModal";

export function Rooms({ onBook }: { onBook: (roomId: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Room | null>(null);
  // Desktop accordion: index of currently expanded card. null = all equal (rest).
  const [hovered, setHovered] = useState<number | null>(null);
  // Mobile carousel: index of the card currently snapped to center.
  const [activeIdx, setActiveIdx] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-rooms-header] > *", {
        scrollTrigger: { trigger: "[data-rooms-header]", start: "top 75%" },
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
      gsap.from("[data-room-card]", {
        scrollTrigger: { trigger: "[data-rooms-strip]", start: "top 80%" },
        y: 60,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.05,
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  // Flex-grow value drives the smooth width transition.
  // No hover → 1 (equal). One hovered → that card 6, others 0.5.
  const flexFor = (i: number) => {
    if (hovered === null) return 1;
    return hovered === i ? 6 : 0.5;
  };

  // Track which carousel card is closest to viewport center on every scroll.
  // rAF-throttled so we never re-render more than once per frame.
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const center = strip.scrollLeft + strip.clientWidth / 2;
        let nearest = 0;
        let minDist = Infinity;
        cardRefs.current.forEach((el, i) => {
          if (!el) return;
          const cardCenter = el.offsetLeft + el.offsetWidth / 2;
          const dist = Math.abs(cardCenter - center);
          if (dist < minDist) {
            minDist = dist;
            nearest = i;
          }
        });
        setActiveIdx(nearest);
      });
    };
    onScroll();
    strip.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      strip.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToCard = useCallback((i: number) => {
    const strip = stripRef.current;
    const el = cardRefs.current[i];
    if (!strip || !el) return;
    strip.scrollTo({
      left: el.offsetLeft - strip.clientWidth / 2 + el.offsetWidth / 2,
      behavior: "smooth",
    });
  }, []);

  return (
    <section ref={ref} id="rooms" className="relative bg-night py-32 md:py-44">
      <div className="absolute inset-0 -z-0 opacity-60">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(60% 50% at 12% 0%, rgba(74, 42, 101, 0.18), transparent 60%), radial-gradient(45% 40% at 90% 30%, rgba(199, 107, 63, 0.12), transparent 60%)",
          }}
        />
      </div>

      <div className="container-x relative z-10">
        <header
          data-rooms-header
          className="mx-auto mb-16 flex max-w-4xl flex-col items-start gap-7 md:mb-20"
        >
          <span className="eyebrow">N° 03 — Комнаты</span>
          <h2 className="display-lg">
            Одиннадцать комнат —{" "}
            <em className="display-italic font-light">одиннадцать миров</em>{" "}
            эмоций
          </h2>
          <p className="lede max-w-2xl">
            Каждая решена в собственной атмосфере: от приватного «Рандеву» на двоих
            у камина до большого «Версаля» под событие на двадцать гостей. Наведите
            на корешок — комната раскроется.
          </p>
          <div className="mt-2 flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-[0.28em] text-ember-300/80">
            <span className="h-px w-10 bg-ember-300/40" />
            <span>наведите · раскройте</span>
          </div>
        </header>

        {/* Desktop horizontal accordion — lg+ on mouse-driven devices.
            iPads (any width) get forced into carousel via [data-touch="true"] CSS override. */}
        <div
          data-rooms-strip
          data-rooms-mode="accordion"
          className="relative hidden gap-2 lg:flex"
          style={{ height: "min(64vh, 620px)" }}
          onMouseLeave={() => setHovered(null)}
        >
          {rooms.map((room, i) => {
            const isExpanded = hovered === i;
            return (
              <div
                key={room.id}
                data-room-card
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                tabIndex={0}
                role="button"
                aria-label={`${room.name} — раскрыть карточку`}
                className="relative h-full min-w-[68px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ember-300/60"
                style={{
                  flexGrow: flexFor(i),
                  flexShrink: 1,
                  flexBasis: 0,
                  transition:
                    "flex-grow 750ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <RoomCard
                  room={room}
                  expanded={isExpanded}
                  onOpen={() => setActive(room)}
                />
              </div>
            );
          })}
        </div>

        {/* Touch + narrow — horizontal snap carousel (phones + tablets + all iPads via touch probe) */}
        <div data-rooms-mode="carousel" className="block lg:hidden">
          <div
            ref={stripRef}
            className="scrollbar-hide -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:-mx-7 sm:px-7"
            style={{
              scrollPaddingInline: "var(--scroll-pad, 8%)",
              overscrollBehaviorX: "contain",
            }}
          >
            {rooms.map((room, i) => {
              const isActive = activeIdx === i;
              return (
                <div
                  key={room.id}
                  ref={(el) => {
                    cardRefs.current[i] = el;
                  }}
                  data-room-card
                  data-idx={i}
                  className="relative h-[28rem] w-[86%] max-w-[36rem] shrink-0 snap-center transition-[transform,opacity] duration-500 ease-out sm:h-[32rem] sm:w-[68%] md:w-[55%] lg:w-[42%]"
                  style={{
                    transform: isActive ? "scale(1)" : "scale(0.94)",
                    opacity: isActive ? 1 : 0.55,
                  }}
                >
                  <RoomCard
                    room={room}
                    expanded
                    onOpen={() => setActive(room)}
                  />
                </div>
              );
            })}
          </div>

          {/* Progress strip — 11 dots, current one stretched + glowing */}
          <div className="mt-7 flex items-center justify-center gap-1.5">
            {rooms.map((room, i) => {
              const isActive = activeIdx === i;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => scrollToCard(i)}
                  aria-label={`Перейти к комнате ${room.name}`}
                  className="group h-2 cursor-pointer p-0"
                  style={{ width: isActive ? "28px" : "8px", transition: "width 400ms cubic-bezier(0.22,1,0.36,1)" }}
                >
                  <span
                    className="block h-full w-full rounded-full transition-colors duration-400"
                    style={{
                      background: isActive ? "var(--color-ember-300)" : "rgba(242,233,217,0.18)",
                      boxShadow: isActive ? "0 0 14px rgba(255,197,138,0.5)" : "none",
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Active card name + counter — subtle position indicator */}
          <div className="mt-5 flex items-center justify-center gap-4 font-mono text-[0.66rem] uppercase tracking-[0.28em] text-silver">
            <span className="text-ember-300/90">{String(activeIdx + 1).padStart(2, "0")}</span>
            <span className="h-px w-8 bg-champagne/15" />
            <span className="text-champagne/80">{rooms[activeIdx].name}</span>
            <span className="h-px w-8 bg-champagne/15" />
            <span className="text-ash">{String(rooms.length).padStart(2, "0")}</span>
          </div>

          {/* Swipe hint */}
          <div className="mt-3 flex items-center justify-center gap-3 font-mono text-[0.62rem] uppercase tracking-[0.32em] text-ash">
            <span>←</span>
            <span>свайпните</span>
            <span>→</span>
          </div>
        </div>
      </div>

      <RoomModal
        room={active}
        onClose={() => setActive(null)}
        onBook={(id) => {
          setActive(null);
          onBook(id);
        }}
      />
    </section>
  );
}
