import { Printer, X } from 'lucide-react';
import TrackingTimeline from '../TrackingTimeline';

export default function ShipmentDetailModal({ shipment, onClose }) {
  if (!shipment) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202124]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#F7F7F7] border-2 border-[#202124] rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-fade-up">
        <div className="bg-[#202124] text-[#FFFFFF] px-6 py-4 flex items-center justify-between gap-4 border-b-4 border-[#FFD400]">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFD400]">
              Consignment Details
            </span>
            <h3 className="font-display text-lg font-extrabold">{shipment.trackingId}</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] text-xs font-extrabold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details modal"
              className="p-2 rounded-xl bg-[#2B2D31] hover:bg-[#D71920] text-[#FFFFFF] cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto">
          <TrackingTimeline shipment={shipment} />
        </div>
      </div>
    </div>
  );
}
