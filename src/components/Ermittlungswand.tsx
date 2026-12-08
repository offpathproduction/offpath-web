/** Stilisierte Ermittlungswand: Akten, Fotos, Nadeln und rote Fäden, die sich beim Einblenden ziehen. */
export default function Ermittlungswand() {
  return (
    <svg viewBox="0 0 600 380" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ermittlungswand mit Fotos, Notizen und roten Fäden">
      <rect width="600" height="380" fill="#1E1B18" />
      <rect width="600" height="380" fill="url(#korn)" opacity="0.5" />
      <defs>
        <pattern id="korn" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#1E1B18" />
          <circle cx="1" cy="1" r="0.6" fill="#2A2622" />
          <circle cx="4" cy="4" r="0.6" fill="#25211D" />
        </pattern>
      </defs>

      {/* Fäden: werden beim Einblenden gezogen */}
      <g className="faden" fill="none" stroke="#C8102E" strokeWidth="2.2" strokeLinecap="round">
        <path d="M128 92 L300 70" />
        <path d="M300 70 L470 118" />
        <path d="M128 92 L210 262" />
        <path d="M210 262 L470 118" />
        <path d="M470 118 L420 286" />
      </g>

      {/* Polaroid 1 */}
      <g transform="rotate(-6 128 120)">
        <rect x="78" y="82" width="100" height="116" fill="#F3EEE3" />
        <rect x="86" y="90" width="84" height="78" fill="#3A3530" />
        <circle cx="128" cy="118" r="14" fill="#4D4741" />
        <rect x="108" y="134" width="40" height="34" rx="18" fill="#4D4741" />
        <rect x="90" y="176" width="56" height="5" fill="#8A837A" />
      </g>
      {/* Notizzettel */}
      <g transform="rotate(4 300 90)">
        <rect x="252" y="62" width="100" height="70" fill="#E9DFC8" />
        <rect x="264" y="80" width="70" height="4" fill="#8A837A" />
        <rect x="264" y="92" width="54" height="4" fill="#8A837A" />
        <rect x="264" y="104" width="62" height="4" fill="#8A837A" />
      </g>
      {/* Polaroid 2 */}
      <g transform="rotate(7 470 140)">
        <rect x="420" y="98" width="100" height="116" fill="#F3EEE3" />
        <rect x="428" y="106" width="84" height="78" fill="#3A3530" />
        <path d="M440 176 L462 140 L478 160 L490 146 L506 176 Z" fill="#4D4741" />
        <rect x="432" y="192" width="48" height="5" fill="#8A837A" />
      </g>
      {/* Akte */}
      <g transform="rotate(-3 210 280)">
        <rect x="150" y="236" width="128" height="92" fill="#C9B48A" />
        <rect x="150" y="228" width="50" height="14" fill="#C9B48A" />
        <rect x="166" y="258" width="78" height="5" fill="#7A6A4C" />
        <rect x="166" y="270" width="60" height="5" fill="#7A6A4C" />
        <rect x="200" y="294" width="62" height="20" fill="none" stroke="#C8102E" strokeWidth="2.5" transform="rotate(-8 231 304)" />
      </g>
      {/* Fragezeichen-Zettel */}
      <g transform="rotate(-5 420 310)">
        <rect x="384" y="276" width="76" height="70" fill="#E9DFC8" />
        <text x="422" y="326" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="40" fill="#C8102E">?</text>
      </g>

      {/* Nadeln */}
      {[[128, 92], [300, 70], [470, 118], [210, 262], [420, 286]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x + 1.5} cy={y + 2} r="6" fill="#000" opacity="0.35" />
          <circle cx={x} cy={y} r="6" fill="#C8102E" />
          <circle cx={x - 2} cy={y - 2} r="1.8" fill="#F08A98" />
        </g>
      ))}
    </svg>
  )
}
