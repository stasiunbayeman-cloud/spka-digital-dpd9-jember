
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_USER_ID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Rute khusus Admin.
  const adminRoutes = [
    '/dashboard',
    '/administrasi',
    '/laporan',
    '/mutasi',
    '/pengaturan',
    '/aspirasi-admin',
    '/agenda-admin',
  ];

  // Rute anggota.
  const memberRoutes = [
    '/anggota/dashboard',
    '/aspirasi',
    '/pengumuman',
    '/agenda',
    '/regulasi',
  ];

  // Rute yang dapat diakses semua pengguna yang sudah login.
  const sharedRoutes = [
    '/anggota',
    '/kartu',
  ];

  const isAdminRoute = adminRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  const isMemberRoute = memberRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  const isSharedRoute = sharedRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  // Halaman publik tidak memerlukan autentikasi.
  if (!isAdminRoute && !isMemberRoute && !isSharedRoute) {
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },

        setAll(
          cookiesToSet: {
            name: string;
            value: string;
            options: CookieOptions;
          }[]
        ) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({
            request,
          });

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

  console.log('SPKA ACCESS DEBUG:', {
    pathname,
    userId: user?.id ?? null,
    error: error?.message ?? null,
    isAdmin: user?.id === ADMIN_USER_ID,
  });

  function redirectWithCookies(destination: string) {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    url.search = '';

    const redirect = NextResponse.redirect(url);

    response.cookies.getAll().forEach((cookie) => {
      redirect.cookies.set(cookie);
    });

    return redirect;
  }

  // Pengguna belum login.
  if (!user) {
    return redirectWithCookies(
      isAdminRoute ? '/login/admin' : '/login'
    );
  }

  const isAdmin = user.id === ADMIN_USER_ID;

  // Admin tidak boleh masuk ke halaman khusus anggota.
  if (isMemberRoute && isAdmin) {
    return redirectWithCookies('/dashboard');
  }

  // Anggota tidak boleh masuk ke halaman khusus Admin.
  if (isAdminRoute && !isAdmin) {
    return redirectWithCookies('/anggota/dashboard');
  }

  // Rute bersama dapat diakses semua pengguna yang sudah login.
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
