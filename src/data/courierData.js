export const DEMO_SHIPMENTS = [
  {
    trackingId: 'MS-8849201',
    status: 'Out for Delivery',
    serviceType: 'Overnight Express',
    origin: 'Karachi Central Hub',
    destination: 'Lahore Gulberg III',
    senderName: 'Apex Electronics Pvt Ltd',
    receiverName: 'Bilal Ahmed',
    weightKg: 2.4,
    pieces: 1,
    codAmount: 14500,
    estimatedDelivery: 'Today, 5:30 PM',
    bookedDate: '12 Dec 2026',
    progressPercent: 82,
    riderName: 'Kamran Tariq (Rider #LHR-412)',
    timeline: [
      {
        title: 'Out for Delivery',
        location: 'Gulberg III Delivery Station, Lahore',
        timestamp: '13 Dec 2026 • 10:15 AM',
        description: 'Shipment assigned to courier rider Kamran Tariq for final doorstep delivery.',
        completed: true,
        current: true,
      },
      {
        title: 'Arrived at Destination Hub',
        location: 'Lahore Regional Sortation Center',
        timestamp: '13 Dec 2026 • 06:40 AM',
        description: 'Parcel scanned, sorted, and routed to Gulberg III local dispatch zone.',
        completed: true,
        current: false,
      },
      {
        title: 'In Transit — Air Linehaul',
        location: 'Karachi → Lahore Express Flight',
        timestamp: '12 Dec 2026 • 11:20 PM',
        description: 'Departed Karachi Central Hub via MS Overnight Air Cargo.',
        completed: true,
        current: false,
      },
      {
        title: 'Shipment Picked Up & Booked',
        location: 'Shahrah-e-Faisal Express Center, Karachi',
        timestamp: '12 Dec 2026 • 04:05 PM',
        description: 'Parcel weighed (2.4 kg), sealed, and electronically manifested.',
        completed: true,
        current: false,
      },
    ],
  },
  {
    trackingId: 'MS-4410923',
    status: 'Delivered',
    serviceType: 'Cash on Delivery (COD)',
    origin: 'Lahore Industrial Hub',
    destination: 'Islamabad F-7 Markaz',
    senderName: 'Zayra Apparel Studio',
    receiverName: 'Sanaullah Khan',
    weightKg: 1.2,
    pieces: 2,
    codAmount: 6800,
    estimatedDelivery: 'Delivered on 12 Dec 2026',
    bookedDate: '10 Dec 2026',
    progressPercent: 100,
    riderName: 'Usman Raza (Rider #ISB-109)',
    timeline: [
      {
        title: 'Delivered & Signed',
        location: 'F-7 Markaz, Islamabad',
        timestamp: '12 Dec 2026 • 02:18 PM',
        description: 'Delivered to recipient (Sanaullah Khan). COD amount Rs. 6,800 collected.',
        completed: true,
        current: true,
      },
      {
        title: 'Out for Delivery',
        location: 'Islamabad Sector F-7 Dispatch',
        timestamp: '12 Dec 2026 • 09:45 AM',
        description: 'Courier rider departed hub with shipment.',
        completed: true,
        current: false,
      },
      {
        title: 'Arrived at Destination Hub',
        location: 'Islamabad I-9 Sortation Hub',
        timestamp: '12 Dec 2026 • 05:50 AM',
        description: 'Cleared regional inbound scan at I-9 facility.',
        completed: true,
        current: false,
      },
      {
        title: 'Shipment Picked Up & Booked',
        location: 'Lahore Gulberg Collection Hub',
        timestamp: '10 Dec 2026 • 06:30 PM',
        description: 'COD parcel booked and verified for express transit.',
        completed: true,
        current: false,
      },
    ],
  },
  {
    trackingId: 'MS-1029384',
    status: 'In Transit',
    serviceType: 'Overland Freight & Cargo',
    origin: 'Sialkot Export Zone',
    destination: 'Karachi Port Qasim',
    senderName: 'Crescent Sports Gear',
    receiverName: 'Haris Maritime Logistics',
    weightKg: 48.0,
    pieces: 6,
    codAmount: 0,
    estimatedDelivery: '15 Dec 2026, 2:00 PM',
    bookedDate: '12 Dec 2026',
    progressPercent: 55,
    riderName: 'Linehaul Fleet #KHI-88',
    timeline: [
      {
        title: 'In Transit — Multan Cross-Dock',
        location: 'Multan Logistics Corridor Hub',
        timestamp: '13 Dec 2026 • 08:10 AM',
        description: 'Palletized freight passed scheduled transit checkpoint on M-5 Motorway.',
        completed: true,
        current: true,
      },
      {
        title: 'Departed Origin Hub',
        location: 'Sialkot Dry Port Express Terminal',
        timestamp: '12 Dec 2026 • 09:15 PM',
        description: '6 cartons consolidated and loaded onto sealed MS Overland container.',
        completed: true,
        current: false,
      },
      {
        title: 'Shipment Booked & Inspected',
        location: 'Sialkot Industrial Estate',
        timestamp: '12 Dec 2026 • 02:30 PM',
        description: 'Weight (48 kg) and commercial manifest verified.',
        completed: true,
        current: false,
      },
    ],
  },
  {
    trackingId: 'MS-7753102',
    status: 'Booked',
    serviceType: 'Same-Day City Courier',
    origin: 'Rawalpindi Saddar',
    destination: 'Islamabad Blue Area',
    senderName: 'MedCore Diagnostics',
    receiverName: 'Dr. Ayesha Malik',
    weightKg: 0.8,
    pieces: 1,
    codAmount: 0,
    estimatedDelivery: 'Today, 7:00 PM',
    bookedDate: '13 Dec 2026',
    progressPercent: 25,
    riderName: 'Pending Rider Dispatch',
    timeline: [
      {
        title: 'Booking Confirmed — Awaiting Pickup',
        location: 'Saddar Express Desk, Rawalpindi',
        timestamp: '13 Dec 2026 • 01:05 PM',
        description: 'Electronic airway bill generated. Pickup rider scheduled within 45 minutes.',
        completed: true,
        current: true,
      },
    ],
  },
];

