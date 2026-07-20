export function StrawHatIcon({ size = 32 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Straw hat"
    >
      <ellipse cx="32" cy="44" rx="30" ry="8" fill="#e8c565" />
      <ellipse cx="32" cy="44" rx="30" ry="8" fill="none" stroke="#c9a03f" strokeWidth="2" />
      <path d="M14 44 C14 26 20 14 32 14 C44 14 50 26 50 44 Z" fill="#f0d27e" stroke="#c9a03f" strokeWidth="2" />
      <rect x="14" y="38" width="36" height="7" fill="#b3401e" />
    </svg>
  )
}

export function ShipIcon({ width = 220, height = 120 }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 220 120"
      role="img"
      aria-label="Pirate ship"
    >
      <path d="M20 90 Q110 110 200 90 L185 105 Q110 118 35 105 Z" fill="#7c2a13" />
      <rect x="105" y="20" width="4" height="60" fill="#4a3018" />
      <path d="M109 24 L150 55 L109 60 Z" fill="#f4e9d8" stroke="#c9a76a" strokeWidth="1" />
      <path d="M109 60 L80 82 L109 86 Z" fill="#f4e9d8" stroke="#c9a76a" strokeWidth="1" />
      <circle cx="109" cy="16" r="7" fill="#1c1408" />
      <path d="M25 88 Q110 105 195 88 L200 92 Q110 112 20 92 Z" fill="#5c1f0e" />
      <path d="M0 100 Q55 90 110 100 T220 100" fill="none" stroke="#8fb3c9" strokeWidth="3" opacity="0.6" />
      <path d="M0 108 Q55 98 110 108 T220 108" fill="none" stroke="#8fb3c9" strokeWidth="3" opacity="0.4" />
    </svg>
  )
}

export function JollyRogerIcon({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label="Jolly Roger flag"
    >
      <circle cx="32" cy="26" r="16" fill="#f4e9d8" stroke="#1c1408" strokeWidth="2" />
      <circle cx="25" cy="23" r="3" fill="#1c1408" />
      <circle cx="39" cy="23" r="3" fill="#1c1408" />
      <path d="M22 34 Q32 42 42 34" fill="none" stroke="#1c1408" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M14 44 L20 38 L26 44 L32 38 L38 44 L44 38 L50 44" fill="none" stroke="#1c1408" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
