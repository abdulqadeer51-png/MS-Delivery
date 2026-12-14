import { z } from 'zod';
import { PAYMENT_TYPES, TRACKING_STATUSES } from '../utils/constants.js';

export const createShipmentSchema = z.object({
  customer_id: z.string().uuid().optional().nullable(),
  origin_branch_id: z.string().uuid().optional().nullable(),
  destination_branch_id: z.string().uuid().optional().nullable(),
  sender_name: z.string().min(2, 'Sender name is required.'),
  sender_phone: z.string().min(6, 'Sender phone is required.'),
  sender_address: z.string().min(4, 'Sender address is required.'),
  receiver_name: z.string().min(2, 'Receiver name is required.'),
  receiver_phone: z.string().min(6, 'Receiver phone is required.'),
  receiver_address: z.string().min(4, 'Receiver address is required.'),
  origin_city: z.string().min(2, 'Origin city is required.'),
  destination_city: z.string().min(2, 'Destination city is required.'),
  parcel_description: z.string().optional().default('General Parcel'),
  parcel_weight: z.coerce.number().positive('Parcel weight must be greater than 0.'),
  parcel_type: z.string().min(2).optional().default('Overnight Express'),
  pieces: z.coerce.number().int().min(1).optional().default(1),
  payment_type: z.enum(PAYMENT_TYPES).default('prepaid'),
  cod_amount: z.coerce.number().min(0).optional().default(0),
  shipping_charges: z.coerce.number().min(0).optional().default(0),
  current_status: z.enum(TRACKING_STATUSES).optional().default('Booked'),
  assigned_rider_id: z.string().uuid().optional().nullable(),
  remarks: z.string().optional(),
});

export const updateShipmentSchema = z.object({
  sender_name: z.string().min(2).optional(),
  sender_phone: z.string().min(6).optional(),
  sender_address: z.string().min(4).optional(),
  receiver_name: z.string().min(2).optional(),
  receiver_phone: z.string().min(6).optional(),
  receiver_address: z.string().min(4).optional(),
  origin_city: z.string().min(2).optional(),
  destination_city: z.string().min(2).optional(),
  parcel_description: z.string().optional(),
  parcel_weight: z.coerce.number().positive().optional(),
  parcel_type: z.string().min(2).optional(),
  pieces: z.coerce.number().int().min(1).optional(),
  payment_type: z.enum(PAYMENT_TYPES).optional(),
  cod_amount: z.coerce.number().min(0).optional(),
  shipping_charges: z.coerce.number().min(0).optional(),
  current_status: z.enum(TRACKING_STATUSES).optional(),
  assigned_rider_id: z.string().uuid().optional().nullable(),
  location: z.string().optional(),
  remarks: z.string().optional(),
});

export const addTrackingEventSchema = z.object({
  status: z.enum(TRACKING_STATUSES),
  location: z.string().min(2, 'Location is required.'),
  branch_id: z.string().uuid().optional().nullable(),
  remarks: z.string().optional(),
});

export const assignRiderSchema = z.object({
  rider_id: z.string().uuid('Valid rider_id is required.'),
  branch_id: z.string().uuid().optional().nullable(),
  assignment_type: z.enum(['Pickup', 'Delivery', 'Return']).optional().default('Delivery'),
});

export const deliveryAttemptSchema = z.object({
  rider_id: z.string().uuid().optional().nullable(),
  attempt_number: z.coerce.number().int().min(1).optional().default(1),
  attempt_status: z.enum([
    'Delivered',
    'Recipient Unavailable',
    'Address Incomplete',
    'Refused by Recipient',
    'Rescheduled',
  ]),
  failure_reason: z.string().optional(),
  proof_of_delivery_url: z.string().url().optional().nullable(),
  recipient_signed_by: z.string().optional(),
});
