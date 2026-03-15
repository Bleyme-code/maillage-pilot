import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { fetchGscPages, refreshAccessToken } from '@/lib/gsc';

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

  if (!conn || !conn.site_url) {
    return NextResponse.json({ error: 'GSC non connecte ou site non selectionne' }, { status: 401 });
  }

  try {
    // Refresh token if expired
    let accessToken = conn.access_token;
    if (new Date(conn.expires_at) <= new Date()) {
      const newCredentials = await refreshAccessToken(conn.refresh_token);
      accessToken = newCredentials.access_token!;
      await supabase
        .from('gsc_connections')
        .update({
          access_token: accessToken,
          expires_at: newCredentials.expiry_date
            ? new Date(newCredentials.expiry_date).toISOString()
            : new Date(Date.now() + 3600 * 1000).toISOString(),
        })
        .eq('id', conn.id);
    }

    const pages = await fetchGscPages(accessToken, conn.refresh_token, conn.site_url);
    return NextResponse.json({ pages });
  } catch (error) {
    console.error('GSC pages error:', error);
    return NextResponse.json({ error: `Erreur GSC: ${(error as Error).message}` }, { status: 500 });
  }
}
