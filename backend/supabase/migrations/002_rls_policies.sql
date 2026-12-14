-- ============================================================================
-- MS Delivery - Stage 3 Row Level Security (RLS) Policies (Idempotent)
-- Protects all 15 tables with strict role-based PostgreSQL policies.
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_my_role()
RETURNS TEXT AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_admin_role()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(public.get_my_role() IN ('Super Admin', 'Admin', 'Manager'), FALSE);
$$ LANGUAGE sql STABLE SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.is_staff_or_above()
RETURNS BOOLEAN AS $$
  SELECT COALESCE(public.get_my_role() IN ('Super Admin', 'Admin', 'Manager', 'Staff'), FALSE);
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- Enable RLS across all 15 tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipment_tracking_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.riders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipment_assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cod_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_areas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- 1. profiles
DROP POLICY IF EXISTS "Users can read own profile" ON public.profiles;
CREATE POLICY "Users can read own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin_role());

DROP POLICY IF EXISTS "Admins manage all profiles" ON public.profiles;
CREATE POLICY "Admins manage all profiles"
  ON public.profiles FOR ALL
  USING (public.get_my_role() IN ('Super Admin', 'Admin'))
  WITH CHECK (public.get_my_role() IN ('Super Admin', 'Admin'));

-- 2. branches & service_areas & website_settings (public read, admin write)
DROP POLICY IF EXISTS "Public read active branches" ON public.branches;
CREATE POLICY "Public read active branches"
  ON public.branches FOR SELECT
  USING (is_active = TRUE OR public.is_staff_or_above());

DROP POLICY IF EXISTS "Admins manage branches" ON public.branches;
CREATE POLICY "Admins manage branches"
  ON public.branches FOR ALL
  USING (public.is_admin_role())
  WITH CHECK (public.is_admin_role());

DROP POLICY IF EXISTS "Public read active service areas" ON public.service_areas;
CREATE POLICY "Public read active service areas"
  ON public.service_areas FOR SELECT
  USING (is_active = TRUE OR public.is_staff_or_above());

DROP POLICY IF EXISTS "Admins manage service areas" ON public.service_areas;
CREATE POLICY "Admins manage service areas"
  ON public.service_areas FOR ALL
  USING (public.is_admin_role())
  WITH CHECK (public.is_admin_role());

DROP POLICY IF EXISTS "Public read website settings" ON public.website_settings;
CREATE POLICY "Public read website settings"
  ON public.website_settings FOR SELECT
  USING (TRUE);

DROP POLICY IF EXISTS "Super Admin and Admin update website settings" ON public.website_settings;
CREATE POLICY "Super Admin and Admin update website settings"
  ON public.website_settings FOR ALL
  USING (public.get_my_role() IN ('Super Admin', 'Admin'))
  WITH CHECK (public.get_my_role() IN ('Super Admin', 'Admin'));

-- 3. customers
DROP POLICY IF EXISTS "Staff and above read customers" ON public.customers;
CREATE POLICY "Staff and above read customers"
  ON public.customers FOR SELECT
  USING (public.is_staff_or_above());

DROP POLICY IF EXISTS "Staff and above manage customers" ON public.customers;
CREATE POLICY "Staff and above manage customers"
  ON public.customers FOR ALL
  USING (public.is_staff_or_above())
  WITH CHECK (public.is_staff_or_above());

-- 4. riders & staff
DROP POLICY IF EXISTS "Internal users read riders" ON public.riders;
CREATE POLICY "Internal users read riders"
  ON public.riders FOR SELECT
  USING (public.is_staff_or_above() OR profile_id = auth.uid());

DROP POLICY IF EXISTS "Managers and admins manage riders" ON public.riders;
CREATE POLICY "Managers and admins manage riders"
  ON public.riders FOR ALL
  USING (public.is_admin_role())
  WITH CHECK (public.is_admin_role());

DROP POLICY IF EXISTS "Managers and admins read staff" ON public.staff;
CREATE POLICY "Managers and admins read staff"
  ON public.staff FOR SELECT
  USING (public.is_admin_role() OR profile_id = auth.uid());

DROP POLICY IF EXISTS "Admins manage staff" ON public.staff;
CREATE POLICY "Admins manage staff"
  ON public.staff FOR ALL
  USING (public.get_my_role() IN ('Super Admin', 'Admin'))
  WITH CHECK (public.get_my_role() IN ('Super Admin', 'Admin'));

-- 5. shipments & tracking events
DROP POLICY IF EXISTS "Internal staff read all shipments; riders read assigned" ON public.shipments;
CREATE POLICY "Internal staff read all shipments; riders read assigned"
  ON public.shipments FOR SELECT
  USING (
    public.is_staff_or_above()
    OR assigned_rider_id IN (SELECT id FROM public.riders WHERE profile_id = auth.uid())
  );

