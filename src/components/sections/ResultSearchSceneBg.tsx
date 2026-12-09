export function ResultSearchSceneBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Luminous Academic Dawn Sky Backdrop */}
          <linearGradient id="resultSkyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFBEB" />
            <stop offset="45%" stopColor="#F0FDF4" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>

          {/* Soft Golden Halo */}
          <radialGradient id="resultGoldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          {/* Soft Emerald Halo */}
          <radialGradient id="resultEmeraldGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.32" />
            <stop offset="70%" stopColor="#059669" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0" />
          </radialGradient>

          {/* Ribbon Wave Gradients */}
          <linearGradient id="meritWaveBack" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FEF3C7" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="meritWaveFront" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#34D399" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#FCD34D" stopOpacity="0.45" />
          </linearGradient>

          {/* Gold Medal / Trophy Gradient */}
          <linearGradient id="trophyGoldGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="55%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        {/* 1. LUMINOUS GRADIENT BACKDROP */}
        <rect width="1440" height="460" fill="url(#resultSkyGrad)" />

        {/* Ambient Soft Light Halos */}
        <circle cx="150" cy="120" r="170" fill="url(#resultGoldGlow)" />
        <circle cx="1290" cy="140" r="185" fill="url(#resultEmeraldGlow)" />
        <circle cx="720" cy="40" r="150" fill="url(#resultGoldGlow)" opacity="0.65" />

        {/* Subtle Academic Dot Grid Pattern */}
        <g fill="#059669" opacity="0.11">
          <circle cx="70" cy="52" r="2.2" />
          <circle cx="110" cy="52" r="2.2" />
          <circle cx="150" cy="52" r="2.2" />
          <circle cx="70" cy="88" r="2.2" />
          <circle cx="110" cy="88" r="2.2" />
          <circle cx="150" cy="88" r="2.2" />
          <circle cx="1290" cy="60" r="2.2" />
          <circle cx="1330" cy="60" r="2.2" />
          <circle cx="1370" cy="60" r="2.2" />
          <circle cx="1290" cy="96" r="2.2" />
          <circle cx="1330" cy="96" r="2.2" />
          <circle cx="1370" cy="96" r="2.2" />
        </g>

        {/* 2. LOWER ACADEMIC HORIZON WAVES */}
        <path
          d="M0 390 Q240 330 490 375 T990 360 T1440 385 L1440 460 L0 460 Z"
          fill="url(#meritWaveBack)"
        />
        <path
          d="M0 420 Q300 372 620 408 T1180 392 T1440 416 L1440 460 L0 460 Z"
          fill="url(#meritWaveFront)"
        />

        {/* Subtle Rising Academic Performance Arc across Background */}
        <path
          d="M-20 355 C210 340, 340 245, 580 265 C840 288, 1080 185, 1460 155"
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
          strokeDasharray="7 8"
          opacity="0.28"
        />

        {/* 3. LEFT FLANK: FLOATING GRADUATION CAP WITH SWINGING TASSEL */}
        <g transform="translate(86, 78)">
          <g className="animate-cap-float [transform-box:fill-box] origin-center">
            {/* Soft Drop Shadow */}
            <ellipse cx="64" cy="96" rx="44" ry="8" fill="#065F46" opacity="0.12" />
            {/* Cap Base Dome */}
            <path
              d="M32 45 L32 68 Q64 82 96 68 L96 45 Z"
              fill="#065F46"
              stroke="#047857"
              strokeWidth="1.5"
            />
            {/* Cap Diamond Board */}
            <polygon
              points="64,16 124,42 64,66 4,42"
              fill="#064E3B"
              stroke="#10B981"
              strokeWidth="1.5"
            />
            <polygon points="64,22 114,42 64,60 14,42" fill="#047857" opacity="0.45" />
            {/* Center Gold Button */}
            <circle cx="64" cy="42" r="4" fill="#FBBF24" />
            {/* Swinging Golden Tassel */}
            <g transform="translate(110, 46)">
              <g className="animate-tassel-swing [transform-box:fill-box] origin-top">
                <path
                  d="M0 0 Q5 16 2 32"
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="2" cy="34" r="4.5" fill="#FBBF24" />
                <path
                  d="M-2 36 L2 48 L6 36 Z"
                  fill="#D97706"
                />
              </g>
            </g>
          </g>
        </g>

        {/* 4. LEFT LOWER FLANK: RISING MERIT BAR CHART & OPEN BOOK */}
        <g transform="translate(54, 245)">
          <rect
            x="0"
            y="0"
            width="162"
            height="122"
            rx="20"
            fill="#FFFFFF"
            fillOpacity="0.82"
            stroke="#A7F3D0"
            strokeWidth="1.5"
          />
          <text
            x="18"
            y="26"
            fill="#065F46"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            MERIT GROWTH
          </text>
          {/* Animated Rising Bars */}
          <rect
            x="22"
            y="74"
            width="18"
            height="32"
            rx="5"
            fill="#6EE7B7"
            className="animate-bar-rise [transform-box:fill-box] origin-bottom"
          />
          <rect
            x="48"
            y="58"
            width="18"
            height="48"
            rx="5"
            fill="#34D399"
            className="animate-bar-rise [transform-box:fill-box] origin-bottom [animation-delay:0.4s]"
          />
          <rect
            x="74"
            y="48"
            width="18"
            height="58"
            rx="5"
            fill="#059669"
            className="animate-bar-rise [transform-box:fill-box] origin-bottom [animation-delay:0.8s]"
          />
          <rect
            x="100"
            y="36"
            width="18"
            height="70"
            rx="5"
            fill="#F59E0B"
            className="animate-bar-rise [transform-box:fill-box] origin-bottom [animation-delay:1.2s]"
          />
          <rect
            x="126"
            y="28"
            width="18"
            height="78"
            rx="5"
            fill="#065F46"
            className="animate-bar-rise [transform-box:fill-box] origin-bottom [animation-delay:1.6s]"
          />
        </g>

        {/* 5. RIGHT UPPER FLANK: FLOATING GOLDEN ACADEMIC TROPHY & A+ RIBBON */}
        <g transform="translate(1235, 62)">
          <g className="animate-trophy-float [transform-box:fill-box] origin-center">
            <circle cx="62" cy="58" r="54" fill="url(#resultGoldGlow)" />
            {/* Trophy Handles */}
            <path
              d="M36 32 C18 32, 18 58, 38 62"
              fill="none"
              stroke="#D97706"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M88 32 C106 32, 106 58, 86 62"
              fill="none"
              stroke="#D97706"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Trophy Cup */}
            <path
              d="M35 24 L89 24 L84 62 Q62 84 40 62 Z"
              fill="url(#trophyGoldGrad)"
              stroke="#B45309"
              strokeWidth="1.5"
            />
            {/* Cup Shine */}
            <path
              d="M45 32 L51 32 L49 56 L44 54 Z"
              fill="#FEF9C3"
              opacity="0.7"
            />
            {/* Stem & Pedestal */}
            <rect x="57" y="74" width="10" height="16" fill="#D97706" />
            <rect x="40" y="90" width="44" height="10" rx="4" fill="#065F46" />
            <rect x="34" y="98" width="56" height="8" rx="4" fill="#064E3B" />
            {/* A+ Badge inside Cup */}
            <text
              x="62"
              y="55"
              textAnchor="middle"
              fill="#78350F"
              fontSize="16"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              A+
            </text>
          </g>
        </g>

        {/* 6. RIGHT LOWER FLANK: FLOATING MARKSHEET CERTIFICATE WITH GOLD SEAL */}
        <g transform="translate(1218, 240)">
          <g className="animate-book-bob [transform-box:fill-box] origin-center">
            <rect
              x="0"
              y="0"
              width="166"
              height="118"
              rx="18"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#FCD34D"
              strokeWidth="1.8"
            />
            {/* Top Emerald Header Strip */}
            <rect x="14" y="14" width="138" height="14" rx="5" fill="#065F46" opacity="0.88" />
            {/* Marksheet Lines */}
            <rect x="16" y="40" width="84" height="7" rx="3.5" fill="#CBD5E1" />
            <rect x="16" y="55" width="72" height="7" rx="3.5" fill="#E2E8F0" />
            <rect x="16" y="70" width="90" height="7" rx="3.5" fill="#CBD5E1" />
            <rect x="16" y="88" width="54" height="12" rx="6" fill="#D1FAE5" />
            <text
              x="43"
              y="97.5"
              textAnchor="middle"
              fill="#065F46"
              fontSize="9"
              fontWeight="800"
              fontFamily="sans-serif"
            >
              GPA 5.00
            </text>
            {/* Golden Merit Seal & Ribbon */}
            <polygon points="122,74 114,106 125,99 134,106 132,74" fill="#059669" />
            <circle cx="126" cy="68" r="15" fill="#FBBF24" stroke="#D97706" strokeWidth="2" />
            <circle cx="126" cy="68" r="10" fill="#FEF08A" />
            <path
              d="M122 68 L125 71 L131 64"
              fill="none"
              stroke="#065F46"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>

        {/* 7. TWINKLING MERIT SPARKLE STARS AROUND FLANKS */}
        <g className="animate-star-twinkle [transform-box:fill-box] origin-center">
          <path
            d="M235 88 L239 98 L249 102 L239 106 L235 116 L231 106 L221 102 L231 98 Z"
            fill="#F59E0B"
          />
        </g>
        <g className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:1.1s]">
          <path
            d="M1195 104 L1198 112 L1206 115 L1198 118 L1195 126 L1192 118 L1184 115 L1192 112 Z"
            fill="#10B981"
          />
        </g>
        <g className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:0.6s]">
          <path
            d="M210 385 L213 392 L220 395 L213 398 L210 405 L207 398 L200 395 L207 392 Z"
            fill="#059669"
          />
        </g>
        <g className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:1.8s]">
          <path
            d="M1180 368 L1184 377 L1193 381 L1184 385 L1180 394 L1176 385 L1167 381 L1176 377 Z"
            fill="#F59E0B"
          />
        </g>
      </svg>
    </div>
  );
}
