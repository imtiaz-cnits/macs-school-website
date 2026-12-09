import type { Language } from "@/types";

interface RuralHeaderSceneProps {
  language: Language;
}

export function RuralHeaderScene({ language }: RuralHeaderSceneProps) {
  const isBn = language === "bn";

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="relative left-1/2 -translate-x-[685px] w-[1121px] max-w-none h-full sm:static sm:left-auto sm:translate-x-0 sm:w-full object-cover"
        viewBox="-180 -22 1800 212"
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Morning Sky Gradient */}
          <linearGradient id="morningSkyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF8DC" />
            <stop offset="55%" stopColor="#F3FBF4" />
            <stop offset="100%" stopColor="#DDF3E6" />
          </linearGradient>

          {/* Crisp Floating Cloud Gradient */}
          <linearGradient id="cloudFluffyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="72%" stopColor="#F8FAFC" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>

          {/* Sun Halo & Core */}
          <radialGradient id="morningSunHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sunCoreGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>

          {/* Rolling Hills Gradients */}
          <linearGradient id="farHillsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#6EE7B7" stopOpacity="0.75" />
          </linearGradient>
          <linearGradient id="midHillsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#34D399" stopOpacity="0.85" />
          </linearGradient>

          {/* Pond Water Gradient */}
          <linearGradient id="riverWaterGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.68" />
            <stop offset="50%" stopColor="#7DD3FC" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.68" />
          </linearGradient>

          {/* Tree Trunk Gradient */}
          <linearGradient id="treeTrunkGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5C2D0C" />
            <stop offset="55%" stopColor="#78350F" />
            <stop offset="100%" stopColor="#451A03" />
          </linearGradient>

          {/* Warm Sandy-Earthy Village Road Gradient */}
          <linearGradient id="villageRoadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E5DAC7" />
            <stop offset="55%" stopColor="#D3C4AC" />
            <stop offset="100%" stopColor="#C0AE91" />
          </linearGradient>

          {/* Rustic Wooden Signboard Gradients */}
          <linearGradient id="woodPostGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6D3B1A" />
            <stop offset="50%" stopColor="#9A5B2C" />
            <stop offset="100%" stopColor="#5A2E12" />
          </linearGradient>
          <linearGradient id="woodPlankGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B87A44" />
            <stop offset="50%" stopColor="#9A5E2E" />
            <stop offset="100%" stopColor="#7C461E" />
          </linearGradient>
          <linearGradient id="woodPlankBottomGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A66B38" />
            <stop offset="100%" stopColor="#743F1A" />
          </linearGradient>
        </defs>

        {/* 1. SKY BACKDROP (Extended horizontally & upward for zero clipping on ultra-wide screens) */}
        <rect x="-260" y="-40" width="1960" height="245" fill="url(#morningSkyGrad)" />

        {/* 2. CENTER RISING GOLDEN SUN & ROTATING SUNBEAMS */}
        <g transform="translate(755, 68)">
          <circle cx="0" cy="0" r="60" fill="url(#morningSunHalo)" />
          <g
            className="animate-sun-rays [transform-box:fill-box] origin-center"
            stroke="#F59E0B"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.75"
          >
            <line x1="0" y1="-41" x2="0" y2="-29" />
            <line x1="0" y1="29" x2="0" y2="41" />
            <line x1="-41" y1="0" x2="-29" y2="0" />
            <line x1="29" y1="0" x2="41" y2="0" />
            <line x1="-29" y1="-29" x2="-21" y2="-21" />
            <line x1="21" y1="21" x2="29" y2="29" />
            <line x1="29" y1="-29" x2="21" y2="-21" />
            <line x1="-21" y1="21" x2="-29" y2="29" />
          </g>
          <circle
            cx="0"
            cy="0"
            r="21"
            fill="url(#sunCoreGrad)"
            className="animate-sun-float [transform-box:fill-box] origin-center"
          />
        </g>

        {/* 2B. COMMERCIAL AIRPLANE GLIDING ACROSS UPPER SKY */}
        <g transform="translate(0, 24)">
          <g className="animate-plane-sky">
            <line
              x1="-95"
              y1="7"
              x2="-4"
              y2="7"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
              opacity="0.82"
            />
            <line
              x1="-68"
              y1="10"
              x2="-6"
              y2="10"
              stroke="#BAE6FD"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.62"
            />
            <polygon points="0,7 6,0 13,7" fill="#047857" />
            <polygon points="2,7 6,1.5 9,7" fill="#F59E0B" />
            <path
              d="M0 7 L34 7 Q42 7 44 9.5 Q42 11.5 34 11.5 L3 11.5 Z"
              fill="#FFFFFF"
              stroke="#475569"
              strokeWidth="0.75"
            />
            <path d="M36 7.6 L40.5 8.8 L36 9.3 Z" fill="#0F172A" />
            <circle cx="14" cy="9" r="0.75" fill="#065F46" />
            <circle cx="18" cy="9" r="0.75" fill="#065F46" />
            <circle cx="22" cy="9" r="0.75" fill="#065F46" />
            <circle cx="26" cy="9" r="0.75" fill="#065F46" />
            <circle cx="30" cy="9" r="0.75" fill="#065F46" />
            <polygon
              points="18,10 11,16 17,16 26,10"
              fill="#CBD5E1"
              stroke="#475569"
              strokeWidth="0.6"
            />
            <circle
              cx="14"
              cy="15.5"
              r="1.5"
              fill="#EF4444"
              className="animate-nav-blink"
            />
          </g>
        </g>

        {/* 3. MULTI-LAYERED DRIFTING FLUFFY WHITE CLOUDS */}
        <g className="animate-cloud-slow [animation-delay:-24s]">
          <path
            d="M28 40 Q42 20 66 26 Q82 12 104 26 Q124 26 126 42 Q126 53 110 53 L32 53 Q16 53 18 42 Z"
            fill="url(#cloudFluffyGrad)"
            stroke="#BAE6FD"
            strokeWidth="0.95"
          />
        </g>
        <g className="animate-cloud-mid [animation-delay:-34s]">
          <path
            d="M22 60 Q35 42 56 47 Q70 35 89 47 Q106 47 108 61 Q108 71 94 71 L26 71 Q12 71 14 61 Z"
            fill="url(#cloudFluffyGrad)"
            stroke="#BAE6FD"
            strokeWidth="0.9"
          />
        </g>
        <g className="animate-cloud-fast [animation-delay:-16s]">
          <path
            d="M20 34 Q33 17 52 22 Q66 11 84 22 Q100 22 102 35 Q102 45 88 45 L24 45 Q11 45 13 35 Z"
            fill="url(#cloudFluffyGrad)"
            stroke="#BAE6FD"
            strokeWidth="0.9"
          />
        </g>
        <g className="animate-cloud-slow [animation-delay:-46s]">
          <path
            d="M24 54 Q36 39 52 43 Q64 33 80 43 Q94 43 96 55 Q96 63 84 63 L28 63 Q16 63 18 55 Z"
            fill="url(#cloudFluffyGrad)"
            stroke="#BAE6FD"
            strokeWidth="0.85"
          />
        </g>

        {/* 4. FLOCKS OF BIRDS GLIDING ACROSS SKY */}
        <g
          className="animate-bird-flock"
          stroke="#065F46"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.72"
        >
          <path
            d="M515 55 Q520 49 525 55 Q530 49 535 55"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
          <path
            d="M541 47 Q545 42 549 47 Q553 42 557 47"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
          <path
            d="M531 64 Q535 59 539 64 Q543 59 547 64"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
          <path
            d="M563 56 Q566 51 569 56 Q572 51 575 56"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
        </g>

        <g
          className="animate-bird-flock [animation-delay:-2.2s]"
          stroke="#064E3B"
          strokeWidth="1.8"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        >
          <path
            d="M1016 62 Q1023 54 1030 62 Q1037 54 1044 62"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
          <path
            d="M1052 54 Q1058 47 1064 54 Q1070 47 1076 54"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
          <path
            d="M1038 74 Q1044 67 1050 74 Q1056 67 1062 74"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
          <path
            d="M1074 68 Q1079 62 1084 68 Q1089 62 1094 68"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
        </g>

        {/* 5. LAYERED ROLLING GREEN HILLS (Extended seamlessly to ultra-wide edges) */}
        <path
          d="M-260 156 L-260 118 Q-120 88 -20 116 Q120 84 265 114 Q420 80 575 112 Q735 78 890 112 Q1045 82 1200 112 Q1330 88 1460 114 Q1580 86 1700 114 L1700 156 Z"
          fill="url(#farHillsGrad)"
        />
        <path
          d="M-260 156 L-260 126 C-150 110, -80 124, -30 122 C70 112, 175 126, 280 116 C385 106, 490 124, 600 114 C710 104, 820 122, 930 112 C1040 102, 1150 120, 1260 112 C1345 106, 1400 118, 1470 114 C1555 108, 1630 122, 1700 115 L1700 156 Z"
          fill="url(#midHillsGrad)"
        />

        {/* 6. SHIMMERING BLUE VILLAGE POND WITH SHAPLA & LEAPING SILVER FISH */}
        <g>
          <path
            d="M565 156 C610 130, 675 124, 745 124 C815 124, 875 130, 920 156 Z"
            fill="url(#riverWaterGrad)"
          />
          <g
            className="animate-river-ripple"
            stroke="#FFFFFF"
            strokeWidth="1.15"
            strokeLinecap="round"
            fill="none"
          >
            <path d="M615 142 Q642 139 668 142" />
            <path d="M785 140 Q815 137 845 140" />
            <path d="M665 149 Q695 146 725 149" />
          </g>

          {/* Blooming Pink Shapla #1 */}
          <g transform="translate(622, 146)">
            <ellipse cx="0" cy="2" rx="8.5" ry="3" fill="#15803D" />
            <path d="M0 2 L6.5 0 L6.5 3 Z" fill="#38BDF8" />
            <polygon points="0,-6.5 -2.3,-1 2.3,-1" fill="#F472B6" />
            <polygon points="-4.8,-4.5 -3.2,0.5 0,0.5" fill="#EC4899" />
            <polygon points="4.8,-4.5 0,0.5 3.2,0.5" fill="#EC4899" />
            <polygon points="-6.5,-2 -2.8,1 0,1" fill="#F9A8D4" />
            <polygon points="6.5,-2 0,1 2.8,1" fill="#F9A8D4" />
            <circle cx="0" cy="-1.5" r="1.3" fill="#FACC15" />
          </g>

          {/* Blooming White Shapla #2 */}
          <g transform="translate(668, 137)">
            <ellipse cx="0" cy="2" rx="7.5" ry="2.6" fill="#16A34A" />
            <polygon points="0,-6 -2.1,-1 2.1,-1" fill="#FFFFFF" />
            <polygon points="-4.2,-4.2 -2.8,0.5 0,0.5" fill="#F8FAFC" />
            <polygon points="4.2,-4.2 0,0.5 2.8,0.5" fill="#F8FAFC" />
            <circle cx="0" cy="-1.4" r="1.2" fill="#F59E0B" />
          </g>

          {/* Blooming Pink Shapla #3 */}
          <g transform="translate(852, 145)">
            <ellipse cx="0" cy="2" rx="9" ry="3" fill="#15803D" />
            <polygon points="0,-6.5 -2.3,-1 2.3,-1" fill="#EC4899" />
            <polygon points="-5,-4.5 -3.2,0.5 0,0.5" fill="#F472B6" />
            <polygon points="5,-4.5 0,0.5 3.2,0.5" fill="#F472B6" />
            <circle cx="0" cy="-1.4" r="1.3" fill="#FDE047" />
          </g>

          {/* Leaping Silver Fish & Splash Rings */}
          <g transform="translate(748, 139)">
            <ellipse
              cx="16"
              cy="4"
              rx="13"
              ry="3.6"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              className="animate-pond-splash [transform-box:fill-box] origin-center"
            />
            <ellipse
              cx="16"
              cy="4"
              rx="8.5"
              ry="2.4"
              fill="none"
              stroke="#BAE6FD"
              strokeWidth="1"
              className="animate-pond-splash [transform-box:fill-box] origin-center [animation-delay:0.35s]"
            />
            <g className="animate-fish-leap [transform-box:fill-box] origin-center">
              <path
                d="M-8 0 Q0 -5 9 0 Q0 5 -8 0 Z"
                fill="#E2E8F0"
                stroke="#475569"
                strokeWidth="0.7"
              />
              <path
                d="M-6 -1 Q0 -4 7 -1"
                fill="none"
                stroke="#94A3B8"
                strokeWidth="0.9"
              />
              <polygon points="-8,0 -13,-3.5 -11.5,0 -13,3.5" fill="#64748B" />
              <polygon points="-1,-3 2,-6 4,-2.5" fill="#94A3B8" />
              <circle cx="5.5" cy="-0.8" r="0.9" fill="#0F172A" />
            </g>
          </g>
        </g>

        {/* 7. RURAL BENGALI VILLAGE HOUSE ON LEFT */}
        <g transform="translate(285, 112)">
          <rect x="33" y="4" width="5" height="10" fill="#78350F" />
          <circle
            cx="35.5"
            cy="1"
            r="2.5"
            fill="#FFFFFF"
            className="animate-smoke-rise [transform-box:fill-box] origin-center"
          />
          <circle
            cx="37"
            cy="-2"
            r="3"
            fill="#F8FAFC"
            className="animate-smoke-rise [transform-box:fill-box] origin-center [animation-delay:1.4s]"
          />
          <polygon points="22,6 2,20 42,20" fill="#D97706" />
          <polygon points="22,6 22,20 42,20" fill="#B45309" />
          <rect
            x="6"
            y="20"
            width="32"
            height="24"
            fill="#FEF3C7"
            stroke="#D97706"
            strokeWidth="0.8"
          />
          <rect x="18" y="30" width="8" height="14" rx="1" fill="#78350F" />
          <rect x="9" y="25" width="6" height="6" fill="#38BDF8" />
          <rect x="29" y="25" width="6" height="6" fill="#38BDF8" />
        </g>

        {/* 7B. VILLAGE HOME ON FAR RIGHT ROADSIDE */}
        <g transform="translate(1252, 108)">
          <rect x="14" y="5" width="5" height="11" fill="#78350F" />
          <circle
            cx="16.5"
            cy="2"
            r="2.5"
            fill="#FFFFFF"
            className="animate-smoke-rise [transform-box:fill-box] origin-center"
          />
          <circle
            cx="18"
            cy="-1"
            r="3"
            fill="#F8FAFC"
            className="animate-smoke-rise [transform-box:fill-box] origin-center [animation-delay:1.7s]"
          />
          <polygon points="29,7 4,22 54,22" fill="#B91C1C" />
          <polygon points="29,7 29,22 54,22" fill="#991B1B" />
          <rect
            x="9"
            y="22"
            width="40"
            height="26"
            fill="#FFFBEB"
            stroke="#B45309"
            strokeWidth="0.9"
          />
          <rect x="24" y="32" width="10" height="16" rx="1" fill="#78350F" />
          <rect
            x="13"
            y="27"
            width="7"
            height="7"
            fill="#38BDF8"
            stroke="#78350F"
            strokeWidth="0.7"
          />
          <rect
            x="38"
            y="27"
            width="7"
            height="7"
            fill="#38BDF8"
            stroke="#78350F"
            strokeWidth="0.7"
          />
        </g>

        {/* 8. RED-ROOFED SCHOOL BUILDING WITH WAVING BANGLADESH FLAG (Closer to Tree & Signboard) */}
        <g transform="translate(1126, 108)">
          <line
            x1="12"
            y1="2"
            x2="12"
            y2="48"
            stroke="#334155"
            strokeWidth="1.8"
          />
          <g transform="translate(12, 4)">
            <g className="animate-flag-wave [transform-box:fill-box] origin-left">
              <rect x="0" y="0" width="22" height="13" fill="#006A4E" rx="1" />
              <circle cx="9.5" cy="6.5" r="4.2" fill="#F42A41" />
            </g>
          </g>
          <polygon points="56,14 22,24 90,24" fill="#991B1B" />
          <rect
            x="26"
            y="24"
            width="60"
            height="24"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <rect
            x="33"
            y="29"
            width="9"
            height="8"
            fill="#BAE6FD"
            stroke="#64748B"
            strokeWidth="0.7"
          />
          <rect x="51" y="31" width="10" height="17" fill="#065F46" />
          <rect
            x="70"
            y="29"
            width="9"
            height="8"
            fill="#BAE6FD"
            stroke="#64748B"
            strokeWidth="0.7"
          />
        </g>

        {/* 9. REALISTIC TREES WITH WIND-SWAYING FOLIAGE */}
        {/* Tree #1 */}
        <g transform="translate(195, 88)">
          <path
            d="M25 68 Q30 63 31 43 L37 43 Q38 63 43 68 Z"
            fill="url(#treeTrunkGrad)"
          />
          <path
            d="M31 45 Q21 34 12 27"
            stroke="#5C2D0C"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M36 44 Q46 33 55 26"
            stroke="#5C2D0C"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M34 42 L34 20"
            stroke="#451A03"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <g className="animate-tree-sway [transform-box:fill-box] origin-bottom">
            <circle cx="15" cy="27" r="14" fill="#166534" />
            <circle cx="52" cy="27" r="14" fill="#15803D" />
            <circle cx="34" cy="16" r="18" fill="#16A34A" />
            <circle cx="23" cy="21" r="11" fill="#22C55E" opacity="0.88" />
            <circle cx="44" cy="21" r="10.5" fill="#4ADE80" opacity="0.65" />
            <circle cx="33" cy="10" r="9.5" fill="#86EFAC" opacity="0.45" />
          </g>
        </g>

        {/* Tree #2 */}
        <g transform="translate(415, 88)">
          <path
            d="M25 68 Q30 63 31 43 L37 43 Q38 63 43 68 Z"
            fill="url(#treeTrunkGrad)"
          />
          <path
            d="M31 45 Q21 34 12 27"
            stroke="#5C2D0C"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M36 44 Q46 33 55 26"
            stroke="#5C2D0C"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M34 42 L34 20"
            stroke="#451A03"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <g className="animate-branch-sway [transform-box:fill-box] origin-bottom">
            <circle cx="15" cy="27" r="14" fill="#166534" />
            <circle cx="52" cy="27" r="14" fill="#15803D" />
            <circle cx="34" cy="16" r="18" fill="#16A34A" />
            <circle cx="23" cy="21" r="11" fill="#22C55E" opacity="0.88" />
            <circle cx="44" cy="21" r="10.5" fill="#4ADE80" opacity="0.65" />
            <circle cx="33" cy="10" r="9.5" fill="#86EFAC" opacity="0.45" />
          </g>
        </g>

        {/* Bangladeshi Date Palm Tree (খেজুর গাছ) */}
        <g transform="translate(495, 156)">
          <ellipse cx="0" cy="0.5" rx="7" ry="1.8" fill="#065F46" opacity="0.3" />
          <path
            d="M0 0 Q2 -28 10 -58"
            stroke="#78350F"
            strokeWidth="5.2"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M0 0 Q2 -28 10 -58"
            stroke="#92400E"
            strokeWidth="3.2"
            fill="none"
            strokeLinecap="round"
          />
          <g stroke="#451A03" strokeWidth="1.2" strokeLinecap="round">
            <path d="M-2 -7 L2 -9 M-1.5 -14 L2.5 -16 M-0.5 -21 L3.5 -23 M0.5 -28 L4.5 -30 M2 -35 L6 -37 M4 -42 L8 -44 M6 -49 L10 -51" />
          </g>

          <g transform="translate(10, -58)">
            <g className="animate-palm-sway origin-[0px_0px]">
              {/* Hanging Golden-Orange Date Clusters */}
              <path
                d="M-2 1 Q-6 6 -5 11"
                stroke="#D97706"
                strokeWidth="1.4"
                fill="none"
              />
              <circle cx="-5" cy="10" r="1.6" fill="#F59E0B" />
              <circle cx="-7" cy="12" r="1.5" fill="#D97706" />
              <circle cx="-4" cy="13" r="1.5" fill="#FBBF24" />
              <path
                d="M2 1 Q6 6 6 11"
                stroke="#D97706"
                strokeWidth="1.4"
                fill="none"
              />
              <circle cx="6" cy="10" r="1.6" fill="#F59E0B" />
              <circle cx="8" cy="12" r="1.5" fill="#D97706" />
              <circle cx="5" cy="13" r="1.5" fill="#FBBF24" />

              {/* 8 Arching Date Palm Fronds */}
              <path
                d="M0 0 Q-16 -7 -26 6"
                stroke="#15803D"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 0 Q16 -7 26 6"
                stroke="#166534"
                strokeWidth="2.4"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 0 Q-14 4 -22 18"
                stroke="#16A34A"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 0 Q14 4 22 18"
                stroke="#15803D"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 0 Q-10 -14 -17 -19"
                stroke="#22C55E"
                strokeWidth="2.1"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 0 Q10 -14 17 -19"
                stroke="#22C55E"
                strokeWidth="2.1"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 0 Q-4 -16 -6 -22"
                stroke="#16A34A"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <path
                d="M0 0 Q4 -16 6 -22"
                stroke="#4ADE80"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />

              {/* Feathery Leaflets */}
              <g stroke="#16A34A" strokeWidth="1.1" strokeLinecap="round">
                <line x1="-8" y1="-3" x2="-11" y2="2" />
                <line x1="-14" y1="-2" x2="-18" y2="4" />
                <line x1="-20" y1="1" x2="-24" y2="7" />
                <line x1="8" y1="-3" x2="11" y2="2" />
                <line x1="14" y1="-2" x2="18" y2="4" />
                <line x1="20" y1="1" x2="24" y2="7" />
                <line x1="-7" y1="-9" x2="-12" y2="-11" />
                <line x1="7" y1="-9" x2="12" y2="-11" />
                <line x1="-12" y1="6" x2="-16" y2="11" />
                <line x1="12" y1="6" x2="16" y2="11" />
              </g>
            </g>
          </g>
        </g>

        {/* Tree #3 (Right of Pond) */}
        <g transform="translate(945, 88)">
          <path
            d="M25 68 Q30 63 31 43 L37 43 Q38 63 43 68 Z"
            fill="url(#treeTrunkGrad)"
          />
          <path
            d="M31 45 Q21 34 12 27"
            stroke="#5C2D0C"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M36 44 Q46 33 55 26"
            stroke="#5C2D0C"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M34 42 L34 20"
            stroke="#451A03"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <g className="animate-tree-sway [transform-box:fill-box] origin-bottom">
            <circle cx="15" cy="27" r="14" fill="#166534" />
            <circle cx="52" cy="27" r="14" fill="#15803D" />
            <circle cx="34" cy="16" r="18" fill="#16A34A" />
            <circle cx="23" cy="21" r="11" fill="#22C55E" opacity="0.88" />
            <circle cx="44" cy="21" r="10.5" fill="#4ADE80" opacity="0.65" />
            <circle cx="33" cy="10" r="9.5" fill="#86EFAC" opacity="0.45" />
          </g>
        </g>

        {/* 9B. RUSTIC DOUBLE-POST WOODEN SIGNBOARD BESIDE TREE #3 (Dynamic Bilingual School Name) */}
        <g transform="translate(1018, 114)">
          {/* Ground Shadows */}
          <ellipse cx="17" cy="42.5" rx="6.5" ry="1.6" fill="#065F46" opacity="0.32" />
          <ellipse cx="81" cy="42.5" rx="6.5" ry="1.6" fill="#065F46" opacity="0.32" />
          {/* Two Sturdy Wooden Posts */}
          <rect
            x="14"
            y="1"
            width="6"
            height="41"
            rx="1.2"
            fill="url(#woodPostGrad)"
            stroke="#451A03"
            strokeWidth="0.7"
          />
          <rect
            x="78"
            y="1"
            width="6"
            height="41"
            rx="1.2"
            fill="url(#woodPostGrad)"
            stroke="#451A03"
            strokeWidth="0.7"
          />
          {/* Upper Weathered Jagged Wooden Plank */}
          <path
            d="M3 4 L95 4 L92 7 L98 10 L94 14 L98 18 L93 21 L96 24 L4 24 L1 20 L5 16 L0 12 L4 8 Z"
            fill="url(#woodPlankGrad)"
            stroke="#451A03"
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          {/* Subtle Wood Grain Lines */}
          <path
            d="M8 8 Q32 6.5 64 8.5 T91 7.8 M9 20.5 Q42 22 72 19.5 T90 21"
            fill="none"
            stroke="#5A2E12"
            strokeWidth="0.55"
            opacity="0.45"
          />
          {/* Nail Heads */}
          <circle cx="17" cy="8.5" r="0.9" fill="#3B1A08" />
          <circle cx="81" cy="8.5" r="0.9" fill="#3B1A08" />
          <circle cx="17" cy="20" r="0.9" fill="#3B1A08" />
          <circle cx="81" cy="20" r="0.9" fill="#3B1A08" />

          {/* Carved / Painted Dynamic School Name on Upper Plank */}
          <text
            x="49"
            y="16.8"
            textAnchor="middle"
            fill="#3B1A08"
            fontSize={isBn ? "7.7" : "6.8"}
            fontWeight="800"
            className={isBn ? "font-heading" : "font-english"}
          >
            {isBn ? "ম্যাকস স্কুল এন্ড কলেজ" : "MACS School & College"}
          </text>
          <text
            x="48.5"
            y="16.3"
            textAnchor="middle"
            fill="#FFFBEB"
            fontSize={isBn ? "7.7" : "6.8"}
            fontWeight="800"
            className={isBn ? "font-heading" : "font-english"}
          >
            {isBn ? "ম্যাকস স্কুল এন্ড কলেজ" : "MACS School & College"}
          </text>

          {/* Lower Slender Rustic Wooden Plank */}
          <path
            d="M6 27 L91 27 L96 31.5 L90 36 L5 36 L8 31.5 Z"
            fill="url(#woodPlankBottomGrad)"
            stroke="#451A03"
            strokeWidth="0.75"
            strokeLinejoin="round"
          />
          <circle cx="17" cy="31.5" r="0.8" fill="#3B1A08" />
          <circle cx="81" cy="31.5" r="0.8" fill="#3B1A08" />
          <text
            x="49"
            y="33.8"
            textAnchor="middle"
            fill="#FEF3C7"
            fontSize="5.4"
            fontWeight="700"
            className={isBn ? "font-heading" : "font-english"}
          >
            {isBn ? "জালালপুর, পাবনা • স্থাপিত ২০০৭" : "Jalalpur, Pabna • Est. 2007"}
          </text>

          {/* Tiny Grass Tufts at Post Bases */}
          <path
            d="M12 42 Q14 38 16 42 M18 42 Q20 39 22 42 M76 42 Q78 38 80 42 M82 42 Q84 39 86 42"
            stroke="#15803D"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Extra Edge Foliage for Wide Screens */}
        <g transform="translate(-105, 96)">
          <path d="M22 60 Q26 55 27 38 L33 38 Q34 55 38 60 Z" fill="url(#treeTrunkGrad)" />
          <g className="animate-branch-sway [transform-box:fill-box] origin-bottom">
            <circle cx="15" cy="28" r="13" fill="#166534" />
            <circle cx="45" cy="28" r="12" fill="#15803D" />
            <circle cx="30" cy="18" r="16" fill="#16A34A" />
            <circle cx="23" cy="22" r="9.5" fill="#22C55E" opacity="0.85" />
          </g>
        </g>
        <g transform="translate(1485, 94)">
          <path d="M22 62 Q26 57 27 39 L33 39 Q34 57 38 62 Z" fill="url(#treeTrunkGrad)" />
          <g className="animate-tree-sway [transform-box:fill-box] origin-bottom">
            <circle cx="16" cy="28" r="13" fill="#166534" />
            <circle cx="46" cy="28" r="13" fill="#15803D" />
            <circle cx="31" cy="18" r="16.5" fill="#16A34A" />
            <circle cx="39" cy="22" r="9.5" fill="#4ADE80" opacity="0.65" />
          </g>
        </g>

        {/* 10. FOREGROUND WARM-TAN PAVED RURAL ROAD & COMPACT BOTTOM GRASS VERGE */}
        <rect x="-260" y="152" width="1960" height="44" fill="#86EFAC" opacity="0.6" />
        <rect x="-260" y="156" width="1960" height="28" fill="url(#villageRoadGrad)" />
        <line x1="-260" y1="156" x2="1700" y2="156" stroke="#A8957A" strokeWidth="1.8" />
        <line x1="-260" y1="184" x2="1700" y2="184" stroke="#8E7B60" strokeWidth="1.6" />
        <line
          x1="-260"
          y1="170"
          x2="1700"
          y2="170"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeOpacity="0.88"
          strokeDasharray="18 14"
        />
        <ellipse cx="135" cy="187.5" rx="18" ry="2.6" fill="#16A34A" opacity="0.72" />
        <ellipse cx="1140" cy="187.5" rx="22" ry="2.6" fill="#15803D" opacity="0.72" />
        <ellipse cx="780" cy="188" rx="16" ry="2.4" fill="#16A34A" opacity="0.68" />
        <circle cx="480" cy="187.2" r="1.9" fill="#F59E0B" />
        <circle cx="492" cy="188.5" r="1.7" fill="#EC4899" />
        <circle cx="910" cy="187.2" r="1.9" fill="#FACC15" />
        <circle cx="922" cy="188.4" r="1.7" fill="#EC4899" />

        {/* 11. BOY STANDING ON ROADSIDE VERGE FLYING DIAMOND KITE */}
        <g>
          <path
            d="M627 144.5 Q656 98 690 52"
            stroke="#475569"
            strokeWidth="1.05"
            strokeDasharray="2.5 1.5"
            fill="none"
            opacity="0.88"
          />

          <g className="animate-kite-sway [transform-box:fill-box] origin-bottom-left">
            <polygon
              points="690,30 704,42 690,54 676,42"
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="1"
            />
            <polygon points="690,30 704,42 690,42" fill="#EF4444" />
            <polygon points="690,42 676,42 690,54" fill="#10B981" />
            <line x1="676" y1="42" x2="704" y2="42" stroke="#FFFFFF" strokeWidth="0.85" />
            <line x1="690" y1="30" x2="690" y2="54" stroke="#FFFFFF" strokeWidth="0.85" />
            <g className="animate-kite-tail [transform-box:fill-box] origin-top">
              <path
                d="M690 54 Q684 61 691 67 Q697 73 689 79"
                stroke="#EF4444"
                strokeWidth="1.6"
                fill="none"
              />
              <path
                d="M687 61 L693 63 M687 70 L693 68"
                stroke="#F59E0B"
                strokeWidth="1.3"
              />
            </g>
          </g>

          <g transform="translate(612, 134)">
            <ellipse cx="8" cy="33" rx="7" ry="1.7" fill="#065F46" opacity="0.32" />
            <circle cx="8" cy="6" r="3.8" fill="#FDBA74" />
            <path d="M4.2 5.5 Q8 1.2 11.8 5.5 Z" fill="#0F172A" />
            <rect x="4.5" y="10" width="7" height="11" rx="1.8" fill="#EA580C" />
            <line
              x1="6.5"
              y1="21"
              x2="5.5"
              y2="32.5"
              stroke="#1E3A8A"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="9.5"
              y1="21"
              x2="10.5"
              y2="32.5"
              stroke="#172554"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="10"
              y1="12"
              x2="15"
              y2="10.5"
              stroke="#FDBA74"
              strokeWidth="2.1"
              strokeLinecap="round"
            />

            {/* Wooden Latai Spool */}
            <g transform="translate(15, 10.5)">
              <g className="animate-spool-twist [transform-box:fill-box] origin-center">
                <line
                  x1="0"
                  y1="-5"
                  x2="0"
                  y2="5"
                  stroke="#451A03"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <rect x="-2.6" y="-3.4" width="5.2" height="1.2" rx="0.5" fill="#78350F" />
                <rect x="-2.6" y="2.2" width="5.2" height="1.2" rx="0.5" fill="#78350F" />
                <rect
                  x="-2"
                  y="-2.2"
                  width="4"
                  height="4.4"
                  rx="0.4"
                  fill="#FEF3C7"
                  stroke="#B45309"
                  strokeWidth="0.6"
                />
                <line x1="-2" y1="-0.7" x2="2" y2="-0.7" stroke="#D97706" strokeWidth="0.5" />
                <line x1="-2" y1="0.8" x2="2" y2="0.8" stroke="#D97706" strokeWidth="0.5" />
              </g>
            </g>

            <line
              x1="6"
              y1="12.5"
              x2="12.5"
              y2="13.5"
              stroke="#FDBA74"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>
        </g>

        {/* 12A. TWO SCHOOL STUDENTS WALKING ON THE ROAD */}
        <g transform="translate(0, 145)">
          <g className="animate-students-walk">
            {/* Student 1: Schoolgirl */}
            <g className="animate-walk-bounce">
              <ellipse cx="12" cy="36" rx="7" ry="1.8" fill="#475569" opacity="0.4" />
              <rect x="4" y="13" width="5.5" height="10" rx="1.8" fill="#F59E0B" />
              <circle cx="12" cy="6.5" r="4" fill="#FDBA74" />
              <path d="M8 6 Q12 1 16 6 L15 11 L9 11 Z" fill="#0F172A" />
              <polygon points="8,11 16,11 18,26 6,26" fill="#047857" />
              <path d="M9 11 L15 21" stroke="#FFFFFF" strokeWidth="1.8" />
              <line
                x1="10.5"
                y1="26"
                x2="9"
                y2="35.5"
                stroke="#0F172A"
                strokeWidth="2.1"
                strokeLinecap="round"
                className="animate-leg-left [transform-box:fill-box] origin-top"
              />
              <line
                x1="13.5"
                y1="26"
                x2="15"
                y2="35.5"
                stroke="#0F172A"
                strokeWidth="2.1"
                strokeLinecap="round"
                className="animate-leg-right [transform-box:fill-box] origin-top"
              />
              <line
                x1="12"
                y1="13"
                x2="15"
                y2="21"
                stroke="#FDBA74"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="animate-arm-swing [transform-box:fill-box] origin-top"
              />
            </g>

            {/* Student 2: Schoolboy */}
            <g transform="translate(26, 0)">
              <g className="animate-walk-bounce [animation-delay:0.25s]">
                <ellipse cx="12" cy="36" rx="7" ry="1.8" fill="#475569" opacity="0.4" />
                <rect x="4" y="12.5" width="5.5" height="10.5" rx="1.8" fill="#1D4ED8" />
                <circle cx="12" cy="6" r="4" fill="#FDBA74" />
                <path d="M8 5.5 Q12 1.5 16 5.5 Z" fill="#0F172A" />
                <rect
                  x="8.5"
                  y="10.5"
                  width="7"
                  height="12"
                  rx="1.5"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="0.6"
                />
                <line
                  x1="10.5"
                  y1="22.5"
                  x2="9"
                  y2="35.5"
                  stroke="#1E293B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="animate-leg-right [transform-box:fill-box] origin-top"
                />
                <line
                  x1="13.5"
                  y1="22.5"
                  x2="15"
                  y2="35.5"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="animate-leg-left [transform-box:fill-box] origin-top"
                />
                <line
                  x1="12"
                  y1="13"
                  x2="16"
                  y2="20"
                  stroke="#FDBA74"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="animate-arm-swing [transform-box:fill-box] origin-top"
                />
                <rect x="14.5" y="18.5" width="4" height="5" rx="0.6" fill="#DC2626" />
              </g>
            </g>
          </g>
        </g>

        {/* 12B. DIAMOND-FRAME BICYCLE & SCHOOLBOY CYCLIST */}
        <g transform="translate(0, 142)">
          <g className="animate-cyclist-ride">
            <ellipse cx="26" cy="38.5" rx="22" ry="2.2" fill="#334155" opacity="0.4" />

            {/* Rear Wheel */}
            <g transform="translate(12, 30)">
              <g className="animate-wheel-spin [transform-box:fill-box] origin-center">
                <circle cx="0" cy="0" r="8" fill="none" stroke="#0F172A" strokeWidth="1.9" />
                <circle cx="0" cy="0" r="6.4" fill="none" stroke="#CBD5E1" strokeWidth="0.6" />
                <line x1="-7" y1="0" x2="7" y2="0" stroke="#475569" strokeWidth="0.7" />
                <line x1="0" y1="-7" x2="0" y2="7" stroke="#475569" strokeWidth="0.7" />
                <line x1="-5" y1="-5" x2="5" y2="5" stroke="#475569" strokeWidth="0.7" />
                <line x1="-5" y1="5" x2="5" y2="-5" stroke="#475569" strokeWidth="0.7" />
              </g>
              <circle cx="0" cy="0" r="1.5" fill="#0F172A" />
            </g>

            {/* Front Wheel */}
            <g transform="translate(40, 30)">
              <g className="animate-wheel-spin [transform-box:fill-box] origin-center">
                <circle cx="0" cy="0" r="8" fill="none" stroke="#0F172A" strokeWidth="1.9" />
                <circle cx="0" cy="0" r="6.4" fill="none" stroke="#CBD5E1" strokeWidth="0.6" />
                <line x1="-7" y1="0" x2="7" y2="0" stroke="#475569" strokeWidth="0.7" />
                <line x1="0" y1="-7" x2="0" y2="7" stroke="#475569" strokeWidth="0.7" />
                <line x1="-5" y1="-5" x2="5" y2="5" stroke="#475569" strokeWidth="0.7" />
                <line x1="-5" y1="5" x2="5" y2="-5" stroke="#475569" strokeWidth="0.7" />
              </g>
              <circle cx="0" cy="0" r="1.5" fill="#0F172A" />
            </g>

            {/* Diamond Bicycle Frame */}
            <g
              stroke="#047857"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              <line x1="12" y1="30" x2="24" y2="31" />
              <line x1="12" y1="30" x2="20" y2="16" />
              <line x1="24" y1="31" x2="20" y2="16" />
              <line x1="20" y1="16" x2="35" y2="16" />
              <line x1="24" y1="31" x2="35" y2="16" />
              <line x1="35" y1="15" x2="40" y2="30" />
            </g>

            {/* Saddle & Handlebar */}
            <line x1="20" y1="16" x2="19.5" y2="14" stroke="#1E293B" strokeWidth="1.6" />
            <path d="M17 14 L22.5 14" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            <path
              d="M35 15 L34.5 12.5 L38 12"
              stroke="#1E293B"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* Bottom Bracket & Crank */}
            <circle cx="24" cy="31" r="2.5" fill="#334155" />
            <line
              x1="24"
              y1="31"
              x2="24.5"
              y2="34.8"
              stroke="#475569"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1="22.5"
              y1="34.8"
              x2="26.5"
              y2="34.8"
              stroke="#0F172A"
              strokeWidth="1.7"
              strokeLinecap="round"
            />

            {/* Schoolboy Cyclist */}
            <g>
              <rect x="13.5" y="6" width="5" height="8.5" rx="1.5" fill="#F59E0B" />
              <path
                d="M18.5 14 L23 6.5 L27.5 8 L22.5 15 Z"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="0.6"
              />
              <circle cx="26.5" cy="3.5" r="3.4" fill="#FDBA74" />
              <path d="M23.5 3 Q26.5 0 29.5 3 Z" fill="#0F172A" />
              <line
                x1="25.5"
                y1="8.5"
                x2="36.5"
                y2="12"
                stroke="#FDBA74"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <polyline
                points="20.5,14.5 26,22.5 24.5,34"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
