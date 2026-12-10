export function StudentPortalSceneBg() {
  return (
    <div
      className="print:hidden fixed inset-0 pointer-events-none select-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* 1. Soft Luminous Academic Gradient Base */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-brand-50/75 via-slate-50 to-amber-brand-50/65" />

      {/* 2. Drifting Ambient Emerald & Gold Gradient Orbs */}
      <div className="absolute -top-24 -left-24 w-72 h-72 sm:w-[440px] sm:h-[440px] rounded-full bg-gradient-to-br from-emerald-brand-500/18 via-emerald-brand-200/20 to-transparent blur-3xl animate-footer-orb" />
      <div className="absolute top-1/3 -right-24 w-72 h-72 sm:w-[460px] sm:h-[460px] rounded-full bg-gradient-to-tl from-amber-brand-400/20 via-amber-brand-100/25 to-transparent blur-3xl animate-footer-orb-alt" />
      <div className="absolute -bottom-24 left-1/3 w-80 h-60 sm:w-[520px] sm:h-[320px] rounded-full bg-gradient-to-t from-emerald-brand-500/14 via-sky-200/18 to-transparent blur-3xl animate-footer-orb [animation-delay:-5s]" />

      {/* 3. Subtle Architectural Dot-Grid Overlay */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="portalDotGrid"
            width="42"
            height="42"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.4" fill="#065F46" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#portalDotGrid)" />
      </svg>

      {/* 4. Subtle Stretched Rising Academic Progress Arc */}
      <svg
        className="absolute inset-x-0 bottom-0 w-full h-40 sm:h-56 opacity-45"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="portalWaveGradA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.38" />
            <stop offset="50%" stopColor="#FEF3C7" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.38" />
          </linearGradient>
          <linearGradient id="portalWaveGradB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#34D399" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FCD34D" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <path
          d="M0 120 Q280 55 580 105 T1120 88 T1440 115 L1440 200 L0 200 Z"
          fill="url(#portalWaveGradA)"
        />
        <path
          d="M0 155 Q340 105 700 142 T1240 122 T1440 148 L1440 200 L0 200 Z"
          fill="url(#portalWaveGradB)"
        />
      </svg>

      {/* 5. Responsive Corner-Anchored Floating Academic Illustrations (Never Clipped) */}
      <div className="relative max-w-[1600px] mx-auto w-full h-full">
        {/* Top-Left: Floating Graduation Cap with Swinging Tassel */}
        <div className="hidden sm:block absolute top-24 left-3 xl:left-6 w-20 lg:w-28 opacity-35">
          <svg
            viewBox="-8 0 144 120"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-cap-float [transform-box:fill-box] origin-center">
              <path
                d="M32 45 L32 68 Q64 82 96 68 L96 45 Z"
                fill="#065F46"
              />
              <polygon
                points="64,16 124,42 64,66 4,42"
                fill="#064E3B"
                stroke="#10B981"
                strokeWidth="1.5"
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

        {/* Top-Right: Floating Golden Academic Trophy */}
        <div className="hidden sm:block absolute top-28 right-3 xl:right-6 w-20 lg:w-24 opacity-35">
          <svg
            viewBox="0 -6 124 126"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-trophy-float [transform-box:fill-box] origin-center">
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
                fill="#F59E0B"
                stroke="#B45309"
                strokeWidth="1.5"
              />
              <rect x="57" y="74" width="10" height="16" fill="#D97706" />
              <rect x="40" y="90" width="44" height="10" rx="4" fill="#065F46" />
              <rect x="34" y="98" width="56" height="8" rx="4" fill="#064E3B" />
            </g>
          </svg>
        </div>

        {/* Bottom-Left: Floating Open Academic Book */}
        <div className="hidden lg:block absolute bottom-10 left-5 w-28 opacity-30">
          <svg
            viewBox="0 0 120 90"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-book-bob [transform-box:fill-box] origin-center">
              <path
                d="M12 22 Q36 12 60 24 L60 72 Q36 60 12 70 Z"
                fill="#FFFFFF"
                stroke="#059669"
                strokeWidth="2"
              />
              <path
                d="M108 22 Q84 12 60 24 L60 72 Q84 60 108 70 Z"
                fill="#ECFDF5"
                stroke="#059669"
                strokeWidth="2"
              />
              <line x1="22" y1="34" x2="48" y2="38" stroke="#6EE7B7" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="22" y1="45" x2="48" y2="49" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="72" y1="38" x2="98" y2="34" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="72" y1="49" x2="98" y2="45" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          </svg>
        </div>

        {/* Bottom-Right: Floating Verified Merit Sheet */}
        <div className="hidden lg:block absolute bottom-10 right-5 w-28 opacity-30">
          <svg
            viewBox="-4 -4 140 105"
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g className="animate-sheet-float [transform-box:fill-box] origin-center">
              <rect
                x="0"
                y="0"
                width="132"
                height="96"
                rx="16"
                fill="#FFFFFF"
                stroke="#F59E0B"
                strokeWidth="1.8"
              />
              <rect x="14" y="14" width="104" height="12" rx="4" fill="#065F46" />
              <rect x="14" y="36" width="66" height="6" rx="3" fill="#CBD5E1" />
              <rect x="14" y="50" width="54" height="6" rx="3" fill="#E2E8F0" />
              <rect x="14" y="64" width="60" height="6" rx="3" fill="#CBD5E1" />
              <circle cx="102" cy="60" r="14" fill="#FBBF24" stroke="#D97706" strokeWidth="1.8" />
              <path
                d="M97 60 L100.5 63.5 L107.5 56"
                fill="none"
                stroke="#064E3B"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>

        {/* Floating Twinkling Sparkles */}
        <svg
          viewBox="0 0 32 32"
          className="absolute top-36 left-10 sm:left-32 w-4 h-4 animate-star-twinkle opacity-60"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#F59E0B"
          />
        </svg>
        <svg
          viewBox="0 0 32 32"
          className="absolute top-44 right-10 sm:right-32 w-4 h-4 animate-star-twinkle [animation-delay:1.2s] opacity-60"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#10B981"
          />
        </svg>
        <svg
          viewBox="0 0 32 32"
          className="absolute bottom-24 left-1/4 w-3.5 h-3.5 animate-star-twinkle [animation-delay:0.7s] opacity-50"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 2 L20 12 L30 16 L20 20 L16 30 L12 20 L2 16 L12 12 Z"
            fill="#059669"
          />
        </svg>
      </div>
    </div>
  );
}
