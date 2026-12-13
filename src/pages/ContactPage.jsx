import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  PhoneCall,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { COVERAGE_HUBS } from '../data/courierData';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  topic: 'Parcel Support & Tracking',
  trackingRef: '',
  message: '',
};

const FAQS = [
  {
    q: 'How fast are Cash on Delivery (COD) settlements?',
    a: 'Registered MS Delivery merchants receive automated bank transfers every 48 hours after parcel delivery verification.',
  },
  {
    q: 'What is the cutoff time for Overnight Express pickup?',
    a: 'Most metro hubs accept same-day overnight linehaul bookings up to 7:30 PM – 8:30 PM. Check your local hub cutoff below.',
  },
  {
    q: 'How do I claim transit insurance for a damaged parcel?',
    a: 'Contact our claims desk within 24 hours of delivery with your airway bill ID and parcel photos via this form or UAN 111-673-354.',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedTicket, setSubmittedTicket] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim() || !form.email.includes('@')) {
      nextErrors.email = 'Valid email address is required.';
    }
    if (!form.phone.trim()) nextErrors.phone = 'Contact phone number is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please provide at least 10 characters describing your request.';
    }
    return nextErrors;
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
      setSubmitting(false);
      setSubmittedTicket(`MSD-${Math.floor(10000 + Math.random() * 90000)}`);
      setForm(INITIAL_FORM);
    }, 650);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#202124] text-[#FFFFFF] py-16 sm:py-20 border-b-4 border-[#FFD400]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider mb-4">
              <MessageSquare className="w-3.5 h-3.5 text-[#D71920]" />
              Contact &amp; Support
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
              We&rsquo;re Here to Keep Your Deliveries Moving.
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] leading-relaxed">
              Reach our parcel support desk, schedule a corporate COD onboarding call, or
              locate your nearest regional hub.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-16 bg-[#F7F7F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 space-y-5 shadow-xs">
              <h2 className="font-display text-xl font-extrabold text-[#202124]">
                Direct Support Channels
              </h2>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#FFD400] text-[#202124] flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                    24/7 Helpline UAN
                  </p>
                  <p className="font-display text-lg font-extrabold text-[#202124]">
                    +92 (21) 111-673-354
                  </p>
                  <p className="text-xs text-[#5F6368]">
                    Mon–Sat: 8:00 AM – 10:00 PM • Sun: 10:00 AM – 6:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#FDECEC] text-[#D71920] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                    Support &amp; Corporate Desk
                  </p>
                  <p className="font-display text-base font-extrabold text-[#202124]">
                    support@msdelivery.pk
                  </p>
                  <p className="text-xs text-[#5F6368]">
                    Corporate onboarding: sales@msdelivery.pk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#202124] text-[#FFD400] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5F6368]">
                    National Headquarters
                  </p>
                  <p className="font-display text-sm font-bold text-[#202124]">
                    Plot 14-B, Shahrah-e-Faisal Logistics Park, Karachi
                  </p>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 space-y-4 shadow-xs">
              <h3 className="font-display text-lg font-extrabold text-[#202124]">
                Quick Answers
              </h3>
              <div className="space-y-4">
                {FAQS.map((faq) => (
                  <div key={faq.q} className="border-b border-[#E5E7EB] last:border-b-0 pb-3 last:pb-0">
                    <p className="text-sm font-bold text-[#202124]">{faq.q}</p>
                    <p className="text-xs text-[#5F6368] mt-1 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-2xl font-extrabold text-[#202124]">
                Send Us a Message
              </h2>
              <p className="text-sm text-[#5F6368] mt-1">
                Need help with a tracking number or corporate shipping rates? Our team
                responds within 2 business hours.
              </p>

              {submittedTicket ? (
                <div className="mt-6 bg-[#FFF7CC] border-2 border-[#FFD400] rounded-2xl p-6 text-center animate-fade-up">
                  <div className="mx-auto w-12 h-12 rounded-xl bg-[#202124] text-[#FFD400] flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#202124]">
                    Inquiry Received!
                  </h3>
                  <p className="text-sm text-[#202124]/85 mt-1.5">
                    Your support ticket reference is{' '}
                    <span className="font-extrabold text-[#D71920]">{submittedTicket}</span>.
                    An MS Delivery specialist will reach out shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedTicket(null)}
                    className="mt-5 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-sm font-bold cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Ali Raza"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="text-xs font-semibold text-[#D71920] mt-1">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="0300-1234567"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="text-xs font-semibold text-[#D71920] mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs font-semibold text-[#D71920] mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                      >
                        Inquiry Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={form.topic}
                        onChange={(e) => setForm({ ...form, topic: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                      >
                        <option>Parcel Support &amp; Tracking</option>
                        <option>Corporate / COD Account Setup</option>
                        <option>Pickup Reschedule</option>
                        <option>Claims &amp; Billing</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-ref"
                      className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                    >
                      Tracking Number (Optional)
                    </label>
                    <input
                      id="contact-ref"
                      type="text"
                      value={form.trackingRef}
                      onChange={(e) => setForm({ ...form, trackingRef: e.target.value })}
                      placeholder="e.g. MS-8849201"
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#202124] mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us how we can assist with your shipment or business account..."
                      className="w-full px-4 py-3 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="text-xs font-semibold text-[#D71920] mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] disabled:opacity-60 text-[#FFFFFF] font-extrabold text-sm transition-colors cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting Ticket...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Regional Express Hubs Directory */}
      <section className="py-16 bg-[#FFFFFF] border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Hub Directory"
            title="Regional Express Centers"
            subtitle="Drop off shipments or collect held parcels at any primary MS Delivery terminal."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COVERAGE_HUBS.slice(0, 6).map((hub) => (
              <div
                key={hub.city}
                className="bg-[#F7F7F7] border border-[#E5E7EB] rounded-2xl p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-extrabold text-[#202124]">
                    {hub.city}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFD400] text-[#202124] text-xs font-bold">
                    {hub.branches} Branches
                  </span>
                </div>
                <p className="text-xs font-bold text-[#D71920]">{hub.region}</p>
                <p className="text-xs text-[#5F6368] leading-relaxed">{hub.address}</p>
                <p className="text-xs font-semibold text-[#202124] inline-flex items-center gap-1 pt-1">
                  <Clock className="w-3.5 h-3.5 text-[#D71920]" />
                  Same-Day Dispatch Cutoff: {hub.cutoff}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
