
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_USER_ID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const publicRoutes = [
    '/login',
    '/login/admin',
    '/reset-password',
    '/admin/reset-request',
  ];

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: {
          name: string;
          value: string;
          options: CookieOptions;
        }[]) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.error('Auth middleware:', error.message);
  }

  const isMemberDashboard =
    pathname === '/anggota/dashboard' ||
    pathname.startsWith('/anggota/dashboard/');

  const adminRoutes = [
    '/dashboard',
    '/administrasi',
    '/anggota',
    '/kartu',
    '/laporan',
    '/mutasi',
    '/pengaturan',
    '/aspirasi-admin',
    '/agenda-admin',
  ];

  const isAdminRoute =
    adminRoutes.some(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    ) && !isMemberDashboard;

  const isMemberRoute =
    isMemberDashboard ||
    pathname === '/kartu' ||
    pathname.startsWith('/kartu/') ||
    pathname === '/aspirasi' ||
    pathname.startsWith('/aspirasi/') ||
    pathname === '/pengumuman' ||
    pathname.startsWith('/pengumuman/') ||
    pathname === '/agenda' ||
    pathname.startsWith('/agenda/') ||
    pathname === '/regulasi' ||
    pathname.startsWith('/regulasi/');

  function redirectTo(path: string) {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = '';

    const redirect = NextResponse.redirect(url);

    response.cookies.getAll().forEach((cookie) => {
      redirect.cookies.set(cookie);
    });

    return redirect;
  }

  if (!user && (isAdminRoute || isMemberRoute)) {
    return redirectTo(
      isAdminRoute ? '/login/admin' : '/login'
    );
  }

  if (user && isAdminRoute && user.id !== ADMIN_USER_ID) {
    return redirectTo('/anggota/dashboard');
  }

  if (user && isMemberRoute && user.id === ADMIN_USER_ID) {
    return redirectTo('/dashboard');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
