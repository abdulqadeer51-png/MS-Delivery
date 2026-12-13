import { Link } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Ban,
  CheckCircle2,
  Clock,
  Navigation,
  Package,
  PackageCheck,
  PackagePlus,
  RotateCcw,
  Truck,
  Wallet,
} from 'lucide-react';
import ShipmentTable from '../../components/admin/ShipmentTable';
import StatCard from '../../components/admin/StatCard';
import { useAdmin } from '../../context/AdminContext';
import { WEEKLY_VOLUME_DATA } from '../../data/adminDemoData';
import { BRAND_COLORS } from '../../theme/brand';

export default function AdminDashboardPage() {
  const { stats } = useAdmin();

  const statusChartData = [
    { name: 'Pending', value: stats.pending, color: '#FFD400' },
    { name: 'Booked', value: stats.booked, color: '#202124' },
    { name: 'In Transit', value: stats.inTransit, color: '#EAB308' },
    { name: 'Out for Delivery', value: stats.outForDelivery, color: '#D71920' },
    { name: 'Delivered', value: stats.delivered, color: '#3F4248' },
    { name: 'Returned', value: stats.returned, color: '#B8141A' },
    { name: 'Cancelled', value: stats.cancelled, color: '#9CA3AF' },
  ].filter((item) => item.value > 0);

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]" />
            Operations Overview
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            MS Delivery Control Tower
          </h1>
          <p className="text-sm text-[#5F6368]">
            Live overview of consignments, courier dispatches, and cash-on-delivery totals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/admin/reports"
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#202124] text-xs font-extrabold text-[#202124] transition-colors"
          >
            View Full Analytics
          </Link>
          <Link
            to="/admin/shipments/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold shadow-xs transition-colors"
          >
            <PackagePlus className="w-4 h-4" />
            <span>Create Shipment</span>
          </Link>
        </div>
      </div>

      {/* All 9 Required KPI Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        <StatCard
          title="Total Shipments"
          value={stats.total}
          subtitle="All active & archived"
          icon={Package}
          accent="dark"
          trend="+14%"
        />
        <StatCard
          title="Pending Shipments"
          value={stats.pending}
          subtitle="Awaiting rider pickup"
          icon={Clock}
          accent="yellow"
        />
        <StatCard
          title="Booked Shipments"
          value={stats.booked}
          subtitle="Manifested at hubs"
          icon={PackageCheck}
          accent="dark"
        />
        <StatCard
          title="In Transit"
          value={stats.inTransit}
          subtitle="Linehaul & air cargo"
          icon={Truck}
          accent="yellow"
        />
        <StatCard
          title="Out for Delivery"
          value={stats.outForDelivery}
          subtitle="With last-mile riders"
          icon={Navigation}
          accent="red"
        />
        <StatCard
          title="Delivered"
          value={stats.delivered}
          subtitle="Signed & completed"
          icon={CheckCircle2}
          accent="yellow"
          trend="99.4% SLA"
        />
        <StatCard
          title="Returned"
          value={stats.returned}
          subtitle="RTS back to shipper"
          icon={RotateCcw}
          accent="red"
        />
        <StatCard
          title="Cancelled"
          value={stats.cancelled}
          subtitle="Voided before dispatch"
          icon={Ban}
          accent="dark"
        />
        <div className="sm:col-span-2 lg:col-span-1">
          <StatCard
            title="Total COD Amount"
            value={`Rs. ${stats.totalCodAmount.toLocaleString()}`}
            subtitle="Active COD portfolio"
            icon={Wallet}
            accent="red"
            trend="48h Cycle"
          />
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Booked vs Delivered */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#202124]">
                Weekly Shipment Volume
              </h2>
              <p className="text-xs text-[#5F6368]">Booked vs Delivered parcels (Last 7 days)</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold text-[#202124]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#FFD400]" /> Booked
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-xs bg-[#D71920]" /> Delivered
              </span>
            </div>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_VOLUME_DATA} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fill: BRAND_COLORS.muted, fontSize: 12, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: BRAND_COLORS.muted, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: BRAND_COLORS.dark,
                    border: `1px solid ${BRAND_COLORS.yellow}`,
                    borderRadius: '12px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="booked"
                  name="Booked"
                  fill={BRAND_COLORS.yellow}
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="delivered"
                  name="Delivered"
                  fill={BRAND_COLORS.red}
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Donut */}
        <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#202124]">
              Shipment Status Mix
            </h2>
            <p className="text-xs text-[#5F6368]">Live distribution across current queue</p>
          </div>

          <div className="h-56 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                >
                  {statusChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: BRAND_COLORS.dark,
                    border: `1px solid ${BRAND_COLORS.yellow}`,
                    borderRadius: '12px',
                    color: '#FFFFFF',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            {statusChartData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#F7F7F7]"
              >
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#202124]">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  {item.name}
                </span>
                <span className="font-extrabold text-[#202124]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* COD Collection Trend AreaChart */}
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#202124]">
              Daily COD Collection Trend (PKR Thousands)
            </h2>
            <p className="text-xs text-[#5F6368]">Cash-on-delivery collections across hub vaults</p>
          </div>
          <Link
            to="/admin/cod"
            className="text-xs font-extrabold text-[#D71920] hover:underline"
          >
            Manage COD Settlements &rarr;
          </Link>
        </div>

        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={WEEKLY_VOLUME_DATA}>
              <defs>
                <linearGradient id="codYellowGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={BRAND_COLORS.yellow} stopOpacity={0.65} />
                  <stop offset="95%" stopColor={BRAND_COLORS.yellow} stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis
                dataKey="day"
                tick={{ fill: BRAND_COLORS.muted, fontSize: 12, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: BRAND_COLORS.muted, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: BRAND_COLORS.dark,
                  border: `1px solid ${BRAND_COLORS.yellow}`,
                  borderRadius: '12px',
                  color: '#FFFFFF',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="codThousands"
                name="COD (Rs. '000)"
                stroke={BRAND_COLORS.red}
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#codYellowGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Shipments Interactive Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-extrabold text-[#202124]">
            Recent Consignments
          </h2>
          <Link
            to="/admin/shipments"
            className="text-xs font-extrabold text-[#D71920] hover:underline"
          >
            Open All Shipments &rarr;
          </Link>
        </div>
        <ShipmentTable pageTitle="Recent Shipments" pageSizeDefault={5} />
      </div>
    </div>
  );
}
