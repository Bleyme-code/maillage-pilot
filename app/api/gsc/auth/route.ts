import { NextRequest, NextResponse } from 'next/server';
import { getAuthUrl } from '@/lib/gsc';

export async function GET(request: NextRequest) {
  const projectId = request.nextUrl.searchParams.get('projectId');
  if (!projectId) {
    return NextResponse.json({ error: 'projectId requis' }, { status: 400 });
  }

  const url = getAuthUrl(projectId);
  return NextResponse.json({ url });
}
