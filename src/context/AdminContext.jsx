import { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_ADMIN_PROFILE,
  INITIAL_ADMIN_SHIPMENTS,
  INITIAL_BRANCHES,
  INITIAL_COD_BATCHES,
  INITIAL_CUSTOMERS,
  INITIAL_RIDERS,
  INITIAL_STAFF,
  INITIAL_TRANSACTIONS,
  INITIAL_WEBSITE_SETTINGS,
} from '../data/adminDemoData';
import { getSavedShipments } from '../data/courierData';

const AdminContext = createContext(null);

const STATUS_PROGRESS = {
  Pending: 15,
  Booked: 25,
  'In Transit': 60,
  'Out for Delivery': 85,
  Delivered: 100,
  Returned: 100,
  Cancelled: 0,
};

export function AdminProvider({ children }) {
  const [shipments, setShipments] = useState(() => {
    const localBookings = getSavedShipments();
    const existingIds = new Set(INITIAL_ADMIN_SHIPMENTS.map((s) => s.trackingId));
    const uniqueLocal = localBookings.filter((s) => !existingIds.has(s.trackingId));
    return [...uniqueLocal, ...INITIAL_ADMIN_SHIPMENTS];
  });

  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [branches, setBranches] = useState(INITIAL_BRANCHES);
  const [riders, setRiders] = useState(INITIAL_RIDERS);
  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [codBatches, setCodBatches] = useState(INITIAL_COD_BATCHES);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [settings, setSettings] = useState(INITIAL_WEBSITE_SETTINGS);
  const [profile, setProfile] = useState(INITIAL_ADMIN_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const stats = useMemo(() => {
    const counts = {
      total: shipments.length,
      pending: 0,
      booked: 0,
      inTransit: 0,
      outForDelivery: 0,
      delivered: 0,
      returned: 0,
      cancelled: 0,
      totalCodAmount: 0,
    };

    shipments.forEach((s) => {
      if (s.status === 'Pending') counts.pending += 1;
      if (s.status === 'Booked') counts.booked += 1;
      if (s.status === 'In Transit') counts.inTransit += 1;
      if (s.status === 'Out for Delivery') counts.outForDelivery += 1;
      if (s.status === 'Delivered') counts.delivered += 1;
      if (s.status === 'Returned') counts.returned += 1;
      if (s.status === 'Cancelled') counts.cancelled += 1;
      if (s.status !== 'Cancelled') {
        counts.totalCodAmount += Number(s.codAmount || 0);
      }
    });

    return counts;
  }, [shipments]);

  const addShipment = (payload) => {
    const randomDigits = Math.floor(1000000 + Math.random() * 9000000);
    const trackingId = `MS-${randomDigits}`;
    const now = new Date();
    const bookedDate = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const newRecord = {
      trackingId,
      status: payload.status || 'Booked',
      serviceType: payload.serviceType,
      origin: payload.origin,
      destination: payload.destination,
      senderName: payload.senderName,
      receiverName: payload.receiverName,
      weightKg: Number(payload.weightKg || 1),
      pieces: Number(payload.pieces || 1),
      codAmount: Number(payload.codAmount || 0),
      estimatedDelivery: payload.estimatedDelivery || 'Next Business Day',
      bookedDate,
      progressPercent: STATUS_PROGRESS[payload.status || 'Booked'] ?? 25,
      riderName: payload.riderName || 'Awaiting Dispatch Assignment',
      timeline: [
        {
          title: `Shipment ${payload.status || 'Booked'} via Admin Desk`,
          location: payload.origin,
          timestamp: `${bookedDate} • ${timeStr}`,
          description:
            payload.notes ||
            `Airway bill ${trackingId} created by ${profile.fullName} for ${payload.serviceType}.`,
          completed: true,
          current: true,
        },
      ],
    };

    setShipments((prev) => [newRecord, ...prev]);
    return newRecord;
  };

  const updateShipment = (trackingId, updates) => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setShipments((prev) =>
      prev.map((item) => {
        if (item.trackingId !== trackingId) return item;
        const statusChanged = updates.status && updates.status !== item.status;
        const nextTimeline = statusChanged
          ? [
              {
                title: updates.status,
                location: updates.destination || item.destination,
                timestamp: `${dateStr} • ${timeStr}`,
                description:
                  updates.remark || `Status updated to ${updates.status} by Admin Operations.`,
                completed: true,
                current: true,
              },
              ...(item.timeline || []).map((t) => ({ ...t, current: false })),
            ]
          : item.timeline;

        return {
          ...item,
          ...updates,
          codAmount:
            updates.codAmount !== undefined ? Number(updates.codAmount) : item.codAmount,
          weightKg:
            updates.weightKg !== undefined ? Number(updates.weightKg) : item.weightKg,
          progressPercent:
            STATUS_PROGRESS[updates.status || item.status] ?? item.progressPercent,
          timeline: nextTimeline,
        };
      })
    );
  };

  const deleteShipment = (trackingId) => {
    setShipments((prev) => prev.filter((item) => item.trackingId !== trackingId));
  };

  const addCustomer = (customer) => {
    const id = `CUS-${Math.floor(110 + Math.random() * 880)}`;
    setCustomers((prev) => [{ id, monthlyShipments: 0, codBalance: 0, ...customer }, ...prev]);
  };

  const updateCustomer = (id, updates) => {
    setCustomers((prev) => prev.map((c) => (c.id === id ? { ...c, ...updates } : c)));
  };

  const deleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  const addBranch = (branch) => {
    const id = `BR-${Math.floor(220 + Math.random() * 700)}`;
    setBranches((prev) => [{ id, ...branch }, ...prev]);
  };

  const updateBranch = (id, updates) => {
    setBranches((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  };

  const addRider = (rider) => {
    const id = `RID-${Math.floor(500 + Math.random() * 490)}`;
    setRiders((prev) => [
      { id, assignedCount: 0, deliveredToday: 0, codCollected: 0, ...rider },
      ...prev,
    ]);
  };

  const updateRider = (id, updates) => {
    setRiders((prev) => prev.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  };

  const addStaff = (member) => {
    const id = `STF-${Math.floor(100 + Math.random() * 899)}`;
    setStaff((prev) => [{ id, ...member }, ...prev]);
  };

  const updateStaff = (id, updates) => {
    setStaff((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const deleteStaff = (id) => {
    setStaff((prev) => prev.filter((s) => s.id !== id));
  };

  const settleCodBatch = (batchId) => {
    const target = codBatches.find((b) => b.batchId === batchId);
    if (!target || target.status === 'Settled') return;

    setCodBatches((prev) =>
      prev.map((b) => (b.batchId === batchId ? { ...b, status: 'Settled' } : b))
    );

    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const timeStr = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setTransactions((prev) => [
      {
        txnId: `TXN-${Math.floor(99410 + Math.random() * 580)}`,
        date: `${dateStr} • ${timeStr}`,
        reference: batchId,
        party: target.merchant,
        type: 'COD Settlement',
        method: 'IBFT Bank Transfer',
        amount: target.netPayable,
        status: 'Completed',
      },
      ...prev,
    ]);
  };

  const value = {
    shipments,
    stats,
    addShipment,
    updateShipment,
    deleteShipment,
    customers,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    branches,
    addBranch,
    updateBranch,
    riders,
    addRider,
    updateRider,
    staff,
    addStaff,
    updateStaff,
    deleteStaff,
    codBatches,
    settleCodBatch,
    transactions,
    settings,
    setSettings,
    profile,
    setProfile,
    isAuthenticated,
    logout: () => setIsAuthenticated(false),
    loginDemo: () => setIsAuthenticated(true),
  };

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return ctx;
}