const STORAGE_KEY = 'ms_delivery_custom_shipments';

export function getSavedShipments() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveNewShipment(booking) {
  const randomDigits = Math.floor(1000000 + Math.random() * 9000000);
  const trackingId = `MS-${randomDigits}`;
  const now = new Date();
  const formattedDate = now.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const formattedTime = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const newRecord = {
    trackingId,
    status: 'Booked',
    serviceType: booking.serviceType,
    origin: `${booking.senderCity} (${booking.senderAddress.slice(0, 26)})`,
    destination: `${booking.receiverCity} (${booking.receiverAddress.slice(0, 26)})`,
    senderName: booking.senderName,
    receiverName: booking.receiverName,
    weightKg: Number(booking.weightKg),
    pieces: Number(booking.pieces || 1),
    codAmount: booking.paymentMethod === 'COD' ? Number(booking.codAmount || 0) : 0,
    estimatedDelivery:
      booking.serviceType === 'Same-Day City Courier'
        ? 'Today within 6 hours'
        : booking.serviceType === 'Overnight Express'
          ? 'Next Business Day by 6:00 PM'
          : '2–4 Business Days',
    bookedDate: formattedDate,
    progressPercent: 25,
    riderName: 'Rider Assignment In Progress',
    estimatedCost: booking.estimatedCost,
    timeline: [
      {
        title: 'Shipment Booked Online',
        location: `${booking.senderCity} Dispatch Zone`,
        timestamp: `${formattedDate} • ${formattedTime}`,
        description: `Airway bill ${trackingId} created for ${booking.serviceType}. Pickup scheduled for ${booking.pickupType}.`,
        completed: true,
        current: true,
      },
    ],
  };

  try {
    const existing = getSavedShipments();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([newRecord, ...existing]));
  } catch {
    // Ignore storage quota errors in demo mode
  }

  return newRecord;
}

export function findShipmentById(rawId) {
  const normalized = (rawId || '').trim().toUpperCase();
  if (!normalized) return null;
  const all = [...getSavedShipments(), ...DEMO_SHIPMENTS];
  return all.find((item) => item.trackingId.toUpperCase() === normalized) || null;
}

