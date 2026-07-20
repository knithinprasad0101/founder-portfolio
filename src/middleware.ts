import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get('host') || '';
  const hostname = host.split(':')[0].toLowerCase();

  // Exclude static assets, Next.js internal files, api routes, and common static extensions
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/images') ||
    pathname.includes('.') ||
    pathname === '/favicon.ico' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml' ||
    pathname === '/manifest.webmanifest'
  ) {
    return NextResponse.next();
  }

  const isNandanaHost =
    hostname.startsWith('nandana.') ||
    hostname === 'nandana.fwconcepts.co.in' ||
    hostname === 'nandana.fwconcepts.in';

  const isIsaacHost =
    hostname.startsWith('isaac.') ||
    hostname === 'isaac.fwconcepts.co.in' ||
    hostname === 'isaac.fwconcepts.in';

  if (isNandanaHost) {
    // On nandana subdomain, if user explicitly visits /nandana, redirect to / for clean URL
    if (pathname === '/nandana') {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      return NextResponse.redirect(url);
    }
    // For root /, rewrite internally to /nandana
    if (pathname === '/') {
      return NextResponse.rewrite(new URL('/nandana', request.url));
    }
  }

  if (isIsaacHost) {
    // On isaac subdomain, https://isaac.fwconcepts.co.in/nandana should NOT display Nandana portfolio.
    // Redirect /nandana to root /
    if (pathname === '/nandana') {
      const url = request.nextUrl.clone();
      url.pathname = '/';
      return NextResponse.redirect(url);
    }
  }

  // Default behavior for direct domain access (e.g. founder-portfolio-three.vercel.app or localhost):
  // / -> Isaac Portfolio
  // /nandana -> Nandana Portfolio
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static files & internal Next paths
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
