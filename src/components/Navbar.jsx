import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, PackagePlus, PhoneCall, Search, ShieldCheck, X } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Track Shipment', to: '/track' },
  { label: 'Our Services', to: '/services' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
      isActive
        ? 'bg-[#FFD400] text-[#202124] shadow-xs'
        : 'text-[#202124] hover:bg-[#F7F7F7] hover:text-[#D71920]'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF] border-b border-[#E5E7EB] shadow-[0_2px_12px_rgba(32,33,36,0.04)]">
      {/* Top Utility Strip */}
      <div className="bg-[#202124] text-[#FFFFFF] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#FFD400]" />
              <span>Nationwide Express Network • 150+ Cities Active</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1 text-[#FFD400] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              48-Hour COD Merchant Settlement
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+922111167335"
              className="inline-flex items-center gap-1.5 font-semibold text-[#FFD400] hover:underline"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>UAN: 111-673-354</span>
            </a>
            <Link
              to="/track"
              className="hidden sm:inline-flex items-center gap-1 text-[#FFFFFF] hover:text-[#FFD400] font-semibold transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Quick Track</span>
            </Link>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#FFD400] text-[#202124] hover:bg-[#EBC300] font-extrabold transition-colors"
            >
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        <BrandLogo variant="light" />

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/track"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 border-[#202124] text-[#202124] hover:bg-[#FFD400] font-bold text-sm transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Track</span>
          </Link>
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-bold text-sm shadow-sm transition-all active:scale-[0.99]"
          >
            <PackagePlus className="w-4 h-4" />
            <span>Book a Shipment</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-[#202124] hover:bg-[#FFD400] transition-colors cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-[#FFFFFF] px-4 py-4 space-y-2 animate-fade-up">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link
              to="/track"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-[#202124] text-[#202124] font-bold text-sm"
            >
              <Search className="w-4 h-4" />
              <span>Track Shipment</span>
            </Link>
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#D71920] text-[#FFFFFF] font-bold text-sm"
            >
              <PackagePlus className="w-4 h-4" />
              <span>Book a Shipment</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
