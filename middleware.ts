
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_USER_ID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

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

  const memberRoutes = [
    '/anggota/dashboard',
    '/kartu',
    '/aspirasi',
    '/pengumuman',
    '/agenda',
    '/regulasi',
  ];

  const isAdminRoute =
    adminRoutes.some(
      (route) =>
        pathname === route || pathname.startsWith(`${route}/`)
    ) && !isMemberDashboard;

  const isMemberRoute = memberRoutes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  // Halaman publik tidak perlu pemeriksaan autentikasi.
  if (!isAdminRoute && !isMemberRoute) {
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

  // Belum login.
  if (!user) {
    return redirectWithCookies(
      isAdminRoute ? '/login/admin' : '/login'
    );
  }

  // Admin tidak boleh diarahkan ke area anggota.
  if (isMemberRoute && user.id === ADMIN_USER_ID) {
    return redirectWithCookies('/dashboard');
  }

  // Anggota tidak boleh masuk ke area Admin.
  if (isAdminRoute && user.id !== ADMIN_USER_ID) {
    return redirectWithCookies('/anggota/dashboard');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
