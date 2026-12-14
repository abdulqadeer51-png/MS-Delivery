import { createClient } from '@supabase/supabase-js';
import { env } from './env.js';

const createLazyClient = (key) => {
  if (!env.supabaseUrl || !key) return null;
  return createClient(env.supabaseUrl, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
};

let adminClient = createLazyClient(env.supabaseServiceRoleKey);
let authClient = createLazyClient(env.supabaseAnonKey);

/**
 * Backend-only Supabase client powered by SUPABASE_SERVICE_ROLE_KEY.
 * Never expose this key or client to frontend code.
 */
export function getSupabaseAdmin() {
  if (!adminClient) {
    throw new Error('Supabase admin client is not configured. Check backend/.env.');
  }
  return adminClient;
}

/**
 * Supabase Auth client powered by SUPABASE_ANON_KEY for user auth verification.
 */
export function getSupabaseAuth() {
  if (!authClient) {
    throw new Error('Supabase auth client is not configured. Check backend/.env.');
  }
  return authClient;
}

/**
 * Allows automated tests to inject mock Supabase clients cleanly.
 */
export function setSupabaseClients({ admin, auth }) {
  adminClient = admin;
  authClient = auth;
}
