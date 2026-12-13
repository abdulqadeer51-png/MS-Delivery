import { useMemo, useState } from 'react';
import { Download, Edit3, Plus, Search, Trash2, Users, X } from 'lucide-react';
import ConfirmModal from '../../components/admin/ConfirmModal';
import StatCard from '../../components/admin/StatCard';
import { useAdmin } from '../../context/AdminContext';
import { CITIES } from '../../data/courierData';
import { exportToCsv } from '../../utils/exportCsv';

const EMPTY_FORM = {
  name: '',
  contactPerson: '',
  email: '',
  phone: '',
  city: 'Karachi',
  tier: 'Enterprise COD',
  status: 'Active',
};

export default function CustomersPage() {
  const { customers, addCustomer, updateCustomer, deleteCustomer } = useAdmin();
  const [search, setSearch] = useState('');
  const [tierFilter, setTierFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter((c) => {
      if (tierFilter !== 'All' && c.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.contactPerson.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
      );
    });
  }, [customers, search, tierFilter]);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (cust) => {
    setEditing(cust);
    setForm({
      name: cust.name,
      contactPerson: cust.contactPerson,
      email: cust.email,
      phone: cust.phone,
      city: cust.city,
      tier: cust.tier,
      status: cust.status,
    });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contactPerson.trim()) return;
    if (editing) {
      updateCustomer(editing.id, form);
    } else {
      addCustomer(form);
    }
    setModalOpen(false);
  };

  const totalCod = customers.reduce((sum, c) => sum + Number(c.codBalance || 0), 0);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            Merchant &amp; Corporate Accounts
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            Customers Management
          </h1>
          <p className="text-sm text-[#5F6368]">
            Manage corporate shippers, e-commerce COD accounts, and billing statuses.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              exportToCsv(
                'ms-delivery-customers.csv',
                [
                  { key: 'id', label: 'ID' },
                  { key: 'name', label: 'Business Name' },
                  { key: 'contactPerson', label: 'Contact' },
                  { key: 'city', label: 'City' },
                  { key: 'tier', label: 'Account Tier' },
                  { key: 'status', label: 'Status' },
                ],
                filtered
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] text-xs font-extrabold cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Customer</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Total Accounts"
          value={customers.length}
          subtitle="Registered corporate & COD"
          icon={Users}
          accent="dark"
        />
        <StatCard
          title="Active Shippers"
          value={customers.filter((c) => c.status === 'Active').length}
          subtitle="Cleared for daily pickup"
          icon={Users}
          accent="yellow"
        />
        <StatCard
          title="Open COD Balance"
          value={`Rs. ${totalCod.toLocaleString()}`}
          subtitle="Pending merchant payouts"
          icon={Users}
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
              placeholder="Search customer, contact, city..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm font-medium focus:outline-none focus:border-[#202124]"
            />
          </div>
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-xs font-bold text-[#202124] focus:outline-none"
          >
            <option value="All">All Tiers</option>
            <option value="Enterprise COD">Enterprise COD</option>
            <option value="Corporate">Corporate</option>
            <option value="Freight Partner">Freight Partner</option>
            <option value="Priority Express">Priority Express</option>
            <option value="Growth COD">Growth COD</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#202124] text-[#FFFFFF] text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">ID</th>
                <th className="py-3.5 px-4 font-bold">Business Name</th>
                <th className="py-3.5 px-4 font-bold">Contact</th>
                <th className="py-3.5 px-4 font-bold">City</th>
                <th className="py-3.5 px-4 font-bold">Tier</th>
                <th className="py-3.5 px-4 font-bold">Monthly Vol.</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {filtered.map((cust) => (
                <tr key={cust.id} className="hover:bg-[#FFF7CC]/25">
                  <td className="py-3.5 px-4 font-bold text-[#5F6368] text-xs">{cust.id}</td>
                  <td className="py-3.5 px-4 font-extrabold text-[#202124]">{cust.name}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-semibold text-[#202124] text-xs">{cust.contactPerson}</p>
                    <p className="text-[11px] text-[#5F6368]">{cust.phone}</p>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-semibold text-[#202124]">
                    {cust.city}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-full bg-[#FFF7CC] border border-[#FFD400] text-[#202124] text-[11px] font-extrabold">
                      {cust.tier}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#202124]">
                    {cust.monthlyShipments.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                        cust.status === 'Active'
                          ? 'bg-[#202124] text-[#FFD400]'
                          : 'bg-[#FDECEC] text-[#D71920]'
                      }`}
                    >
                      {cust.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(cust)}
                        className="p-1.5 rounded-lg bg-[#F7F7F7] hover:bg-[#FFD400] text-[#202124] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleting(cust)}
                        className="p-1.5 rounded-lg bg-[#FDECEC] hover:bg-[#D71920] hover:text-[#FFFFFF] text-[#D71920] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#202124]/60 p-4">
          <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl">
            <div className="bg-[#202124] text-[#FFFFFF] px-6 py-4 flex items-center justify-between border-b-4 border-[#FFD400]">
              <h3 className="font-display text-lg font-extrabold">
                {editing ? 'Edit Customer' : 'Add Corporate Customer'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 text-[#D1D5DB] hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    Business Name *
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
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.contactPerson}
                    onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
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
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    City
                  </label>
                  <select
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    Account Tier
                  </label>
                  <select
                    value={form.tier}
                    onChange={(e) => setForm({ ...form, tier: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  >
                    <option>Enterprise COD</option>
                    <option>Corporate</option>
                    <option>Freight Partner</option>
                    <option>Priority Express</option>
                    <option>Growth COD</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[#202124] mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm"
                  >
                    <option>Active</option>
                    <option>On Hold</option>
                  </select>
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
                  Save Account
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleting)}
        title={`Remove ${deleting?.name}?`}
        description="This removes the customer account from the admin directory."
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) deleteCustomer(deleting.id);
          setDeleting(null);
        }}
      />
    </div>
  );
}
