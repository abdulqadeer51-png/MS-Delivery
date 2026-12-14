import assert from 'node:assert/strict';
import { before, describe, it } from 'node:test';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { setSupabaseClients } from '../src/config/supabase.js';
import { generateUniqueTrackingNumber } from '../src/utils/trackingNumber.js';
import { createMockSupabase } from './mockSupabase.js';

process.env.NODE_ENV = 'test';

const SUPER_ADMIN_ID = '11111111-1111-4111-8111-111111111111';
const STAFF_ID = '22222222-2222-4222-8222-222222222222';
const RIDER_ID = '33333333-3333-4333-8333-333333333333';
const BRANCH_ID = '44444444-4444-4444-8444-444444444444';

describe('MS Delivery Stage 3 Backend REST API', () => {
  let app;
  let mockClient;
  let adminToken;
  let staffToken;
  let riderToken;
  let createdShipmentId;
  let createdTrackingNumber;
  let createdCustomerId;
  let createdRiderId;
  let createdStaffId;
  let createdBranchId;

  before(() => {
    mockClient = createMockSupabase({
      profiles: [
        {
          id: SUPER_ADMIN_ID,
          email: 'superadmin@msdelivery.pk',
          full_name: 'Muhammad Saad',
          role: 'Super Admin',
          is_active: true,
        },
        {
          id: STAFF_ID,
          email: 'staff@msdelivery.pk',
          full_name: 'Bilal Qureshi',
          role: 'Staff',
          is_active: true,
        },
        {
          id: RIDER_ID,
          email: 'rider@msdelivery.pk',
          full_name: 'Kamran Tariq',
          role: 'Rider',
          is_active: true,
        },
      ],
      branches: [
        {
          id: BRANCH_ID,
          code: 'KHI',
          name: 'Karachi Central Hub',
          city: 'Karachi',
          region: 'Sindh',
          is_active: true,
        },
      ],
      website_settings: [
        {
          id: '55555555-5555-4555-8555-555555555555',
          setting_key: 'global',
          company_name: 'MS Delivery Logistics (Pvt) Ltd',
          support_email: 'support@msdelivery.pk',
          hotline_uan: '+92 (21) 111-673-354',
          cod_settlement_hours: 48,
        },
      ],
    });

    setSupabaseClients({ admin: mockClient, auth: mockClient });
    app = createApp();
  });

  it('generates collision-safe unique tracking numbers', async () => {
    let checks = 0;
    const trackingNo = await generateUniqueTrackingNumber(async () => {
      checks += 1;
      return checks < 3; // simulate first two colliding
    });
    assert.match(trackingNo, /^MS-\d{6}-[A-Z0-9]{8}$/);
    assert.equal(checks, 3);
  });

  it('GET /api/v1/health returns healthy status', async () => {
    const res = await request(app).get('/api/v1/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'healthy');
  });

  it('authenticates users via Supabase Auth and enforces RBAC', async () => {
    const unauth = await request(app).get('/api/v1/shipments');
    assert.equal(unauth.status, 401);

    const loginAdmin = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'superadmin@msdelivery.pk', password: 'Password123!' });
    assert.equal(loginAdmin.status, 200);
    adminToken = loginAdmin.body.data.access_token;

    const loginStaff = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'staff@msdelivery.pk', password: 'Password123!' });
    assert.equal(loginStaff.status, 200);
    staffToken = loginStaff.body.data.access_token;

    const loginRider = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'rider@msdelivery.pk', password: 'Password123!' });
    assert.equal(loginRider.status, 200);
    riderToken = loginRider.body.data.access_token;

    const meRes = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.data.role, 'Super Admin');

    const updateProfileRes = await request(app)
      .patch('/api/v1/auth/me')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ phone: '+92-300-1116733' });
    assert.equal(updateProfileRes.status, 200);
    assert.equal(updateProfileRes.body.data.phone, '+92-300-1116733');

    // Staff cannot register new admin users
    const forbiddenReg = await request(app)
      .post('/api/v1/auth/register')
      .set('Authorization', `Bearer ${staffToken}`)
      .send({
        email: 'newuser@msdelivery.pk',
        password: 'Password123!',
        full_name: 'New Staff',
      });
    assert.equal(forbiddenReg.status, 403);

    // Super Admin can register new users
    const allowedReg = await request(app)
      .post('/api/v1/auth/register')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        email: 'manager@msdelivery.pk',
        password: 'Password123!',
        full_name: 'Hub Manager',
        role: 'Manager',
      });
    assert.equal(allowedReg.status, 201);
    assert.equal(allowedReg.body.data.role, 'Manager');
  });

  it('validates shipment payloads and supports public booking + tracking lookup', async () => {
    const invalidBooking = await request(app).post('/api/v1/shipments/book').send({
      sender_name: 'A',
    });
    assert.equal(invalidBooking.status, 400);
    assert.equal(invalidBooking.body.success, false);

    const bookRes = await request(app).post('/api/v1/shipments/book').send({
      sender_name: 'UrbanThreads Retail',
      sender_phone: '03001234567',
      sender_address: 'Plot 12, Gulberg III',
      receiver_name: 'Bilal Ahmed',
      receiver_phone: '03217654321',
      receiver_address: 'House 8, Sector F-7',
      origin_city: 'Lahore',
      destination_city: 'Islamabad',
      parcel_description: 'Apparel Box',
      parcel_weight: 2.2,
      parcel_type: 'Cash on Delivery (COD)',
      payment_type: 'COD',
      cod_amount: 6500,
      shipping_charges: 450,
    });
    assert.equal(bookRes.status, 201);
    assert.match(bookRes.body.data.tracking_number, /^MS-\d{6}-[A-Z0-9]{8}$/);
    createdShipmentId = bookRes.body.data.id;
    createdTrackingNumber = bookRes.body.data.tracking_number;

    // Public tracking lookup
    const trackRes = await request(app).get(`/api/v1/tracking/${createdTrackingNumber}`);
    assert.equal(trackRes.status, 200);
    assert.equal(trackRes.body.data.shipment.tracking_number, createdTrackingNumber);
    assert.equal(trackRes.body.data.events.length, 1);

    const missingTrack = await request(app).get('/api/v1/tracking/MS-NOTFOUND');
    assert.equal(missingTrack.status, 404);
  });

  it('supports Customer, Branch, Rider, and Staff management CRUD', async () => {
    // Customers
    const custRes = await request(app)
      .post('/api/v1/customers')
      .set('Authorization', `Bearer ${staffToken}`)
      .send({
        business_name: 'Apex Electronics',
        contact_person: 'Fawad Siddiqui',
        phone: '03219920441',
        city: 'Karachi',
      });
    assert.equal(custRes.status, 201);
    createdCustomerId = custRes.body.data.id;

    const custList = await request(app)
      .get('/api/v1/customers')
      .set('Authorization', `Bearer ${staffToken}`);
    assert.equal(custList.status, 200);
    assert.equal(custList.body.data.length, 1);

    // Branches
    const branchRes = await request(app)
      .post('/api/v1/branches')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        code: 'LHE',
        name: 'Lahore Gulberg Hub',
        city: 'Lahore',
      });
    assert.equal(branchRes.status, 201);
    createdBranchId = branchRes.body.data.id;

    // Riders
    const riderRes = await request(app)
      .post('/api/v1/riders')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        full_name: 'Kamran Tariq',
        phone: '03024419820',
        branch_id: createdBranchId,
        vehicle_type: 'Express Van',
      });
    assert.equal(riderRes.status, 201);
    createdRiderId = riderRes.body.data.id;

    // Staff
    const staffRes = await request(app)
      .post('/api/v1/staff')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        full_name: 'Sana Mir',
        phone: '03218840129',
        designation: 'COD Finance Lead',
        branch_id: createdBranchId,
      });
    assert.equal(staffRes.status, 201);
    createdStaffId = staffRes.body.data.id;
    assert.ok(createdCustomerId && createdStaffId);
  });

  it('handles shipment assignment, tracking history updates, delivery attempts, COD settlement & payments', async () => {
    // Assign rider
    const assignRes = await request(app)
      .post(`/api/v1/shipments/${createdShipmentId}/assign-rider`)
      .set('Authorization', `Bearer ${staffToken}`)
      .send({ rider_id: createdRiderId, assignment_type: 'Delivery' });
    assert.equal(assignRes.status, 201);

    // Add tracking event
    const eventRes = await request(app)
      .post(`/api/v1/tracking/history/${createdShipmentId}`)
      .set('Authorization', `Bearer ${riderToken}`)
      .send({
        status: 'Out for Delivery',
        location: 'Islamabad F-7 Dispatch',
        remarks: 'Rider out for doorstep delivery',
      });
    assert.equal(eventRes.status, 201);

    // Record delivered attempt
    const attemptRes = await request(app)
      .post(`/api/v1/shipments/${createdShipmentId}/delivery-attempts`)
      .set('Authorization', `Bearer ${riderToken}`)
      .send({
        attempt_status: 'Delivered',
        recipient_signed_by: 'Bilal Ahmed',
      });
    assert.equal(attemptRes.status, 201);

    // Verify tracking history now has 3 events (Booked, Out for Delivery, Delivered)
    const historyRes = await request(app)
      .get(`/api/v1/tracking/history/${createdShipmentId}`)
      .set('Authorization', `Bearer ${staffToken}`);
    assert.equal(historyRes.status, 200);
    assert.equal(historyRes.body.data.length, 3);

    // COD list & settlement
    const codListRes = await request(app)
      .get('/api/v1/cod')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(codListRes.status, 200);
    assert.equal(codListRes.body.data.length, 1);

    const codId = codListRes.body.data[0].id;
    const settleRes = await request(app)
      .post(`/api/v1/cod/${codId}/settle`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(settleRes.status, 200);
    assert.equal(settleRes.body.data.cod.collection_status, 'Settled');
    assert.equal(settleRes.body.data.payment.payment_type, 'COD Settlement');

    // Payments list
    const paymentsRes = await request(app)
      .get('/api/v1/payments')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(paymentsRes.status, 200);
    assert.equal(paymentsRes.body.data.length, 1);
  });

  it('returns reports summary, updates website settings, and protects delete routes', async () => {
    const reportsRes = await request(app)
      .get('/api/v1/reports/summary')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(reportsRes.status, 200);
    assert.equal(reportsRes.body.data.total_shipments, 1);
    assert.equal(reportsRes.body.data.total_cod_amount, 6500);
    assert.equal(reportsRes.body.data.settled_cod_amount, 6050);

    const settingsGet = await request(app).get('/api/v1/settings');
    assert.equal(settingsGet.status, 200);

    const settingsUpdate = await request(app)
      .put('/api/v1/settings')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ cod_settlement_hours: 24 });
    assert.equal(settingsUpdate.status, 200);
    assert.equal(settingsUpdate.body.data.cod_settlement_hours, 24);

    // Staff cannot delete shipments
    const staffDelete = await request(app)
      .delete(`/api/v1/shipments/${createdShipmentId}`)
      .set('Authorization', `Bearer ${staffToken}`);
    assert.equal(staffDelete.status, 403);

    // Admin can delete shipment
    const adminDelete = await request(app)
      .delete(`/api/v1/shipments/${createdShipmentId}`)
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(adminDelete.status, 200);
    assert.equal(adminDelete.body.data.deleted, true);

    const logoutRes = await request(app)
      .post('/api/v1/auth/logout')
      .set('Authorization', `Bearer ${adminToken}`);
    assert.equal(logoutRes.status, 200);
  });
});
