export function ContactHeroSceneBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 380"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Distinct Deep Emerald-Teal-Slate Communication Canvas */}
          <linearGradient id="contactSkyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#042F2E" />
            <stop offset="50%" stopColor="#064E3B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <radialGradient id="contactGoldAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="contactEmeraldAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.35" />
            <stop offset="65%" stopColor="#059669" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Backdrop */}
        <rect width="1440" height="380" fill="url(#contactSkyGrad)" />

        {/* Soft Ambient Halos */}
        <circle cx="1210" cy="120" r="220" fill="url(#contactEmeraldAura)" />
        <circle cx="240" cy="80" r="190" fill="url(#contactGoldAura)" />

        {/* Curved Dotted Communication Network Arcs */}
        <g fill="none" stroke="#34D399" strokeWidth="1.4" opacity="0.16" strokeDasharray="6 8">
          <path d="M-40 280 Q320 120 720 210 T1480 120" />
          <path d="M-40 340 Q420 220 880 290 T1480 230" />
        </g>

        {/* 1. RIGHT FLANK: ANIMATED CAMPUS LOCATION PIN WITH RADAR PULSE */}
        <g transform="translate(1165, 86)" opacity="0.48">
          {/* Pulsing Radar Rings at Pin Ground */}
          <ellipse
            cx="52"
            cy="120"
            rx="38"
            ry="11"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="2.2"
            className="animate-signal-ping [transform-box:fill-box] origin-center"
          />
          <ellipse
            cx="52"
            cy="120"
            rx="24"
            ry="7"
            fill="none"
            stroke="#34D399"
            strokeWidth="2"
            className="animate-signal-ping [transform-box:fill-box] origin-center [animation-delay:1s]"
          />
          <ellipse cx="52" cy="120" rx="14" ry="4" fill="#10B981" opacity="0.45" />

          {/* Floating Map Pin */}
          <g className="animate-trophy-float [transform-box:fill-box] origin-center">
            <path
              d="M52 12 C28 12, 12 30, 12 52 C12 82, 52 114, 52 114 C52 114, 92 82, 92 52 C92 30, 76 12, 52 12 Z"
              fill="#10B981"
              stroke="#A7F3D0"
              strokeWidth="2.2"
            />
            <circle cx="52" cy="52" r="17" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
            <circle cx="52" cy="52" r="6" fill="#065F46" />
          </g>
        </g>

        {/* 2. FLOATING MESSAGE ENVELOPE (Right-Center) */}
        <g transform="translate(970, 54)" opacity="0.34">
          <g className="animate-sheet-float [transform-box:fill-box] origin-center">
            <rect
              x="0"
              y="0"
              width="108"
              height="74"
              rx="14"
              fill="#ECFDF5"
              stroke="#6EE7B7"
              strokeWidth="2"
            />
            <path
              d="M6 10 L54 44 L102 10"
              fill="none"
              stroke="#047857"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="94" cy="12" r="10" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="2" />
            <path
              d="M90 12 L93 15 L99 9"
              fill="none"
              stroke="#064E3B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* 3. FLOATING CHAT BUBBLE & HELPLINE WAVES (Left Flank) */}
        <g transform="translate(64, 54)" opacity="0.26">
          <g className="animate-book-bob [transform-box:fill-box] origin-center">
            <rect
              x="0"
              y="0"
              width="104"
              height="68"
              rx="18"
              fill="#FFFBEB"
              stroke="#FCD34D"
              strokeWidth="2"
            />
            <polygon points="18,66 36,66 16,84" fill="#FFFBEB" />
            <rect x="18" y="20" width="68" height="7" rx="3.5" fill="#065F46" opacity="0.7" />
            <rect x="18" y="36" width="48" height="7" rx="3.5" fill="#D97706" opacity="0.75" />
          </g>
        </g>

        {/* 4. PULSING CONNECTION NODES */}
        <g transform="translate(865, 160)">
          <circle
            cx="0"
            cy="0"
            r="9"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.8"
            className="animate-signal-ping [transform-box:fill-box] origin-center"
          />
          <circle cx="0" cy="0" r="3.5" fill="#FBBF24" opacity="0.8" />
        </g>
        <g transform="translate(1320, 235)">
          <circle
            cx="0"
            cy="0"
            r="10"
            fill="none"
            stroke="#34D399"
            strokeWidth="1.8"
            className="animate-signal-ping [transform-box:fill-box] origin-center [animation-delay:1.1s]"
          />
          <circle cx="0" cy="0" r="3.5" fill="#34D399" opacity="0.8" />
        </g>
        <g transform="translate(260, 225)">
          <circle
            cx="0"
            cy="0"
            r="8"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="1.6"
            className="animate-signal-ping [transform-box:fill-box] origin-center [animation-delay:0.5s]"
          />
          <circle cx="0" cy="0" r="3" fill="#6EE7B7" opacity="0.7" />
        </g>
      </svg>
    </div>
  );
}