export const SERVICES_LIST = [
  {
    id: 'overnight-express',
    name: 'Overnight Express',
    tagline: 'Next-Day Guaranteed Delivery',
    description:
      'Priority air and highway linehaul connecting major metropolitan hubs by 12:00 PM or 6:00 PM the very next business day.',
    transitTime: '12 – 24 Hours',
    weightLimit: 'Up to 30 kg',
    baseRate: 350,
    perKgRate: 140,
    badge: 'Most Popular',
    features: [
      'Priority air & express hub sorting',
      'Real-time GPS & SMS milestone alerts',
      'Door-to-door signature proof of delivery',
    ],
  },
  {
    id: 'cod-ecommerce',
    name: 'Cash on Delivery (COD)',
    tagline: 'Built for E-Commerce Brands',
    description:
      'Complete online merchant fulfillment with instant COD collection, automated 48-hour bank settlements, and low return ratios.',
    transitTime: '24 – 48 Hours',
    weightLimit: 'Up to 25 kg',
    baseRate: 280,
    perKgRate: 120,
    badge: 'E-Commerce Favorite',
    features: [
      '48-hour fast COD remittance cycle',
      'Open-parcel verification option available',
      'Dedicated merchant pickup riders',
    ],
  },
  {
    id: 'same-day',
    name: 'Same-Day City Courier',
    tagline: 'Intra-City Hyper-Fast Dispatch',
    description:
      'Dedicated point-to-point express riders for urgent legal documents, medical kits, and high-value retail orders within the same city.',
    transitTime: '2 – 6 Hours',
    weightLimit: 'Up to 10 kg',
    baseRate: 420,
    perKgRate: 90,
    badge: 'Fastest',
    features: [
      'Pickup within 45 minutes of booking',
      'Direct rider-to-recipient route',
      'OTP-secured handover verification',
    ],
  },
  {
    id: 'overland-cargo',
    name: 'Overland Freight & Cargo',
    tagline: 'Heavy & Commercial Shipments',
    description:
      'Cost-effective palletized trucking and bulk commercial distribution across industrial zones, warehouses, and retail chains.',
    transitTime: '2 – 4 Days',
    weightLimit: '15 kg – 2,000+ kg',
    baseRate: 950,
    perKgRate: 65,
    badge: 'Bulk Savings',
    features: [
      'Sealed containerized fleet security',
      'Multi-piece waybill consolidation',
      'Warehouse dock-to-dock scheduling',
    ],
  },
  {
    id: 'international-air',
    name: 'International Air Express',
    tagline: 'Global Trade & Export Solutions',
    description:
      'Seamless customs-cleared door-to-door international parcel and commercial sample delivery across 190+ global destinations.',
    transitTime: '3 – 6 Business Days',
    weightLimit: 'Up to 70 kg',
    baseRate: 2800,
    perKgRate: 1450,
    badge: 'Global Reach',
    features: [
      'Simplified export customs paperwork',
      'Priority air freight uplift',
      'End-to-end international tracking',
    ],
  },
  {
    id: 'warehousing',
    name: '3PL & Smart Fulfillment',
    tagline: 'Store, Pick, Pack & Ship',
    description:
      'Temperature-monitored regional fulfillment centers so growing brands can store inventory closer to customers and ship faster.',
    transitTime: 'Same-Day Dispatch',
    weightLimit: 'Custom SKU Volumes',
    baseRate: 1500,
    perKgRate: 110,
    badge: 'Enterprise',
    features: [
      'Barcode inventory & batch tracking',
      'Branded custom packaging & kitting',
      'Automated returns & quality inspection',
    ],
  },
];

export const COVERAGE_HUBS = [
  {
    city: 'Karachi',
    region: 'Sindh South Hub',
    branches: 42,
    cutoff: '8:30 PM',
    overnightReady: true,
    address: 'Plot 14-B, Shahrah-e-Faisal Logistics Park, Karachi',
  },
  {
    city: 'Lahore',
    region: 'Punjab Central Hub',
    branches: 38,
    cutoff: '8:00 PM',
    overnightReady: true,
    address: '88-Main Boulevard, Gulberg III Express Terminal, Lahore',
  },
  {
    city: 'Islamabad',
    region: 'Federal Capital Hub',
    branches: 19,
    cutoff: '7:30 PM',
    overnightReady: true,
    address: 'Sector I-9/3 Industrial Logistics Complex, Islamabad',
  },
  {
    city: 'Rawalpindi',
    region: 'Potohar Twin Hub',
    branches: 22,
    cutoff: '7:30 PM',
    overnightReady: true,
    address: 'Murree Road Express Center, Saddar, Rawalpindi',
  },
  {
    city: 'Faisalabad',
    region: 'Textile & Trade Hub',
    branches: 18,
    cutoff: '7:00 PM',
    overnightReady: true,
    address: 'Susan Road Commercial Block, Faisalabad',
  },
  {
    city: 'Multan',
    region: 'South Punjab Cross-Dock',
    branches: 15,
    cutoff: '7:00 PM',
    overnightReady: true,
    address: 'Bosan Road Logistics Plaza, Multan',
  },
  {
    city: 'Sialkot',
    region: 'Export Manufacturing Hub',
    branches: 14,
    cutoff: '6:45 PM',
    overnightReady: true,
    address: 'Paris Road & Dry Port Terminal, Sialkot',
  },
  {
    city: 'Peshawar',
    region: 'KP Northern Gateway',
    branches: 16,
    cutoff: '6:30 PM',
    overnightReady: true,
    address: 'University Road Express Hub, Peshawar',
  },
  {
    city: 'Gujranwala',
    region: 'Industrial Belt Hub',
    branches: 12,
    cutoff: '7:00 PM',
    overnightReady: true,
    address: 'GT Road Commercial Center, Gujranwala',
  },
  {
    city: 'Hyderabad',
    region: 'Lower Sindh Hub',
    branches: 11,
    cutoff: '7:15 PM',
    overnightReady: true,
    address: 'Auto Bhan Road Express Station, Hyderabad',
  },
  {
    city: 'Quetta',
    region: 'Balochistan Regional Hub',
    branches: 9,
    cutoff: '5:30 PM',
    overnightReady: true,
    address: 'Jinnah Road Central Dispatch, Quetta',
  },
  {
    city: 'Bahawalpur',
    region: 'Southern Corridor Hub',
    branches: 8,
    cutoff: '6:00 PM',
    overnightReady: true,
    address: 'Circular Road Express Point, Bahawalpur',
  },
];

