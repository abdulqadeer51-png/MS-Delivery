import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, PackagePlus } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { CITIES, SERVICES_LIST } from '../../data/courierData';

export default function CreateShipmentAdminPage() {
  const { addShipment, riders } = useAdmin();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    senderName: '',
    receiverName: '',
    origin: 'Karachi Central Hub',
    destination: 'Lahore Gulberg III',
    serviceType: SERVICES_LIST[0].name,
    status: 'Booked',
    weightKg: '1.5',
    pieces: '1',
    codAmount: '0',
    riderName: riders[0] ? `${riders[0].name} (${riders[0].id})` : '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    if (!form.senderName.trim()) nextErrors.senderName = 'Sender name is required.';
    if (!form.receiverName.trim()) nextErrors.receiverName = 'Receiver name is required.';
    if (!form.origin.trim()) nextErrors.origin = 'Origin is required.';
    if (!form.destination.trim()) nextErrors.destination = 'Destination is required.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const record = addShipment(form);
    setCreated(record);
  };

  return (
    <div className="max-w-4xl space-y-6 animate-fade-up">
      <div className="flex items-center justify-between gap-4">
        <div>
          <Link
            to="/admin/shipments"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#D71920] hover:underline mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Shipments</span>
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124]">
            Create New Shipment
          </h1>
          <p className="text-sm text-[#5F6368]">
            Generate a new consignment airway bill directly from the admin operations desk.
          </p>
        </div>
      </div>

      {created ? (
        <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-2xl p-8 text-center shadow-sm space-y-4">
          <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FFD400] text-[#202124] flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#202124]">
            Shipment Created: {created.trackingId}
          </h2>
          <p className="text-sm text-[#5F6368] max-w-md mx-auto">
            {created.senderName} &rarr; {created.receiverName} ({created.origin} to{' '}
            {created.destination}) has been added to the active ledger.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('/admin/shipments')}
              className="px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer"
            >
              View in All Shipments
            </button>
            <button
              type="button"
              onClick={() => setCreated(null)}
              className="px-5 py-2.5 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] text-xs font-extrabold cursor-pointer"
            >
              Create Another
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-xs space-y-5"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Sender Name / Merchant *
              </label>
              <input
                type="text"
                value={form.senderName}
                onChange={(e) => setForm({ ...form, senderName: e.target.value })}
                placeholder="e.g. UrbanThreads Retail"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
              />
              {errors.senderName && (
                <p className="text-xs font-semibold text-[#D71920] mt-1">{errors.senderName}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Receiver Name *
              </label>
              <input
                type="text"
                value={form.receiverName}
                onChange={(e) => setForm({ ...form, receiverName: e.target.value })}
                placeholder="e.g. Bilal Ahmed"
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
              />
              {errors.receiverName && (
                <p className="text-xs font-semibold text-[#D71920] mt-1">
                  {errors.receiverName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Origin Hub / Address *
              </label>
              <input
                type="text"
                list="city-hub-list"
                value={form.origin}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
              />
              <datalist id="city-hub-list">
                {CITIES.map((city) => (
                  <option key={city} value={`${city} Central Hub`} />
                ))}
              </datalist>
              {errors.origin && (
                <p className="text-xs font-semibold text-[#D71920] mt-1">{errors.origin}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Destination Hub / Address *
              </label>
              <input
                type="text"
                list="city-hub-list"
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
              />
              {errors.destination && (
                <p className="text-xs font-semibold text-[#D71920] mt-1">{errors.destination}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Service Type
              </label>
              <select
                value={form.serviceType}
                onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-semibold focus:outline-none"
              >
                {SERVICES_LIST.map((srv) => (
                  <option key={srv.id} value={srv.name}>
                    {srv.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Initial Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-semibold focus:outline-none"
              >
                <option value="Pending">Pending</option>
                <option value="Booked">Booked</option>
                <option value="In Transit">In Transit</option>
                <option value="Out for Delivery">Out for Delivery</option>
              </select>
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
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                COD Amount (Rs.)
              </label>
              <input
                type="number"
                min="0"
                value={form.codAmount}
                onChange={(e) => setForm({ ...form, codAmount: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-bold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Assign Rider / Fleet
              </label>
              <select
                value={form.riderName}
                onChange={(e) => setForm({ ...form, riderName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
              >
                <option value="Awaiting Dispatch Assignment">Awaiting Dispatch Assignment</option>
                {riders.map((r) => (
                  <option key={r.id} value={`${r.name} (${r.id})`}>
                    {r.name} — {r.branch}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                Pieces
              </label>
              <input
                type="number"
                min="1"
                value={form.pieces}
                onChange={(e) => setForm({ ...form, pieces: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
              Dispatch Instructions / Notes
            </label>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Fragile handling, call consignee before arrival..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-sm font-medium focus:outline-none"
            />
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-end gap-3">
            <Link
              to="/admin/shipments"
              className="px-5 py-3 rounded-xl bg-[#F7F7F7] hover:bg-[#E5E7EB] text-xs font-bold text-[#202124]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer transition-colors"
            >
              <PackagePlus className="w-4 h-4" />
              <span>Generate Airway Bill</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
