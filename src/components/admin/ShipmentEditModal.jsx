import { useState } from 'react';
import { Save, X } from 'lucide-react';

const STATUS_OPTIONS = [
  'Pending',
  'Booked',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Returned',
  'Cancelled',
];

export default function ShipmentEditModal({ shipment, riders = [], onSave, onClose }) {
  const [form, setForm] = useState({
    status: shipment?.status || 'Booked',
    destination: shipment?.destination || '',
    riderName: shipment?.riderName || '',
    codAmount: shipment?.codAmount ?? 0,
    weightKg: shipment?.weightKg ?? 1,
    remark: '',
  });

  if (!shipment) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(shipment.trackingId, form);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#202124]/65 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl animate-fade-up">
        <div className="bg-[#202124] text-[#FFFFFF] px-6 py-4 flex items-center justify-between border-b-4 border-[#FFD400]">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FFD400]">
              Edit Consignment
            </span>
            <h3 className="font-display text-lg font-extrabold">{shipment.trackingId}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit modal"
            className="p-1.5 rounded-lg text-[#D1D5DB] hover:bg-[#2B2D31] hover:text-[#FFFFFF] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Current Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-bold text-[#202124] focus:outline-none"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Assigned Rider / Fleet
              </label>
              <input
                type="text"
                list="rider-suggestions"
                value={form.riderName}
                onChange={(e) => setForm({ ...form, riderName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
              />
              <datalist id="rider-suggestions">
                {riders.map((r) => (
                  <option key={r.id} value={`${r.name} (${r.id})`} />
                ))}
              </datalist>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
              Destination
            </label>
            <input
              type="text"
              value={form.destination}
              onChange={(e) => setForm({ ...form, destination: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                COD Amount (Rs.)
              </label>
              <input
                type="number"
                min="0"
                value={form.codAmount}
                onChange={(e) => setForm({ ...form, codAmount: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Weight (kg)
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={form.weightKg}
                onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-bold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
              Timeline Milestone Note (Optional)
            </label>
            <input
              type="text"
              value={form.remark}
              onChange={(e) => setForm({ ...form, remark: e.target.value })}
              placeholder="e.g. Dispatched from Lahore central sortation hub"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-[#F7F7F7] hover:bg-[#E5E7EB] text-sm font-bold text-[#202124] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-sm font-extrabold text-[#FFFFFF] cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
