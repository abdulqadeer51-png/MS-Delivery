/**
 * Official MS Delivery Branding & Design Tokens
 * Shared across the public website and Admin Dashboard & Recharts.
 */
export const BRAND_COLORS = {
  yellow: '#FFD400',
  yellowHover: '#EBC300',
  yellowSoft: '#FFF7CC',
  red: '#D71920',
  redHover: '#B8141A',
  redSoft: '#FDECEC',
  dark: '#202124',
  darkElevated: '#2B2D31',
  muted: '#5F6368',
  white: '#FFFFFF',
  lightBg: '#F7F7F7',
  border: '#E5E7EB',
};

export const CHART_SERIES_COLORS = [
  BRAND_COLORS.red,
  BRAND_COLORS.yellow,
  BRAND_COLORS.dark,
  '#7A7E85',
  '#B8141A',
  '#D97706',
];

export const STATUS_STYLES = {
  Pending: {
    badgeBg: 'bg-[#FFF7CC]',
    badgeText: 'text-[#202124]',
    border: 'border-[#FFD400]',
    dot: 'bg-[#D71920]',
    accent: '#FFD400',
  },
  Booked: {
    badgeBg: 'bg-[#202124]',
    badgeText: 'text-[#FFFFFF]',
    border: 'border-[#202124]',
    dot: 'bg-[#FFD400]',
    accent: '#202124',
  },
  'In Transit': {
    badgeBg: 'bg-[#FFD400]',
    badgeText: 'text-[#202124]',
    border: 'border-[#FFD400]',
    dot: 'bg-[#202124]',
    accent: '#FFD400',
  },
  'Out for Delivery': {
    badgeBg: 'bg-[#D71920]',
    badgeText: 'text-[#FFFFFF]',
    border: 'border-[#D71920]',
    dot: 'bg-[#FFD400]',
    accent: '#D71920',
  },
  Delivered: {
    badgeBg: 'bg-[#202124]',
    badgeText: 'text-[#FFD400]',
    border: 'border-[#202124]',
    dot: 'bg-[#FFD400]',
    accent: '#FFD400',
  },
  Returned: {
    badgeBg: 'bg-[#FDECEC]',
    badgeText: 'text-[#D71920]',
    border: 'border-[#D71920]/40',
    dot: 'bg-[#D71920]',
    accent: '#D71920',
  },
  Cancelled: {
    badgeBg: 'bg-[#F7F7F7]',
    badgeText: 'text-[#5F6368]',
    border: 'border-[#E5E7EB]',
    dot: 'bg-[#5F6368]',
    accent: '#5F6368',
  },
  Exception: {
    badgeBg: 'bg-[#D71920]',
    badgeText: 'text-[#FFFFFF]',
    border: 'border-[#D71920]',
    dot: 'bg-[#FFFFFF]',
    accent: '#D71920',
  },
};
