type Props = {
  className?: string;
  /** Compact mode = disc-only, no wordmark next to it. */
  compact?: boolean;
};

/**
 * THE ROOMS — disc-style mark (black circle + thin sans wordmark inside).
 * Rendered as inline SVG so the project's loaded fonts apply.
 */
export function Logo({ className, compact = false }: Props) {
  if (compact) {
    return (
      <svg
        viewBox="0 0 80 80"
        className={className}
        fill="none"
        aria-label="THE ROOMS"
      >
        <circle cx="40" cy="40" r="38" fill="#050405" />
        <text
          x="40"
          y="44"
          textAnchor="middle"
          fill="#F2E9D9"
          fontFamily="var(--font-body), 'Helvetica Neue', Arial, sans-serif"
          fontSize="8"
          fontWeight="300"
          letterSpacing="2"
        >
          THE ROOMS
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 80"
      className={className}
      fill="none"
      aria-label="THE ROOMS · Moscow"
    >
      <circle cx="40" cy="40" r="38" fill="#050405" />
      <text
        x="40"
        y="44"
        textAnchor="middle"
        fill="#F2E9D9"
        fontFamily="var(--font-body), 'Helvetica Neue', Arial, sans-serif"
        fontSize="8"
        fontWeight="300"
        letterSpacing="1.6"
      >
        THE ROOMS
      </text>

      <text
        x="92"
        y="36"
        fill="#F2E9D9"
        fontFamily="var(--font-display), 'Times New Roman', serif"
        fontSize="26"
        fontWeight="300"
        letterSpacing="-0.4"
      >
        The Rooms
      </text>
      <text
        x="92"
        y="58"
        fill="#c0b3a2"
        fontFamily="var(--font-mono), ui-monospace, monospace"
        fontSize="8.5"
        fontWeight="400"
        letterSpacing="3.4"
      >
        MOSCOW · ESTD 2024
      </text>
    </svg>
  );
}
