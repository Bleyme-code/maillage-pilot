import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { fetchGscSites } from '@/lib/gsc';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  const projectId = request.nextUrl.searchParams.get('projectId');
  if (!projectId) {
    return NextResponse.json({ error: 'projectId requis' }, { status: 400 });
  }

  const { data: conn } = await supabase
    .from('gsc_connections')
    .select('*')
    .eq('project_id', projectId)
    .single();

  if (!conn) {
    return NextResponse.json({ error: 'GSC non connecte' }, { status: 401 });
  }

  try {
    const sites = await fetchGscSites(conn.access_token, conn.refresh_token);
    return NextResponse.json({ sites });
  } catch (error) {
    console.error('GSC sites error:', error);
    return NextResponse.json({ error: 'Erreur GSC' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const { projectId, siteUrl } = await request.json();

  if (!projectId || !siteUrl) {
    return NextResponse.json({ error: 'Donnees manquantes' }, { status: 400 });
  }

  await supabase
    .from('gsc_connections')
    .update({ site_url: siteUrl })
    .eq('project_id', projectId);

  return NextResponse.json({ success: true });
}
