-- ============================================================================
-- MS Delivery - Stage 3 Initial PostgreSQL Schema for Supabase
-- Includes all 15 core tables, constraints, indexes, and triggers.
-- ============================================================================

-- Reusable updated_at trigger function
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ----------------------------------------------------------------------------
-- 1. branches (created early so profiles/riders/staff/shipments can reference)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  region TEXT,
  address TEXT,
  phone TEXT,
  manager_name TEXT,
  cutoff_time TEXT DEFAULT '7:30 PM',
  daily_capacity INTEGER DEFAULT 2500,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. profiles (linked to auth.users)
-- Roles: Super Admin, Admin, Manager, Staff, Rider
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT 'MS Delivery User',
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  role TEXT NOT NULL DEFAULT 'Staff' CHECK (
    role IN ('Super Admin', 'Admin', 'Manager', 'Staff', 'Rider')
  ),
  branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  avatar_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create profile when a new Supabase Auth user signs up
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(
      CASE
        WHEN NEW.raw_user_meta_data->>'role' IN ('Super Admin', 'Admin', 'Manager', 'Staff', 'Rider')
        THEN NEW.raw_user_meta_data->>'role'
        ELSE 'Staff'
      END,
      'Staff'
    )
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Safely attach auth.users trigger if current SQL role has privilege;
-- otherwise profiles are provisioned by the backend or SQL upsert.
DO $$
BEGIN
  DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
  CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();
EXCEPTION
  WHEN insufficient_privilege THEN
    RAISE NOTICE 'Skipping auth.users trigger (insufficient privilege); backend will provision profiles.';
END $$;

-- ----------------------------------------------------------------------------
-- 3. customers
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_code TEXT UNIQUE NOT NULL,
  business_name TEXT NOT NULL,
  contact_person TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT,
  account_tier TEXT NOT NULL DEFAULT 'Enterprise COD',
  cod_bank_account TEXT,
  cod_balance NUMERIC(12, 2) NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'On Hold', 'Inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. riders
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.riders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  rider_code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  vehicle_type TEXT NOT NULL DEFAULT 'Courier Bike',
  vehicle_number TEXT,
  status TEXT NOT NULL DEFAULT 'Available' CHECK (
    status IN ('Available', 'On Route', 'Off Duty')
  ),
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. staff
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.staff (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  staff_code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  email TEXT,
  phone TEXT NOT NULL,
  designation TEXT NOT NULL,
  branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  shift TEXT DEFAULT 'Morning (9 AM - 6 PM)',
  status TEXT NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'On Leave', 'Inactive')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. shipments (all requested fields + strict 11 statuses)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.shipments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_number TEXT UNIQUE NOT NULL,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  origin_branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  destination_branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  sender_name TEXT NOT NULL,
  sender_phone TEXT NOT NULL,
  sender_address TEXT NOT NULL,
  receiver_name TEXT NOT NULL,
  receiver_phone TEXT NOT NULL,
  receiver_address TEXT NOT NULL,
  origin_city TEXT NOT NULL,
  destination_city TEXT NOT NULL,
  parcel_description TEXT,
  parcel_weight NUMERIC(10, 2) NOT NULL CHECK (parcel_weight > 0),
  parcel_type TEXT NOT NULL DEFAULT 'Overnight Express',
  pieces INTEGER NOT NULL DEFAULT 1 CHECK (pieces >= 1),
  payment_type TEXT NOT NULL DEFAULT 'prepaid' CHECK (payment_type IN ('COD', 'prepaid')),
  cod_amount NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (cod_amount >= 0),
  shipping_charges NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (shipping_charges >= 0),
  current_status TEXT NOT NULL DEFAULT 'Booked' CHECK (
    current_status IN (
      'Booked',
      'Confirmed',
      'Picked Up',
      'Arrived at Origin Branch',
      'In Transit',
      'Arrived at Destination Branch',
      'Out for Delivery',
      'Delivered',
      'Delivery Failed',
      'Returned',
      'Cancelled'
    )
  ),
  assigned_rider_id UUID REFERENCES public.riders(id) ON DELETE SET NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_shipments_tracking_number ON public.shipments(tracking_number);
CREATE INDEX IF NOT EXISTS idx_shipments_status ON public.shipments(current_status);
CREATE INDEX IF NOT EXISTS idx_shipments_created_at ON public.shipments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_shipments_rider ON public.shipments(assigned_rider_id);

-- ----------------------------------------------------------------------------
-- 7. shipment_tracking_events
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.shipment_tracking_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  tracking_number TEXT NOT NULL,
  status TEXT NOT NULL CHECK (
    status IN (
      'Booked',
      'Confirmed',
      'Picked Up',
      'Arrived at Origin Branch',
      'In Transit',
      'Arrived at Destination Branch',
      'Out for Delivery',
      'Delivered',
      'Delivery Failed',
      'Returned',
      'Cancelled'
    )
  ),
  location TEXT NOT NULL,
  branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  remarks TEXT,
  updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  event_time TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tracking_events_shipment ON public.shipment_tracking_events(shipment_id, event_time DESC);
CREATE INDEX IF NOT EXISTS idx_tracking_events_number ON public.shipment_tracking_events(tracking_number);

