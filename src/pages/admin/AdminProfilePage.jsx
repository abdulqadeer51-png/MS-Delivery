import { useState } from 'react';
import { CheckCircle2, KeyRound, Save, ShieldCheck } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function AdminProfilePage() {
  const { profile, setProfile } = useAdmin();
  const [form, setForm] = useState(profile);
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '', confirm: '' });
  const [statusMsg, setStatusMsg] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setProfile(form);
    setStatusMsg('Profile details saved successfully.');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!passwordForm.next || passwordForm.next !== passwordForm.confirm) {
      setStatusMsg('New password and confirmation must match.');
      return;
    }
    setPasswordForm({ current: '', next: '', confirm: '' });
    setStatusMsg('Password updated for this demo session.');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6 animate-fade-up">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
          Account Security
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
          Admin Profile
        </h1>
        <p className="text-sm text-[#5F6368]">
          Manage your administrator identity, primary hub assignment, and security settings.
        </p>
      </div>

      {statusMsg && (
        <div className="p-4 rounded-2xl bg-[#FFF7CC] border-2 border-[#FFD400] text-sm font-extrabold text-[#202124] flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-[#D71920]" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Profile Header Card */}
      <div className="bg-[#202124] text-[#FFFFFF] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-[#FFD400]">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#FFD400] text-[#202124] font-display text-2xl font-extrabold flex items-center justify-center shrink-0">
            {form.fullName
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold">{form.fullName}</h2>
            <p className="text-xs font-bold text-[#FFD400]">{form.role}</p>
            <p className="text-xs text-[#D1D5DB] mt-0.5">{form.branch}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2B2D31] border border-[#FFD400] text-xs font-bold text-[#FFD400] self-start sm:self-auto">
          <ShieldCheck className="w-4 h-4" />
          2FA {form.twoFactorEnabled ? 'Enabled' : 'Disabled'}
        </span>
      </div>

      {/* Edit Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4"
      >
        <h3 className="font-display text-lg font-extrabold text-[#202124]">
          Personal Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Phone Number
            </label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[#202124] mb-1.5">
              Assigned Hub
            </label>
            <input
              type="text"
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium"
            />
          </div>
        </div>

        <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] cursor-pointer">
          <input
            type="checkbox"
            checked={form.twoFactorEnabled}
            onChange={(e) => setForm({ ...form, twoFactorEnabled: e.target.checked })}
            className="w-4 h-4 accent-[#D71920]"
          />
          <span className="text-sm font-semibold text-[#202124]">
            Require Two-Factor Authentication for COD Payout Approvals
          </span>
        </label>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Update Profile</span>
          </button>
        </div>
      </form>

      {/* Password Update */}
      <form
        onSubmit={handlePasswordChange}
        className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2">
          <KeyRound className="w-5 h-5 text-[#D71920]" />
          <h3 className="font-display text-lg font-extrabold text-[#202124]">
            Change Password
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            type="password"
            placeholder="Current Password"
            value={passwordForm.current}
            onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
          />
          <input
            type="password"
            placeholder="New Password"
            value={passwordForm.next}
            onChange={(e) => setPasswordForm({ ...passwordForm, next: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            value={passwordForm.confirm}
            onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
            className="px-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#202124] hover:bg-[#FFD400] hover:text-[#202124] text-[#FFFFFF] text-xs font-extrabold cursor-pointer transition-colors"
          >
            Update Password
          </button>
        </div>
      </form>
    </div>
  );
}
