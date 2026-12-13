import { useState } from 'react';
import { Building2, Clock, MapPin, Plus, Search, X } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import { useAdmin } from '../../context/AdminContext';

export default function BranchesPage() {
  const { branches, addBranch, updateBranch } = useAdmin();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    city: '',
    region: '',
    manager: '',
    phone: '',
    cutoff: '7:30 PM',
    subCenters: 6,
    dailyCapacity: 2500,
    status: 'Operational',
  });

  const filtered = branches.filter(
    (b) =>
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.city.toLowerCase().includes(search.toLowerCase()) ||
      b.manager.toLowerCase().includes(search.toLowerCase())
  );

  const totalCenters = branches.reduce((acc, b) => acc + Number(b.subCenters || 0), 0);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.city.trim()) return;
    addBranch({
      ...form,
      code: form.city.slice(0, 3).toUpperCase(),
      subCenters: Number(form.subCenters),
      dailyCapacity: Number(form.dailyCapacity),
    });
    setModalOpen(false);
    setForm({
      name: '',
      city: '',
      region: '',
      manager: '',
      phone: '',
      cutoff: '7:30 PM',
      subCenters: 6,
      dailyCapacity: 2500,
      status: 'Operational',
    });
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            Hub &amp; Station Network
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            Branch Management
          </h1>
          <p className="text-sm text-[#5F6368]">
            Monitor regional sortation terminals, dispatch cutoffs, and branch managers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Branch</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Regional Hubs"
          value={branches.length}
          subtitle="Primary sortation centers"
          icon={Building2}
          accent="dark"
        />
        <StatCard
          title="Express Drop Centers"
          value={totalCenters}
          subtitle="Walk-in retail counters"
          icon={MapPin}
          accent="yellow"
        />
        <StatCard
          title="Operational Rate"
          value={`${branches.filter((b) => b.status === 'Operational').length}/${branches.length}`}
          subtitle="Hubs active today"
          icon={Clock}
          accent="red"
        />
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search branch, city, or manager..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] text-sm font-medium focus:outline-none focus:border-[#202124]"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((branch) => (
          <div
            key={branch.id}
            className="bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#202124] rounded-2xl p-5 shadow-xs space-y-4 transition-all"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-xl bg-[#FFD400] text-[#202124] font-display font-extrabold text-sm flex items-center justify-center">
                  {branch.code}
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-[#202124]">
                    {branch.name}
                  </h3>
                  <p className="text-xs font-medium text-[#5F6368]">{branch.region}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateBranch(branch.id, {
                    status: branch.status === 'Operational' ? 'Maintenance' : 'Operational',
                  })
                }
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold cursor-pointer ${
                  branch.status === 'Operational'
                    ? 'bg-[#202124] text-[#FFD400]'
                    : 'bg-[#FDECEC] text-[#D71920]'
                }`}
              >
                {branch.status}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-[#F7F7F7] rounded-xl p-3.5">
              <div>
                <p className="text-[#5F6368]">Branch Manager</p>
                <p className="font-bold text-[#202124] mt-0.5">{branch.manager}</p>
              </div>
              <div>
                <p className="text-[#5F6368]">Dispatch Cutoff</p>
                <p className="font-bold text-[#D71920] mt-0.5">{branch.cutoff}</p>
              </div>
              <div>
                <p className="text-[#5F6368]">Express Centers</p>
                <p className="font-bold text-[#202124] mt-0.5">{branch.subCenters} Counters</p>
              </div>
              <div>
                <p className="text-[#5F6368]">Daily Capacity</p>
                <p className="font-bold text-[#202124] mt-0.5">
                  {branch.dailyCapacity.toLocaleString()} pcs
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#202124]/60 p-4">
          <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="bg-[#202124] text-[#FFFFFF] px-6 py-4 flex items-center justify-between border-b-4 border-[#FFD400]">
              <h3 className="font-display text-lg font-extrabold">Add Regional Branch</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#D1D5DB] hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAdd} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    Branch Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Sukkur Express Hub"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Sukkur"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    Region
                  </label>
                  <input
                    type="text"
                    value={form.region}
                    onChange={(e) => setForm({ ...form, region: e.target.value })}
                    placeholder="Upper Sindh Hub"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    Manager Name
                  </label>
                  <input
                    type="text"
                    value={form.manager}
                    onChange={(e) => setForm({ ...form, manager: e.target.value })}
                    placeholder="Tariq Ali"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  />
                </div>
              </div>
              <div className="pt-3 flex justify-end gap-3">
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
                  Create Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
