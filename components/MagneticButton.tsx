"use client";

import { useRef, type ComponentPropsWithoutRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  strength?: number;
} & ComponentPropsWithoutRef<"a">;

export function MagneticLink({ children, strength = 18, className, onMouseMove, onMouseLeave, ...rest }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * strength;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * strength;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    onMouseMove?.(e);
  };
  const handleLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
    onMouseLeave?.(e);
  };
  return (
    <a
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)", willChange: "transform" }}

      {...rest}
    >
      {children}
    </a>
  );
}
