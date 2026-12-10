export function ResultSearchSceneBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* 1. Full-Bleed Soft Ambient Glow Halos */}
      <div className="absolute -top-16 -left-16 w-44 h-44 sm:w-72 sm:h-72 rounded-full bg-amber-brand-300/25 blur-3xl" />
      <div className="absolute -top-12 -right-16 w-48 h-48 sm:w-80 sm:h-80 rounded-full bg-emerald-brand-400/20 blur-3xl" />
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-64 h-36 sm:w-96 sm:h-48 rounded-full bg-amber-brand-200/30 blur-3xl" />

      {/* 2. Stretched Non-Clipping Subtle Rising Merit Curve */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-20 330 C220 315, 360 225, 610 245 C870 265, 1110 155, 1460 125"
          fill="none"
          stroke="#10B981"
          strokeWidth="2.2"
          strokeDasharray="7 8"
        />
      </svg>

      {/* 3. Full-Width Bottom Horizon Waves (Always Hugs Bottom Without Clipping) */}
      <svg
        className="absolute inset-x-0 bottom-0 w-full h-20 sm:h-28 lg:h-36"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="meritWaveBack" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.52" />
            <stop offset="50%" stopColor="#FEF3C7" stopOpacity="0.62" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.52" />
          </linearGradient>
          <linearGradient id="meritWaveFront" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.42" />
            <stop offset="50%" stopColor="#34D399" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FCD34D" stopOpacity="0.42" />
          </linearGradient>
        </defs>
        <path
          d="M0 90 Q240 30 490 75 T990 60 T1440 85 L1440 160 L0 160 Z"
          fill="url(#meritWaveBack)"
        />
        <path
          d="M0 120 Q300 72 620 108 T1180 92 T1440 116 L1440 160 L0 160 Z"
          fill="url(#meritWaveFront)"
        />
      </svg>

      {/* 4. Responsive Container-Aligned Floating Illustrations (Zero Clipping Across Mobile, Tablet, Laptop & 4K) */}
      <div className="relative max-w-[1400px] mx-auto w-full h-full">
        {/* Subtle Dot Accents Top-Left & Top-Right (Desktop) */}
        <svg
          className="hidden lg:block absolute top-5 left-36 w-24 h-12 opacity-15"
          viewBox="0 0 100 50"
          fill="#059669"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="10" cy="12" r="2.2" />
          <circle cx="45" cy="12" r="2.2" />
          <circle cx="80" cy="12" r="2.2" />
          <circle cx="10" cy="36" r="2.2" />
          <circle cx="45" cy="36" r="2.2" />
          <circle cx="80" cy="36" r="2.2" />
        </svg>
        <svg
          className="hidden lg:block absolute top-5 right-36 w-24 h-12 opacity-15"
          viewBox="0 0 100 50"
          fill="#059669"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="10" cy="12" r="2.2" />
          <circle cx="45" cy="12" r="2.2" />
          <circle cx="80" cy="12" r="2.2" />
          <circle cx="10" cy="36" r="2.2" />
          <circle cx="45" cy="36" r="2.2" />
          <circle cx="80" cy="36" r="2.2" />
        </svg>

        {/* TOP-LEFT: Floating Graduation Cap with Swinging Tassel */}
        <div className="absolute top-2 left-3 sm:top-3.5 sm:left-5 lg:top-6 lg:left-6 xl:left-8 w-16 sm:w-20 md:w-24 lg:w-28 xl:w-36">
          <svg
            viewBox="-8 0 144 120"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-cap-float [transform-box:fill-box] origin-center">
              <ellipse cx="64" cy="98" rx="44" ry="8" fill="#065F46" opacity="0.12" />
              <path
                d="M32 45 L32 68 Q64 82 96 68 L96 45 Z"
                fill="#065F46"
                stroke="#047857"
                strokeWidth="1.5"
              />
              <polygon
                points="64,16 124,42 64,66 4,42"
                fill="#064E3B"
                stroke="#10B981"
                strokeWidth="1.5"
              />
              <polygon
                points="64,22 114,42 64,60 14,42"
                fill="#047857"
                opacity="0.45"
              />
              <circle cx="64" cy="42" r="4" fill="#FBBF24" />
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
                  <path d="M-2 36 L2 48 L6 36 Z" fill="#D97706" />
                </g>
              </g>
            </g>
          </svg>
        </div>

        {/* BOTTOM-LEFT: Rising Merit Bar Chart Card */}
        <div className="absolute bottom-2 left-3 sm:bottom-3.5 sm:left-5 lg:bottom-6 lg:left-6 xl:left-8 w-20 sm:w-28 md:w-32 lg:w-36 xl:w-44">
          <svg
            viewBox="-6 -6 174 134"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="0"
              y="0"
              width="162"
              height="122"
              rx="20"
              fill="#FFFFFF"
              fillOpacity="0.88"
              stroke="#A7F3D0"
              strokeWidth="1.6"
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
          </svg>
        </div>

        {/* TOP-RIGHT: Floating Golden Academic Trophy & A+ Badge */}
        <div className="absolute top-2 right-3 sm:top-3.5 sm:right-5 lg:top-5 lg:right-6 xl:right-8 w-14 sm:w-20 md:w-24 lg:w-28 xl:w-36">
          <svg
            viewBox="0 -6 124 126"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <radialGradient id="resultTrophyHalo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.45" />
                <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="trophyGoldGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
            </defs>
            <g className="animate-trophy-float [transform-box:fill-box] origin-center">
              <circle cx="62" cy="58" r="54" fill="url(#resultTrophyHalo)" />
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
              <path
                d="M35 24 L89 24 L84 62 Q62 84 40 62 Z"
                fill="url(#trophyGoldGrad)"
                stroke="#B45309"
                strokeWidth="1.5"
              />
              <path
                d="M45 32 L51 32 L49 56 L44 54 Z"
                fill="#FEF9C3"
                opacity="0.7"
              />
              <rect x="57" y="74" width="10" height="16" fill="#D97706" />
              <rect x="40" y="90" width="44" height="10" rx="4" fill="#065F46" />
              <rect x="34" y="98" width="56" height="8" rx="4" fill="#064E3B" />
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
          </svg>
        </div>

        {/* BOTTOM-RIGHT: Floating GPA 5.00 Marksheet Certificate with Gold Seal */}
        <div className="absolute bottom-2 right-3 sm:bottom-3.5 sm:right-5 lg:bottom-6 lg:right-6 xl:right-8 w-20 sm:w-28 md:w-32 lg:w-36 xl:w-44">
          <svg
            viewBox="-6 -8 178 134"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-book-bob [transform-box:fill-box] origin-center">
              <rect
                x="0"
                y="0"
                width="166"
                height="118"
                rx="18"
                fill="#FFFFFF"
                fillOpacity="0.9"
                stroke="#FCD34D"
                strokeWidth="1.8"
              />
              <rect
                x="14"
                y="14"
                width="138"
                height="14"
                rx="5"
                fill="#065F46"
                opacity="0.88"
              />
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
              <polygon
                points="122,74 114,106 125,99 134,106 132,74"
                fill="#059669"
              />
              <circle
                cx="126"
                cy="68"
                r="15"
                fill="#FBBF24"
                stroke="#D97706"
                strokeWidth="2"
              />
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
          </svg>
        </div>

        {/* Twinkling Merit Sparkle Stars (Responsive & Never Clipped) */}
        <svg
          viewBox="0 0 32 32"
          className="absolute top-4 left-24 sm:top-6 sm:left-32 lg:top-16 lg:left-48 w-4 h-4 sm:w-5 sm:h-5 animate-star-twinkle"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#F59E0B"
          />
        </svg>
        <svg
          viewBox="0 0 32 32"
          className="absolute top-4 right-20 sm:top-7 sm:right-32 lg:top-16 lg:right-48 w-3.5 h-3.5 sm:w-5 sm:h-5 animate-star-twinkle [animation-delay:1.1s]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#10B981"
          />
        </svg>
        <svg
          viewBox="0 0 32 32"
          className="absolute bottom-5 left-28 sm:bottom-8 sm:left-40 lg:bottom-14 lg:left-56 w-3.5 h-3.5 sm:w-4 sm:h-4 animate-star-twinkle [animation-delay:0.6s]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#059669"
          />
        </svg>
        <svg
          viewBox="0 0 32 32"
          className="absolute bottom-5 right-28 sm:bottom-8 sm:right-40 lg:bottom-14 lg:right-56 w-4 h-4 sm:w-5 sm:h-5 animate-star-twinkle [animation-delay:1.8s]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#F59E0B"
          />
        </svg>
      </div>
    </div>
  );
}
