import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Download, TrendingUp } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import { useAdmin } from '../../context/AdminContext';
import { HUB_PERFORMANCE_DATA, MONTHLY_ANALYTICS_DATA } from '../../data/adminDemoData';
import { BRAND_COLORS, CHART_SERIES_COLORS } from '../../theme/brand';
import { exportToCsv } from '../../utils/exportCsv';

export default function ReportsPage() {
  const { shipments, stats } = useAdmin();

  const serviceBreakdown = Object.entries(
    shipments.reduce((acc, s) => {
      acc[s.serviceType] = (acc[s.serviceType] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            Business Intelligence
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            Reports &amp; Analytics
          </h1>
          <p className="text-sm text-[#5F6368]">
            Monthly shipment growth, regional hub throughput, and service mix performance.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            exportToCsv(
              'ms-delivery-monthly-analytics.csv',
              [
                { key: 'month', label: 'Month' },
                { key: 'shipments', label: 'Shipments' },
                { key: 'revenue', label: 'Revenue (M PKR)' },
                { key: 'returns', label: 'Returns' },
              ],
              MONTHLY_ANALYTICS_DATA
            )
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Download Monthly Report</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="December Volume"
          value="26,900"
          subtitle="Monthly parcels processed"
          icon={TrendingUp}
          accent="yellow"
          trend="+8.5% MoM"
        />
        <StatCard
          title="Avg. Network SLA"
          value="99.3%"
          subtitle="Verified on-time delivery"
          icon={BarChart3}
          accent="dark"
        />
        <StatCard
          title="Active Ledger COD"
          value={`Rs. ${stats.totalCodAmount.toLocaleString()}`}
          subtitle="Current consignment portfolio"
          icon={BarChart3}
          accent="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Monthly Shipment Growth */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
          <h2 className="font-display text-lg font-extrabold text-[#202124]">
            6-Month Shipment &amp; Revenue Trend
          </h2>
          <p className="text-xs text-[#5F6368] mb-5">
            Monthly parcel growth (count) &amp; revenue (Millions PKR)
          </p>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_ANALYTICS_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: BRAND_COLORS.muted, fontSize: 12, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  tick={{ fill: BRAND_COLORS.muted, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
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
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="shipments"
                  name="Shipments"
                  stroke={BRAND_COLORS.red}
                  strokeWidth={3}
                  dot={{ fill: BRAND_COLORS.red, r: 4 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue (M PKR)"
                  stroke={BRAND_COLORS.yellow}
                  strokeWidth={3}
                  dot={{ fill: BRAND_COLORS.dark, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Service Mix */}
        <div className="lg:col-span-5 bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div>
            <h2 className="font-display text-lg font-extrabold text-[#202124]">
              Service Tier Mix
            </h2>
            <p className="text-xs text-[#5F6368]">Share of shipments by courier service</p>
          </div>
          <div className="h-56 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={serviceBreakdown}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={86}
                  innerRadius={45}
                  paddingAngle={3}
                >
                  {serviceBreakdown.map((entry, idx) => (
                    <Cell
                      key={entry.name}
                      fill={CHART_SERIES_COLORS[idx % CHART_SERIES_COLORS.length]}
                    />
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
          <div className="space-y-1.5 text-xs">
            {serviceBreakdown.map((item, idx) => (
              <div
                key={item.name}
                className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#F7F7F7]"
              >
                <span className="inline-flex items-center gap-2 font-semibold text-[#202124]">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        CHART_SERIES_COLORS[idx % CHART_SERIES_COLORS.length],
                    }}
                  />
                  {item.name}
                </span>
                <span className="font-extrabold text-[#202124]">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Regional Hub Volume BarChart */}
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs">
        <h2 className="font-display text-lg font-extrabold text-[#202124]">
          Regional Hub Throughput
        </h2>
        <p className="text-xs text-[#5F6368] mb-5">
          Monthly parcel handoffs across top regional sortation terminals
        </p>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={HUB_PERFORMANCE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
              <XAxis
                dataKey="hub"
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
                dataKey="volume"
                name="Monthly Parcels"
                fill={BRAND_COLORS.dark}
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
