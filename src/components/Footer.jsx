import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, PhoneCall } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#202124] text-[#FFFFFF] border-t-4 border-[#FFD400]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="dark" />
            <p className="text-sm text-[#D1D5DB] leading-relaxed max-w-sm">
              MS Delivery is a modern express courier, cash-on-delivery, and freight logistics
              network engineered for speed, transparency, and reliable nationwide reach.
            </p>
            <div className="space-y-2.5 text-sm text-[#E5E7EB]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FFD400] shrink-0 mt-0.5" />
                <span>Plot 14-B, Shahrah-e-Faisal Logistics Park, Karachi</span>
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-[#FFD400] shrink-0" />
                <span>UAN: +92 (21) 111-673-354</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FFD400] shrink-0" />
                <span>support@msdelivery.pk</span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FFD400]">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D1D5DB]">
              <li>
                <Link to="/" className="hover:text-[#FFD400] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/track" className="hover:text-[#FFD400] transition-colors">
                  Track Shipment
                </Link>
              </li>
              <li>
                <Link to="/book" className="hover:text-[#FFD400] transition-colors">
                  Book a Shipment
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#FFD400] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FFD400] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FFD400] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FFD400]">
              Courier Solutions
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D1D5DB]">
              <li>
                <Link
                  to="/book?service=Overnight%20Express"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Overnight Express
                </Link>
              </li>
              <li>
                <Link
                  to="/book?service=Cash%20on%20Delivery%20(COD)"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Cash on Delivery (COD)
                </Link>
              </li>
              <li>
                <Link
                  to="/book?service=Same-Day%20City%20Courier"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Same-Day City Courier
                </Link>
              </li>
              <li>
                <Link
                  to="/book?service=Overland%20Freight%20%26%20Cargo"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  Overland Freight &amp; Cargo
                </Link>
              </li>
              <li>
                <Link
                  to="/book?service=International%20Air%20Express"
                  className="hover:text-[#FFD400] transition-colors"
                >
                  International Air Express
                </Link>
              </li>
            </ul>
          </div>

          {/* Merchant Updates Box */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FFD400]">
              Rate &amp; Hub Alerts
            </h3>
            <p className="text-sm text-[#D1D5DB] leading-relaxed">
              Get seasonal dispatch schedules, merchant COD offers, and new hub launch updates.
            </p>
            {subscribed ? (
              <div className="p-3.5 rounded-xl bg-[#2B2D31] border border-[#FFD400] text-sm flex items-center gap-2.5 text-[#FFD400] font-semibold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Subscribed! Watch your inbox for MS Delivery alerts.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter business email"
                  aria-label="Business email for alerts"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#2B2D31] border border-[#3E4046] text-sm text-[#FFFFFF] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#FFD400]"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-bold text-sm transition-colors cursor-pointer"
                >
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#32343A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9CA3AF]">
          <p>&copy; {new Date().getFullYear()} MS Delivery Logistics (Pvt) Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/services" className="hover:text-[#FFD400] transition-colors">
              Service Terms
            </Link>
            <Link to="/contact" className="hover:text-[#FFD400] transition-colors">
              Claims &amp; Support
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[#FFD400] font-semibold">
              <span className="w-2 h-2 rounded-full bg-[#D71920]" />
              Stage 1 Public Portal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
