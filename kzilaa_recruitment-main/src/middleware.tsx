// middleware.ts
import { NextResponse } from 'next/server';
import type {NextRequest} from 'next/server';

export function middleware(request: NextRequest) {
  // 1. Get token from cookies (Best practice for Middleware)
  // Note: For this to work, you should save the token in a Cookie 
  // instead of just LocalStorage during login.
  const token = request.cookies.get('auth_token')?.value;

  const { pathname } = request.nextUrl;

  // 2. Define protected and public routes
  const isPublicRoute = pathname === '/login' || pathname === '/';
  const isProtectedRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/form');

  // 3. Redirect Logic
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (isPublicRoute && token) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// 4. Configure which paths this middleware runs on
export const config = {
  // Ensure the callback route is NOT blocked by middleware
  matcher: [
    '/dashboard/:path*', 
    '/form/:path*', 
    '/login',
    '/((?!oauth/google/callback|api|_next/static|_next/image|favicon.ico).*)'
  ],
};