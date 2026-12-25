
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_USER_ID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Halaman publik tidak memerlukan pemeriksaan middleware.
  const publicRoutes = [
    '/login',
    '/login/admin',
    '/reset-password',
    '/admin/reset-request',
  ];

  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({ request });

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

          supabaseResponse = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Memeriksa sesi Supabase.
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // LOG PEMERIKSAAN UNTUK DIAGNOSTIK.
  console.log('ADMIN DEBUG:', {
    pathname,
    userId: user?.id ?? null,
    error: error?.message ?? null,
    isAdmin: user?.id === ADMIN_USER_ID,
  });

  // Halaman Dashboard Anggota.
  const isMemberDashboard =
    pathname === '/anggota/dashboard' ||
    pathname.startsWith('/anggota/dashboard/');

  // Halaman khusus Admin.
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
        pathname === route ||
        pathname.startsWith(`${route}/`)
    ) && !isMemberDashboard;

  // Halaman khusus Anggota.
  const memberRoutes = [
    '/anggota/dashboard',
    '/kartu',
    '/aspirasi',
    '/pengumuman',
    '/agenda',
    '/regulasi',
  ];

  const isMemberRoute = memberRoutes.some(
    (route) =>
      pathname === route ||
      pathname.startsWith(`${route}/`)
  );

  // Fungsi redirect dengan membawa cookie Supabase.
  function redirectWithCookies(destination: string) {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    url.search = '';

    const response = NextResponse.redirect(url);

    supabaseResponse.cookies.getAll().forEach((cookie) => {
      response.cookies.set(cookie);
    });

    return response;
  }

  // Pengguna belum login.
  if (!user && (isAdminRoute || isMemberRoute)) {
    return redirectWithCookies(
      isAdminRoute ? '/login/admin' : '/login'
    );
  }

  // Anggota tidak boleh masuk ke halaman Admin.
  if (user && isAdminRoute && user.id !== ADMIN_USER_ID) {
    return redirectWithCookies('/anggota/dashboard');
  }

  // Admin tidak perlu masuk ke dashboard Anggota.
  if (user && isMemberRoute && user.id === ADMIN_USER_ID) {
    return redirectWithCookies('/dashboard');
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
