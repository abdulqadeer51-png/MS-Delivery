import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Ban,
  BarChart3,
  Bell,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  PackagePlus,
  RotateCcw,
  Search,
  Settings,
  Truck,
  UserCheck,
  UserCog,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import ConfirmModal from '../components/admin/ConfirmModal';
import { useAdmin } from '../context/AdminContext';

const NAV_GROUPS = [
  {
    title: 'Overview',
    items: [{ label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true }],
  },
  {
    title: 'Shipments',
    items: [
      { label: 'All Shipments', to: '/admin/shipments', icon: Package, end: true },
      { label: 'Create New Shipment', to: '/admin/shipments/new', icon: PackagePlus },
      { label: 'Pending Shipments', to: '/admin/shipments/pending', icon: Clock },
      { label: 'In Transit Shipments', to: '/admin/shipments/in-transit', icon: Truck },
      { label: 'Delivered Shipments', to: '/admin/shipments/delivered', icon: CheckCircle2 },
      { label: 'Returned Shipments', to: '/admin/shipments/returned', icon: RotateCcw },
      { label: 'Cancelled Shipments', to: '/admin/shipments/cancelled', icon: Ban },
    ],
  },
  {
    title: 'Operations',
    items: [
      { label: 'Customers Management', to: '/admin/customers', icon: Users },
      { label: 'Branch Management', to: '/admin/branches', icon: Building2 },
      { label: 'Riders Management', to: '/admin/riders', icon: UserCheck },
      { label: 'Staff Management', to: '/admin/staff', icon: UserCog },
    ],
  },
  {
    title: 'Finance & Reports',
    items: [
      { label: 'COD Management', to: '/admin/cod', icon: Wallet },
      { label: 'Payments & Transactions', to: '/admin/payments', icon: CreditCard },
      { label: 'Reports & Analytics', to: '/admin/reports', icon: BarChart3 },
    ],
  },
  {
    title: 'System',
    items: [
      { label: 'Website Settings', to: '/admin/settings', icon: Settings },
      { label: 'Admin Profile', to: '/admin/profile', icon: UserCog },
    ],
  },
];

