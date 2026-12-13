import { useState } from 'react';
import { Plus, Search, Trash2, UserCog, X } from 'lucide-react';
import ConfirmModal from '../../components/admin/ConfirmModal';
import { useAdmin } from '../../context/AdminContext';

export default function StaffPage() {
  const { staff, branches, addStaff, updateStaff, deleteStaff } = useAdmin();
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [form, setForm] = useState({
    name: '',
    role: 'Dispatch Coordinator',
    branch: branches[0]?.name || 'Karachi Central Hub',
    email: '',
    phone: '',
    shift: 'Morning (9 AM – 6 PM)',
    status: 'Active',
  });

  const filtered = staff.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.role.toLowerCase().includes(search.toLowerCase()) ||
      s.branch.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addStaff(form);
    setModalOpen(false);
    setForm({
      name: '',
      role: 'Dispatch Coordinator',
      branch: branches[0]?.name || 'Karachi Central Hub',
      email: '',
      phone: '',
      shift: 'Morning (9 AM – 6 PM)',
      status: 'Active',
    });
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            Internal Team
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            Staff Management
          </h1>
          <p className="text-sm text-[#5F6368]">
            Manage hub supervisors, finance coordinators, and support leads.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Staff Member</span>
        </button>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#E5E7EB] flex items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search staff name, role, or hub..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#202124]"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#202124]">
            <UserCog className="w-4 h-4 text-[#D71920]" />
            {staff.length} Staff Members
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#202124] text-[#FFFFFF] text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">ID</th>
                <th className="py-3.5 px-4 font-bold">Name &amp; Contact</th>
                <th className="py-3.5 px-4 font-bold">Role</th>
                <th className="py-3.5 px-4 font-bold">Assigned Hub</th>
                <th className="py-3.5 px-4 font-bold">Shift</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {filtered.map((member) => (
                <tr key={member.id} className="hover:bg-[#FFF7CC]/25">
                  <td className="py-3.5 px-4 text-xs font-bold text-[#5F6368]">{member.id}</td>
                  <td className="py-3.5 px-4">
                    <p className="font-extrabold text-[#202124]">{member.name}</p>
                    <p className="text-xs text-[#5F6368]">{member.email}</p>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-xs text-[#202124]">
                    {member.role}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5F6368]">{member.branch}</td>
                  <td className="py-3.5 px-4 text-xs text-[#5F6368]">{member.shift}</td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() =>
                        updateStaff(member.id, {
                          status: member.status === 'Active' ? 'On Leave' : 'Active',
                        })
                      }
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold cursor-pointer ${
                        member.status === 'Active'
                          ? 'bg-[#FFD400] text-[#202124]'
                          : 'bg-[#F7F7F7] text-[#5F6368]'
                      }`}
                    >
                      {member.status}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => setDeleting(member)}
                      className="p-1.5 rounded-lg bg-[#FDECEC] hover:bg-[#D71920] hover:text-[#FFFFFF] text-[#D71920] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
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
              <h3 className="font-display text-lg font-extrabold">Add Staff Member</h3>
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
                  Role
                </label>
                <input
                  type="text"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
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
                  Branch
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
                  Add Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleting)}
        title={`Remove ${deleting?.name}?`}
        description="This removes the staff profile from internal access."
        onCancel={() => setDeleting(null)}
        onConfirm={() => {
          if (deleting) deleteStaff(deleting.id);
          setDeleting(null);
        }}
      />
    </div>
  );
}
