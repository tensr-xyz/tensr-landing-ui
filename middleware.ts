import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/** Apex → www (308). Vercel domain settings should also prefer www. */
export function middleware(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0]?.toLowerCase();
  if (host === 'tensr.xyz') {
    const url = request.nextUrl.clone();
    url.host = 'www.tensr.xyz';
    url.protocol = 'https';
    return NextResponse.redirect(url, 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|ingest|favicon.ico).*)'],
};
