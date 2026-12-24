
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

const ADMIN_USER_ID = '5b025cce-63ea-4da8-b60b-62bbee7f7766';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const path = request.nextUrl.pathname;

  const isMemberDashboard =
    path === '/anggota/dashboard' ||
    path.startsWith('/anggota/dashboard/');

  const adminRoutes = [
    '/dashboard',
    '/administrasi',
    '/anggota',
    '/kartu',
    '/laporan',
    '/mutasi',
    '/pengaturan',
  ];

  const isAdminPage = adminRoutes.some((route) => {
    if (route === '/anggota') {
      return (
        (path === '/anggota' || path.startsWith('/anggota/')) &&
        !isMemberDashboard
      );
    }

    return path === route || path.startsWith(`${route}/`);
  });

  const isMemberLogin = path === '/login';
  const isAdminLogin = path === '/login/admin';

  if (
    !isAdminPage &&
    !isMemberDashboard &&
    !isMemberLogin &&
    !isAdminLogin
  ) {
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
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
  } = await supabase.auth.getUser();

  const isAdmin = user?.id === ADMIN_USER_ID;

  if (isMemberDashboard) {
    if (!user) {
      return NextResponse.redirect(
        new URL('/login', request.url)
      );
    }

    return response;
  }

  if (isAdminPage) {
    if (!isAdmin) {
      return NextResponse.redirect(
        new URL('/login/admin', request.url)
      );
    }

    return response;
  }

  if (isMemberLogin && user) {
    return NextResponse.redirect(
      new URL('/anggota/dashboard', request.url)
    );
  }

  if (isAdminLogin) {
    if (isAdmin) {
      return NextResponse.redirect(
        new URL('/dashboard', request.url)
      );
    }

    if (user) {
      return NextResponse.redirect(
        new URL('/anggota/dashboard', request.url)
      );
    }
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
