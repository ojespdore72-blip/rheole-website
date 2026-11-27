import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseServiceKey) return null;
  return createClient(supabaseUrl, supabaseServiceKey);
}

export async function GET(request: Request) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ metrics: {} }, { status: 200 });
    }

    const { searchParams } = new URL(request.url);
    const keys = searchParams.get('keys'); // e.g., "Total Users,AI Requests"

    let query = supabase.from('platform_metrics').select('metric_key, metric_value, updated_at');
    
    if (keys) {
      const keyArray = keys.split(',').map(k => k.trim());
      query = query.in('metric_key', keyArray);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching metrics:', error);
      return NextResponse.json({ error: 'Failed to fetch metrics' }, { status: 500 });
    }

    // Format response as a simple key-value object for easy consumption
    const metrics: Record<string, any> = {};
    data?.forEach(row => {
      metrics[row.metric_key] = {
        value: row.metric_value,
        updated_at: row.updated_at
      };
    });

    return NextResponse.json({ metrics }, { status: 200 });
  } catch (err) {
    console.error('Analytics API error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
