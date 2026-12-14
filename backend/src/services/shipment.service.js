import { getSupabaseAdmin } from '../config/supabase.js';
import { AppError } from '../utils/AppError.js';
import { generateUniqueTrackingNumber } from '../utils/trackingNumber.js';
import { recordAuditLog } from './audit.service.js';

export async function listShipments({
  page = 1,
  limit = 20,
  status,
  payment_type,
  search,
  rider_id,
}) {
  const supabase = getSupabaseAdmin();
  const safePage = Math.max(1, Number(page) || 1);
  const safeLimit = Math.min(100, Math.max(1, Number(limit) || 20));
  const from = (safePage - 1) * safeLimit;
  const to = from + safeLimit - 1;

  let query = supabase
    .from('shipments')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (status && status !== 'All') {
    query = query.eq('current_status', status);
  }
  if (payment_type) {
    query = query.eq('payment_type', payment_type);
  }
  if (rider_id) {
    query = query.eq('assigned_rider_id', rider_id);
  }
  if (search && search.trim()) {
    const q = search.trim();
    query = query.or(
      `tracking_number.ilike.%${q}%,sender_name.ilike.%${q}%,receiver_name.ilike.%${q}%,origin_city.ilike.%${q}%,destination_city.ilike.%${q}%`
    );
  }

  const { data, error, count } = await query;
  if (error) throw new AppError(error.message, 500);

  return {
    items: data || [],
    pagination: {
      page: safePage,
      limit: safeLimit,
      total: count ?? (data ? data.length : 0),
    },
  };
}

export async function getShipmentById(id) {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from('shipments')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) {
    throw new AppError('Shipment not found.', 404);
  }
  return data;
}

export async function createShipment(payload, actor = null) {
  const supabase = getSupabaseAdmin();

  const existsCheck = async (candidate) => {
    const { data } = await supabase
      .from('shipments')
      .select('id')
      .eq('tracking_number', candidate)
      .maybeSingle();
    return Boolean(data);
  };

  let createdShipment = null;
  let lastError = null;

  // Retry loop protects against concurrent unique tracking_number collision (23505)
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    const trackingNumber = await generateUniqueTrackingNumber(existsCheck);
    const insertPayload = {
      tracking_number: trackingNumber,
      customer_id: payload.customer_id || null,
      origin_branch_id: payload.origin_branch_id || null,
      destination_branch_id: payload.destination_branch_id || null,
      sender_name: payload.sender_name,
      sender_phone: payload.sender_phone,
      sender_address: payload.sender_address,
      receiver_name: payload.receiver_name,
      receiver_phone: payload.receiver_phone,
      receiver_address: payload.receiver_address,
      origin_city: payload.origin_city,
      destination_city: payload.destination_city,
      parcel_description: payload.parcel_description || 'General Parcel',
      parcel_weight: payload.parcel_weight,
      parcel_type: payload.parcel_type || 'Overnight Express',
      pieces: payload.pieces || 1,
      payment_type: payload.payment_type || 'prepaid',
      cod_amount: payload.payment_type === 'COD' ? Number(payload.cod_amount || 0) : 0,
      shipping_charges: Number(payload.shipping_charges || 0),
      current_status: payload.current_status || 'Booked',
      assigned_rider_id: payload.assigned_rider_id || null,
      created_by: actor?.id || null,
    };

    const { data, error } = await supabase
      .from('shipments')
      .insert(insertPayload)
      .select('*')
      .single();

    if (!error && data) {
      createdShipment = data;
      break;
    }

    lastError = error;
    if (error?.code !== '23505') {
      break;
    }
  }

  if (!createdShipment) {
    throw new AppError(lastError?.message || 'Failed to create shipment.', 500);
  }

  // Initial tracking event
  await supabase.from('shipment_tracking_events').insert({
    shipment_id: createdShipment.id,
    tracking_number: createdShipment.tracking_number,
    status: createdShipment.current_status,
    location: `${createdShipment.origin_city} Express Hub`,
    branch_id: createdShipment.origin_branch_id,
    remarks:
      payload.remarks ||
      `Consignment ${createdShipment.tracking_number} manifested for ${createdShipment.parcel_type}.`,
    updated_by: actor?.id || null,
  });

  // Auto-create COD ledger entry for COD shipments
  if (createdShipment.payment_type === 'COD' && Number(createdShipment.cod_amount) > 0) {
    const gross = Number(createdShipment.cod_amount);
    const fee = Number(createdShipment.shipping_charges || 0);
    await supabase.from('cod_transactions').insert({
      shipment_id: createdShipment.id,
      customer_id: createdShipment.customer_id,
      rider_id: createdShipment.assigned_rider_id,
      gross_cod_amount: gross,
      courier_charges: fee,
      net_payable: Math.max(0, gross - fee),
      collection_status: 'Pending Collection',
    });
  }

  await recordAuditLog({
    actorId: actor?.id || null,
    actorRole: actor?.role || 'Public',
    action: 'CREATE_SHIPMENT',
    entityType: 'shipments',
    entityId: createdShipment.id,
    newData: { tracking_number: createdShipment.tracking_number },
  });

  return createdShipment;
}

