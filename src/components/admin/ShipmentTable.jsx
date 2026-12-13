import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  Eye,
  Filter,
  PackageSearch,
  Search,
  Trash2,
} from 'lucide-react';
import { useAdmin } from '../../context/AdminContext';
import { SERVICES_LIST } from '../../data/courierData';
import { STATUS_STYLES } from '../../theme/brand';
import { exportToCsv } from '../../utils/exportCsv';
import ConfirmModal from './ConfirmModal';
import ShipmentDetailModal from './ShipmentDetailModal';
import ShipmentEditModal from './ShipmentEditModal';

const ALL_STATUSES = [
  'All',
  'Pending',
  'Booked',
  'In Transit',
  'Out for Delivery',
  'Delivered',
  'Returned',
  'Cancelled',
];

export default function ShipmentTable({
  fixedStatus = null,
  pageTitle = 'Shipments',
  pageSizeDefault = 8,
}) {
  const { shipments, riders, updateShipment, deleteShipment } = useAdmin();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState(fixedStatus || 'All');
  const [serviceFilter, setServiceFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeDefault);

  const [viewingShipment, setViewingShipment] = useState(null);
  const [editingShipment, setEditingShipment] = useState(null);
  const [deletingShipment, setDeletingShipment] = useState(null);

  const activeStatus = fixedStatus || statusFilter;

  const filteredShipments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return shipments.filter((item) => {
      if (activeStatus !== 'All' && item.status !== activeStatus) return false;
      if (serviceFilter !== 'All' && item.serviceType !== serviceFilter) return false;
      if (!q) return true;
      return (
        item.trackingId.toLowerCase().includes(q) ||
        item.senderName.toLowerCase().includes(q) ||
        item.receiverName.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.destination.toLowerCase().includes(q)
      );
    });
  }, [shipments, activeStatus, serviceFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredShipments.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = filteredShipments.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handleExportCsv = () => {
    const slug = pageTitle.toLowerCase().replace(/\s+/g, '-');
    exportToCsv(
      `ms-delivery-${slug}.csv`,
      [
        { key: 'trackingId', label: 'Tracking Number' },
        { key: 'senderName', label: 'Sender Name' },
        { key: 'receiverName', label: 'Receiver Name' },
        { key: 'origin', label: 'Origin' },
        { key: 'destination', label: 'Destination' },
        { key: 'bookedDate', label: 'Booking Date' },
        { key: 'status', label: 'Current Status' },
        { key: 'serviceType', label: 'Service Type' },
        { key: 'codAmount', label: 'COD Amount' },
      ],
      filteredShipments
    );
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
      {/* Table Controls Header */}
      <div className="p-4 sm:p-5 border-b border-[#E5E7EB] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px] max-w-sm">
            <Search className="w-4 h-4 text-[#5F6368] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Search tracking #, sender, receiver, city..."
              aria-label="Search shipments"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] focus:bg-[#FFFFFF] text-sm font-medium text-[#202124] focus:outline-none"
            />
          </div>

          {/* Status Filter (hidden when page is locked to a single status) */}
          {!fixedStatus && (
            <div className="relative flex items-center">
              <Filter className="w-3.5 h-3.5 text-[#5F6368] absolute left-3 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setPage(1);
                }}
                aria-label="Filter by status"
                className="pl-8 pr-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-xs font-bold text-[#202124] focus:outline-none"
              >
                {ALL_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    Status: {st}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Service Type Filter */}
          <select
            value={serviceFilter}
            onChange={(e) => {
              setServiceFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by service type"
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] focus:border-[#202124] text-xs font-bold text-[#202124] focus:outline-none"
          >
            <option value="All">All Services</option>
            {SERVICES_LIST.map((srv) => (
              <option key={srv.id} value={srv.name}>
                {srv.name}
              </option>
            ))}
          </select>
        </div>

        {/* Right Controls: Rows + Export CSV */}
        <div className="flex items-center gap-2.5 shrink-0">
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            aria-label="Rows per page"
            className="px-3 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-xs font-bold text-[#202124] focus:outline-none"
          >
            {[5, 8, 12, 20].map((sz) => (
              <option key={sz} value={sz}>
                {sz} / page
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredShipments.length === 0}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] disabled:opacity-50 text-[#202124] text-xs font-extrabold transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table */}
      {paginatedRows.length === 0 ? (
        <div className="p-12 text-center">
          <div className="mx-auto w-12 h-12 rounded-xl bg-[#FFF7CC] border border-[#FFD400] text-[#202124] flex items-center justify-center mb-3">
            <PackageSearch className="w-6 h-6" />
          </div>
          <p className="font-display text-base font-extrabold text-[#202124]">
            No Shipments Found
          </p>
          <p className="text-xs text-[#5F6368] mt-1">
            Try clearing your search query or adjusting the active status/service filters.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#202124] text-[#FFFFFF] text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">Tracking #</th>
                <th className="py-3.5 px-4 font-bold">Sender Name</th>
                <th className="py-3.5 px-4 font-bold">Receiver Name</th>
                <th className="py-3.5 px-4 font-bold">Origin</th>
                <th className="py-3.5 px-4 font-bold">Destination</th>
                <th className="py-3.5 px-4 font-bold">Booking Date</th>
                <th className="py-3.5 px-4 font-bold">Current Status</th>
                <th className="py-3.5 px-4 font-bold">COD Amount</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {paginatedRows.map((row) => {
                const st = STATUS_STYLES[row.status] || STATUS_STYLES.Booked;
                return (
                  <tr
                    key={row.trackingId}
                    className="hover:bg-[#FFF7CC]/25 transition-colors"
                  >
                    <td className="py-3.5 px-4 font-display font-extrabold text-[#202124] whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setViewingShipment(row)}
                        className="hover:text-[#D71920] hover:underline cursor-pointer"
                      >
                        {row.trackingId}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-[#202124] whitespace-nowrap">
                      {row.senderName}
                    </td>
                    <td className="py-3.5 px-4 text-[#202124] whitespace-nowrap">
                      {row.receiverName}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] whitespace-nowrap">
                      {row.origin}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-[#5F6368] whitespace-nowrap">
                      {row.destination}
                    </td>
                    <td className="py-3.5 px-4 text-xs font-medium text-[#5F6368] whitespace-nowrap">
                      {row.bookedDate}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${st.badgeBg} ${st.badgeText} ${st.border}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${st.dot}`} />
                        {row.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#202124] whitespace-nowrap tabular-nums">
                      {row.codAmount > 0
                        ? `Rs. ${Number(row.codAmount).toLocaleString()}`
                        : 'Prepaid'}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewingShipment(row)}
                          title="View Details"
                          className="p-1.5 rounded-lg bg-[#F7F7F7] hover:bg-[#FFD400] text-[#202124] transition-colors cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingShipment(row)}
                          title="Edit Shipment"
                          className="p-1.5 rounded-lg bg-[#F7F7F7] hover:bg-[#202124] hover:text-[#FFFFFF] text-[#202124] transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeletingShipment(row)}
                          title="Delete Shipment"
                          className="p-1.5 rounded-lg bg-[#FDECEC] hover:bg-[#D71920] hover:text-[#FFFFFF] text-[#D71920] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination Footer */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#F7F7F7] border-t border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <p className="font-semibold text-[#5F6368]">
          Showing{' '}
          <span className="font-extrabold text-[#202124]">
            {filteredShipments.length === 0 ? 0 : (safePage - 1) * pageSize + 1}
          </span>{' '}
          to{' '}
          <span className="font-extrabold text-[#202124]">
            {Math.min(safePage * pageSize, filteredShipments.length)}
          </span>{' '}
          of <span className="font-extrabold text-[#202124]">{filteredShipments.length}</span>{' '}
          shipments
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#202124] disabled:opacity-40 font-bold text-[#202124] cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Prev
          </button>
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pNum = idx + 1;
            return (
              <button
                key={pNum}
                type="button"
                onClick={() => setPage(pNum)}
                className={`w-8 h-8 rounded-lg font-extrabold cursor-pointer transition-colors ${
                  pNum === safePage
                    ? 'bg-[#202124] text-[#FFD400]'
                    : 'bg-[#FFFFFF] border border-[#E5E7EB] text-[#202124] hover:bg-[#FFD400]'
                }`}
              >
                {pNum}
              </button>
            );
          })}
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FFFFFF] border border-[#E5E7EB] hover:border-[#202124] disabled:opacity-40 font-bold text-[#202124] cursor-pointer"
          >
            Next
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Modals */}
      <ShipmentDetailModal
        shipment={viewingShipment}
        onClose={() => setViewingShipment(null)}
      />

      <ShipmentEditModal
        key={editingShipment?.trackingId || 'closed'}
        shipment={editingShipment}
        riders={riders}
        onClose={() => setEditingShipment(null)}
        onSave={(id, updates) => {
          updateShipment(id, updates);
          setEditingShipment(null);
        }}
      />

      <ConfirmModal
        open={Boolean(deletingShipment)}
        title={`Delete ${deletingShipment?.trackingId}?`}
        description="This will remove the consignment record from the admin ledger. This action cannot be undone."
        confirmLabel="Yes, Delete"
        onCancel={() => setDeletingShipment(null)}
        onConfirm={() => {
          if (deletingShipment) {
            deleteShipment(deletingShipment.trackingId);
          }
          setDeletingShipment(null);
        }}
      />
    </div>
  );
}
