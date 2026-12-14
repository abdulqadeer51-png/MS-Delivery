export const ROLES = {
  SUPER_ADMIN: 'Super Admin',
  ADMIN: 'Admin',
  MANAGER: 'Manager',
  STAFF: 'Staff',
  RIDER: 'Rider',
};

export const ALL_ROLES = Object.values(ROLES);
export const ADMIN_ROLES = [ROLES.SUPER_ADMIN, ROLES.ADMIN];
export const MANAGEMENT_ROLES = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER];
export const INTERNAL_ROLES = [ROLES.SUPER_ADMIN, ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF];

export const TRACKING_STATUSES = [
  'Booked',
  'Confirmed',
  'Picked Up',
  'Arrived at Origin Branch',
  'In Transit',
  'Arrived at Destination Branch',
  'Out for Delivery',
  'Delivered',
  'Delivery Failed',
  'Returned',
  'Cancelled',
];

export const PAYMENT_TYPES = ['COD', 'prepaid'];