export async function updateShipment(id, updates, actor = null) {
  const supabase = getSupabaseAdmin();
  const existing = await getShipmentById(id);

  const { location, remarks, ...shipmentFields } = updates;

  const { data: updated, error } = await supabase
    .from('shipments')
    .update(shipmentFields)
    .eq('id', id)
    .select('*')
    .single();

  if (error || !updated) {
    throw new AppError(error?.message || 'Failed to update shipment.', 400);
  }

  if (updates.current_status && updates.current_status !== existing.current_status) {
    await supabase.from('shipment_tracking_events').insert({
      shipment_id: updated.id,
      tracking_number: updated.tracking_number,
      status: updates.current_status,
      location: location || `${updated.destination_city} Operations Center`,
      remarks: remarks || `Status updated to ${updates.current_status}.`,
      updated_by: actor?.id || null,
    });
  }

  await recordAuditLog({
    actorId: actor?.id || null,
    actorRole: actor?.role || null,
    action: 'UPDATE_SHIPMENT',
    entityType: 'shipments',
    entityId: id,
    oldData: { current_status: existing.current_status },
    newData: shipmentFields,
  });

  return updated;
}

export async function deleteShipment(id, actor = null) {
  const supabase = getSupabaseAdmin();
  const existing = await getShipmentById(id);

  const { error } = await supabase.from('shipments').delete().eq('id', id);
  if (error) throw new AppError(error.message, 400);

  await recordAuditLog({
    actorId: actor?.id || null,
    actorRole: actor?.role || null,
    action: 'DELETE_SHIPMENT',
    entityType: 'shipments',
    entityId: id,
    oldData: { tracking_number: existing.tracking_number },
  });

  return { deleted: true, id, tracking_number: existing.tracking_number };
}

export async function trackShipmentByNumber(trackingNumber) {
  const supabase = getSupabaseAdmin();
  const normalized = trackingNumber.trim().toUpperCase();

  const { data: shipment, error } = await supabase
    .from('shipments')
    .select(
      'id, tracking_number, sender_name, receiver_name, origin_city, destination_city, parcel_description, parcel_weight, parcel_type, pieces, payment_type, cod_amount, current_status, created_at, updated_at'
    )
    .eq('tracking_number', normalized)
    .single();

  if (error || !shipment) {
    throw new AppError(`No shipment found for tracking number ${normalized}.`, 404);
  }

  const { data: events } = await supabase
    .from('shipment_tracking_events')
    .select('id, status, location, remarks, event_time')
    .eq('shipment_id', shipment.id)
    .order('event_time', { ascending: false });

  return {
    shipment,
    events: events || [],
  };
}

export async function getTrackingHistory(shipmentId) {
  const supabase = getSupabaseAdmin();
  await getShipmentById(shipmentId);

  const { data, error } = await supabase
    .from('shipment_tracking_events')
    .select('*')
    .eq('shipment_id', shipmentId)
    .order('event_time', { ascending: false });

  if (error) throw new AppError(error.message, 500);
  return data || [];
}

export async function addTrackingEvent(shipmentId, payload, actor = null) {
  const supabase = getSupabaseAdmin();
  const shipment = await getShipmentById(shipmentId);

  const { data: event, error } = await supabase
    .from('shipment_tracking_events')
    .insert({
      shipment_id: shipment.id,
      tracking_number: shipment.tracking_number,
      status: payload.status,
      location: payload.location,
      branch_id: payload.branch_id || null,
      remarks: payload.remarks || null,
      updated_by: actor?.id || null,
    })
    .select('*')
    .single();

  if (error) throw new AppError(error.message, 400);

  await supabase
    .from('shipments')
    .update({ current_status: payload.status })
    .eq('id', shipment.id);

  return event;
}

export async function assignRiderToShipment(shipmentId, payload, actor = null) {
  const supabase = getSupabaseAdmin();
  await getShipmentById(shipmentId);

  const { data: assignment, error } = await supabase
    .from('shipment_assignments')
    .insert({
      shipment_id: shipmentId,
      rider_id: payload.rider_id,
      branch_id: payload.branch_id || null,
      assigned_by: actor?.id || null,
      assignment_type: payload.assignment_type || 'Delivery',
      status: 'Assigned',
    })
    .select('*')
    .single();

  if (error) throw new AppError(error.message, 400);

  await supabase
    .from('shipments')
    .update({ assigned_rider_id: payload.rider_id })
    .eq('id', shipmentId);

  return assignment;
}

export async function recordDeliveryAttempt(shipmentId, payload, actor = null) {
  const supabase = getSupabaseAdmin();
  const shipment = await getShipmentById(shipmentId);

  const { data: attempt, error } = await supabase
    .from('delivery_attempts')
    .insert({
      shipment_id: shipment.id,
      rider_id: payload.rider_id || shipment.assigned_rider_id,
      attempt_number: payload.attempt_number || 1,
      attempt_status: payload.attempt_status,
      failure_reason: payload.failure_reason || null,
      proof_of_delivery_url: payload.proof_of_delivery_url || null,
      recipient_signed_by: payload.recipient_signed_by || null,
    })
    .select('*')
    .single();

  if (error) throw new AppError(error.message, 400);

  const nextStatus =
    payload.attempt_status === 'Delivered' ? 'Delivered' : 'Delivery Failed';

  await updateShipment(
    shipment.id,
    {
      current_status: nextStatus,
      location: shipment.destination_city,
      remarks:
        payload.attempt_status === 'Delivered'
          ? `Delivered to ${payload.recipient_signed_by || shipment.receiver_name}.`
          : `Delivery attempt #${attempt.attempt_number}: ${payload.attempt_status}`,
    },
    actor
  );

  return attempt;
}
