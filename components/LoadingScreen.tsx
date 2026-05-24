"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [stage, setStage] = useState<"in" | "out" | "done">("in");

  useEffect(() => {
    const t1 = setTimeout(() => setStage("out"), 1300);
    const t2 = setTimeout(() => setStage("done"), 2400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (stage === "done") return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[200]"
      aria-hidden
      data-stage={stage}
    >
      {/* Curtain — left panel */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-ink"
        style={{
          transform: stage === "out" ? "translateX(-100%)" : "translateX(0)",
          transition: "transform 1.1s cubic-bezier(0.7, 0, 0.2, 1)",
          backgroundImage:
            "linear-gradient(90deg, #050405 70%, rgba(199,107,63,0.04) 100%)",
        }}
      />
      {/* Curtain — right panel */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-ink"
        style={{
          transform: stage === "out" ? "translateX(100%)" : "translateX(0)",
          transition: "transform 1.1s cubic-bezier(0.7, 0, 0.2, 1)",
          backgroundImage:
            "linear-gradient(-90deg, #050405 70%, rgba(199,107,63,0.04) 100%)",
        }}
      />
      {/* Center hairline */}
      <div
        className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-ember-300/30"
        style={{
          opacity: stage === "out" ? 0 : 0.4,
          transition: "opacity 0.5s ease 0.2s",
        }}
      />
      {/* Center mark */}
      <div className="absolute inset-0 grid place-items-center">
        <div
          className="flex flex-col items-center gap-4 text-center"
          style={{
            opacity: stage === "out" ? 0 : 1,
            transition: "opacity 0.5s ease",
          }}
        >
          <span className="eyebrow">M O S C O W · ESTD 2024</span>
          <span className="display-md tracking-[-0.02em]">THE&nbsp;ROOMS</span>
          <div className="mt-3 h-px w-24 origin-left bg-ember-300/60 [animation:loading-bar_1.1s_cubic-bezier(0.7,0,0.2,1)_forwards]" />
        </div>
      </div>
      <style jsx>{`
        @keyframes loading-bar {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}
