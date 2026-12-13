import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  PackageCheck,
  PackagePlus,
  Quote,
  Search,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import HeroIllustration from '../assets/HeroIllustration';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import TrackingWidget from '../components/TrackingWidget';
import {
  COVERAGE_HUBS,
  HOW_IT_WORKS_STEPS,
  SERVICES_LIST,
  TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '../data/courierData';

export default function HomePage() {
  const [hubFilter, setHubFilter] = useState('');

  const visibleHubs = COVERAGE_HUBS.filter(
    (hub) =>
      hub.city.toLowerCase().includes(hubFilter.toLowerCase()) ||
      hub.region.toLowerCase().includes(hubFilter.toLowerCase())
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#FFFFFF] border-b border-[#E5E7EB]">
        {/* Dominant Yellow Corner Accent */}
        <div
          className="hidden lg:block absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full bg-[#FFD400]/35 blur-3xl pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute top-0 left-0 w-full h-1.5 bg-[#FFD400]"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Left Copy + Tracking + CTA */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#D71920] animate-pulse" />
                <span>Next-Gen Courier &amp; COD Logistics</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#202124] leading-[1.08]">
                Delivering Every Parcel{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 px-2 bg-[#FFD400] rounded-lg">
                    Faster &amp; Safer
                  </span>
                </span>{' '}
                Across the Nation.
              </h1>

              <p className="text-base sm:text-lg text-[#5F6368] leading-relaxed max-w-xl">
                From overnight express documents to high-volume e-commerce Cash on Delivery,
                MS Delivery connects 150+ cities with real-time GPS milestone tracking and
                48-hour merchant payouts.
              </p>

              {/* Inline Shipment Tracking Box */}
              <div className="bg-[#F7F7F7] border border-[#E5E7EB] rounded-2xl p-4 sm:p-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#202124] mb-2.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D71920]" />
                  Track Your Shipment Instantly
                </p>
                <TrackingWidget />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  to="/book"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-extrabold text-sm sm:text-base shadow-sm transition-all active:scale-[0.99]"
                >
                  <PackagePlus className="w-5 h-5" />
                  <span>Book a Shipment</span>
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FFD400] text-[#202124] border-2 border-[#202124] font-bold text-sm sm:text-base transition-colors"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-[#202124]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
                  Doorstep Pickup in 45 Mins
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
                  Insured Transit Coverage
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D71920]" />
                  220+ Express Hubs
                </span>
              </div>
            </div>

            {/* Hero Right Illustration */}
            <div className="lg:col-span-6">
              <HeroIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* 2. DARK CONTRAST METRICS BAR */}
      <section className="bg-[#202124] text-[#FFFFFF] py-8 border-b-4 border-[#FFD400]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center sm:text-left">
          {[
            { value: '150+', label: 'Cities & Towns Covered' },
            { value: '99.4%', label: 'On-Time Delivery SLA' },
            { value: '48 Hrs', label: 'COD Merchant Payouts' },
            { value: '1.8M+', label: 'Monthly Parcels Handled' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#FFD400]">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm font-medium text-[#E5E7EB] leading-snug">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. OUR SERVICES SECTION */}
      <section className="py-16 sm:py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              align="left"
              eyebrow="Our Services"
              title="Tailored Logistics for Individuals & Enterprises"
              subtitle="Whether you are sending an urgent legal envelope or scaling a nationwide e-commerce store, choose the speed and handling tier that fits."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#202124] hover:bg-[#D71920] text-[#FFFFFF] text-sm font-bold transition-colors shrink-0 self-start md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE MS DELIVERY */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose MS Delivery"
            title="Built for Speed, Accountability & Zero Guesswork"
            subtitle="We combine modern sortation hubs, trained express riders, and transparent digital tracking so every shipment stays predictable."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#F7F7F7] border border-[#E5E7EB] hover:border-[#FFD400] rounded-2xl p-6 flex flex-col justify-between transition-all hover:bg-[#FFFFFF] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-3 py-1 rounded-lg bg-[#FFD400] text-[#202124] font-display text-sm font-extrabold">
                      {item.stat}
                    </span>
                    <span className="text-xs font-extrabold text-[#D71920]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-[#202124]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#5F6368] mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="mt-5 h-1 w-12 rounded-full bg-[#D71920]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="py-16 sm:py-20 bg-[#202124] text-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            dark
            eyebrow="How It Works"
            title="From Pickup to Proof of Delivery in 4 Simple Steps"
            subtitle="No queues, no handwritten receipts—book, dispatch, and monitor every parcel from one seamless workflow."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative bg-[#2B2D31] border border-[#3B3E44] hover:border-[#FFD400] rounded-2xl p-6 transition-colors"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="w-11 h-11 rounded-xl bg-[#FFD400] text-[#202124] font-display text-lg font-extrabold flex items-center justify-center">
                    {item.step}
                  </span>
                  <PackageCheck className="w-5 h-5 text-[#D71920]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#FFFFFF]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#D1D5DB] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-extrabold text-sm sm:text-base transition-colors shadow-sm"
            >
              <Truck className="w-5 h-5" />
              <span>Schedule Your First Pickup</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. COVERAGE AREAS */}
      <section className="py-16 sm:py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              align="left"
              eyebrow="Coverage Network"
              title="Major Express Hubs & Daily Linehaul Corridors"
              subtitle="Search our primary regional hubs to check branch counts and same-day dispatch cutoffs."
            />

            <div className="w-full lg:w-80 relative">
              <Search className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={hubFilter}
                onChange={(e) => setHubFilter(e.target.value)}
                placeholder="Filter city or region..."
                aria-label="Filter coverage cities"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium text-[#202124] placeholder:text-[#5F6368] focus:outline-none"
              />
            </div>
          </div>

          {visibleHubs.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-8 text-center">
              <p className="font-display font-bold text-[#202124]">
                No hub matched &ldquo;{hubFilter}&rdquo;
              </p>
              <p className="text-sm text-[#5F6368] mt-1">
                Try searching Karachi, Lahore, Islamabad, Faisalabad, or Sialkot.
              </p>
              <button
                type="button"
                onClick={() => setHubFilter('')}
                className="mt-4 px-4 py-2 rounded-lg bg-[#FFD400] text-[#202124] text-xs font-extrabold cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleHubs.map((hub) => (
                <div
                  key={hub.city}
                  className="bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#202124] rounded-2xl p-5 transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="w-9 h-9 rounded-xl bg-[#FFF7CC] border border-[#FFD400] text-[#202124] flex items-center justify-center shrink-0">
                        <MapPin className="w-4 h-4 text-[#D71920]" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-extrabold text-[#202124]">
                          {hub.city}
                        </h3>
                        <p className="text-xs font-medium text-[#5F6368]">{hub.region}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-[#FFD400] text-[#202124] text-[10px] font-extrabold uppercase">
                      Active
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-xs font-semibold text-[#202124]">
                    <span>{hub.branches} Express Centers</span>
                    <span className="inline-flex items-center gap-1 text-[#D71920]">
                      <Clock className="w-3.5 h-3.5" />
                      Cutoff {hub.cutoff}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Customer Stories"
            title="Trusted by Growing Brands & Corporate Shippers"
            subtitle="Hear why retail founders, operations directors, and daily senders rely on MS Delivery."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="bg-[#F7F7F7] border border-[#E5E7EB] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#FFD400] text-[#FFD400]"
                        />
                      ))}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFFFFF] border border-[#E5E7EB] text-[11px] font-bold text-[#D71920]">
                      {item.metric}
                    </span>
                  </div>
                  <Quote className="w-7 h-7 text-[#FFD400] mb-2" />
                  <p className="text-sm text-[#202124] leading-relaxed font-medium">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                  <p className="font-display text-sm font-extrabold text-[#202124]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#5F6368] mt-0.5">{item.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CONVERSION BANNER */}
      <section className="py-14 bg-[#FFD400] border-t border-[#202124]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#202124] text-[#FFD400] text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              Ready to Dispatch?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#202124] leading-tight">
              Ship Smarter Today with MS Delivery
            </h2>
            <p className="mt-2 text-sm sm:text-base font-medium text-[#202124]/85">
              Book a single doorstep pickup in under a minute or talk to our corporate
              logistics desk for volume COD tariffs.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5 shrink-0">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-extrabold text-sm sm:text-base shadow-sm transition-colors"
            >
              <PackagePlus className="w-5 h-5" />
              <span>Book a Shipment</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#202124] hover:bg-[#2B2D31] text-[#FFFFFF] font-bold text-sm sm:text-base transition-colors"
            >
              <span>Open Corporate Account</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
