import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  MapPin,
  Package,
  PackagePlus,
  Printer,
  ShieldCheck,
  User,
} from 'lucide-react';
import {
  calculateShipmentQuote,
  CITIES,
  saveNewShipment,
  SERVICES_LIST,
} from '../data/courierData';

export default function BookShipmentPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');
  const matchedService =
    SERVICES_LIST.find((s) => s.name === initialService)?.name || SERVICES_LIST[0].name;

  const [form, setForm] = useState({
    senderName: '',
    senderPhone: '',
    senderCity: 'Karachi',
    senderAddress: '',
    receiverName: '',
    receiverPhone: '',
    receiverCity: 'Lahore',
    receiverAddress: '',
    serviceType: matchedService,
    weightKg: '1.5',
    pieces: '1',
    parcelDescription: 'Apparel & Retail Box',
    pickupType: 'Doorstep Rider Pickup',
    paymentMethod: 'Prepaid',
    codAmount: '',
    insured: true,
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [bookedRecord, setBookedRecord] = useState(null);

  const quote = useMemo(
    () =>
      calculateShipmentQuote({
        serviceType: form.serviceType,
        weightKg: form.weightKg,
        codAmount: form.codAmount,
        insured: form.insured,
      }),
    [form.serviceType, form.weightKg, form.codAmount, form.insured]
  );

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  const validate = () => {
    const next = {};
    if (!form.senderName.trim()) next.senderName = 'Sender name is required.';
    if (!form.senderPhone.trim()) next.senderPhone = 'Sender phone is required.';
    if (!form.senderAddress.trim()) next.senderAddress = 'Pickup address is required.';
    if (!form.receiverName.trim()) next.receiverName = 'Receiver name is required.';
    if (!form.receiverPhone.trim()) next.receiverPhone = 'Receiver phone is required.';
    if (!form.receiverAddress.trim()) next.receiverAddress = 'Delivery address is required.';
    if (!form.weightKg || Number(form.weightKg) <= 0) {
      next.weightKg = 'Weight must be greater than 0 kg.';
    }
    if (form.paymentMethod === 'COD' && (!form.codAmount || Number(form.codAmount) <= 0)) {
      next.codAmount = 'Enter the COD collection amount.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setTimeout(() => {
      const record = saveNewShipment({
        ...form,
        estimatedCost: quote.total,
      });
      setSubmitting(false);
      setBookedRecord(record);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 700);
  };

  if (bookedRecord) {
    return (
      <div className="bg-[#F7F7F7] min-h-[calc(100vh-140px)] py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-up">
          <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-3xl overflow-hidden shadow-lg">
            <div className="bg-[#202124] text-[#FFFFFF] p-6 sm:p-8 border-b-4 border-[#FFD400] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#FFD400] text-[#202124] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#FFD400]">
                    Booking Confirmed
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
                    Airway Bill Ready
                  </h1>
                </div>
              </div>

              <div className="bg-[#2B2D31] border border-[#FFD400] rounded-xl px-4 py-2.5 text-left sm:text-right">
                <p className="text-[11px] uppercase tracking-wider text-[#D1D5DB]">
                  Tracking Number
                </p>
                <p className="font-display text-xl font-extrabold text-[#FFD400]">
                  {bookedRecord.trackingId}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F7F7F7] border border-[#E5E7EB] rounded-2xl p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                    From (Sender)
                  </p>
                  <p className="text-sm font-extrabold text-[#202124] mt-1">
                    {bookedRecord.senderName}
                  </p>
                  <p className="text-xs text-[#5F6368] mt-0.5">{bookedRecord.origin}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                    To (Receiver)
                  </p>
                  <p className="text-sm font-extrabold text-[#202124] mt-1">
                    {bookedRecord.receiverName}
                  </p>
                  <p className="text-xs text-[#5F6368] mt-0.5">{bookedRecord.destination}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                    Service &amp; ETA
                  </p>
                  <p className="text-sm font-bold text-[#202124] mt-1">
                    {bookedRecord.serviceType}
                  </p>
                  <p className="text-xs font-semibold text-[#D71920]">
                    {bookedRecord.estimatedDelivery}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                    Shipping Charges
                  </p>
                  <p className="text-sm font-extrabold text-[#202124] mt-1">
                    Rs. {(bookedRecord.estimatedCost || quote.total).toLocaleString()}
                  </p>
                  <p className="text-xs text-[#5F6368]">
                    {bookedRecord.codAmount > 0
                      ? `COD Collection: Rs. ${bookedRecord.codAmount.toLocaleString()}`
                      : 'Prepaid Booking'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/track?id=${encodeURIComponent(bookedRecord.trackingId)}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-extrabold text-sm transition-colors"
                >
                  <span>Track This Shipment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] font-extrabold text-sm transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBookedRecord(null)}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border-2 border-[#202124] text-[#202124] hover:bg-[#F7F7F7] font-bold text-sm transition-colors cursor-pointer"
                >
                  <PackagePlus className="w-4 h-4" />
                  <span>Book Another</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F7F7] min-h-[calc(100vh-140px)]">
      {/* Header */}
      <section className="bg-[#202124] text-[#FFFFFF] py-12 sm:py-14 border-b-4 border-[#FFD400]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider mb-3">
            <PackagePlus className="w-3.5 h-3.5 text-[#D71920]" />
            Online Dispatch
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
            Book a Shipment in Minutes
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#D1D5DB] max-w-2xl">
            Schedule a doorstep rider pickup or center drop-off with instant airway bill
            generation and live rate calculation.
          </p>
        </div>
      </section>

      {/* Form & Sticky Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8" noValidate>
          <div className="lg:col-span-8 space-y-6">
            {/* 1. Sender Details */}
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#E5E7EB]">
                <span className="w-8 h-8 rounded-lg bg-[#FFD400] text-[#202124] font-display font-extrabold text-sm flex items-center justify-center">
                  1
                </span>
                <User className="w-5 h-5 text-[#D71920]" />
                <h2 className="font-display text-lg font-extrabold text-[#202124]">
                  Sender Information (Pickup)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Sender Full Name / Business *
                  </label>
                  <input
                    type="text"
                    value={form.senderName}
                    onChange={(e) => updateField('senderName', e.target.value)}
                    placeholder="e.g. Saad Enterprises"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                  {errors.senderName && (
                    <p className="text-xs font-semibold text-[#D71920] mt-1">{errors.senderName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Sender Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={form.senderPhone}
                    onChange={(e) => updateField('senderPhone', e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                  {errors.senderPhone && (
                    <p className="text-xs font-semibold text-[#D71920] mt-1">
                      {errors.senderPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Origin City *
                  </label>
                  <select
                    value={form.senderCity}
                    onChange={(e) => updateField('senderCity', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Pickup Street Address *
                  </label>
                  <input
                    type="text"
                    value={form.senderAddress}
                    onChange={(e) => updateField('senderAddress', e.target.value)}
                    placeholder="House / Office #, Street, Block"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                  {errors.senderAddress && (
                    <p className="text-xs font-semibold text-[#D71920] mt-1">
                      {errors.senderAddress}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 2. Receiver Details */}
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#E5E7EB]">
                <span className="w-8 h-8 rounded-lg bg-[#FFD400] text-[#202124] font-display font-extrabold text-sm flex items-center justify-center">
                  2
                </span>
                <MapPin className="w-5 h-5 text-[#D71920]" />
                <h2 className="font-display text-lg font-extrabold text-[#202124]">
                  Receiver Information (Delivery)
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Receiver Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.receiverName}
                    onChange={(e) => updateField('receiverName', e.target.value)}
                    placeholder="e.g. Ayesha Khan"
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
                    Receiver Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={form.receiverPhone}
                    onChange={(e) => updateField('receiverPhone', e.target.value)}
                    placeholder="0321-7654321"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                  {errors.receiverPhone && (
                    <p className="text-xs font-semibold text-[#D71920] mt-1">
                      {errors.receiverPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Destination City *
                  </label>
                  <select
                    value={form.receiverCity}
                    onChange={(e) => updateField('receiverCity', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Delivery Street Address *
                  </label>
                  <input
                    type="text"
                    value={form.receiverAddress}
                    onChange={(e) => updateField('receiverAddress', e.target.value)}
                    placeholder="Plot / Flat #, Sector, Landmark"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                  {errors.receiverAddress && (
                    <p className="text-xs font-semibold text-[#D71920] mt-1">
                      {errors.receiverAddress}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* 3. Parcel & Service Details */}
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
              <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-[#E5E7EB]">
                <span className="w-8 h-8 rounded-lg bg-[#FFD400] text-[#202124] font-display font-extrabold text-sm flex items-center justify-center">
                  3
                </span>
                <Package className="w-5 h-5 text-[#D71920]" />
                <h2 className="font-display text-lg font-extrabold text-[#202124]">
                  Parcel &amp; Service Options
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Courier Service Type
                  </label>
                  <select
                    value={form.serviceType}
                    onChange={(e) => updateField('serviceType', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-semibold focus:outline-none"
                  >
                    {SERVICES_LIST.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name} — {s.transitTime} (Base Rs. {s.baseRate})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    value={form.weightKg}
                    onChange={(e) => updateField('weightKg', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                  {errors.weightKg && (
                    <p className="text-xs font-semibold text-[#D71920] mt-1">{errors.weightKg}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Number of Pieces
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={form.pieces}
                    onChange={(e) => updateField('pieces', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Pickup Mode
                  </label>
                  <select
                    value={form.pickupType}
                    onChange={(e) => updateField('pickupType', e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  >
                    <option>Doorstep Rider Pickup</option>
                    <option>Drop-off at MS Express Center</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Payment Mode
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Prepaid', 'COD'].map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => updateField('paymentMethod', mode)}
                        className={`py-2.5 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                          form.paymentMethod === mode
                            ? 'bg-[#FFD400] border-[#202124] text-[#202124]'
                            : 'bg-[#F7F7F7] border-[#E5E7EB] text-[#5F6368]'
                        }`}
                      >
                        {mode === 'COD' ? 'Cash on Delivery' : 'Prepaid'}
                      </button>
                    ))}
                  </div>
                </div>

                {form.paymentMethod === 'COD' && (
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#D71920] mb-1.5">
                      COD Collection Amount (Rs.) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={form.codAmount}
                      onChange={(e) => updateField('codAmount', e.target.value)}
                      placeholder="e.g. 4500"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFF7CC]/50 border border-[#FFD400] focus:border-[#202124] text-sm font-bold focus:outline-none"
                    />
                    {errors.codAmount && (
                      <p className="text-xs font-semibold text-[#D71920] mt-1">
                        {errors.codAmount}
                      </p>
                    )}
                  </div>
                )}

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5">
                    Package Contents Description
                  </label>
                  <input
                    type="text"
                    value={form.parcelDescription}
                    onChange={(e) => updateField('parcelDescription', e.target.value)}
                    placeholder="Documents, Electronics, Garments..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 pt-1">
                  <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.insured}
                      onChange={(e) => updateField('insured', e.target.checked)}
                      className="w-4 h-4 accent-[#D71920]"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-[#202124]">
                      Protect shipment with MS Transit Insurance (recommended for electronics &amp;
                      fragile goods)
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Quote & Submit Card */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 bg-[#202124] text-[#FFFFFF] rounded-2xl p-6 border-b-4 border-[#FFD400] shadow-lg space-y-5">
              <div>
                <span className="px-2.5 py-1 rounded-md bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
                  Live Tariff Summary
                </span>
                <h3 className="font-display text-xl font-extrabold mt-3">
                  {form.senderCity} &rarr; {form.receiverCity}
                </h3>
                <p className="text-xs text-[#D1D5DB] mt-0.5">{form.serviceType}</p>
              </div>

              <div className="space-y-2.5 text-sm border-t border-b border-[#34373D] py-4">
                <div className="flex justify-between text-[#D1D5DB]">
                  <span>Base Rate</span>
                  <span className="font-bold text-[#FFFFFF]">
                    Rs. {quote.base.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#D1D5DB]">
                  <span>Weight Charge ({form.weightKg || 0.5} kg)</span>
                  <span className="font-bold text-[#FFFFFF]">
                    Rs. {quote.weightCharge.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#D1D5DB]">
                  <span>Fuel &amp; Hub Handling</span>
                  <span className="font-bold text-[#FFFFFF]">
                    Rs. {quote.fuelSurcharge.toLocaleString()}
                  </span>
                </div>
                {form.insured && (
                  <div className="flex justify-between text-[#D1D5DB]">
                    <span>Transit Protection</span>
                    <span className="font-bold text-[#FFFFFF]">
                      Rs. {quote.insuranceFee.toLocaleString()}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-sm font-bold text-[#D1D5DB]">Estimated Total</span>
                <span className="font-display text-3xl font-extrabold text-[#FFD400]">
                  Rs. {quote.total.toLocaleString()}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#D71920] hover:bg-[#B8141A] disabled:opacity-60 text-[#FFFFFF] font-extrabold text-sm sm:text-base transition-colors cursor-pointer shadow-sm"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating Airway Bill...</span>
                  </>
                ) : (
                  <>
                    <PackagePlus className="w-5 h-5" />
                    <span>Confirm &amp; Book Shipment</span>
                  </>
                )}
              </button>

              <p className="text-xs text-[#9CA3AF] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FFD400] shrink-0" />
                <span>
                  Generates an instant trackable airway bill stored locally for Stage 1 testing.
                </span>
              </p>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
