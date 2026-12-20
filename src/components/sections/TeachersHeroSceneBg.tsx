export function TeachersHeroSceneBg() {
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
          {/* Distinct Deep Emerald-Teal Academic Faculty Canvas */}
          <linearGradient id="teachersHeroSkyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#022C22" />
            <stop offset="52%" stopColor="#065F46" />
            <stop offset="100%" stopColor="#0C4A6E" />
          </linearGradient>

          <radialGradient id="teachersAmberAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="teachersMintAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.30" />
            <stop offset="70%" stopColor="#10B981" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. GRADIENT CANVAS */}
        <rect width="1440" height="380" fill="url(#teachersHeroSkyGrad)" />

        {/* Ambient Halos */}
        <circle cx="1185" cy="110" r="215" fill="url(#teachersAmberAura)" />
        <circle cx="240" cy="270" r="230" fill="url(#teachersMintAura)" />

        {/* Subtle Academic Notebook Grid */}
        <g stroke="#6EE7B7" strokeWidth="1" opacity="0.075">
          <line x1="0" y1="76" x2="1440" y2="76" />
          <line x1="0" y1="152" x2="1440" y2="152" />
          <line x1="0" y1="228" x2="1440" y2="228" />
          <line x1="0" y1="304" x2="1440" y2="304" />
          <line x1="240" y1="0" x2="240" y2="380" />
          <line x1="480" y1="0" x2="480" y2="380" />
          <line x1="720" y1="0" x2="720" y2="380" />
          <line x1="960" y1="0" x2="960" y2="380" />
          <line x1="1200" y1="0" x2="1200" y2="380" />
        </g>

        {/* Subtle Connecting Arcs (Representing Faculty Collaboration & Live Sync) */}
        <g
          fill="none"
          stroke="#A7F3D0"
          strokeWidth="1.4"
          opacity="0.16"
          strokeDasharray="6 8"
        >
          <path d="M-30 290 Q360 130 760 220 T1480 110" />
          <path d="M-30 140 Q420 260 920 140 T1480 250" />
        </g>

        {/* 2. RIGHT SCENE: FLOATING GRADUATION CAP WITH SWINGING TASSEL */}
        <g transform="translate(1150, 48)" opacity="0.44">
          <g className="animate-cap-float [transform-box:fill-box] origin-center">
            {/* Cap Diamond Top */}
            <polygon
              points="78,10 156,42 78,74 0,42"
              fill="#10B981"
              stroke="#A7F3D0"
              strokeWidth="2.2"
            />
            {/* Cap Base Band */}
            <path
              d="M34 57 L34 86 Q78 106 122 86 L122 57 Q78 76 34 57 Z"
              fill="#047857"
              stroke="#6EE7B7"
              strokeWidth="1.8"
            />
            {/* Golden Tassel */}
            <g className="animate-tassel-swing [transform-box:fill-box] origin-top">
              <circle cx="78" cy="42" r="5" fill="#FEF3C7" />
              <path
                d="M78 42 L134 52 L134 90"
                fill="none"
                stroke="#FBBF24"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polygon points="127,90 141,90 145,112 123,112" fill="#F59E0B" />
            </g>
          </g>
        </g>

        {/* 3. RIGHT-CENTER: FLOATING CLASSROOM / FACULTY ID BADGE */}
        <g transform="translate(965, 62)" opacity="0.30">
          <g className="animate-sheet-float [transform-box:fill-box] origin-center">
            <rect
              x="0"
              y="10"
              width="98"
              height="112"
              rx="14"
              fill="#ECFDF5"
              stroke="#6EE7B7"
              strokeWidth="1.8"
            />
            {/* Lanyard Clip */}
            <rect x="37" y="0" width="24" height="16" rx="5" fill="#F59E0B" />
            {/* Avatar Circle */}
            <circle cx="49" cy="48" r="17" fill="#065F46" />
            <circle cx="49" cy="44" r="6" fill="#A7F3D0" />
            <path d="M36 59 Q49 50 62 59" fill="#A7F3D0" />
            {/* Name & Role Bars */}
            <rect x="20" y="76" width="58" height="7" rx="3.5" fill="#065F46" />
            <rect
              x="28"
              y="90"
              width="42"
              height="5.5"
              rx="2.75"
              fill="#059669"
              opacity="0.65"
            />
            <rect
              x="33"
              y="102"
              width="32"
              height="6"
              rx="3"
              fill="#F59E0B"
              opacity="0.9"
            />
          </g>
        </g>

        {/* 4. LEFT FLANK: FLOATING OPEN ACADEMIC BOOK */}
        <g transform="translate(58, 54)" opacity="0.28">
          <g className="animate-book-bob [transform-box:fill-box] origin-center">
            {/* Left Page */}
            <path
              d="M58 18 Q30 6 0 18 L0 86 Q30 74 58 86 Z"
              fill="#ECFDF5"
              stroke="#6EE7B7"
              strokeWidth="2"
            />
            {/* Right Page */}
            <path
              d="M58 18 Q86 6 116 18 L116 86 Q86 74 58 86 Z"
              fill="#FFFBEB"
              stroke="#FCD34D"
              strokeWidth="2"
            />
            {/* Book Lines */}
            <line
              x1="12"
              y1="34"
              x2="46"
              y2="30"
              stroke="#059669"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.55"
            />
            <line
              x1="12"
              y1="48"
              x2="46"
              y2="44"
              stroke="#059669"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.4"
            />
            <line
              x1="12"
              y1="62"
              x2="38"
              y2="59"
              stroke="#059669"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.4"
            />
            <line
              x1="70"
              y1="30"
              x2="104"
              y2="34"
              stroke="#D97706"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="70"
              y1="44"
              x2="104"
              y2="48"
              stroke="#D97706"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.45"
            />
            <line
              x1="70"
              y1="58"
              x2="94"
              y2="61"
              stroke="#D97706"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
        </g>

        {/* 5. FAR-RIGHT: SUBTLE AWARD STAR & MEDAL */}
        <g transform="translate(1312, 210)" opacity="0.30">
          <g className="animate-trophy-float [transform-box:fill-box] origin-center [animation-delay:1.2s]">
            <polygon points="28,44 18,86 32,76 42,88 46,44" fill="#F59E0B" />
            <circle
              cx="36"
              cy="32"
              r="24"
              fill="#FBBF24"
              stroke="#FEF3C7"
              strokeWidth="2.4"
            />
            <polygon
              points="36,16 40,26 51,26 42,33 45,43 36,37 27,43 30,33 21,26 32,26"
              fill="#065F46"
            />
          </g>
        </g>

        {/* 6. TWINKLING ACADEMIC STARS */}
        <g transform="translate(902, 46)" className="animate-star-twinkle [transform-box:fill-box] origin-center">
          <path d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5 Z" fill="#FDE047" />
        </g>
        <g transform="translate(1278, 52)" className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:1.1s]">
          <path d="M0 -7 L2 -2 L7 0 L2 2 L0 7 L-2 2 L-7 0 L-2 -2 Z" fill="#A7F3D0" />
        </g>
        <g transform="translate(198, 220)" className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:0.6s]">
          <path d="M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z" fill="#FCD34D" opacity="0.85" />
        </g>

        {/* 7. PULSING DIRECTORY SYNC NODES */}
        <g transform="translate(868, 170)">
          <circle
            cx="0"
            cy="0"
            r="9"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.8"
            className="animate-signal-ping [transform-box:fill-box] origin-center"
          />
          <circle cx="0" cy="0" r="3.5" fill="#FBBF24" opacity="0.78" />
        </g>
        <g transform="translate(1118, 244)">
          <circle
            cx="0"
            cy="0"
            r="10"
            fill="none"
            stroke="#34D399"
            strokeWidth="1.8"
            className="animate-signal-ping [transform-box:fill-box] origin-center [animation-delay:1.3s]"
          />
          <circle cx="0" cy="0" r="3.5" fill="#34D399" opacity="0.78" />
        </g>
      </svg>
    </div>
  );
}
