import { getSupabaseAdmin, getSupabaseAuth } from '../config/supabase.js';
import { AppError } from '../utils/AppError.js';
import { ROLES } from '../utils/constants.js';

export async function loginWithPassword({ email, password }) {
  const supabaseAuth = getSupabaseAuth();
  const { data, error } = await supabaseAuth.auth.signInWithPassword({ email, password });

  if (error || !data?.session || !data?.user) {
    throw new AppError(error?.message || 'Invalid email or password.', 401);
  }

  const supabaseAdmin = getSupabaseAdmin();
  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .select('id, email, full_name, phone, role, branch_id, avatar_url, is_active')
    .eq('id', data.user.id)
    .single();

  if (profileError || !profile) {
    throw new AppError('Profile not provisioned for this account.', 403);
  }

  if (profile.is_active === false) {
    throw new AppError('Account is deactivated.', 403);
  }

  return {
    access_token: data.session.access_token,
    refresh_token: data.session.refresh_token,
    expires_at: data.session.expires_at,
    user: profile,
  };
}

export async function registerUser({ email, password, full_name, phone, role, branch_id }, actorRole) {
  const supabaseAdmin = getSupabaseAdmin();

  // Only Super Admin can assign Super Admin / Admin roles
  const assignedRole =
    role && (actorRole === ROLES.SUPER_ADMIN || actorRole === ROLES.ADMIN)
      ? role
      : ROLES.STAFF;

  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: {
      full_name,
      role: assignedRole,
    },
  });

  if (error || !data?.user) {
    throw new AppError(error?.message || 'Unable to create user account.', 400);
  }

  const { data: profile, error: profileError } = await supabaseAdmin
    .from('profiles')
    .upsert(
      {
        id: data.user.id,
        email,
        full_name,
        phone: phone || null,
        role: assignedRole,
        branch_id: branch_id || null,
        is_active: true,
      },
      { onConflict: 'id' }
    )
    .select('*')
    .single();

  if (profileError) {
    throw new AppError(profileError.message, 500);
  }

  return profile;
}

export async function updateOwnProfile(userId, updates) {
  const supabaseAdmin = getSupabaseAdmin();
  const { data, error } = await supabaseAdmin
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select('id, email, full_name, phone, role, branch_id, avatar_url, is_active, updated_at')
    .single();

  if (error) {
    throw new AppError(error.message, 400);
  }
  return data;
}