export const CITIES = COVERAGE_HUBS.map((hub) => hub.city);

export const TESTIMONIALS = [
  {
    name: 'Hamza Sheikh',
    role: 'Operations Director, UrbanThreads Retail',
    quote:
      'Switching our 1,400 monthly COD orders to MS Delivery cut return rates by 22% and gave our buyers real-time tracking links they actually trust.',
    rating: 5,
    metric: '48h COD Settlement',
  },
  {
    name: 'Nadia Qureshi',
    role: 'Founder, GlowBotanicals',
    quote:
      'Their yellow-vest express riders never miss a daily pickup window. Even during peak seasonal sales, overnight deliveries arrive right on schedule.',
    rating: 5,
    metric: '99.4% On-Time',
  },
  {
    name: 'Tariq Mahmood',
    role: 'Supply Chain Lead, Crescent Pharma',
    quote:
      'From urgent same-day document runs in Islamabad to palletized overland cargo to Karachi, MS Delivery gives us one reliable partner.',
    rating: 5,
    metric: '150+ Cities Covered',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: '99.4% On-Time Performance',
    description:
      'Automated hub sortation and synchronized night air/highway linehauls keep your parcels moving without bottlenecks.',
    stat: '99.4%',
  },
  {
    title: 'Live GPS Milestone Tracking',
    description:
      'Every scan from pickup to doorstep signature updates instantaneously on our tracking portal and SMS alerts.',
    stat: 'Real-Time',
  },
  {
    title: 'Fastest COD Settlements',
    description:
      'E-commerce merchants receive transparent cash-on-delivery reconciliations directly to their bank within 48 hours.',
    stat: '48 Hrs',
  },
  {
    title: '1,200+ Insured Fleet & Hubs',
    description:
      'Protected parcels backed by tamper-evident packaging seals, OTP handovers, and optional transit insurance.',
    stat: '150+ Cities',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Book Online in 60 Seconds',
    description:
      'Enter sender, receiver, weight, and service speed to generate an instant digital airway bill and rate quote.',
  },
  {
    step: '02',
    title: 'Doorstep Rider Pickup',
    description:
      'An MS Delivery courier arrives at your home, office, or warehouse—or drop off at any of our 220+ express centers.',
  },
  {
    step: '03',
    title: 'Automated Hub Transit',
    description:
      'Parcels are barcode-scanned at regional sortation hubs and dispatched via express air or sealed highway fleet.',
  },
  {
    step: '04',
    title: 'Verified Doorstep Delivery',
    description:
      'Recipients receive live arrival updates, and you get digital signature confirmation plus instant COD reconciliation.',
  },
];

export function calculateShipmentQuote({ serviceType, weightKg, codAmount = 0, insured = false }) {
  const service =
    SERVICES_LIST.find((s) => s.name === serviceType) || SERVICES_LIST[0];
  const weight = Math.max(0.5, Number(weightKg) || 0.5);
  const base = service.baseRate;
  const weightCharge = Math.max(0, Math.ceil(weight - 1)) * service.perKgRate;
  const fuelSurcharge = Math.round((base + weightCharge) * 0.08);
  const insuranceFee = insured ? Math.max(120, Math.round(Number(codAmount || 5000) * 0.015)) : 0;
  const total = base + weightCharge + fuelSurcharge + insuranceFee;

  return {
    base,
    weightCharge,
    fuelSurcharge,
    insuranceFee,
    total,
  };
}
