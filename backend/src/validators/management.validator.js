import { z } from 'zod';

export const customerSchema = z.object({
  customer_code: z.string().min(2).optional(),
  business_name: z.string().min(2, 'Business name is required.'),
  contact_person: z.string().min(2, 'Contact person is required.'),
  email: z.string().email().optional().nullable(),
  phone: z.string().min(6, 'Phone is required.'),
  city: z.string().min(2, 'City is required.'),
  address: z.string().optional(),
  account_tier: z.string().optional().default('Enterprise COD'),
  cod_bank_account: z.string().optional(),
  status: z.enum(['Active', 'On Hold', 'Inactive']).optional().default('Active'),
});

export const branchSchema = z.object({
  code: z.string().min(2, 'Branch code is required.').max(10),
  name: z.string().min(2, 'Branch name is required.'),
  city: z.string().min(2, 'City is required.'),
  region: z.string().optional(),
  address: z.string().optional(),
  phone: z.string().optional(),
  manager_name: z.string().optional(),
  cutoff_time: z.string().optional().default('7:30 PM'),
  daily_capacity: z.coerce.number().int().positive().optional().default(2500),
  is_active: z.boolean().optional().default(true),
});

export const riderSchema = z.object({
  profile_id: z.string().uuid().optional().nullable(),
  rider_code: z.string().min(2).optional(),
  full_name: z.string().min(2, 'Rider name is required.'),
  phone: z.string().min(6, 'Phone is required.'),
  branch_id: z.string().uuid().optional().nullable(),
  vehicle_type: z.string().optional().default('Courier Bike'),
  vehicle_number: z.string().optional(),
  status: z.enum(['Available', 'On Route', 'Off Duty']).optional().default('Available'),
  is_active: z.boolean().optional().default(true),
});

export const staffSchema = z.object({
  profile_id: z.string().uuid().optional().nullable(),
  staff_code: z.string().min(2).optional(),
  full_name: z.string().min(2, 'Staff name is required.'),
  email: z.string().email().optional().nullable(),
  phone: z.string().min(6, 'Phone is required.'),
  designation: z.string().min(2, 'Designation is required.'),
  branch_id: z.string().uuid().optional().nullable(),
  shift: z.string().optional().default('Morning (9 AM - 6 PM)'),
  status: z.enum(['Active', 'On Leave', 'Inactive']).optional().default('Active'),
});

export const codUpdateSchema = z.object({
  collection_status: z.enum([
    'Pending Collection',
    'Collected by Rider',
    'Deposited at Hub',
    'Ready for Payout',
    'Settled',
    'Cancelled',
  ]),
  batch_code: z.string().optional(),
  rider_id: z.string().uuid().optional().nullable(),
});

export const paymentSchema = z.object({
  shipment_id: z.string().uuid().optional().nullable(),
  customer_id: z.string().uuid().optional().nullable(),
  payment_type: z.enum([
    'Prepaid Shipping',
    'COD Settlement',
    'Rider Cash Deposit',
    'Freight Invoice',
    'Refund',
  ]),
  payment_method: z
    .enum(['Cash', 'IBFT Bank Transfer', 'Card', 'Corporate Credit'])
    .optional()
    .default('Cash'),
  amount: z.coerce.number().min(0, 'Amount must be 0 or greater.'),
  status: z
    .enum(['Pending', 'Completed', 'Verified', 'Failed', 'Refunded'])
    .optional()
    .default('Completed'),
  notes: z.string().optional(),
});

export const websiteSettingsSchema = z.object({
  company_name: z.string().min(2).optional(),
  support_email: z.string().email().optional(),
  hotline_uan: z.string().min(4).optional(),
  cod_settlement_hours: z.coerce.number().int().min(1).optional(),
  fuel_surcharge_percent: z.coerce.number().min(0).max(100).optional(),
  overnight_base_rate: z.coerce.number().min(0).optional(),
  same_day_base_rate: z.coerce.number().min(0).optional(),
  public_booking_enabled: z.boolean().optional(),
  sms_alerts_enabled: z.boolean().optional(),
  maintenance_mode: z.boolean().optional(),
  announcement_banner: z.string().optional(),
});
