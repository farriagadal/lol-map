import React from 'react'

// Stylized Summoner's Rift map (1000x1000 viewBox).
// Blue side bottom-left, red side top-right.
// Includes: bases, lanes, river, jungle camps (buffs, scuttle, gromp/wolves/raptors/krugs).
export default function SummonersRiftMap() {
  const blue = '#3b82f6'
  const red = '#ef4444'
  const laneColor = '#c9b48a'
  const laneStroke = '#8b7345'
  const grass = '#1c3a2e'
  const grassDark = '#152d22'
  const river = '#2563a8'
  const wallStroke = '#0a1a14'

  return (
    <svg
      className="map-base"
      viewBox="0 0 1000 1000"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={grass} />
          <stop offset="100%" stopColor={grassDark} />
        </linearGradient>
        <linearGradient id="riverGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1d4f86" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <pattern id="grassTex" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="url(#bgGrad)" />
          <circle cx="4" cy="6" r="1" fill="#244a39" />
          <circle cx="14" cy="12" r="1" fill="#244a39" />
        </pattern>
      </defs>

      {/* Background jungle */}
      <rect x="0" y="0" width="1000" height="1000" fill="url(#grassTex)" />

      {/* River (diagonal band from top-left to bottom-right) */}
      <polygon
        points="0,360 360,0 1000,640 640,1000"
        fill="url(#riverGrad)"
        opacity="0.85"
      />
      {/* River banks */}
      <polyline points="0,360 360,0" stroke="#0d2a4a" strokeWidth="3" fill="none" />
      <polyline points="640,1000 1000,640" stroke="#0d2a4a" strokeWidth="3" fill="none" />

      {/* Top lane (along top + left edge) */}
      <path
        d="M 90 910 L 90 200 Q 90 90 200 90 L 800 90"
        stroke={laneColor}
        strokeWidth="46"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 90 910 L 90 200 Q 90 90 200 90 L 800 90"
        stroke={laneStroke}
        strokeWidth="48"
        fill="none"
        strokeLinecap="round"
        opacity="0.25"
      />

      {/* Bot lane (along bottom + right edge) */}
      <path
        d="M 200 910 L 800 910 Q 910 910 910 800 L 910 100"
        stroke={laneColor}
        strokeWidth="46"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 200 910 L 800 910 Q 910 910 910 800 L 910 100"
        stroke={laneStroke}
        strokeWidth="48"
        fill="none"
        strokeLinecap="round"
        opacity="0.25"
      />

      {/* Mid lane (diagonal blue->red base) */}
      <path
        d="M 170 830 L 830 170"
        stroke={laneColor}
        strokeWidth="44"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 170 830 L 830 170"
        stroke={laneStroke}
        strokeWidth="46"
        fill="none"
        strokeLinecap="round"
        opacity="0.25"
      />

      {/* Bases */}
      <g>
        {/* Blue base (bottom-left) */}
        <circle cx="120" cy="880" r="80" fill="#0e2a55" stroke={blue} strokeWidth="4" />
        <circle cx="120" cy="880" r="14" fill={blue} />
        <text x="120" y="990" textAnchor="middle" fontSize="18" fill={blue} fontWeight="700">
          BLUE
        </text>

        {/* Red base (top-right) */}
        <circle cx="880" cy="120" r="80" fill="#3a0f12" stroke={red} strokeWidth="4" />
        <circle cx="880" cy="120" r="14" fill={red} />
        <text x="880" y="35" textAnchor="middle" fontSize="18" fill={red} fontWeight="700">
          RED
        </text>
      </g>

      {/* Turrets along lanes (simple ticks) */}
      <g fill="#d8c48f" stroke={wallStroke} strokeWidth="1.5">
        {/* Top lane turrets */}
        <circle cx="90" cy="700" r="9" />
        <circle cx="90" cy="500" r="9" />
        <circle cx="90" cy="300" r="9" />
        <circle cx="300" cy="90" r="9" />
        <circle cx="500" cy="90" r="9" />
        <circle cx="700" cy="90" r="9" />
        {/* Bot lane turrets */}
        <circle cx="300" cy="910" r="9" />
        <circle cx="500" cy="910" r="9" />
        <circle cx="700" cy="910" r="9" />
        <circle cx="910" cy="700" r="9" />
        <circle cx="910" cy="500" r="9" />
        <circle cx="910" cy="300" r="9" />
        {/* Mid lane turrets */}
        <circle cx="320" cy="680" r="9" />
        <circle cx="500" cy="500" r="9" />
        <circle cx="680" cy="320" r="9" />
      </g>

      {/* Jungle camps */}
      {/* Blue side jungle */}
      <Camp x="270" y="640" label="Gromp" color="#7fb069" />
      <Camp x="350" y="560" label="Blue" color="#3b82f6" big />
      <Camp x="430" y="640" label="Wolves" color="#a0a4b8" />
      <Camp x="290" y="780" label="Chickens" color="#d39c4a" />
      <Camp x="430" y="780" label="Red" color="#ef4444" big />
      <Camp x="540" y="850" label="Krugs" color="#8d6e63" />

      {/* Red side jungle (mirrored) */}
      <Camp x="730" y="360" label="Gromp" color="#7fb069" />
      <Camp x="650" y="440" label="Blue" color="#3b82f6" big />
      <Camp x="570" y="360" label="Wolves" color="#a0a4b8" />
      <Camp x="710" y="220" label="Chickens" color="#d39c4a" />
      <Camp x="570" y="220" label="Red" color="#ef4444" big />
      <Camp x="460" y="150" label="Krugs" color="#8d6e63" />

      {/* Epic monsters */}
      <Camp x="700" y="700" label="Drake" color="#e76f51" big />
      <Camp x="300" y="300" label="Baron" color="#9b5de5" big />
      {/* Scuttles */}
      <Camp x="430" y="430" label="Scuttle" color="#5fb7e8" />
      <Camp x="570" y="570" label="Scuttle" color="#5fb7e8" />
    </svg>
  )
}

function Camp({ x, y, label, color, big = false }) {
  const r = big ? 18 : 13
  return (
    <g>
      <circle
        cx={x}
        cy={y}
        r={r}
        fill={color}
        stroke="#0a1a14"
        strokeWidth="2"
        opacity="0.95"
      />
      <text
        x={x}
        y={y + r + 14}
        textAnchor="middle"
        fontSize="11"
        fill="#e6e6e6"
        stroke="#0a1220"
        strokeWidth="3"
        paintOrder="stroke"
        fontWeight="600"
      >
        {label}
      </text>
    </g>
  )
}
