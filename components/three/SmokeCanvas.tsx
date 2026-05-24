"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { SmokeField } from "./SmokeField";

/**
 * Standalone smoke shader on a fullscreen quad.
 * Pauses its render loop the moment the hero leaves the viewport — that single change
 * frees up ~16ms per frame on the rest of the page and stops the scroll jank.
 */
export function SmokeCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(0);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const max = window.innerHeight;
      scrollRef.current = Math.min(1, window.scrollY / max);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Pause the WebGL render loop once the hero scrolls offscreen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.02 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Respect prefers-reduced-motion — drop to demand frame loop for those users.
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <Canvas
        dpr={[0.75, 1]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: false,
        }}
        camera={{ position: [0, 0, 1], fov: 50 }}
        style={{ position: "absolute", inset: 0 }}
        frameloop={active && !reduced ? "always" : "never"}
      >
        <SmokeField scrollRef={scrollRef} />
      </Canvas>
    </div>
  );
}
