import { useState } from 'react';
import { Plus, Search, Truck, UserCheck, Wallet, X } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import { useAdmin } from '../../context/AdminContext';

export default function RidersPage() {
  const { riders, branches, addRider, updateRider } = useAdmin();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    branch: branches[0]?.name || 'Karachi Central Hub',
    vehicle: 'Courier Bike',
    status: 'Available',
  });

  const filtered = riders.filter((r) => {
    if (statusFilter !== 'All' && r.status !== statusFilter) return false;
    const q = search.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      r.branch.toLowerCase().includes(q) ||
      r.id.toLowerCase().includes(q)
    );
  });

  const totalCod = riders.reduce((sum, r) => sum + Number(r.codCollected || 0), 0);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addRider(form);
    setModalOpen(false);
    setForm({
      name: '',
      phone: '',
      branch: branches[0]?.name || 'Karachi Central Hub',
      vehicle: 'Courier Bike',
      status: 'Available',
    });
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            Last-Mile Fleet
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            Riders Management
          </h1>
          <p className="text-sm text-[#5F6368]">
            Track field couriers, vehicle assignments, and daily COD cash collections.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Rider</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Active Riders"
          value={riders.length}
          subtitle="Field couriers & vans"
          icon={UserCheck}
          accent="dark"
        />
        <StatCard
          title="Currently On Route"
          value={riders.filter((r) => r.status === 'On Route').length}
          subtitle="Delivering parcels now"
          icon={Truck}
          accent="yellow"
        />
        <StatCard
          title="Rider COD Collected"
          value={`Rs. ${totalCod.toLocaleString()}`}
          subtitle="Today's field collections"
          icon={Wallet}
          accent="red"
        />
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#E5E7EB] flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search rider ID, name, or hub..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#202124]"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-xs font-bold text-[#202124]"
          >
            <option value="All">All Statuses</option>
            <option value="On Route">On Route</option>
            <option value="Available">Available</option>
            <option value="Off Duty">Off Duty</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#202124] text-[#FFFFFF] text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">Rider ID</th>
                <th className="py-3.5 px-4 font-bold">Name &amp; Phone</th>
                <th className="py-3.5 px-4 font-bold">Assigned Hub</th>
                <th className="py-3.5 px-4 font-bold">Vehicle</th>
                <th className="py-3.5 px-4 font-bold">Delivered / Assigned</th>
                <th className="py-3.5 px-4 font-bold">COD Collected</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {filtered.map((rider) => (
                <tr key={rider.id} className="hover:bg-[#FFF7CC]/25">
                  <td className="py-3.5 px-4 font-bold text-xs text-[#5F6368]">{rider.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-extrabold text-[#202124]">{rider.name}</p>
                    <p className="text-xs text-[#5F6368]">{rider.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold text-[#202124]">
                    {rider.branch}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5F6368]">{rider.vehicle}</td>
                  <td className="py-3.5 px-4 font-bold text-[#202124]">
                    {rider.deliveredToday} / {rider.assignedCount}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-[#D71920]">
                    Rs. {rider.codCollected.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={rider.status}
                      onChange={(e) => updateRider(rider.id, { status: e.target.value })}
                      className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer border ${
                        rider.status === 'On Route'
                          ? 'bg-[#FFD400] text-[#202124] border-[#202124]'
                          : rider.status === 'Available'
                            ? 'bg-[#202124] text-[#FFD400] border-[#202124]'
                            : 'bg-[#F7F7F7] text-[#5F6368] border-[#E5E7EB]'
                      }`}
                    >
                      <option value="On Route">On Route</option>
                      <option value="Available">Available</option>
                      <option value="Off Duty">Off Duty</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#202124]/60 p-4">
          <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
            <div className="bg-[#202124] text-[#FFFFFF] px-6 py-4 flex items-center justify-between border-b-4 border-[#FFD400]">
              <h3 className="font-display text-lg font-extrabold">Register Express Rider</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#D1D5DB] hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                  Phone
                </label>
                <input
                  type="text"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                  Assigned Branch
                </label>
                <select
                  value={form.branch}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                >
                  {branches.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                  Vehicle Info
                </label>
                <input
                  type="text"
                  value={form.vehicle}
                  onChange={(e) => setForm({ ...form, vehicle: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                />
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#F7F7F7] text-xs font-bold text-[#202124] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#D71920] text-[#FFFFFF] text-xs font-extrabold cursor-pointer"
                >
                  Save Rider
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
