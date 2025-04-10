import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!/^\/([a-z]{2})(\/|$)/.test(pathname)) {
    return NextResponse.redirect(new URL(`/en${pathname}`, request.url));
  }
}

export const config = { matcher: ['/((?!_next|favicon.ico).*)'] };
