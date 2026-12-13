import { CheckCircle2, Clock, Download, Wallet } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import { useAdmin } from '../../context/AdminContext';
import { exportToCsv } from '../../utils/exportCsv';

export default function CodManagementPage() {
  const { codBatches, settleCodBatch } = useAdmin();

  const totalGross = codBatches.reduce((sum, b) => sum + b.grossCod, 0);
  const readyToSettle = codBatches
    .filter((b) => b.status === 'Ready for Payout')
    .reduce((sum, b) => sum + b.netPayable, 0);
  const settledTotal = codBatches
    .filter((b) => b.status === 'Settled')
    .reduce((sum, b) => sum + b.netPayable, 0);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            Merchant Remittances
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            COD Management
          </h1>
          <p className="text-sm text-[#5F6368]">
            Review collected COD parcels, deduct shipping fees, and release 48-hour payouts.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            exportToCsv(
              'ms-delivery-cod-batches.csv',
              [
                { key: 'batchId', label: 'Batch ID' },
                { key: 'merchant', label: 'Merchant' },
                { key: 'parcelsCount', label: 'Parcels' },
                { key: 'grossCod', label: 'Gross COD' },
                { key: 'courierCharges', label: 'Courier Charges' },
                { key: 'netPayable', label: 'Net Payable' },
                { key: 'status', label: 'Status' },
              ],
              codBatches
            )
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] text-xs font-extrabold cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export COD Sheet</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Gross COD Portfolio"
          value={`Rs. ${totalGross.toLocaleString()}`}
          subtitle="Across active payout batches"
          icon={Wallet}
          accent="dark"
        />
        <StatCard
          title="Ready for Payout"
          value={`Rs. ${readyToSettle.toLocaleString()}`}
          subtitle="Cleared for IBFT release"
          icon={Clock}
          accent="yellow"
        />
        <StatCard
          title="Settled to Merchants"
          value={`Rs. ${settledTotal.toLocaleString()}`}
          subtitle="Completed remittances"
          icon={CheckCircle2}
          accent="red"
        />
      </div>

      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#202124] text-[#FFFFFF] text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">Batch ID</th>
                <th className="py-3.5 px-4 font-bold">Merchant</th>
                <th className="py-3.5 px-4 font-bold">Parcels</th>
                <th className="py-3.5 px-4 font-bold">Gross COD</th>
                <th className="py-3.5 px-4 font-bold">Courier Fees</th>
                <th className="py-3.5 px-4 font-bold">Net Payable</th>
                <th className="py-3.5 px-4 font-bold">Due Date</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
                <th className="py-3.5 px-4 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {codBatches.map((batch) => (
                <tr key={batch.batchId} className="hover:bg-[#FFF7CC]/25">
                  <td className="py-3.5 px-4 font-display font-extrabold text-[#202124]">
                    {batch.batchId}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-[#202124]">{batch.merchant}</td>
                  <td className="py-3.5 px-4 text-[#5F6368] font-semibold">
                    {batch.parcelsCount}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-[#202124] tabular-nums">
                    Rs. {batch.grossCod.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-[#5F6368] tabular-nums">
                    - Rs. {batch.courierCharges.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-[#D71920] tabular-nums">
                    Rs. {batch.netPayable.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5F6368]">{batch.dueDate}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                        batch.status === 'Settled'
                          ? 'bg-[#202124] text-[#FFD400]'
                          : batch.status === 'Ready for Payout'
                            ? 'bg-[#FFD400] text-[#202124]'
                            : 'bg-[#FDECEC] text-[#D71920]'
                      }`}
                    >
                      {batch.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    {batch.status !== 'Settled' ? (
                      <button
                        type="button"
                        onClick={() => settleCodBatch(batch.batchId)}
                        className="px-3.5 py-1.5 rounded-xl bg-[#D71920] hover:bg-[#B8141A] text-[#FFFFFF] text-xs font-extrabold cursor-pointer transition-colors"
                      >
                        Release Payout
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-[#5F6368]">Settled</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
