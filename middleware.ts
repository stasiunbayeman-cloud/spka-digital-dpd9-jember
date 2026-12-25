
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_USER_ID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export async function middleware(request: NextRequest) {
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

  // Memeriksa sesi autentikasi Supabase
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
// Halaman pemulihan password tidak perlu diproses middleware.
if (
  pathname === '/reset-password' ||
  pathname === '/admin/reset-request'
) {
  return supabaseResponse;
}
  // Dashboard anggota
  const isMemberDashboard =
    pathname === '/anggota/dashboard' ||
    pathname.startsWith('/anggota/dashboard/');

  // Halaman yang hanya boleh diakses admin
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

  // Halaman login
  const isMemberLogin = pathname === '/login';
  const isAdminLogin = pathname === '/login/admin';

  // Redirect dengan tetap membawa cookie sesi Supabase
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

 // PEMISAHAN SESI LOGIN ADMIN DAN ANGGOTA

// Admin memilih Login Anggota:
// keluarkan sesi Admin, lalu tampilkan Login Anggota.
if (user && isMemberLogin && user.id === ADMIN_USER_ID) {
  await supabase.auth.signOut();
  return redirectWithCookies('/login');
}

// Anggota memilih Login Admin:
// keluarkan sesi Anggota, lalu tampilkan Login Admin.
if (user && isAdminLogin && user.id !== ADMIN_USER_ID) {
  await supabase.auth.signOut();
  return redirectWithCookies('/login/admin');
}

// Jika sudah login dan membuka halaman login sesuai akunnya,
// arahkan ke dashboard masing-masing.
if (user && (isMemberLogin || isAdminLogin)) {
  if (user.id === ADMIN_USER_ID) {
    return redirectWithCookies('/dashboard');
  }

  return redirectWithCookies('/anggota/dashboard');
}
  // Dashboard anggota wajib memiliki sesi login
  if (isMemberDashboard && !user) {
    return redirectWithCookies('/login');
  }

  // Halaman admin hanya dapat diakses akun admin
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
