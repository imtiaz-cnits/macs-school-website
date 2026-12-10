export function LeadershipCardSceneBg() {
  return (
    <div
      className="absolute inset-0 pointer-events-none select-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle Drifting Ambient Emerald & Amber Halos */}
      <div className="absolute -top-12 -left-10 w-36 h-36 rounded-full bg-amber-brand-400/20 blur-2xl animate-footer-orb" />
      <div className="absolute -bottom-14 -right-10 w-44 h-44 rounded-full bg-emerald-400/20 blur-2xl animate-footer-orb-alt" />

      {/* Header-Inspired Subtle Animated Campus Scenery */}
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 420 290"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="leaderSunHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="leaderHillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#022C22" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="leaderHillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#022C22" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        {/* 1. Soft Morning Sun & Rotating Rays (Top-Left, Subtle like Header) */}
        <g transform="translate(54, 44)" className="animate-sun-float">
          <circle cx="0" cy="0" r="38" fill="url(#leaderSunHalo)" />
          <g
            stroke="#FCD34D"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.28"
            className="animate-sun-rays [transform-box:fill-box] origin-center"
          >
            <line x1="0" y1="-22" x2="0" y2="-15" />
            <line x1="0" y1="15" x2="0" y2="22" />
            <line x1="-22" y1="0" x2="-15" y2="0" />
            <line x1="15" y1="0" x2="22" y2="0" />
            <line x1="-15" y1="-15" x2="-11" y2="-11" />
            <line x1="11" y1="11" x2="15" y2="15" />
            <line x1="15" y1="-15" x2="11" y2="-11" />
            <line x1="-11" y1="11" x2="-15" y2="15" />
          </g>
          <circle cx="0" cy="0" r="10" fill="#FEF08A" opacity="0.34" />
        </g>

        {/* 2. Gently Drifting Soft Translucent Clouds */}
        <g
          className="animate-card-cloud"
          fill="#FFFFFF"
          opacity="0.12"
        >
          <ellipse cx="42" cy="40" rx="22" ry="8" />
          <ellipse cx="56" cy="36" rx="16" ry="7" />
          <ellipse cx="28" cy="42" rx="12" ry="5.5" />
        </g>
        <g
          className="animate-card-cloud [animation-duration:36s] [animation-delay:-15s]"
          fill="#FFFFFF"
          opacity="0.09"
        >
          <ellipse cx="48" cy="76" rx="26" ry="9" />
          <ellipse cx="64" cy="71" rx="17" ry="7" />
        </g>

        {/* 3. Tiny Gliding Sky Birds (Header Style) */}
        <g
          transform="translate(268, 36)"
          className="animate-bird-flock"
          fill="none"
          stroke="#A7F3D0"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.38"
        >
          <path
            d="M0 4 Q5 -2 10 4 Q15 -2 20 4"
            className="animate-bird-flap [transform-box:fill-box] origin-center"
          />
          <path
            d="M24 14 Q28 9 32 14 Q36 9 40 14"
            className="animate-bird-flap [transform-box:fill-box] origin-center [animation-delay:0.25s]"
          />
        </g>

        {/* 4. Subtle Twinkling Academic Sparkles */}
        <g
          className="animate-star-twinkle [transform-box:fill-box] origin-center"
          opacity="0.45"
        >
          <path
            d="M366 44 L368.5 50 L374.5 52.5 L368.5 55 L366 61 L363.5 55 L357.5 52.5 L363.5 50 Z"
            fill="#FCD34D"
          />
        </g>
        <g
          className="animate-star-twinkle [transform-box:fill-box] origin-center [animation-delay:1.4s]"
          opacity="0.35"
        >
          <path
            d="M62 118 L64 123 L69 125 L64 127 L62 132 L60 127 L55 125 L60 123 Z"
            fill="#A7F3D0"
          />
        </g>

        {/* 5. Soft Lower Countryside Horizon Hills */}
        <path
          d="M0 236 Q95 206 200 228 T420 218 L420 290 L0 290 Z"
          fill="url(#leaderHillBack)"
        />
        <path
          d="M0 256 Q125 230 250 248 T420 238 L420 290 L0 290 Z"
          fill="url(#leaderHillFront)"
        />

        {/* 6. Left Swaying Village Trees Silhouette (Header Style) */}
        <g transform="translate(22, 184)" opacity="0.28">
          <rect x="13" y="34" width="4.5" height="28" rx="2" fill="#022C22" />
          <g className="animate-tree-sway [transform-box:fill-box] origin-bottom">
            <circle cx="15" cy="24" r="15" fill="#34D399" />
            <circle cx="6" cy="30" r="10" fill="#10B981" />
            <circle cx="24" cy="29" r="10" fill="#6EE7B7" />
          </g>
        </g>
        <g transform="translate(56, 200)" opacity="0.22">
          <rect x="9" y="24" width="3.5" height="22" rx="1.5" fill="#022C22" />
          <g className="animate-branch-sway [transform-box:fill-box] origin-bottom">
            <circle cx="11" cy="18" r="11" fill="#6EE7B7" />
            <circle cx="18" cy="22" r="8" fill="#34D399" />
          </g>
        </g>

        {/* 7. Right Miniature Campus Silhouette & Gently Waving Flag */}
        <g transform="translate(318, 186)" opacity="0.26">
          {/* Campus Building Outline */}
          <rect x="20" y="34" width="66" height="32" rx="3" fill="#022C22" />
          <polygon points="15,34 53,16 91,34" fill="#10B981" />
          <rect x="47" y="47" width="12" height="19" rx="2" fill="#34D399" />
          <rect x="28" y="44" width="10" height="9" rx="1.5" fill="#FDE68A" opacity="0.7" />
          <rect x="68" y="44" width="10" height="9" rx="1.5" fill="#FDE68A" opacity="0.7" />

          {/* Flag Pole & Waving National Flag */}
          <line
            x1="8"
            y1="14"
            x2="8"
            y2="64"
            stroke="#A7F3D0"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <g
            transform="translate(9, 16)"
            className="animate-flag-wave [transform-box:fill-box] origin-left"
          >
            <rect x="0" y="0" width="18" height="11" rx="1.5" fill="#10B981" />
            <circle cx="8.5" cy="5.5" r="3" fill="#F87171" />
          </g>
        </g>
      </svg>

      {/* Soft Bottom Readability Scrim so Leader Name & Details Stay Crisp */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-brand-950/65 via-emerald-brand-950/20 to-transparent" />
    </div>
  );
}
