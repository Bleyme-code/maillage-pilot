import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  const projectId = request.nextUrl.searchParams.get('projectId');
  if (!projectId) {
    return NextResponse.json({ error: 'projectId requis' }, { status: 400 });
  }

  const { data } = await supabase
    .from('gsc_connections')
    .select('id, site_url, created_at')
    .eq('project_id', projectId)
    .single();

  return NextResponse.json({
    connected: !!data,
    site_url: data?.site_url || null,
  });
}
