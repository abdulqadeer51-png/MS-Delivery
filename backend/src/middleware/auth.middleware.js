import { getSupabaseAdmin, getSupabaseAuth } from '../config/supabase.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

/**
 * Verifies Supabase Bearer JWT, fetches user profile & role from public.profiles,
 * and attaches req.user = { id, email, role, full_name, branch_id, is_active }.
 */
export const authenticate = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new AppError('Authentication token is required.', 401);
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new AppError('Invalid Bearer token format.', 401);
  }

  const supabaseAuth = getSupabaseAuth();
  const { data: userData, error: authError } = await supabaseAuth.auth.getUser(token);

  if (authError || !userData?.user) {
    throw new AppError('Invalid or expired authentication token.', 401);
  }

  const supabaseAdmin = getSupabaseAdmin();
  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('id, email, full_name, role, branch_id, is_active')
    .eq('id', userData.user.id)
    .single();

  if (profileError || !profile) {
    throw new AppError('User profile not found or inaccessible.', 403);
  }

  if (profile.is_active === false) {
    throw new AppError('User account has been deactivated.', 403);
  }

  req.user = profile;
  next();
});

/**
 * Role-based access control middleware.
 * Supported roles: Super Admin, Admin, Manager, Staff, Rider.
 */
export const authorizeRoles = (...allowedRoles) => (req, _res, next) => {
  if (!req.user) {
    return next(new AppError('Authentication required.', 401));
  }
  if (!allowedRoles.includes(req.user.role)) {
    return next(
      new AppError(
        `Access denied. Role "${req.user.role}" does not have permission for this action.`,
        403
      )
    );
  }
  return next();
};
