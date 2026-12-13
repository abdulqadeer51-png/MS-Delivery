import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Check, PackagePlus, PhoneCall } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { calculateShipmentQuote, SERVICES_LIST } from '../data/courierData';

export default function ServicesPage() {
  const [calcService, setCalcService] = useState(SERVICES_LIST[0].name);
  const [calcWeight, setCalcWeight] = useState(2);
  const [calcInsured, setCalcInsured] = useState(false);

  const quote = calculateShipmentQuote({
    serviceType: calcService,
    weightKg: calcWeight,
    insured: calcInsured,
  });

  return (
    <div>
      {/* Header */}
      <section className="bg-[#202124] text-[#FFFFFF] py-16 sm:py-20 border-b-4 border-[#FFD400]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider mb-4">
              Our Services
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Courier, COD &amp; Freight Solutions Built Around Your Schedule.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
              Choose from same-day city dispatch, overnight air express, e-commerce COD
              fulfillment, or heavy overland cargo—all backed by live tracking.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-extrabold text-sm transition-colors"
            >
              <PackagePlus className="w-4 h-4" />
              <span>Book a Shipment</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] font-extrabold text-sm transition-colors"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Request Corporate Tariff</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid with Feature Lists */}
      <section className="py-16 sm:py-20 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Complete Portfolio"
            title="Six Specialized Delivery Tiers"
            subtitle="Transparent transit windows, dedicated handling standards, and instant online booking."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_LIST.map((service) => (
              <ServiceCard key={service.id} service={service} showFeatures />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quick Rate Estimator */}
      <section className="py-16 sm:py-20 bg-[#FFFFFF]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#202124] text-[#FFFFFF] rounded-3xl p-6 sm:p-10 border-b-4 border-[#FFD400] shadow-lg">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-[#FFD400] text-[#202124] flex items-center justify-center">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-extrabold">
                  Instant Rate Estimator
                </h2>
                <p className="text-sm text-[#D1D5DB]">
                  Preview estimated shipping charges before booking your consignment.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label
                    htmlFor="calc-service"
                    className="block text-xs font-bold uppercase tracking-wider text-[#FFD400] mb-1.5"
                  >
                    Select Service Tier
                  </label>
                  <select
                    id="calc-service"
                    value={calcService}
                    onChange={(e) => setCalcService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#2B2D31] border border-[#3E4046] text-sm font-semibold text-[#FFFFFF] focus:outline-none focus:border-[#FFD400]"
                  >
                    {SERVICES_LIST.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} ({s.transitTime})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="calc-weight"
                      className="block text-xs font-bold uppercase tracking-wider text-[#FFD400] mb-1.5"
                    >
                      Parcel Weight (kg)
                    </label>
                    <input
                      id="calc-weight"
                      type="number"
                      min="0.5"
                      max="500"
                      step="0.5"
                      value={calcWeight}
                      onChange={(e) => setCalcWeight(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#2B2D31] border border-[#3E4046] text-sm font-semibold text-[#FFFFFF] focus:outline-none focus:border-[#FFD400]"
                    />
                  </div>

                  <div className="flex items-end">
                    <label className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-[#2B2D31] border border-[#3E4046] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={calcInsured}
                        onChange={(e) => setCalcInsured(e.target.checked)}
                        className="w-4 h-4 accent-[#FFD400]"
                      />
                      <span className="text-sm font-semibold text-[#FFFFFF]">
                        Add Transit Insurance
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FFFFFF] text-[#202124] rounded-2xl p-6">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#D71920]">
                  Estimated Shipping Cost
                </p>
                <p className="font-display text-3xl sm:text-4xl font-extrabold text-[#202124] mt-1">
                  Rs. {quote.total.toLocaleString()}
                </p>
                <div className="mt-4 pt-3 border-t border-[#E5E7EB] space-y-1.5 text-xs text-[#5F6368]">
                  <div className="flex justify-between">
                    <span>Base Tariff</span>
                    <span className="font-bold text-[#202124]">Rs. {quote.base.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Additional Weight</span>
                    <span className="font-bold text-[#202124]">
                      Rs. {quote.weightCharge.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fuel &amp; Handling (8%)</span>
                    <span className="font-bold text-[#202124]">
                      Rs. {quote.fuelSurcharge.toLocaleString()}
                    </span>
                  </div>
                  {calcInsured && (
                    <div className="flex justify-between">
                      <span>Transit Insurance</span>
                      <span className="font-bold text-[#202124]">
                        Rs. {quote.insuranceFee.toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>

                <Link
                  to={`/book?service=${encodeURIComponent(calcService)}`}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-sm font-extrabold transition-colors"
                >
                  <PackagePlus className="w-4 h-4" />
                  <span>Book at This Rate</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLA Comparison Table */}
      <section className="py-14 bg-[#F7F7F7] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Service Comparison"
            title="Compare Transit Speeds & Weight Limits"
          />

          <div className="mt-10 bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#202124] text-[#FFFFFF] text-xs uppercase tracking-wider">
                    <th className="py-4 px-5 font-bold">Service</th>
                    <th className="py-4 px-5 font-bold">Transit SLA</th>
                    <th className="py-4 px-5 font-bold">Max Weight</th>
                    <th className="py-4 px-5 font-bold">Starting Rate</th>
                    <th className="py-4 px-5 font-bold">Live Tracking</th>
                    <th className="py-4 px-5 font-bold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] text-sm">
                  {SERVICES_LIST.map((service) => (
                    <tr key={service.id} className="hover:bg-[#FFF7CC]/30 transition-colors">
                      <td className="py-4 px-5 font-bold text-[#202124]">{service.name}</td>
                      <td className="py-4 px-5 font-semibold text-[#D71920]">{service.transitTime}</td>
                      <td className="py-4 px-5 text-[#5F6368]">{service.weightLimit}</td>
                      <td className="py-4 px-5 font-bold text-[#202124]">
                        Rs. {service.baseRate.toLocaleString()}
                      </td>
                      <td className="py-4 px-5">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFD400] text-[#202124] text-xs font-bold">
                          <Check className="w-3.5 h-3.5" />
                          Included
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <Link
                          to={`/book?service=${encodeURIComponent(service.name)}`}
                          className="text-xs font-extrabold text-[#D71920] hover:underline"
                        >
                          Book Now &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
