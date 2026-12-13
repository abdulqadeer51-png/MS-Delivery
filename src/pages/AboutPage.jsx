import { Link } from 'react-router-dom';
import {
  Award,
  Building2,
  CheckCircle2,
  Compass,
  PackagePlus,
  ShieldCheck,
  Truck,
  Users,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const PILLARS = [
  {
    icon: Compass,
    title: 'Precision Route Engineering',
    description:
      'Every express corridor is timed around cutoffs, automated hub sortation, and live dispatch telemetry so delays are spotted before they happen.',
  },
  {
    icon: ShieldCheck,
    title: 'Accountability at Every Handover',
    description:
      'Tamper-evident seals, barcode chain-of-custody scans, and OTP-verified deliveries protect both personal parcels and commercial stock.',
  },
  {
    icon: Users,
    title: 'Merchant-First COD Ecosystem',
    description:
      'We built MS Delivery to empower online sellers with fast 48-hour bank settlements, automated buyer alerts, and low return-to-origin rates.',
  },
];

const MILESTONES = [
  {
    year: '2019',
    title: 'Foundation & Metro Express',
    detail: 'Launched intra-city express courier operations across Karachi, Lahore, and Islamabad.',
  },
  {
    year: '2021',
    title: 'COD & E-Commerce Hub Expansion',
    detail: 'Introduced 48-hour automated COD settlements and scaled to 85+ cities nationwide.',
  },
  {
    year: '2024',
    title: 'Automated Sortation & Air Linehaul',
    detail: 'Opened high-speed barcode sortation hubs and dedicated overnight air cargo links.',
  },
  {
    year: '2026',
    title: '150+ Cities & Smart Fulfillment',
    detail: 'Operating 220+ express centers, 1,200+ fleet vehicles, and regional 3PL warehousing.',
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#202124] text-[#FFFFFF] py-16 sm:py-20 border-b-4 border-[#FFD400]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider mb-4">
              <Building2 className="w-3.5 h-3.5 text-[#D71920]" />
              About MS Delivery
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Reimagining Courier Reliability Across Every Mile.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
              MS Delivery was founded with a straightforward promise: combine disciplined
              nationwide fleet operations with transparent, customer-friendly technology so
              sending a parcel feels effortless.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title="A Modern Logistics Backbone Built for Commerce & People"
              subtitle="From single documents sent across town to thousands of daily e-commerce COD orders, our teams operate 24/7 to keep commerce moving."
            />
            <ul className="space-y-3 pt-2">
              {[
                '220+ Express drop-off centers and regional cross-dock hubs',
                '1,200+ GPS-tracked delivery vans, linehaul trucks, and express bikes',
                'Dedicated corporate account managers for high-volume shippers',
                '99.4% verified first-attempt delivery performance on express tiers',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm font-semibold text-[#202124]">
                  <CheckCircle2 className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-[#FFD400] rounded-2xl p-6 text-[#202124] shadow-sm">
              <Award className="w-8 h-8 text-[#D71920] mb-3" />
              <h3 className="font-display text-xl font-extrabold">Our Mission</h3>
              <p className="text-sm font-medium mt-2 leading-relaxed text-[#202124]/90">
                To set the benchmark for fast, transparent, and affordable courier delivery
                that empowers businesses and connects families effortlessly.
              </p>
            </div>
            <div className="bg-[#F7F7F7] border border-[#E5E7EB] rounded-2xl p-6 text-[#202124]">
              <Truck className="w-8 h-8 text-[#D71920] mb-3" />
              <h3 className="font-display text-xl font-extrabold">Our Vision</h3>
              <p className="text-sm text-[#5F6368] mt-2 leading-relaxed">
                To become the region&rsquo;s most trusted logistics operating system—powered by
                real-time visibility, smart hubs, and zero-friction last-mile execution.
              </p>
            </div>
            <div className="sm:col-span-2 bg-[#202124] text-[#FFFFFF] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#FFD400]">
                  Service Guarantee
                </p>
                <p className="font-display text-lg font-bold mt-1">
                  Every consignment carries barcode-level auditability from pickup to signature.
                </p>
              </div>
              <Link
                to="/book"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-sm font-bold shrink-0 transition-colors"
              >
                <PackagePlus className="w-4 h-4" />
                <span>Ship Now</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-16 sm:py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Operating Principles"
            title="What Powers Every MS Delivery Route"
            subtitle="Three core standards guide our fleet, technology, and customer support teams."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-7 shadow-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#FFD400] text-[#202124] flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#202124]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#5F6368] mt-2.5 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Growth Timeline */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Journey"
            title="Milestones in Express Logistics"
            subtitle="Steady expansion driven by operational discipline and merchant feedback."
          />

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="bg-[#F7F7F7] border border-[#E5E7EB] rounded-2xl p-6 relative overflow-hidden"
              >
                <span className="inline-block px-3 py-1 rounded-lg bg-[#D71920] text-[#FFFFFF] font-display text-sm font-extrabold mb-4">
                  {item.year}
                </span>
                <h3 className="font-display text-lg font-extrabold text-[#202124]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5F6368] mt-2 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
