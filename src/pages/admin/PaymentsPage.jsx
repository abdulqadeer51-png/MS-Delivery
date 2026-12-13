import { useMemo, useState } from 'react';
import { CreditCard, Download, Search } from 'lucide-react';
import StatCard from '../../components/admin/StatCard';
import { useAdmin } from '../../context/AdminContext';
import { exportToCsv } from '../../utils/exportCsv';

export default function PaymentsPage() {
  const { transactions } = useAdmin();
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return transactions.filter((t) => {
      if (typeFilter !== 'All' && t.type !== typeFilter) return false;
      if (!q) return true;
      return (
        t.txnId.toLowerCase().includes(q) ||
        t.party.toLowerCase().includes(q) ||
        t.reference.toLowerCase().includes(q)
      );
    });
  }, [transactions, search, typeFilter]);

  const totalVolume = filtered.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFD400] text-[#202124] text-[11px] font-extrabold uppercase tracking-wider">
            Financial Ledger
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#202124] mt-2">
            Payments &amp; Transactions
          </h1>
          <p className="text-sm text-[#5F6368]">
            Audit rider cash deposits, corporate freight invoices, and IBFT merchant transfers.
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            exportToCsv(
              'ms-delivery-transactions.csv',
              [
                { key: 'txnId', label: 'Transaction ID' },
                { key: 'date', label: 'Timestamp' },
                { key: 'reference', label: 'Reference' },
                { key: 'party', label: 'Party' },
                { key: 'type', label: 'Type' },
                { key: 'method', label: 'Method' },
                { key: 'amount', label: 'Amount' },
                { key: 'status', label: 'Status' },
              ],
              filtered
            )
          }
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFD400] hover:bg-[#EBC300] text-[#202124] text-xs font-extrabold cursor-pointer self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          <span>Export Ledger CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Transactions Logged"
          value={filtered.length}
          subtitle="Matching current filters"
          icon={CreditCard}
          accent="dark"
        />
        <StatCard
          title="Filtered Volume"
          value={`Rs. ${totalVolume.toLocaleString()}`}
          subtitle="Total PKR value"
          icon={CreditCard}
          accent="yellow"
        />
        <StatCard
          title="Completed / Verified"
          value={filtered.filter((t) => t.status !== 'Pending').length}
          subtitle="Reconciled entries"
          icon={CreditCard}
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
              placeholder="Search TXN ID, merchant, rider, or ref..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#202124]"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[#F7F7F7] border border-[#E5E7EB] text-xs font-bold text-[#202124]"
          >
            <option value="All">All Types</option>
            <option value="COD Settlement">COD Settlement</option>
            <option value="Rider Cash Deposit">Rider Cash Deposit</option>
            <option value="Freight Invoice">Freight Invoice</option>
            <option value="COD Collection">COD Collection</option>
            <option value="Booking Refund">Booking Refund</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#202124] text-[#FFFFFF] text-[11px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold">TXN ID</th>
                <th className="py-3.5 px-4 font-bold">Date &amp; Time</th>
                <th className="py-3.5 px-4 font-bold">Reference</th>
                <th className="py-3.5 px-4 font-bold">Party</th>
                <th className="py-3.5 px-4 font-bold">Type</th>
                <th className="py-3.5 px-4 font-bold">Method</th>
                <th className="py-3.5 px-4 font-bold">Amount</th>
                <th className="py-3.5 px-4 font-bold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {filtered.map((txn) => (
                <tr key={txn.txnId} className="hover:bg-[#FFF7CC]/25">
                  <td className="py-3.5 px-4 font-display font-extrabold text-[#202124]">
                    {txn.txnId}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-[#5F6368]">{txn.date}</td>
                  <td className="py-3.5 px-4 text-xs font-bold text-[#D71920]">{txn.reference}</td>
                  <td className="py-3.5 px-4 font-semibold text-[#202124]">{txn.party}</td>
                  <td className="py-3.5 px-4 text-xs font-bold text-[#202124]">{txn.type}</td>
                  <td className="py-3.5 px-4 text-xs text-[#5F6368]">{txn.method}</td>
                  <td className="py-3.5 px-4 font-extrabold text-[#202124] tabular-nums">
                    Rs. {txn.amount.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold ${
                        txn.status === 'Pending'
                          ? 'bg-[#FFF7CC] text-[#202124]'
                          : 'bg-[#202124] text-[#FFD400]'
                      }`}
                    >
                      {txn.status}
                    </span>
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
