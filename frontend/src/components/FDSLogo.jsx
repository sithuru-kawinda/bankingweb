export default function FDSLogo({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg">
      {/* Orange outer swoosh — covers bottom, left, top (270° arc CW) */}
      <path
        d="M 83 83 A 40 40 0 1 1 83 27"
        stroke="#f97316"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      {/* Navy inner swoosh — covers top, right, bottom (270° arc CW) */}
      <path
        d="M 31 31 A 34 34 0 1 1 31 79"
        stroke="#1e3a8a"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      {/* White center disk */}
      <circle cx="55" cy="55" r="23" fill="white" opacity="0.96" />
      {/* FDS text */}
      <text
        x="55" y="62"
        textAnchor="middle"
        fill="#1e3a8a"
        fontSize="18"
        fontWeight="900"
        fontFamily="Roboto Slab, Arial, sans-serif"
      >FDS</text>
      {/* ® mark */}
      <text
        x="86" y="89"
        fill="#f97316"
        fontSize="8"
        fontWeight="400"
        fontFamily="Arial, sans-serif"
      >&#174;</text>
    </svg>
  )
}
