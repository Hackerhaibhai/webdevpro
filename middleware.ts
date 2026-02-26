import { NextRequest, NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const role = req.cookies.get('zappocart-role')?.value ?? 'customer';
  const { pathname } = req.nextUrl;

  if (pathname.startsWith('/vendor') && role !== 'vendor') {
    return NextResponse.redirect(new URL('/', req.url));
  }
  if (pathname.startsWith('/admin') && role !== 'admin') {
    return NextResponse.redirect(new URL('/', req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/vendor/:path*', '/admin/:path*'],
};
