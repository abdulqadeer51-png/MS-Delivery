import { Link } from 'react-router-dom';
import { PackagePlus } from 'lucide-react';
import ShipmentTable from '../../components/admin/ShipmentTable';

export default function ShipmentsPage({
  title = 'All Shipments',
  subtitle = 'Search, filter, update statuses, or export all courier consignments.',
  fixedStatus = null,
}) {
  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            {fixedStatus ? `${fixedStatus} Queue` : 'Consignment Ledger'}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            {title}
          </h1>
          <p className="text-sm text-[#5F6368]">{subtitle}</p>
        </div>

        <Link
          to="/admin/shipments/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold shadow-xs transition-colors self-start sm:self-auto"
        >
          <PackagePlus className="w-4 h-4" />
          <span>Create New Shipment</span>
        </Link>
      </div>

      <ShipmentTable key={fixedStatus || 'all'} fixedStatus={fixedStatus} pageTitle={title} />
    </div>
  );
}
