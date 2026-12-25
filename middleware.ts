
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_USER_ID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Lewati middleware untuk halaman pemulihan password.
  if (
    pathname === '/reset-password' ||
    pathname === '/admin/reset-request'
  ) {
    return NextResponse.next();
  }

  let supabaseResponse = NextResponse.next({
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

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  // Periksa sesi pengguna.
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    console.error('Middleware Auth Error:', error.message);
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
  ];

  const isAdminRoute =
    adminRoutes.some(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    ) && !isMemberDashboard;

  const isMemberLogin = pathname === '/login';
  const isAdminLogin = pathname === '/login/admin';

  // Redirect dengan membawa cookie Supabase.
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

  // Pengguna yang sudah login diarahkan ke dashboard sesuai akun.
  if (user && (isMemberLogin || isAdminLogin)) {
    if (user.id === ADMIN_USER_ID) {
      return redirectWithCookies('/dashboard');
    }

    return redirectWithCookies('/anggota/dashboard');
  }

  // Dashboard anggota wajib login.
  if (isMemberDashboard && !user) {
    return redirectWithCookies('/login');
  }

  // Halaman Admin hanya dapat diakses Admin.
  if (isAdminRoute) {
    if (!user) {
      return redirectWithCookies('/login/admin');
    }

    if (user.id !== ADMIN_USER_ID) {
      return redirectWithCookies('/anggota/dashboard');
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