DROP POLICY IF EXISTS "Staff and above create/update shipments" ON public.shipments;
CREATE POLICY "Staff and above create/update shipments"
  ON public.shipments FOR INSERT
  WITH CHECK (public.is_staff_or_above());

DROP POLICY IF EXISTS "Staff and above update shipments" ON public.shipments;
CREATE POLICY "Staff and above update shipments"
  ON public.shipments FOR UPDATE
  USING (
    public.is_staff_or_above()
    OR assigned_rider_id IN (SELECT id FROM public.riders WHERE profile_id = auth.uid())
  );

DROP POLICY IF EXISTS "Admins delete shipments" ON public.shipments;
CREATE POLICY "Admins delete shipments"
  ON public.shipments FOR DELETE
  USING (public.get_my_role() IN ('Super Admin', 'Admin'));

DROP POLICY IF EXISTS "Authenticated internal users read tracking events" ON public.shipment_tracking_events;
CREATE POLICY "Authenticated internal users read tracking events"
  ON public.shipment_tracking_events FOR SELECT
  USING (
    public.is_staff_or_above()
    OR shipment_id IN (
      SELECT id FROM public.shipments
      WHERE assigned_rider_id IN (SELECT id FROM public.riders WHERE profile_id = auth.uid())
    )
  );

DROP POLICY IF EXISTS "Internal users append tracking events" ON public.shipment_tracking_events;
CREATE POLICY "Internal users append tracking events"
  ON public.shipment_tracking_events FOR INSERT
  WITH CHECK (public.is_staff_or_above() OR public.get_my_role() = 'Rider');

-- 6. shipment_assignments & delivery_attempts
DROP POLICY IF EXISTS "Staff and assigned rider read assignments" ON public.shipment_assignments;
CREATE POLICY "Staff and assigned rider read assignments"
  ON public.shipment_assignments FOR SELECT
  USING (
    public.is_staff_or_above()
    OR rider_id IN (SELECT id FROM public.riders WHERE profile_id = auth.uid())
  );

DROP POLICY IF EXISTS "Staff and managers manage assignments" ON public.shipment_assignments;
CREATE POLICY "Staff and managers manage assignments"
  ON public.shipment_assignments FOR ALL
  USING (public.is_staff_or_above())
  WITH CHECK (public.is_staff_or_above());

DROP POLICY IF EXISTS "Staff and assigned rider manage delivery attempts" ON public.delivery_attempts;
CREATE POLICY "Staff and assigned rider manage delivery attempts"
  ON public.delivery_attempts FOR ALL
  USING (
    public.is_staff_or_above()
    OR rider_id IN (SELECT id FROM public.riders WHERE profile_id = auth.uid())
  )
  WITH CHECK (
    public.is_staff_or_above()
    OR rider_id IN (SELECT id FROM public.riders WHERE profile_id = auth.uid())
  );

-- 7. payments & cod_transactions
DROP POLICY IF EXISTS "Managers and admins read payments" ON public.payments;
CREATE POLICY "Managers and admins read payments"
  ON public.payments FOR SELECT
  USING (public.is_admin_role());

DROP POLICY IF EXISTS "Admins manage payments" ON public.payments;
CREATE POLICY "Admins manage payments"
  ON public.payments FOR ALL
  USING (public.get_my_role() IN ('Super Admin', 'Admin'))
  WITH CHECK (public.get_my_role() IN ('Super Admin', 'Admin'));

DROP POLICY IF EXISTS "Managers and admins read cod transactions" ON public.cod_transactions;
CREATE POLICY "Managers and admins read cod transactions"
  ON public.cod_transactions FOR SELECT
  USING (
    public.is_admin_role()
    OR rider_id IN (SELECT id FROM public.riders WHERE profile_id = auth.uid())
  );

DROP POLICY IF EXISTS "Admins manage cod transactions" ON public.cod_transactions;
CREATE POLICY "Admins manage cod transactions"
  ON public.cod_transactions FOR ALL
  USING (public.is_admin_role())
  WITH CHECK (public.is_admin_role());

-- 8. notifications & audit_logs
DROP POLICY IF EXISTS "Users read own notifications" ON public.notifications;
CREATE POLICY "Users read own notifications"
  ON public.notifications FOR SELECT
  USING (recipient_profile_id = auth.uid() OR public.is_admin_role());

DROP POLICY IF EXISTS "Users update own notifications" ON public.notifications;
CREATE POLICY "Users update own notifications"
  ON public.notifications FOR UPDATE
  USING (recipient_profile_id = auth.uid());

DROP POLICY IF EXISTS "Super Admin and Admin read audit logs" ON public.audit_logs;
CREATE POLICY "Super Admin and Admin read audit logs"
  ON public.audit_logs FOR SELECT
  USING (public.get_my_role() IN ('Super Admin', 'Admin'));
