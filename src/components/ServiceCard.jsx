import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Boxes,
  Clock,
  Globe,
  Plane,
  Truck,
  Wallet,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  'overnight-express': Plane,
  'cod-ecommerce': Wallet,
  'same-day': Zap,
  'overland-cargo': Truck,
  'international-air': Globe,
  warehousing: Boxes,
};

export default function ServiceCard({ service, showFeatures = false }) {
  const Icon = ICON_MAP[service.id] || Truck;

  return (
    <div className="group bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#202124] rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(32,33,36,0.08)]">
      <div>
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#FFD400] text-[#202124] flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <Icon className="w-6 h-6" />
          </div>
          {service.badge && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-[#F7F7F7] text-[#202124] border border-[#E5E7EB]">
              {service.badge}
            </span>
          )}
        </div>

        <p className="text-xs font-bold uppercase tracking-wider text-[#D71920]">
          {service.tagline}
        </p>
        <h3 className="font-display text-xl font-extrabold text-[#202124] mt-1">
          {service.name}
        </h3>
        <p className="text-sm text-[#5F6368] mt-2.5 leading-relaxed">
          {service.description}
        </p>

        {showFeatures && service.features && (
          <ul className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4">
            {service.features.map((feat) => (
              <li key={feat} className="text-xs font-medium text-[#202124] flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D71920] shrink-0" />
                {feat}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#202124]">
          <Clock className="w-4 h-4 text-[#D71920]" />
          <span>{service.transitTime}</span>
        </div>

        <Link
          to={`/book?service=${encodeURIComponent(service.name)}`}
          className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D71920] hover:text-[#B8141A] group-hover:translate-x-0.5 transition-transform"
        >
          <span>Book Service</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
