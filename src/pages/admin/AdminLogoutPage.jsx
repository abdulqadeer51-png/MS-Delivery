import { Link } from 'react-router-dom';
import { ArrowLeft, LogOut } from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';

export default function AdminLogoutPage() {
  const { logout, profile } = useAdmin();

  return (
    <div className="min-h-[60vh] flex items-center justify-center animate-fade-up">
      <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-3xl max-w-md w-full p-8 text-center shadow-sm">
        <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FDECEC] text-[#D71920] flex items-center justify-center mb-4">
          <LogOut className="w-7 h-7" />
        </div>
        <span className="px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider">
          Session Control
        </span>
        <h1 className="font-display text-2xl font-extrabold text-[#202124] mt-4">
          Sign Out of Admin Portal?
        </h1>
        <p className="text-sm text-[#5F6368] mt-2 leading-relaxed">
          Currently signed in as{' '}
          <span className="font-bold text-[#202124]">{profile.fullName}</span> ({profile.email}).
          Confirm below to end your Stage 2 dashboard session.
        </p>

        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={logout}
            className="w-full py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-sm font-extrabold cursor-pointer transition-colors"
          >
            Confirm Logout
          </button>
          <Link
            to="/admin"
            className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F7F7F7] hover:bg-[#FFD400] text-[#202124] text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
