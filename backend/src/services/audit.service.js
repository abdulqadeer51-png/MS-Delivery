import { getSupabaseAdmin } from '../config/supabase.js';

export async function recordAuditLog({
  actorId = null,
  actorRole = null,
  action,
  entityType,
  entityId = null,
  oldData = null,
  newData = null,
  ipAddress = null,
}) {
  try {
    const supabase = getSupabaseAdmin();
    await supabase.from('audit_logs').insert({
      actor_id: actorId,
      actor_role: actorRole,
      action,
      entity_type: entityType,
      entity_id: entityId ? String(entityId) : null,
      old_data: oldData,
      new_data: newData,
      ip_address: ipAddress,
    });
  } catch {
    // Audit logging should not crash primary business transactions
  }
}
