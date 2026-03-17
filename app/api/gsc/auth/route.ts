import { NextRequest, NextResponse } from 'next/server';
import { getAuthUrl } from '@/lib/gsc';

export async function GET(request: NextRequest) {
  const projectId = request.nextUrl.searchParams.get('projectId');
  if (!projectId) {
    return NextResponse.json({ error: 'projectId requis' }, { status: 400 });
  }

  console.log('[GSC Auth] GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? 'SET' : 'MISSING');
  console.log('[GSC Auth] GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? 'SET' : 'MISSING');
  console.log('[GSC Auth] GOOGLE_REDIRECT_URI:', process.env.GOOGLE_REDIRECT_URI || 'MISSING (using fallback)');

  const url = getAuthUrl(projectId);
  console.log('[GSC Auth] Generated URL:', url);
  return NextResponse.json({ url });
}
