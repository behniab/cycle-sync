-- Settings table
CREATE TABLE IF NOT EXISTS public.settings (
  id integer PRIMARY KEY DEFAULT 1,
  business_name text DEFAULT 'Cycle Sync',
  business_email text,
  business_phone text,
  anthropic_api_key text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  CONSTRAINT settings_single_row CHECK (id = 1)
);

INSERT INTO public.settings (id) VALUES (1) ON CONFLICT DO NOTHING;

ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Service role full access" ON public.settings USING (true);
