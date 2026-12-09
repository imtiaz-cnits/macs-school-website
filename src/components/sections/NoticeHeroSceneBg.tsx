export function NoticeHeroSceneBg() {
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
          {/* Deep Emerald-Teal Institutional Notice Broadcast Sky */}
          <linearGradient id="noticeHeroSkyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#022C22" />
            <stop offset="50%" stopColor="#064E3B" />
            <stop offset="100%" stopColor="#0F4C5C" />
          </linearGradient>

          {/* Warm Amber Spotlight Glow */}
          <radialGradient id="noticeAmberHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.32" />
            <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>

          {/* Mint Broadcast Glow */}
          <radialGradient id="noticeTealHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#10B981" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. DEEP BROADCAST GRADIENT CANVAS */}
        <rect width="1440" height="380" fill="url(#noticeHeroSkyGrad)" />

        {/* Ambient Halos */}
        <circle cx="1180" cy="115" r="210" fill="url(#noticeAmberHalo)" />
        <circle cx="240" cy="285" r="220" fill="url(#noticeTealHalo)" />

        {/* Subtle Architectural Noticeboard Grid Lines */}
        <g stroke="#34D399" strokeWidth="1" opacity="0.08">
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

        {/* 2. GLIDING PAPER AIRPLANE CARRYING NOTICE ANNOUNCEMENTS ACROSS SKY */}
        <g transform="translate(0, 62)">
          <g className="animate-paper-plane">
            {/* Curved Dashed Message Flight Trail */}
            <path
              d="M-118 22 Q-62 28 -4 16"
              fill="none"
              stroke="#FCD34D"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeDasharray="6 6"
              opacity="0.7"
            />
            {/* Sleek Origami Paper Plane / Message Send Icon */}
            <g strokeLinejoin="round">
              {/* Upper Wing */}
              <polygon
                points="2,4 46,12 14,15"
                fill="#FFFFFF"
                opacity="0.96"
              />
              {/* Inner Center Crease Shadow */}
              <polygon
                points="14,15 46,12 20,19"
                fill="#A7F3D0"
                opacity="0.95"
              />
              {/* Folded Under-Keel Flap */}
              <polygon
                points="14,15 20,19 16,26"
                fill="#F59E0B"
                opacity="0.95"
              />
              {/* Lower Wing */}
              <polygon
                points="20,19 46,12 32,28"
                fill="#ECFDF5"
                opacity="0.92"
              />
            </g>
          </g>
        </g>

        {/* 3. RIGHT SCENE: ANIMATED ANNOUNCEMENT MEGAPHONE & EXPANDING SOUND WAVES */}
        <g transform="translate(1155, 58)" opacity="0.42">
          {/* Expanding Broadcast Sound Waves */}
          <g transform="translate(122, 54)">
            <path
              d="M12 -24 A34 34 0 0 1 12 24"
              fill="none"
              stroke="#FBBF24"
              strokeWidth="3.5"
              strokeLinecap="round"
              className="animate-wave-pulse [transform-box:fill-box] origin-left"
            />
            <path
              d="M28 -38 A54 54 0 0 1 28 38"
              fill="none"
              stroke="#34D399"
              strokeWidth="3"
              strokeLinecap="round"
              className="animate-wave-pulse [transform-box:fill-box] origin-left [animation-delay:0.85s]"
            />
            <path
              d="M44 -52 A74 74 0 0 1 44 52"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="animate-wave-pulse [transform-box:fill-box] origin-left [animation-delay:1.65s]"
            />
          </g>

          {/* Megaphone Body */}
          <g transform="rotate(-10 60 60)">
            <path
              d="M20 46 L112 22 L112 88 L20 64 Z"
              fill="#10B981"
              stroke="#A7F3D0"
              strokeWidth="2"
            />
            <ellipse
              cx="112"
              cy="55"
              rx="9"
              ry="33"
              fill="#FBBF24"
              stroke="#FEF3C7"
              strokeWidth="2"
            />
            <rect
              x="6"
              y="44"
              width="16"
              height="22"
              rx="6"
              fill="#F59E0B"
            />
            <path
              d="M26 64 L36 92 Q38 97 44 95 L50 92 L41 68 Z"
              fill="#047857"
              stroke="#6EE7B7"
              strokeWidth="1.5"
            />
          </g>
        </g>

        {/* 4. RIGHT-CENTER: GENTLY SWINGING CAMPUS NOTIFICATION BELL */}
        <g transform="translate(968, 42)" opacity="0.34">
          <g className="animate-bell-swing [transform-box:fill-box] origin-top">
            <circle cx="34" cy="10" r="6" fill="#FBBF24" />
            <path
              d="M34 14 C16 14, 12 30, 12 46 L4 58 L64 58 L56 46 C56 30, 52 14, 34 14 Z"
              fill="#F59E0B"
              stroke="#FEF08A"
              strokeWidth="2"
            />
            <circle cx="34" cy="64" r="7" fill="#FEF08A" />
          </g>
          {/* Bell Ring Arcs */}
          <path
            d="M-6 28 Q-12 38 -6 48"
            fill="none"
            stroke="#FDE047"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-wave-pulse [transform-box:fill-box] origin-center"
          />
          <path
            d="M74 28 Q80 38 74 48"
            fill="none"
            stroke="#FDE047"
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-wave-pulse [transform-box:fill-box] origin-center [animation-delay:0.9s]"
          />
        </g>

        {/* 5. FLOATING PINNED OFFICIAL CIRCULAR SHEETS */}
        {/* Left Floating Circular Card */}
        <g transform="translate(56, 44)" opacity="0.24">
          <g className="animate-sheet-float [transform-box:fill-box] origin-center">
            <rect
              x="0"
              y="10"
              width="98"
              height="116"
              rx="14"
              fill="#ECFDF5"
              stroke="#6EE7B7"
              strokeWidth="1.8"
            />
            {/* Pushpin */}
            <circle cx="49" cy="10" r="7" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
            {/* Notice Lines */}
            <rect x="16" y="30" width="66" height="8" rx="4" fill="#065F46" />
            <rect x="16" y="48" width="54" height="5" rx="2.5" fill="#059669" opacity="0.65" />
            <rect x="16" y="60" width="64" height="5" rx="2.5" fill="#059669" opacity="0.5" />
            <rect x="16" y="72" width="48" height="5" rx="2.5" fill="#059669" opacity="0.5" />
            <rect x="16" y="92" width="38" height="14" rx="7" fill="#F59E0B" opacity="0.85" />
          </g>
        </g>

        {/* Far-Right Floating Calendar / Notice Card */}
        <g transform="translate(1302, 206)" opacity="0.26">
          <g className="animate-sheet-float [transform-box:fill-box] origin-center [animation-delay:1.8s]">
            <rect
              x="0"
              y="8"
              width="94"
              height="96"
              rx="14"
              fill="#FFFBEB"
              stroke="#FCD34D"
              strokeWidth="1.8"
            />
            <rect x="0" y="8" width="94" height="24" rx="12" fill="#F59E0B" />
            <circle cx="24" cy="8" r="4" fill="#064E3B" />
            <circle cx="70" cy="8" r="4" fill="#064E3B" />
            <rect x="16" y="44" width="16" height="12" rx="3" fill="#059669" opacity="0.6" />
            <rect x="39" y="44" width="16" height="12" rx="3" fill="#059669" opacity="0.6" />
            <rect x="62" y="44" width="16" height="12" rx="3" fill="#F59E0B" />
            <rect x="16" y="64" width="16" height="12" rx="3" fill="#059669" opacity="0.4" />
            <rect x="39" y="64" width="16" height="12" rx="3" fill="#059669" opacity="0.4" />
            <rect x="62" y="64" width="16" height="12" rx="3" fill="#059669" opacity="0.4" />
          </g>
        </g>

        {/* 6. LIVE PULSING BROADCAST SIGNAL NODES */}
        <g transform="translate(860, 128)">
          <circle
            cx="0"
            cy="0"
            r="9"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="1.8"
            className="animate-signal-ping [transform-box:fill-box] origin-center"
          />
          <circle cx="0" cy="0" r="3.5" fill="#FBBF24" opacity="0.75" />
        </g>
        <g transform="translate(1110, 232)">
          <circle
            cx="0"
            cy="0"
            r="10"
            fill="none"
            stroke="#34D399"
            strokeWidth="1.8"
            className="animate-signal-ping [transform-box:fill-box] origin-center [animation-delay:1.2s]"
          />
          <circle cx="0" cy="0" r="3.5" fill="#34D399" opacity="0.75" />
        </g>
        <g transform="translate(215, 195)">
          <circle
            cx="0"
            cy="0"
            r="8"
            fill="none"
            stroke="#6EE7B7"
            strokeWidth="1.5"
            className="animate-signal-ping [transform-box:fill-box] origin-center [animation-delay:0.6s]"
          />
          <circle cx="0" cy="0" r="3" fill="#6EE7B7" opacity="0.65" />
        </g>
      </svg>
    </div>
  );
}
