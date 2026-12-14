-- ============================================================================
-- MS Delivery - Seed Data (Idempotent)
-- ============================================================================

INSERT INTO public.website_settings (
  setting_key,
  company_name,
  support_email,
  hotline_uan,
  cod_settlement_hours,
  fuel_surcharge_percent,
  overnight_base_rate,
  same_day_base_rate,
  public_booking_enabled,
  sms_alerts_enabled,
  maintenance_mode,
  announcement_banner
)
VALUES (
  'global',
  'MS Delivery Logistics (Pvt) Ltd',
  'support@msdelivery.pk',
  '+92 (21) 111-673-354',
  48,
  8,
  350,
  420,
  TRUE,
  TRUE,
  FALSE,
  'Nationwide Express Network • 150+ Cities Active'
)
ON CONFLICT (setting_key) DO NOTHING;

INSERT INTO public.branches (code, name, city, region, address, phone, manager_name, cutoff_time, daily_capacity)
VALUES
  ('KHI', 'Karachi Central Hub', 'Karachi', 'Sindh South Hub', 'Plot 14-B, Shahrah-e-Faisal Logistics Park, Karachi', '021-3458100', 'Tariq Jamil', '8:30 PM', 4500),
  ('LHE', 'Lahore Central Hub', 'Lahore', 'Punjab Central Hub', '88-Main Boulevard, Gulberg III Express Terminal, Lahore', '042-3578101', 'Kashif Mehmood', '8:00 PM', 4250),
  ('ISB', 'Islamabad Central Hub', 'Islamabad', 'Federal Capital Hub', 'Sector I-9/3 Industrial Logistics Complex, Islamabad', '051-4438102', 'Rizwan Ahmed', '7:30 PM', 3500),
  ('RWP', 'Rawalpindi Central Hub', 'Rawalpindi', 'Potohar Twin Hub', 'Murree Road Express Center, Saddar, Rawalpindi', '051-5568103', 'Naveed Akhtar', '7:30 PM', 3000),
  ('FSD', 'Faisalabad Central Hub', 'Faisalabad', 'Textile & Trade Hub', 'Susan Road Commercial Block, Faisalabad', '041-8548104', 'Sohail Anwar', '7:00 PM', 2750)
ON CONFLICT (code) DO NOTHING;

INSERT INTO public.service_areas (city, area_name, postal_code, same_day_available, overnight_available, cod_available, base_rate, per_kg_rate)
VALUES
  ('Karachi', 'Shahrah-e-Faisal & PECHS', '75400', TRUE, TRUE, TRUE, 350, 140),
  ('Karachi', 'Clifton & DHA', '75500', TRUE, TRUE, TRUE, 350, 140),
  ('Lahore', 'Gulberg III', '54660', TRUE, TRUE, TRUE, 350, 140),
  ('Lahore', 'DHA Phase 5', '54792', TRUE, TRUE, TRUE, 350, 140),
  ('Islamabad', 'Blue Area & F-7', '44000', TRUE, TRUE, TRUE, 350, 140),
  ('Rawalpindi', 'Saddar', '46000', TRUE, TRUE, TRUE, 350, 140),
  ('Faisalabad', 'Peoples Colony', '38000', FALSE, TRUE, TRUE, 350, 140)
ON CONFLICT (city, area_name) DO NOTHING;
