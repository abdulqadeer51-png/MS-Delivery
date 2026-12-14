import { z } from 'zod';
import { ALL_ROLES } from '../utils/constants.js';

export const loginSchema = z.object({
  email: z.string().email('Valid email is required.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export const registerSchema = z.object({
  email: z.string().email('Valid email is required.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
  full_name: z.string().min(2, 'Full name is required.'),
  phone: z.string().optional(),
  role: z.enum(ALL_ROLES).optional(),
  branch_id: z.string().uuid().optional().nullable(),
});

export const updateProfileSchema = z.object({
  full_name: z.string().min(2).optional(),
  phone: z.string().optional(),
  avatar_url: z.string().url().optional().nullable(),
});
