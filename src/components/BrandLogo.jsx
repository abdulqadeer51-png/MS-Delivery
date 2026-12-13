import { Link } from 'react-router-dom';

/**
 * Official MS Delivery Logo using Primary Yellow (#FFD400), Primary Red (#D71920), and Dark (#202124).
 * variant="light" -> for white/light backgrounds (Navbar)
 * variant="dark" -> for dark backgrounds (Footer / future Dark Admin Sidebar)
 */
export default function BrandLogo({ variant = 'light', size = 'md', to = '/' }) {
  const isDarkBg = variant === 'dark';
  const iconSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD400] rounded-lg"
      aria-label="MS Delivery Home"
    >
      <span
        className={`relative flex items-center justify-center ${iconSize} rounded-xl bg-[#202124] border-2 ${
          isDarkBg ? 'border-[#FFD400]' : 'border-[#202124]'
        } shadow-sm transition-transform duration-200 group-hover:scale-105`}
      >
        <svg viewBox="0 0 40 40" fill="none" className="w-6 h-6" aria-hidden="true">
          {/* Speed Parcel Cube in Yellow & Red */}
          <path d="M6 13L20 5L34 13V27L20 35L6 27V13Z" fill="#FFD400" />
          <path d="M20 5L34 13L20 21L6 13L20 5Z" fill="#FFE666" />
          <path d="M20 21V35L34 27V13L20 21Z" fill="#D71920" />
          <path d="M13 17L27 9" stroke="#202124" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M10 22H16M10 26H14" stroke="#202124" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-tight ${titleSize} flex items-center gap-1`}>
          <span
            className={`px-1.5 py-0.5 rounded-md ${
              isDarkBg ? 'bg-[#FFD400] text-[#202124]' : 'bg-[#FFD400] text-[#202124]'
            }`}
          >
            MS
          </span>
          <span className={isDarkBg ? 'text-[#FFFFFF]' : 'text-[#202124]'}>DELIVERY</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.16em] mt-1 ${
            isDarkBg ? 'text-[#FFD400]' : 'text-[#D71920]'
          }`}
        >
          Express &amp; Logistics
        </span>
      </span>
    </Link>
  );
}
