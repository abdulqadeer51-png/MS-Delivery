/**
 * Custom vector illustration for the MS Delivery hero section.
 * Uses only the official MS Delivery palette: #FFD400, #D71920, #202124, #FFFFFF, #F7F7F7.
 */
export default function HeroIllustration({ className = '' }) {
  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 560 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0_24px_48px_rgba(32,33,36,0.12)]"
        role="img"
        aria-label="MS Delivery express courier van and live parcel tracking illustration"
      >
        {/* Soft background geometric card */}
        <rect x="28" y="24" width="504" height="388" rx="32" fill="#F7F7F7" />
        <rect
          x="28"
          y="24"
          width="504"
          height="388"
          rx="32"
          stroke="#E5E7EB"
          strokeWidth="2"
        />

        {/* Dominant Yellow brand backdrop circle / arc */}
        <circle cx="340" cy="184" r="136" fill="#FFD400" />
        <circle cx="340" cy="184" r="106" fill="#FFE14D" opacity="0.55" />

        {/* Subtle grid dots top-left */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => (
            <circle
              key={`${row}-${col}`}
              cx={68 + col * 18}
              cy={58 + row * 18}
              r="2.5"
              fill="#202124"
              opacity="0.16"
            />
          ))
        )}

        {/* Route Path connecting Origin Pin -> Destination Pin */}
        <path
          d="M96 154 C 150 86, 250 76, 336 108 C 402 132, 434 94, 466 86"
          stroke="#202124"
          strokeWidth="3"
          strokeDasharray="8 8"
          strokeLinecap="round"
        />

        {/* Origin Pin */}
        <g transform="translate(82, 124)">
          <circle cx="14" cy="14" r="14" fill="#202124" />
          <circle cx="14" cy="14" r="6" fill="#FFD400" />
        </g>

        {/* Destination Pin (Red) */}
        <g transform="translate(446, 52)">
          <path
            d="M20 0C9 0 0 9 0 20C0 34 20 48 20 48C20 48 40 34 40 20C40 9 31 0 20 0Z"
            fill="#D71920"
          />
          <circle cx="20" cy="19" r="7.5" fill="#FFFFFF" />
        </g>

        {/* Ground Shadow & Road */}
        <rect x="64" y="330" width="432" height="10" rx="5" fill="#202124" opacity="0.12" />
        <rect x="76" y="324" width="408" height="4" rx="2" fill="#202124" />
        <rect x="112" y="333" width="46" height="3" rx="1.5" fill="#FFD400" />
        <rect x="242" y="333" width="68" height="3" rx="1.5" fill="#FFD400" />
        <rect x="382" y="333" width="46" height="3" rx="1.5" fill="#FFD400" />

        {/* Speed Lines behind Van */}
        <rect x="58" y="218" width="52" height="6" rx="3" fill="#D71920" />
        <rect x="44" y="236" width="66" height="6" rx="3" fill="#202124" />
        <rect x="72" y="254" width="38" height="6" rx="3" fill="#FFD400" />

        {/* Express Courier Van */}
        <g>
          {/* Cargo Box */}
          <rect
            x="126"
            y="168"
            width="234"
            height="136"
            rx="16"
            fill="#FFFFFF"
            stroke="#202124"
            strokeWidth="4"
          />
          {/* Top Yellow Brand Stripe on Van */}
          <path
            d="M128 184C128 176.268 134.268 170 142 170H344C351.732 170 358 176.268 358 184V212H128V184Z"
            fill="#FFD400"
          />
          {/* Red Accent Diagonal */}
          <path d="M294 170H344C352 170 358 176 358 184V212H268L294 170Z" fill="#D71920" />

          {/* MS Brand Mark on Cargo Side */}
          <rect x="148" y="226" width="44" height="44" rx="10" fill="#202124" />
          <path d="M158 258V238L166 249L174 238V258" stroke="#FFD400" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M180 241H186M180 248H185M180 255H186" stroke="#D71920" strokeWidth="3" strokeLinecap="round" />

          {/* Cargo wordmark lines */}
          <rect x="204" y="232" width="118" height="10" rx="5" fill="#202124" />
          <rect x="204" y="250" width="84" height="8" rx="4" fill="#D71920" />
          <rect x="204" y="264" width="60" height="6" rx="3" fill="#E5E7EB" />

          {/* Van Cab */}
          <path
            d="M360 198H422C438 198 452 208 458 224L472 258C474 264 475 270 475 276V296C475 301 471 304 466 304H360V198Z"
            fill="#FFD400"
            stroke="#202124"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Cab Windshield */}
          <path
            d="M376 212H418C428 212 436 218 441 228L452 252H376V212Z"
            fill="#202124"
          />
          {/* Windshield Reflection */}
          <path d="M390 220L404 220L392 244H382L390 220Z" fill="#FFFFFF" opacity="0.22" />

          {/* Red Cab Door Stripe & Headlight */}
          <rect x="362" y="264" width="111" height="12" fill="#D71920" />
          <rect x="461" y="278" width="14" height="12" rx="4" fill="#FFFFFF" stroke="#202124" strokeWidth="2.5" />

          {/* Bumper */}
          <rect x="116" y="296" width="366" height="14" rx="7" fill="#202124" />

          {/* Wheels */}
          <g>
            <circle cx="192" cy="310" r="28" fill="#202124" />
            <circle cx="192" cy="310" r="14" fill="#F7F7F7" />
            <circle cx="192" cy="310" r="6" fill="#D71920" />
          </g>
          <g>
            <circle cx="412" cy="310" r="28" fill="#202124" />
            <circle cx="412" cy="310" r="14" fill="#F7F7F7" />
            <circle cx="412" cy="310" r="6" fill="#FFD400" />
          </g>
        </g>

        {/* Floating Live Status Card (Top Right) */}
        <g transform="translate(306, 46)" className="animate-float-subtle">
          <rect
            x="0"
            y="0"
            width="174"
            height="68"
            rx="14"
            fill="#FFFFFF"
            stroke="#202124"
            strokeWidth="2.5"
          />
          <rect x="12" y="14" width="38" height="38" rx="10" fill="#FFD400" />
          <path
            d="M23 33L29 39L41 27"
            stroke="#202124"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="60"
            y="29"
            fill="#202124"
            fontSize="12"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            ON-TIME EXPRESS
          </text>
          <text
            x="60"
            y="47"
            fill="#D71920"
            fontSize="11"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            99.4% Delivery Rate
          </text>
        </g>

        {/* Floating Parcel Box Stack (Bottom Left) */}
        <g transform="translate(56, 268)">
          <rect
            x="0"
            y="18"
            width="64"
            height="48"
            rx="8"
            fill="#FFD400"
            stroke="#202124"
            strokeWidth="3"
          />
          <rect x="24" y="18" width="16" height="22" fill="#D71920" />
          <rect
            x="10"
            y="-14"
            width="44"
            height="34"
            rx="7"
            fill="#FFFFFF"
            stroke="#202124"
            strokeWidth="3"
          />
          <rect x="26" y="-14" width="12" height="16" fill="#FFD400" />
        </g>
      </svg>
    </div>
  );
}
