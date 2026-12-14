import crypto from 'node:crypto';
import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../utils/AppError.js';
import { recordAuditLog } from './audit.service.js';

function shortCode(prefix) {
  return `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

export async function listResource(table, { orderBy = 'created_at', filters = {} } = {}) {
  const supabase = getSupabaseAdmin();
  let query = supabase.from(table).select('*').order(orderBy, { ascending: false });

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== 'All') {
      query = query.eq(key, value);
    }
  });

  const { data, error } = await query;
  if (error) throw new AppError(error.message, 500);
  return data || [];
}

export async function getResourceById(table, id, label = 'Record') {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.from(table).select('*').eq('id', id).single();
  if (error || !data) throw new AppError(`${label} not found.`, 404);
  return data;
}

export async function createResource(table, payload, actor = null, codeConfig = null) {
  const supabase = getSupabaseAdmin();
  const insertData = { ...payload };
  if (codeConfig && !insertData[codeConfig.field]) {
    insertData[codeConfig.field] = shortCode(codeConfig.prefix);
  }

  const { data, error } = await supabase.from(table).insert(insertData).select('*').single();
  if (error) throw new AppError(error.message, 400);

  await recordAuditLog({
    actorId: actor?.id || null,
    actorRole: actor?.role || null,
    action: `CREATE_${table.toUpperCase()}`,
    entityType: table,
    entityId: data.id,
    newData: data,
  });

  return data;
}

export async function updateResource(table, id, payload, actor = null, label = 'Record') {
  const supabase = getSupabaseAdmin();
  await getResourceById(table, id, label);

  const { data, error } = await supabase
    .from(table)
    .update(payload)
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw new AppError(error.message, 400);

  await recordAuditLog({
    actorId: actor?.id || null,
    actorRole: actor?.role || null,
    action: `UPDATE_${table.toUpperCase()}`,
    entityType: table,
    entityId: id,
    newData: payload,
  });

  return data;
}

export async function deleteResource(table, id, actor = null, label = 'Record') {
  const supabase = getSupabaseAdmin();
  await getResourceById(table, id, label);

  const { error } = await supabase.from(table).delete().eq('id', id);
  if (error) throw new AppError(error.message, 400);

  await recordAuditLog({
    actorId: actor?.id || null,
    actorRole: actor?.role || null,
    action: `DELETE_${table.toUpperCase()}`,
    entityType: table,
    entityId: id,
  });

  return { deleted: true, id };
}

export async function settleCodTransaction(codId, actor = null) {
  const supabase = getSupabaseAdmin();
  const cod = await getResourceById('cod_transactions', codId, 'COD transaction');

  if (cod.collection_status === 'Settled') {
    throw new AppError('COD transaction is already settled.', 409);
  }

  const { data: payment, error: paymentError } = await supabase
    .from('payments')
    .insert({
      transaction_reference: shortCode('TXN'),
      shipment_id: cod.shipment_id,
      customer_id: cod.customer_id,
      payment_type: 'COD Settlement',
      payment_method: 'IBFT Bank Transfer',
      amount: cod.net_payable,
      status: 'Completed',
      paid_at: new Date().toISOString(),
      recorded_by: actor?.id || null,
      notes: `Settlement for COD record ${cod.id}`,
    })
    .select('*')
    .single();

  if (paymentError) throw new AppError(paymentError.message, 500);

  const { data: updatedCod, error: codError } = await supabase
    .from('cod_transactions')
    .update({
      collection_status: 'Settled',
      settled_at: new Date().toISOString(),
      payment_id: payment.id,
    })
    .eq('id', cod.id)
    .select('*')
    .single();

  if (codError) throw new AppError(codError.message, 500);

  return { cod: updatedCod, payment };
}

export async function getReportsSummary() {
  const supabase = getSupabaseAdmin();

  const [shipmentsRes, codRes, paymentsRes] = await Promise.all([
    supabase.from('shipments').select('id, current_status, cod_amount, shipping_charges, parcel_type, origin_city'),
    supabase.from('cod_transactions').select('id, gross_cod_amount, net_payable, collection_status'),
    supabase.from('payments').select('id, amount, payment_type, status'),
  ]);

  if (shipmentsRes.error) throw new AppError(shipmentsRes.error.message, 500);

  const shipments = shipmentsRes.data || [];
  const codRows = codRes.data || [];
  const paymentRows = paymentsRes.data || [];

  const statusBreakdown = {};
  let totalCodAmount = 0;
  let totalShippingRevenue = 0;

  shipments.forEach((s) => {
    statusBreakdown[s.current_status] = (statusBreakdown[s.current_status] || 0) + 1;
    if (s.current_status !== 'Cancelled') {
      totalCodAmount += Number(s.cod_amount || 0);
      totalShippingRevenue += Number(s.shipping_charges || 0);
    }
  });

  const settledCodAmount = codRows
    .filter((c) => c.collection_status === 'Settled')
    .reduce((sum, c) => sum + Number(c.net_payable || 0), 0);

  const completedPaymentsTotal = paymentRows
    .filter((p) => p.status === 'Completed' || p.status === 'Verified')
    .reduce((sum, p) => sum + Number(p.amount || 0), 0);

  return {
    total_shipments: shipments.length,
    status_breakdown: statusBreakdown,
    total_cod_amount: totalCodAmount,
    settled_cod_amount: settledCodAmount,
    total_shipping_revenue: totalShippingRevenue,
    completed_payments_total: completedPaymentsTotal,
  };
}

export async function getWebsiteSettings() {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('website_settings')
    .select('*')
    .eq('setting_key', 'global')
    .maybeSingle();

  if (error) throw new AppError(error.message, 500);
  return data;
}

export async function updateWebsiteSettings(updates, actor = null) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('website_settings')
    .upsert(
      {
        setting_key: 'global',
        ...updates,
        updated_by: actor?.id || null,
      },
      { onConflict: 'setting_key' }
    )
    .select('*')
    .single();

  if (error) throw new AppError(error.message, 400);

  await recordAuditLog({
    actorId: actor?.id || null,
    actorRole: actor?.role || null,
    action: 'UPDATE_WEBSITE_SETTINGS',
    entityType: 'website_settings',
    entityId: data.id,
    newData: updates,
  });

  return data;
}
