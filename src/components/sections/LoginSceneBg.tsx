export function LoginSceneBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Soft Luminous Academic Portal Gradient */}
          <linearGradient id="loginBgGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ECFDF5" />
            <stop offset="48%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#FFFBEB" />
          </linearGradient>

          <radialGradient id="loginEmeraldHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#059669" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="loginAmberHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="loginShieldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>
        </defs>

        {/* Base Luminous Backdrop */}
        <rect width="1440" height="680" fill="url(#loginBgGrad)" />

        {/* Soft Glowing Orbs */}
        <circle cx="190" cy="180" r="210" fill="url(#loginEmeraldHalo)" />
        <circle cx="1260" cy="480" r="230" fill="url(#loginAmberHalo)" />
        <circle cx="1240" cy="140" r="165" fill="url(#loginEmeraldHalo)" opacity="0.7" />

        {/* Subtle Architectural Security Grid */}
        <g stroke="#065F46" strokeWidth="1" opacity="0.06">
          <line x1="0" y1="120" x2="1440" y2="120" />
          <line x1="0" y1="240" x2="1440" y2="240" />
          <line x1="0" y1="360" x2="1440" y2="360" />
          <line x1="0" y1="480" x2="1440" y2="480" />
          <line x1="0" y1="600" x2="1440" y2="600" />
          <line x1="240" y1="0" x2="240" y2="680" />
          <line x1="480" y1="0" x2="480" y2="680" />
          <line x1="720" y1="0" x2="720" y2="680" />
          <line x1="960" y1="0" x2="960" y2="680" />
          <line x1="1200" y1="0" x2="1200" y2="680" />
        </g>

        {/* 1. LEFT FLANK: FLOATING SECURITY SHIELD & PADLOCK */}
        <g transform="translate(88, 125)">
          {/* Radar Security Pulse */}
          <circle
            cx="68"
            cy="72"
            r="52"
            fill="none"
            stroke="#10B981"
            strokeWidth="2"
            className="animate-signal-ping [transform-box:fill-box] origin-center"
          />
          <g className="animate-trophy-float [transform-box:fill-box] origin-center">
            <path
              d="M68 12 L116 32 V68 C116 100 94 124 68 136 C42 124 20 100 20 68 V32 Z"
              fill="url(#loginShieldGrad)"
              stroke="#6EE7B7"
              strokeWidth="2"
            />
            <path
              d="M68 22 L106 38 V67 C106 93 88 113 68 124 C48 113 30 93 30 67 V38 Z"
              fill="#047857"
              opacity="0.45"
            />
            {/* Golden Padlock Inside Shield */}
            <path
              d="M55 66 V55 C55 47 61 42 68 42 C75 42 81 47 81 55 V66"
              fill="none"
              stroke="#FCD34D"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect
              x="48"
              y="64"
              width="40"
              height="32"
              rx="8"
              fill="#F59E0B"
              stroke="#FEF3C7"
              strokeWidth="1.5"
            />
            <circle cx="68" cy="78" r="4" fill="#064E3B" />
            <rect x="66.5" y="80" width="3" height="7" rx="1.5" fill="#064E3B" />
          </g>
        </g>

        {/* 2. LEFT LOWER: FLOATING STUDENT ID CARD */}
        <g transform="translate(64, 415)">
          <g className="animate-sheet-float [transform-box:fill-box] origin-center">
            <rect
              x="0"
              y="0"
              width="178"
              height="112"
              rx="18"
              fill="#FFFFFF"
              fillOpacity="0.9"
              stroke="#A7F3D0"
              strokeWidth="1.8"
            />
            <rect x="0" y="0" width="178" height="24" rx="16" fill="#065F46" />
            <circle cx="18" cy="12" r="4" fill="#FBBF24" />
            <rect x="28" y="9" width="72" height="6" rx="3" fill="#A7F3D0" opacity="0.85" />
            {/* Student Avatar Box */}
            <rect x="16" y="38" width="44" height="52" rx="10" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1.2" />
            <circle cx="38" cy="56" r="10" fill="#059669" opacity="0.7" />
            <path d="M24 84 C26 72 50 72 52 84" fill="#047857" opacity="0.75" />
            {/* ID Lines */}
            <rect x="72" y="42" width="84" height="8" rx="4" fill="#0F172A" opacity="0.75" />
            <rect x="72" y="58" width="64" height="6" rx="3" fill="#64748B" opacity="0.55" />
            <rect x="72" y="72" width="52" height="14" rx="7" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
            <text
              x="98"
              y="81.5"
              textAnchor="middle"
              fill="#92400E"
              fontSize="7.5"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              STUDENT ID
            </text>
          </g>
        </g>

        {/* 3. RIGHT UPPER: FLOATING GOLDEN ACCESS KEY & VERIFICATION RINGS */}
        <g transform="translate(1205, 118)">
          <g className="animate-book-bob [transform-box:fill-box] origin-center">
            <circle
              cx="74"
              cy="68"
              r="54"
              fill="#FFFFFF"
              fillOpacity="0.82"
              stroke="#FCD34D"
              strokeWidth="2"
            />
            {/* Key Ring + Blade */}
            <g transform="translate(36, 46) rotate(-18 38 22)">
              <circle
                cx="22"
                cy="22"
                r="14"
                fill="none"
                stroke="#D97706"
                strokeWidth="6"
              />
              <circle cx="22" cy="22" r="4" fill="#FBBF24" />
              <line
                x1="36"
                y1="22"
                x2="78"
                y2="22"
                stroke="#065F46"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1="60"
                y1="22"
                x2="60"
                y2="34"
                stroke="#065F46"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <line
                x1="72"
                y1="22"
                x2="72"
                y2="32"
                stroke="#065F46"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </g>
          </g>
        </g>

        {/* 4. RIGHT LOWER: FLOATING GRADUATION CAP & DIGITAL VERIFIED CHECK */}
        <g transform="translate(1195, 420)">
          <g className="animate-cap-float [transform-box:fill-box] origin-center">
            <rect
              x="0"
              y="0"
              width="174"
              height="108"
              rx="18"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#6EE7B7"
              strokeWidth="1.6"
            />
            <circle cx="42" cy="54" r="24" fill="#D1FAE5" />
            <path
              d="M32 54 L39 61 L53 46"
              fill="none"
              stroke="#047857"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="78" y="34" width="76" height="9" rx="4.5" fill="#065F46" opacity="0.85" />
            <rect x="78" y="51" width="58" height="7" rx="3.5" fill="#94A3B8" opacity="0.6" />
            <rect x="78" y="66" width="66" height="7" rx="3.5" fill="#F59E0B" opacity="0.7" />
          </g>
        </g>

        {/* 5. SPARKLING ACADEMIC STARS */}
        <g className="animate-star-twinkle [transform-box:fill-box] origin-center">
          <path
            d="M275 110 L279 120 L289 124 L279 128 L275 138 L271 128 L261 124 L271 120 Z"
            fill="#F59E0B"
          />
        </g>
        <g className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:1.1s]">
          <path
            d="M1155 245 L1159 254 L1168 258 L1159 262 L1155 271 L1151 262 L1142 258 L1151 254 Z"
            fill="#10B981"
          />
        </g>
        <g className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:0.7s]">
          <path
            d="M265 565 L268 573 L276 576 L268 579 L265 587 L262 579 L254 576 L262 573 Z"
            fill="#059669"
          />
        </g>
      </svg>
    </div>
  );
}
