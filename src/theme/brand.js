/**
 * Official MS Delivery Branding & Design Tokens
 * Shared across the public website and upcoming Stage 2 admin dashboard & Recharts.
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
  '#F59E0B',
];

export const STATUS_STYLES = {
  Delivered: {
    badgeBg: 'bg-[#FFD400]',
    badgeText: 'text-[#202124]',
    dot: 'bg-[#202124]',
    accent: '#FFD400',
  },
  'Out for Delivery': {
    badgeBg: 'bg-[#D71920]',
    badgeText: 'text-[#FFFFFF]',
    dot: 'bg-[#D71920]',
    accent: '#D71920',
  },
  'In Transit': {
    badgeBg: 'bg-[#FFD400]',
    badgeText: 'text-[#202124]',
    dot: 'bg-[#FFD400]',
    accent: '#FFD400',
  },
  Booked: {
    badgeBg: 'bg-[#202124]',
    badgeText: 'text-[#FFFFFF]',
    dot: 'bg-[#202124]',
    accent: '#202124',
  },
  Exception: {
    badgeBg: 'bg-[#D71920]',
    badgeText: 'text-[#FFFFFF]',
    dot: 'bg-[#D71920]',
    accent: '#D71920',
  },
};
