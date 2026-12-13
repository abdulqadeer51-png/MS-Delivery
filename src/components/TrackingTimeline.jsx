import {
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  Truck,
  UserCheck,
  Weight,
} from 'lucide-react';
import { STATUS_STYLES } from '../theme/brand';

export default function TrackingTimeline({ shipment }) {
  if (!shipment) return null;

  const badgeStyle = STATUS_STYLES[shipment.status] || STATUS_STYLES.Booked;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Top Summary Card */}
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl overflow-hidden shadow-sm">
        {/* Highlight Banner */}
        <div className="bg-[#202124] text-[#FFFFFF] px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-4 border-[#FFD400]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#FFD400]">
                Airway Bill
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${badgeStyle.badgeBg} ${badgeStyle.badgeText}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${badgeStyle.dot}`} />
                {shipment.status}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
              {shipment.trackingId}
            </h2>
          </div>

          <div className="flex flex-col md:items-end">
            <span className="text-xs uppercase tracking-wider text-[#E5E7EB]">
              Estimated Delivery
            </span>
            <span className="font-display text-lg font-bold text-[#FFD400] mt-0.5">
              {shipment.estimatedDelivery}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-5 pb-4 bg-[#F7F7F7] border-b border-[#E5E7EB]">
          <div className="flex items-center justify-between text-xs font-bold text-[#202124] mb-2">
            <span>Booked</span>
            <span>In Transit</span>
            <span>Out for Delivery</span>
            <span>Delivered</span>
          </div>
          <div className="w-full h-3 rounded-full bg-[#E5E7EB] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${shipment.progressPercent}%`,
                background:
                  shipment.status === 'Delivered'
                    ? '#FFD400'
                    : 'linear-gradient(90deg, #FFD400 0%, #D71920 100%)',
              }}
            />
          </div>
        </div>

        {/* Shipment Metadata Grid */}
        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFF7CC] border border-[#FFD400] text-[#202124] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                Origin
              </p>
              <p className="text-sm font-bold text-[#202124] mt-0.5">{shipment.origin}</p>
              <p className="text-xs text-[#5F6368] mt-0.5">{shipment.senderName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FDECEC] border border-[#D71920]/30 text-[#D71920] flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                Destination
              </p>
              <p className="text-sm font-bold text-[#202124] mt-0.5">{shipment.destination}</p>
              <p className="text-xs text-[#5F6368] mt-0.5">{shipment.receiverName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-[#202124] flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                Service &amp; Weight
              </p>
              <p className="text-sm font-bold text-[#202124] mt-0.5">{shipment.serviceType}</p>
              <p className="text-xs text-[#5F6368] mt-0.5 inline-flex items-center gap-1">
                <Weight className="w-3.5 h-3.5" />
                {shipment.weightKg} kg • {shipment.pieces} {shipment.pieces > 1 ? 'Pieces' : 'Piece'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-[#202124] flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                Assigned Fleet / COD
              </p>
              <p className="text-sm font-bold text-[#202124] mt-0.5">{shipment.riderName}</p>
              <p className="text-xs font-semibold text-[#D71920] mt-0.5">
                {shipment.codAmount > 0
                  ? `COD: Rs. ${shipment.codAmount.toLocaleString()}`
                  : 'Prepaid Consignment'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Tracking Timeline */}
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-display text-xl font-extrabold text-[#202124]">
              Shipment Journey Timeline
            </h3>
            <p className="text-sm text-[#5F6368] mt-0.5">
              Booked on {shipment.bookedDate} • Live hub-to-hub scan history
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF7CC] text-[#202124] text-xs font-bold border border-[#FFD400]">
            <Clock className="w-3.5 h-3.5 text-[#D71920]" />
            Latest Scan First
          </span>
        </div>

        <ol className="relative space-y-6">
          {shipment.timeline.map((event, index) => {
            const isCurrent = event.current;
            return (
              <li key={`${event.title}-${index}`} className="relative pl-10">
                {/* Vertical connector line */}
                {index !== shipment.timeline.length - 1 && (
                  <span
                    className="absolute left-[15px] top-8 bottom-[-24px] w-0.5 bg-[#E5E7EB]"
                    aria-hidden="true"
                  />
                )}

                {/* Node indicator */}
                <span
                  className={`absolute left-0 top-0.5 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    isCurrent
                      ? 'bg-[#D71920] border-[#FFD400] text-[#FFFFFF] shadow-sm'
                      : 'bg-[#FFD400] border-[#202124] text-[#202124]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </span>

                <div
                  className={`rounded-xl p-4 border transition-colors ${
                    isCurrent
                      ? 'bg-[#FFF7CC]/55 border-[#FFD400]'
                      : 'bg-[#F7F7F7] border-[#E5E7EB]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <h4 className="font-display text-base font-bold text-[#202124] flex items-center gap-2">
                      {event.title}
                      {isCurrent && (
                        <span className="px-2 py-0.5 rounded-md bg-[#D71920] text-[#FFFFFF] text-[10px] font-bold uppercase tracking-wider">
                          Latest
                        </span>
                      )}
                    </h4>
                    <span className="text-xs font-semibold text-[#5F6368]">{event.timestamp}</span>
                  </div>
                  <p className="text-xs font-bold text-[#D71920] mt-1">{event.location}</p>
                  <p className="text-sm text-[#5F6368] mt-1.5 leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