-- ----------------------------------------------------------------------------
-- 8. shipment_assignments
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.shipment_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  rider_id UUID NOT NULL REFERENCES public.riders(id) ON DELETE CASCADE,
  branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  assigned_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  assignment_type TEXT NOT NULL DEFAULT 'Delivery' CHECK (
    assignment_type IN ('Pickup', 'Delivery', 'Return')
  ),
  status TEXT NOT NULL DEFAULT 'Assigned' CHECK (
    status IN ('Assigned', 'Accepted', 'Completed', 'Reassigned')
  ),
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 9. payments
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_reference TEXT UNIQUE NOT NULL,
  shipment_id UUID REFERENCES public.shipments(id) ON DELETE SET NULL,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  payment_type TEXT NOT NULL CHECK (
    payment_type IN (
      'Prepaid Shipping',
      'COD Settlement',
      'Rider Cash Deposit',
      'Freight Invoice',
      'Refund'
    )
  ),
  payment_method TEXT NOT NULL DEFAULT 'Cash' CHECK (
    payment_method IN ('Cash', 'IBFT Bank Transfer', 'Card', 'Corporate Credit')
  ),
  amount NUMERIC(12, 2) NOT NULL CHECK (amount >= 0),
  currency TEXT NOT NULL DEFAULT 'PKR',
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (
    status IN ('Pending', 'Completed', 'Verified', 'Failed', 'Refunded')
  ),
  paid_at TIMESTAMPTZ,
  notes TEXT,
  recorded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 10. cod_transactions
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.cod_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  batch_code TEXT,
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES public.customers(id) ON DELETE SET NULL,
  rider_id UUID REFERENCES public.riders(id) ON DELETE SET NULL,
  gross_cod_amount NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (gross_cod_amount >= 0),
  courier_charges NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (courier_charges >= 0),
  net_payable NUMERIC(12, 2) NOT NULL DEFAULT 0,
  collection_status TEXT NOT NULL DEFAULT 'Pending Collection' CHECK (
    collection_status IN (
      'Pending Collection',
      'Collected by Rider',
      'Deposited at Hub',
      'Ready for Payout',
      'Settled',
      'Cancelled'
    )
  ),
  collected_at TIMESTAMPTZ,
  settled_at TIMESTAMPTZ,
  payment_id UUID REFERENCES public.payments(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 11. delivery_attempts
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.delivery_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_id UUID NOT NULL REFERENCES public.shipments(id) ON DELETE CASCADE,
  rider_id UUID REFERENCES public.riders(id) ON DELETE SET NULL,
  attempt_number INTEGER NOT NULL DEFAULT 1,
  attempt_status TEXT NOT NULL CHECK (
    attempt_status IN (
      'Delivered',
      'Recipient Unavailable',
      'Address Incomplete',
      'Refused by Recipient',
      'Rescheduled'
    )
  ),
  failure_reason TEXT,
  proof_of_delivery_url TEXT,
  recipient_signed_by TEXT,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 12. service_areas
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.service_areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city TEXT NOT NULL,
  area_name TEXT NOT NULL,
  postal_code TEXT,
  branch_id UUID REFERENCES public.branches(id) ON DELETE SET NULL,
  same_day_available BOOLEAN NOT NULL DEFAULT TRUE,
  overnight_available BOOLEAN NOT NULL DEFAULT TRUE,
  cod_available BOOLEAN NOT NULL DEFAULT TRUE,
  base_rate NUMERIC(10, 2) NOT NULL DEFAULT 350,
  per_kg_rate NUMERIC(10, 2) NOT NULL DEFAULT 140,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (city, area_name)
);

-- ----------------------------------------------------------------------------
-- 13. website_settings
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.website_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  setting_key TEXT UNIQUE NOT NULL DEFAULT 'global',
  company_name TEXT NOT NULL DEFAULT 'MS Delivery Logistics (Pvt) Ltd',
  support_email TEXT NOT NULL DEFAULT 'support@msdelivery.pk',
  hotline_uan TEXT NOT NULL DEFAULT '+92 (21) 111-673-354',
  cod_settlement_hours INTEGER NOT NULL DEFAULT 48,
  fuel_surcharge_percent NUMERIC(5, 2) NOT NULL DEFAULT 8,
  overnight_base_rate NUMERIC(10, 2) NOT NULL DEFAULT 350,
  same_day_base_rate NUMERIC(10, 2) NOT NULL DEFAULT 420,
  public_booking_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  sms_alerts_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  maintenance_mode BOOLEAN NOT NULL DEFAULT FALSE,
  announcement_banner TEXT NOT NULL DEFAULT 'Nationwide Express Network • 150+ Cities Active',
  updated_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 14. notifications
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipient_profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  shipment_id UUID REFERENCES public.shipments(id) ON DELETE CASCADE,
  channel TEXT NOT NULL DEFAULT 'In-App' CHECK (channel IN ('In-App', 'SMS', 'Email')),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 15. audit_logs
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  actor_role TEXT,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT,
  old_data JSONB,
  new_data JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON public.audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- Attach updated_at triggers to mutable tables
DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOREACH tbl IN ARRAY ARRAY[
    'branches',
    'profiles',
    'customers',
    'riders',
    'staff',
    'shipments',
    'shipment_assignments',
    'payments',
    'cod_transactions',
    'service_areas',
    'website_settings'
  ]
  LOOP
    EXECUTE format(
      'DROP TRIGGER IF EXISTS trg_%I_updated_at ON public.%I;
       CREATE TRIGGER trg_%I_updated_at
       BEFORE UPDATE ON public.%I
       FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();',
      tbl, tbl, tbl, tbl
    );
  END LOOP;
END $$;
