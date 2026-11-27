import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export const dynamic = 'force-dynamic';

function getSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseServiceKey) return null;
  return createClient(supabaseUrl, supabaseServiceKey);
}

export async function POST(request: Request) {
  try {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return NextResponse.json({ error: 'Supabase configuration missing' }, { status: 503 });
    }

    const body = await request.json();
    
    // Support batch event ingestion
    const events = Array.isArray(body) ? body : [body];

    if (!events.length) {
      return NextResponse.json({ error: 'No events provided' }, { status: 400 });
    }

    const payload = events.map(evt => ({
      event_type: evt.event_type,
      user_id: evt.user_id || null,
      session_id: evt.session_id || null,
      source: evt.source || 'API',
      metadata: evt.metadata || {},
      created_at: evt.created_at || new Date().toISOString()
    }));

    // Insert into analytics_events ledger
    const { error } = await supabase
      .from('analytics_events')
      .insert(payload);

    if (error) {
      console.error('Error inserting events:', error);
      return NextResponse.json({ error: 'Failed to ingest events' }, { status: 500 });
    }

    return NextResponse.json({ success: true, ingested: events.length }, { status: 201 });
  } catch (err) {
    console.error('Event ingestion error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
