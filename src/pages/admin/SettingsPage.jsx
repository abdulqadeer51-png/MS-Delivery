import { useState } from 'react';
import { CheckCircle2, Save, Settings } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function SettingsPage() {
  const { settings, setSettings } = useAdmin();
  const [form, setForm] = useState(settings);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSettings(form);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6 animate-fade-up">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
          Configuration
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
          Website Settings
        </h1>
        <p className="text-sm text-[#5F6368]">
          Control public contact details, default courier tariffs, and operational toggles.
        </p>
      </div>

      {savedBanner && (
        <div className="p-4 rounded-2xl bg-[#FFF7CC] border-2 border-[#FFD400] text-sm font-extrabold text-[#202124] flex items-center gap-2.5 animate-fade-up">
          <CheckCircle2 className="w-5 h-5 text-[#D71920]" />
          <span>Website and tariff settings updated successfully!</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6"
      >
        <div className="flex items-center gap-2.5 pb-3 border-b border-[#E5E7EB]">
          <Settings className="w-5 h-5 text-[#D71920]" />
          <h2 className="font-display text-lg font-extrabold text-[#202124]">
            Brand &amp; Support Details
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Company Display Name
            </label>
            <input
              type="text"
              value={form.companyName}
              onChange={(e) => setForm({ ...form, companyName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium focus:outline-none focus:border-[#202124]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Support Email
            </label>
            <input
              type="email"
              value={form.supportEmail}
              onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium focus:outline-none focus:border-[#202124]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Hotline UAN
            </label>
            <input
              type="text"
              value={form.hotlineUan}
              onChange={(e) => setForm({ ...form, hotlineUan: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium focus:outline-none focus:border-[#202124]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Top Bar Announcement Text
            </label>
            <input
              type="text"
              value={form.announcementBanner}
              onChange={(e) => setForm({ ...form, announcementBanner: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium focus:outline-none focus:border-[#202124]"
            />
          </div>
        </div>

        <div className="pt-2 pb-3 border-b border-[#E5E7EB]">
          <h2 className="font-display text-lg font-extrabold text-[#202124]">
            Tariff &amp; COD Defaults
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              COD Cycle (Hours)
            </label>
            <input
              type="number"
              value={form.codSettlementHours}
              onChange={(e) =>
                setForm({ ...form, codSettlementHours: Number(e.target.value) })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Fuel Surcharge (%)
            </label>
            <input
              type="number"
              value={form.fuelSurchargePercent}
              onChange={(e) =>
                setForm({ ...form, fuelSurchargePercent: Number(e.target.value) })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Overnight Base (Rs.)
            </label>
            <input
              type="number"
              value={form.overnightBaseRate}
              onChange={(e) =>
                setForm({ ...form, overnightBaseRate: Number(e.target.value) })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Same-Day Base (Rs.)
            </label>
            <input
              type="number"
              value={form.sameDayBaseRate}
              onChange={(e) =>
                setForm({ ...form, sameDayBaseRate: Number(e.target.value) })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-bold"
            />
          </div>
        </div>

        <div className="space-y-3 pt-2">
          {[
            {
              key: 'publicBookingEnabled',
              label: 'Enable Online Public Shipment Booking (/book)',
            },
            {
              key: 'smsAlertsEnabled',
              label: 'Send Automated SMS Milestone Notifications to Recipients',
            },
            {
              key: 'maintenanceMode',
              label: 'Maintenance Mode Banner (Temporarily pause new pickups)',
            },
          ].map((toggle) => (
            <label
              key={toggle.key}
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] cursor-pointer"
            >
              <span className="text-sm font-semibold text-[#202124]">{toggle.label}</span>
              <input
                type="checkbox"
                checked={Boolean(form[toggle.key])}
                onChange={(e) => setForm({ ...form, [toggle.key]: e.target.checked })}
                className="w-4 h-4 accent-[#D71920]"
              />
            </label>
          ))}
        </div>

        <div className="pt-3 border-t border-[#E5E7EB] flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
}
