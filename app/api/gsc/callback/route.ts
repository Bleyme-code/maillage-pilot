import { NextRequest, NextResponse } from 'next/server';
import { getTokensFromCode } from '@/lib/gsc';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');
  const projectId = request.nextUrl.searchParams.get('state');

  if (!code || !projectId) {
    return NextResponse.redirect(new URL('/?error=gsc_auth_failed', request.url));
  }

  try {
    const tokens = await getTokensFromCode(code);

    // Upsert the GSC connection
    await supabase
      .from('gsc_connections')
      .upsert(
        {
          project_id: projectId,
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token,
          expires_at: tokens.expiry_date
            ? new Date(tokens.expiry_date).toISOString()
            : new Date(Date.now() + 3600 * 1000).toISOString(),
        },
        { onConflict: 'project_id' }
      );

    return NextResponse.redirect(
      new URL(`/projects/${projectId}/suggestions?gsc=connected`, request.url)
    );
  } catch (error) {
    console.error('GSC callback error:', error);
    return NextResponse.redirect(
      new URL(`/projects/${projectId}/suggestions?error=gsc_token_failed`, request.url)
    );
  }
}
