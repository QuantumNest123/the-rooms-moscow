import type { Room } from "@/lib/rooms";

type Props = {
  motif: Room["motif"];
  palette: Room["palette"];
};

/**
 * Decorative SVG that hints at the room's theme without using stock photos.
 * Uses each room's palette so the visual stays cohesive with the gradient.
 */
export function RoomMotif({ motif, palette }: Props) {
  const c = palette.c;
  switch (motif) {
    case "screen":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <linearGradient id="ms" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={c} stopOpacity="0.35" />
              <stop offset="100%" stopColor={c} stopOpacity="0" />
            </linearGradient>
            <radialGradient id="ms-glow" cx="0.5" cy="0.4" r="0.5">
              <stop offset="0%" stopColor={c} stopOpacity="0.45" />
              <stop offset="100%" stopColor={c} stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* projector cone */}
          <polygon points="200,80 80,220 320,220" fill="url(#ms)" />
          {/* screen rectangle */}
          <rect x="60" y="200" width="280" height="6" fill={c} opacity="0.6" />
          {/* dim seats */}
          {Array.from({ length: 16 }).map((_, i) => (
            <rect
              key={i}
              x={50 + (i % 8) * 38}
              y={240 + Math.floor(i / 8) * 22}
              width="28"
              height="14"
              rx="3"
              fill={palette.b}
              opacity="0.7"
            />
          ))}
          <rect width="400" height="300" fill="url(#ms-glow)" />
        </svg>
      );
    case "sofa":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <linearGradient id="sf" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={c} stopOpacity="0" />
              <stop offset="100%" stopColor={c} stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#sf)" />
          {/* sofa silhouette */}
          <path
            d="M40 230 Q40 200 70 200 L330 200 Q360 200 360 230 L360 270 L40 270 Z"
            fill={palette.b}
            opacity="0.85"
          />
          <path
            d="M70 200 Q70 180 100 180 L300 180 Q330 180 330 200"
            fill={palette.b}
            opacity="0.55"
          />
          {/* cushion seams */}
          <line x1="155" y1="200" x2="155" y2="265" stroke={c} strokeOpacity="0.25" />
          <line x1="245" y1="200" x2="245" y2="265" stroke={c} strokeOpacity="0.25" />
          {/* lamp */}
          <circle cx="80" cy="100" r="14" fill={c} opacity="0.6" />
          <line x1="80" y1="114" x2="80" y2="180" stroke={c} strokeOpacity="0.3" />
        </svg>
      );
    case "table":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          {/* overhead pendant light */}
          <radialGradient id="tg" cx="0.5" cy="0.05" r="0.6">
            <stop offset="0%" stopColor={c} stopOpacity="0.5" />
            <stop offset="100%" stopColor={c} stopOpacity="0" />
          </radialGradient>
          <rect width="400" height="300" fill="url(#tg)" />
          {/* table ellipse */}
          <ellipse cx="200" cy="220" rx="170" ry="32" fill={palette.b} opacity="0.85" />
          <ellipse cx="200" cy="218" rx="170" ry="32" fill="none" stroke={c} strokeOpacity="0.25" />
          {/* cards */}
          <rect x="170" y="206" width="22" height="32" rx="2" fill={c} opacity="0.7" />
          <rect x="200" y="208" width="22" height="32" rx="2" fill={c} opacity="0.5" />
          {/* pendant */}
          <line x1="200" y1="0" x2="200" y2="60" stroke={c} strokeOpacity="0.3" />
          <ellipse cx="200" cy="68" rx="22" ry="8" fill={c} opacity="0.4" />
        </svg>
      );
    case "fireplace":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <radialGradient id="fp" cx="0.5" cy="0.7" r="0.4">
            <stop offset="0%" stopColor={c} stopOpacity="0.7" />
            <stop offset="100%" stopColor={c} stopOpacity="0" />
          </radialGradient>
          <rect width="400" height="300" fill="url(#fp)" />
          {/* mantel */}
          <rect x="120" y="160" width="160" height="120" rx="3" fill={palette.b} opacity="0.95" />
          <rect x="110" y="155" width="180" height="10" fill={palette.b} opacity="1" />
          {/* opening */}
          <rect x="150" y="190" width="100" height="80" fill="#0a0506" />
          {/* fire */}
          <path
            d="M170 270 Q175 240 190 220 Q205 240 200 270 Z"
            fill={c}
            opacity="0.9"
          />
          <path
            d="M195 270 Q205 245 220 230 Q230 250 225 270 Z"
            fill={c}
            opacity="0.6"
          />
        </svg>
      );
    case "lantern":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <rect width="400" height="300" fill={palette.a} opacity="0.4" />
          {/* hanging lanterns */}
          {[80, 200, 320].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="0" x2={x} y2={50 + i * 20} stroke={c} strokeOpacity="0.4" />
              <rect x={x - 18} y={50 + i * 20} width="36" height="46" rx="3" fill={palette.b} opacity="0.9" />
              <circle cx={x} cy={73 + i * 20} r="10" fill={c} opacity="0.85" />
              <circle cx={x} cy={73 + i * 20} r="20" fill={c} opacity="0.18" />
            </g>
          ))}
          {/* floor line */}
          <line x1="0" y1="250" x2="400" y2="250" stroke={c} strokeOpacity="0.25" />
        </svg>
      );
    case "wheel":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <radialGradient id="wg" cx="0.5" cy="0.5" r="0.6">
            <stop offset="0%" stopColor={c} stopOpacity="0.3" />
            <stop offset="100%" stopColor={c} stopOpacity="0" />
          </radialGradient>
          <rect width="400" height="300" fill="url(#wg)" />
          {/* chandelier */}
          <line x1="200" y1="0" x2="200" y2="40" stroke={c} strokeOpacity="0.4" />
          <circle cx="200" cy="100" r="70" fill="none" stroke={c} strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="200" cy="100" r="55" fill="none" stroke={c} strokeOpacity="0.4" strokeWidth="1" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const x = 200 + Math.cos(a) * 70;
            const y = 100 + Math.sin(a) * 70;
            return <circle key={i} cx={x} cy={y} r="2.5" fill={c} opacity="0.85" />;
          })}
          {/* banquet table */}
          <rect x="60" y="240" width="280" height="14" rx="2" fill={palette.b} opacity="0.8" />
        </svg>
      );
    case "sphere":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <defs>
            <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor={c} stopOpacity="1" />
              <stop offset="60%" stopColor={c} stopOpacity="0.55" />
              <stop offset="100%" stopColor={c} stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* sun-rise sphere */}
          <circle cx="200" cy="160" r="120" fill="url(#sun)" />
          <circle cx="200" cy="160" r="78" fill={c} opacity="0.85" />
          {/* horizon dunes */}
          <path d="M0 230 Q120 200 200 220 T400 215 L400 300 L0 300 Z" fill={palette.b} opacity="0.95" />
          <path d="M0 250 Q140 230 200 245 T400 240 L400 300 L0 300 Z" fill={palette.a} opacity="0.95" />
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
          <radialGradient id="arc" cx="0.5" cy="0.95" r="0.7">
            <stop offset="0%" stopColor={c} stopOpacity="0.5" />
            <stop offset="100%" stopColor={c} stopOpacity="0" />
          </radialGradient>
          <rect width="400" height="300" fill="url(#arc)" />
          {/* mexican arches */}
          {[80, 200, 320].map((cx) => (
            <path
              key={cx}
              d={`M${cx - 40} 280 L${cx - 40} 180 A 40 40 0 0 1 ${cx + 40} 180 L${cx + 40} 280 Z`}
              fill={palette.b}
              opacity="0.9"
            />
          ))}
          {/* hanging string lights */}
          <path d="M0 90 Q200 130 400 90" fill="none" stroke={c} strokeOpacity="0.4" />
          {Array.from({ length: 10 }).map((_, i) => {
            const x = 40 + i * 38;
            const y = 95 + Math.sin((i / 9) * Math.PI) * 30;
            return <circle key={i} cx={x} cy={y} r="3" fill={c} opacity="0.9" />;
          })}
        </svg>
      );
  }
}
