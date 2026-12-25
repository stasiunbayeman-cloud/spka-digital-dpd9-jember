
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  UserPlus,
  ArrowLeftRight,
  FolderCheck,
  IdCard,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Menu,
  X,
  MessageSquareText,
  Megaphone,
  CalendarDays,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';

const ADMIN_UID = '5b025cce-63ea-4da8-b60b-62bbee7f7766';
function getAccountName(email?: string) {
  if (!email) return 'Anggota SPKA';

  if (email.toLowerCase() === 'stasiunbayeman@gmail.com') {
    return 'Stasiun Bayeman';
  }

  return email
    .split('@')[0]
    .replace(/[._-]/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
// MENU KHUSUS ADMIN

const adminNav = [
  ['/dashboard', 'Dashboard', LayoutDashboard],
  ['/anggota', 'Data Anggota', Users],
  ['/anggota/baru', 'Input Anggota', UserPlus],
  ['/mutasi', 'Mutasi Wilayah', ArrowLeftRight],
  ['/administrasi', 'Administrasi', FolderCheck],
  ['/aspirasi-admin', 'Aspirasi Anggota', MessageSquareText],
  ['/laporan', 'Laporan', ChartNoAxesCombined],
  ['/pengaturan', 'Pengaturan Admin', Settings],
  ['/agenda-admin', 'Kelola Agenda', CalendarDays],
] as const;


// MENU KHUSUS ANGGOTA
const memberNav = [
  ['/anggota/dashboard', 'Dashboard Anggota', LayoutDashboard],
  ['/kartu', 'Kartu Anggota', IdCard],
  ['/aspirasi', 'Aspirasi Anggota', MessageSquareText],
  ['/pengumuman', 'Pengumuman', Megaphone],
  ['/agenda', 'Agenda Kegiatan', CalendarDays],
  ['/regulasi', 'Peraturan dan Regulasi', FolderCheck],
] as const;
export function Shell({
  children,
  mode,
}: {
  children: ReactNode;
  mode?: 'admin' | 'member';
}) {
  const path = usePathname();
  const router = useRouter();

  const [open, setOpen] = useState(false);
const [role, setRole] = useState<'admin' | 'member' | null>(null);
const [accountName, setAccountName] = useState('Anggota SPKA');

  // PEMERIKSAAN ROLE PENGGUNA
  useEffect(() => {
    const supabase = createClient();
    let mounted = true;

    async function checkRole() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!mounted) return;

     if (!user) {
  setRole(null);
  setAccountName('Anggota SPKA');
  return;
}

setAccountName(getAccountName(user.email));

setRole(user.id === ADMIN_UID ? 'admin' : 'member');
    }

    checkRole();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;

    const user = session?.user;

if (!user) {
  setRole(null);
  setAccountName('Anggota SPKA');
} else {
  setAccountName(getAccountName(user.email));
  setRole(user.id === ADMIN_UID ? 'admin' : 'member');
}
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);


// LOGOUT SESUAI IDENTITAS AKUN SUPABASE
async function logout() {
  const supabase = createClient();

  setOpen(false);

  try {
    // Ambil identitas akun yang benar-benar sedang login
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      await supabase.auth.signOut();

      document.cookie =
        'spka_browser_session=; Path=/; Max-Age=0; SameSite=Lax';

      window.location.replace('/login');
      return;
    }

    // Tentukan tujuan berdasarkan UID akun
    const isAdmin = user.id === ADMIN_UID;

    const destination = isAdmin
      ? '/login/admin'
      : '/login';

    // Akhiri sesi Supabase
    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      console.error('Gagal logout:', signOutError.message);
      return;
    }

    // Bersihkan status akun
    setRole(null);
    setAccountName('Anggota SPKA');

    // Bersihkan cookie sesi browser
    document.cookie =
      'spka_browser_session=; Path=/; Max-Age=0; SameSite=Lax';

    // Kembali ke halaman login sesuai jenis akun
    window.location.replace(destination);

  } catch (error) {
    console.error('Terjadi kesalahan saat logout:', error);
  }
}

 // PEMISAHAN MENU BERDASARKAN HALAMAN
const isMemberArea =
  mode === 'member' ||
  (mode !== 'admin' &&
    (
      path === '/anggota/dashboard' ||
      path.startsWith('/anggota/dashboard/') ||
      path === '/kartu' ||
      path.startsWith('/kartu/')
    ));

const navigation = isMemberArea
  ? memberNav
  : role === 'admin'
    ? adminNav
    : memberNav;



  const roleDescription =
    role === 'admin'
      ? 'Akses penuh pengelolaan organisasi'
      : 'Akses informasi keanggotaan pribadi';