export default function AdminLayout() {
  const { profile, stats, logout, isAuthenticated, loginDemo } = useAdmin();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [quickJump, setQuickJump] = useState('');
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F7F7F7] flex items-center justify-center p-4">
        <div className="bg-[#FFFFFF] border-2 border-[#202124] rounded-3xl max-w-md w-full p-8 text-center shadow-xl">
          <div className="flex justify-center mb-5">
            <BrandLogo variant="light" size="lg" to="/" />
          </div>
          <span className="px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-xs font-extrabold uppercase tracking-wider">
            Signed Out
          </span>
          <h1 className="font-display text-2xl font-extrabold text-[#202124] mt-4">
            Admin Session Ended
          </h1>
          <p className="text-sm text-[#5F6368] mt-2 leading-relaxed">
            You have safely logged out of the MS Delivery Admin Dashboard. Sign back in
            to resume dispatch and COD operations.
          </p>
          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => {
                loginDemo();
                navigate('/admin');
              }}
              className="w-full py-3.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] font-extrabold text-sm cursor-pointer transition-colors"
            >
              Sign In to Admin Dashboard
            </button>
            <Link
              to="/"
              className="block w-full py-3 rounded-xl border-2 border-[#202124] text-[#202124] hover:bg-[#FFD400] font-bold text-sm transition-colors"
            >
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
      isActive
        ? 'bg-[#FFD400] text-[#202124] shadow-xs'
        : 'text-[#D1D5DB] hover:bg-[#2B2D31] hover:text-[#FFFFFF]'
    }`;

  const handleQuickJump = (e) => {
    e.preventDefault();
    if (!quickJump.trim()) return;
    navigate(`/track?id=${encodeURIComponent(quickJump.trim())}`);
    setQuickJump('');
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#202124] text-[#FFFFFF] border-r border-[#2E3036]">
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-[#2E3036] shrink-0">
        <BrandLogo variant="dark" size="sm" to="/admin" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-[#D1D5DB] hover:bg-[#2B2D31] cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Quick Create CTA */}
      <div className="p-4 border-b border-[#2E3036] shrink-0">
        <Link
          to="/admin/shipments/new"
          onClick={() => setSidebarOpen(false)}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold transition-colors shadow-xs"
        >
          <PackagePlus className="w-4 h-4" />
          <span>Create New Shipment</span>
        </Link>
      </div>

      {/* Scrollable Nav Groups */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Admin Navigation">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFD400]">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setSidebarOpen(false)}
                    className={navItemClass}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Logout */}
      <div className="p-3 border-t border-[#2E3036] shrink-0 space-y-2">
        <Link
          to="/admin/logout"
          onClick={() => setSidebarOpen(false)}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold text-[#FDECEC] bg-[#2B2D31] hover:bg-[#D71920] hover:text-[#FFFFFF] transition-colors"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F7F7] flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#202124]/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-30 h-16 bg-[#FFFFFF] border-b border-[#E5E7EB] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-[#202124] hover:bg-[#FFD400] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <form onSubmit={handleQuickJump} className="hidden sm:flex items-center relative w-64 md:w-80">
              <Search className="w-4 h-4 text-[#5F6368] absolute left-3" />
              <input
                type="text"
                value={quickJump}
                onChange={(e) => setQuickJump(e.target.value)}
                placeholder="Quick track ID (e.g. MS-8849201)..."
                aria-label="Quick track shipment ID"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-xs font-semibold text-[#202124] focus:outline-none"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F7F7F7] hover:bg-[#FFD400] border border-[#E5E7EB] text-xs font-bold text-[#202124] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#D71920]" />
              <span className="hidden md:inline">Public Website</span>
            </Link>

            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifications"
                className="relative p-2 rounded-xl bg-[#F7F7F7] hover:bg-[#FFD400] border border-[#E5E7EB] text-[#202124] cursor-pointer transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D71920] text-[#FFFFFF] text-[10px] font-extrabold flex items-center justify-center">
                  {stats.pending}
                </span>
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-[#FFFFFF] border-2 border-[#202124] rounded-2xl shadow-xl p-4 z-40 animate-fade-up">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB]">
                    <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#202124]">
                      Operations Alerts
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs font-bold text-[#D71920] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-[#FFF7CC]">
                      <p className="font-extrabold text-[#202124]">
                        {stats.pending} Pending Pickups Queued
                      </p>
                      <p className="text-[#5F6368] mt-0.5">
                        Assign express riders before hub cutoff.
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#F7F7F7]">
                      <p className="font-extrabold text-[#202124]">
                        {stats.outForDelivery} Out for Delivery
                      </p>
                      <p className="text-[#5F6368] mt-0.5">
                        Live rider routes active across regional hubs.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Pill */}
            <Link
              to="/admin/profile"
              className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-[#202124] text-[#FFFFFF] hover:bg-[#2B2D31] transition-colors"
            >
              <span className="w-7 h-7 rounded-lg bg-[#FFD400] text-[#202124] font-display text-xs font-extrabold flex items-center justify-center">
                {profile.fullName
                  .split(' ')
                  .map((n) => n[0])
                  .join('')
                  .slice(0, 2)}
              </span>
              <span className="hidden sm:flex flex-col leading-tight text-left">
                <span className="text-xs font-bold">{profile.fullName}</span>
                <span className="text-[10px] text-[#FFD400]">{profile.role}</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setLogoutModalOpen(true)}
              title="Logout"
              className="p-2 rounded-xl bg-[#FDECEC] hover:bg-[#D71920] text-[#D71920] hover:text-[#FFFFFF] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <ConfirmModal
        open={logoutModalOpen}
        title="Log out of Admin Dashboard?"
        description="You can sign back in anytime during Stage 2 demo mode."
        confirmLabel="Logout"
        onCancel={() => setLogoutModalOpen(false)}
        onConfirm={() => {
          setLogoutModalOpen(false);
          logout();
        }}
      />
    </div>
  );
}
