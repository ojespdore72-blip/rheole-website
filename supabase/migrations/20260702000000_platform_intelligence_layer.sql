-- 1. Create Core Event Ledger (Append-only)
CREATE TABLE IF NOT EXISTS public.analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_type TEXT NOT NULL,
    user_id UUID, -- Nullable for anonymous events
    session_id TEXT,
    source TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Optimize queries by event_type and time (for fast background aggregation)
CREATE INDEX IF NOT EXISTS idx_analytics_events_type_time ON public.analytics_events(event_type, created_at);

-- 2. Create Metrics Aggregation Tables
CREATE TABLE IF NOT EXISTS public.platform_metrics (
    metric_key TEXT PRIMARY KEY,
    metric_value BIGINT NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Realtime Settings: Enable Realtime for the platform_metrics table
-- This allows the frontend to listen to aggregated counters smoothly
ALTER PUBLICATION supabase_realtime ADD TABLE public.platform_metrics;

CREATE TABLE IF NOT EXISTS public.health_metrics (
    component TEXT PRIMARY KEY,
    status TEXT NOT NULL DEFAULT 'Operational', -- Operational, Partial Outage, Maintenance, Major Incident
    latency_ms INT DEFAULT 0,
    last_checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER PUBLICATION supabase_realtime ADD TABLE public.health_metrics;

-- 3. Pre-seed default health metrics for status.rheole.com
INSERT INTO public.health_metrics (component, status, latency_ms) VALUES 
('Authentication', 'Operational', 12),
('Realtime', 'Operational', 4),
('API', 'Operational', 18),
('Database', 'Operational', 5),
('AI', 'Operational', 420),
('Navigation', 'Operational', 32),
('Storage', 'Operational', 85),
('Email', 'Operational', 110),
('Notifications', 'Operational', 22),
('Media', 'Operational', 95)
ON CONFLICT (component) DO NOTHING;

-- Pre-seed default platform metrics for the dashboard
INSERT INTO public.platform_metrics (metric_key, metric_value) VALUES 
('Total Users', 0),
('Verified Users', 0),
('Currently Active', 0),
('Users Today', 0),
('Cities', 0),
('Countries', 0),
('Businesses', 0),
('Communities', 0),
('Events', 0),
('Places', 0),
('Routes Generated', 0),
('Distance Travelled', 0),
('AI Requests', 0),
('Discoveries', 0),
('Connections', 0),
('Platform Uptime', 99),
('Average Response Time', 0),
('API Requests', 0),
('Average Latency', 0)
ON CONFLICT (metric_key) DO NOTHING;

-- 4. Create trigger to update platform_metrics synchronously for high-importance counters
-- NOTE: In a multi-million event setup, this might be moved to a cron or async worker.
-- But for simplicity of real-time metrics demonstration, we use a PL/pgSQL function.
CREATE OR REPLACE FUNCTION process_analytics_event()
RETURNS TRIGGER AS $$
DECLARE
  v_metric_key TEXT;
BEGIN
    -- Map event_type to metric_key (simplified mapping example)
    CASE NEW.event_type
        WHEN 'User Registered' THEN v_metric_key := 'Total Users';
        WHEN 'Session Started' THEN v_metric_key := 'Currently Active';
        WHEN 'Route Generated' THEN v_metric_key := 'Routes Generated';
        WHEN 'AI Request' THEN v_metric_key := 'AI Requests';
        WHEN 'API Request' THEN v_metric_key := 'API Requests';
        WHEN 'Community Joined' THEN v_metric_key := 'Communities';
        WHEN 'Event Joined' THEN v_metric_key := 'Events';
        WHEN 'Place Saved' THEN v_metric_key := 'Places';
        WHEN 'Friend Connected' THEN v_metric_key := 'Connections';
        WHEN 'Founder Connected' THEN v_metric_key := 'Connections';
        ELSE v_metric_key := NULL;
    END CASE;

    IF v_metric_key IS NOT NULL THEN
        UPDATE public.platform_metrics
        SET metric_value = metric_value + 1, updated_at = NOW()
        WHERE metric_key = v_metric_key;
    END IF;

    -- Update users today (if session started)
    IF NEW.event_type = 'Session Started' THEN
        UPDATE public.platform_metrics
        SET metric_value = metric_value + 1, updated_at = NOW()
        WHERE metric_key = 'Users Today';
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Create the trigger
DROP TRIGGER IF EXISTS trg_process_analytics_event ON public.analytics_events;
CREATE TRIGGER trg_process_analytics_event
AFTER INSERT ON public.analytics_events
FOR EACH ROW
EXECUTE FUNCTION process_analytics_event();

-- 5. Row Level Security (RLS) Configuration
-- Block public access entirely. Only service roles can access.
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.platform_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.health_metrics ENABLE ROW LEVEL SECURITY;

-- Analytics can only be read/written by the service_role (backend API)
CREATE POLICY "Service Role Full Access on analytics_events" ON public.analytics_events
    FOR ALL USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Service Role Full Access on platform_metrics" ON public.platform_metrics
    FOR ALL USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "Service Role Full Access on health_metrics" ON public.health_metrics
    FOR ALL USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

-- Create Read-only policies for public viewing via the API / real-time if necessary, 
-- but we will proxy everything through our Next.js API to maintain security boundary.