const roleInitial = accountName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen md:flex">

         {/* OVERLAY MENU MOBILE */}
      {open && (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
      className={`sidebar fixed inset-y-0 left-0 z-[60] w-[258px] p-5 transition-transform duration-300 md:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* LOGO DAN IDENTITAS SPKA */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-5">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 shadow-md">
            <img
              src="/logo-spka.png"
              alt="Logo Resmi SPKA"
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <div className="font-bold tracking-wide text-white">
              SPKA DIGITAL
            </div>
            <div className="text-xs text-slate-300">
              DPD 9 JEMBER
            </div>
          </div>

        </div>

        {/* NAVIGASI */}
        <div className="mb-3 mt-7 text-[10px] font-bold uppercase tracking-[.18em] text-slate-400">
          {role === null
  ? 'Memuat menu'
  : isMemberArea
    ? 'Menu Anggota'
    : role === 'admin'
      ? 'Menu Administrator'
      : 'Menu Anggota'}
        </div>

        <nav className="space-y-1">

          {role === null ? (
            <div className="px-3 py-4 text-xs text-slate-400">
              Memuat informasi akun...
            </div>
          ) : (
            navigation.map(([href, label, Icon]) => {
              const isActive =
                path === href ||
                (href !== '/anggota' && path.startsWith(`${href}/`));

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`navlink ${
                    isActive ? 'active' : ''
                  }`}
                >
                  <Icon size={17} />
                  <span>{label}</span>
                </Link>
              );
            })
          )}

        </nav>

        {/* INFORMASI AKUN DAN LOGOUT */}
        <div className="absolute bottom-5 left-5 right-5 border-t border-white/10 pt-4">

          <div className="mb-3 rounded-xl bg-white/5 p-2.5">

            <div className="flex items-center gap-2">
              <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/10 text-[11px] font-bold text-white">
                {roleInitial}
              </div>

              <div>
                <div className="text-sm font-semibold text-white">
                  {role === null ? 'Memuat akun...' : accountName}
                </div>

                <div className="text-xs text-slate-400">
                  {role === null ? 'Memeriksa akses' : 'SPKA DPD 9 Jember'}
                </div>
              </div>
            </div>

            <div className="mt-2 text-[10px] leading-4 text-slate-400">
              {isMemberArea
  ? 'Akses informasi keanggotaan'
  : roleDescription}
            </div>

          </div>

          <button
            onClick={logout}
            className="navlink w-full"
          >
            <LogOut size={17} />
            Keluar
          </button>

        </div>

      </aside>

      {/* AREA KONTEN */}
      <main className="min-h-screen flex-1 md:ml-[258px]">

      {/* HEADER SPKA */}
<header
  className="sticky top-0 z-40 isolate flex min-h-[76px] items-center justify-between overflow-hidden border-b border-white/10 px-4 text-white shadow-[0_8px_25px_rgba(11,41,72,0.15)] sm:px-6 md:min-h-[82px] md:px-8"
  style={{
    background:
      'linear-gradient(110deg, #0B2948 0%, #10466D 52%, #008FC5 100%)',
  }}
>
  {/* DEKORASI BACKGROUND */}
  <div className="pointer-events-none absolute -right-12 -top-20 h-48 w-48 rounded-full border-[24px] border-white/5" />

  <div className="pointer-events-none absolute -bottom-24 right-1/3 h-40 w-40 rounded-full bg-[#00AFEF]/10 blur-2xl" />

  {/* IDENTITAS SISTEM */}
  <div className="relative z-10 flex min-w-0 items-center gap-3">

    <button
      type="button"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white shadow-sm transition hover:bg-white/20 active:scale-95 md:hidden"
      onClick={() => setOpen(!open)}
      aria-label={open ? 'Tutup menu' : 'Buka menu'}
    >
      {open ? <X size={22} /> : <Menu size={22} />}
    </button>

    <div className="min-w-0">
      <div className="truncate text-xs font-extrabold tracking-wide text-white sm:text-sm md:text-base">
        Sistem Informasi Keanggotaan
      </div>

      <div className="mt-1 truncate text-[10px] text-sky-100 sm:text-xs">
        SPKA · Daerah Operasi 9 Jember
      </div>
    </div>
  </div>

  {/* IDENTITAS PENGGUNA */}
  <div className="relative z-10 ml-3 flex shrink-0 items-center gap-2 sm:gap-3">

    <div className="hidden text-right sm:block">
      <div className="max-w-[180px] truncate text-xs font-bold text-white">
        {role === null ? 'Memuat akun...' : accountName}
      </div>

      <div className="mt-1 text-[10px] text-sky-100">
        {role === 'admin' ? 'Administrator' : 'Anggota SPKA'}
      </div>
    </div>

    <div className="grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-white/15 text-sm font-extrabold text-white shadow-sm sm:h-10 sm:w-10">
      {roleInitial}
    </div>

  </div>
</header>

        {/* KONTEN HALAMAN */}
        <div className="p-5 md:p-8">
          {children}
        </div>

      </main>

    </div>
  );
}
