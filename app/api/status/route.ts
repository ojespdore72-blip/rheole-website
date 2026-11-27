import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseServiceKey) return null;
  return createClient(supabaseUrl, supabaseServiceKey);
}

export async function GET() {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ 
        overall_status: 'All Systems Operational', 
        components: {} 
      }, { status: 200 });
    }

    const { data, error } = await supabase
      .from('health_metrics')
      .select('component, status, latency_ms, last_checked_at');

    if (error) {
      console.error('Error fetching status:', error);
      return NextResponse.json({ error: 'Failed to fetch status' }, { status: 500 });
    }

    // Format response
    const statusData: Record<string, any> = {};
    data?.forEach(row => {
      statusData[row.component] = {
        status: row.status,
        latency_ms: row.latency_ms,
        last_checked_at: row.last_checked_at
      };
    });

    // Determine overall system status
    const hasMajorIncident = data?.some(d => d.status === 'Major Incident');
    const hasPartialOutage = data?.some(d => d.status === 'Partial Outage');
    const hasMaintenance = data?.some(d => d.status === 'Maintenance');
    
    let overallStatus = 'All Systems Operational';
    if (hasMajorIncident) overallStatus = 'Major Outage';
    else if (hasPartialOutage) overallStatus = 'Partial Outage';
    else if (hasMaintenance) overallStatus = 'Undergoing Maintenance';

    return NextResponse.json({ 
      overall_status: overallStatus, 
      components: statusData 
    }, { status: 200 });
  } catch (err) {
    console.error('Status API error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
