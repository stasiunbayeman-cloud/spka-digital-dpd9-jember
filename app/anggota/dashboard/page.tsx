
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Image from 'next/image';
import {
  LogOut,
  ShieldCheck,
  UserRound,
  CreditCard,
  FileText,
  ArrowRight,
  Clock3,
  Building2,
  ChevronRight,
} from 'lucide-react';

export default async function AnggotaDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  async function logout() {
    'use server';

    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/login');
  }

  const email = user.email || 'Anggota SPKA';

  return (
    <main className="min-h-screen bg-[#F3F7FB]">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-slate-100 bg-white p-1 shadow-sm">
              <Image
                src="/logo-spka.png"
                alt="Logo SPKA"
                width={48}
                height={48}
                className="h-11 w-11 object-contain"
                priority
              />
            </div>

            <div>
              <h2 className="font-black tracking-wide text-[#0B2948]">
                SPKA DIGITAL
              </h2>
              <p className="text-[11px] font-semibold tracking-wider text-[#008FC5]">
                DPD 9 JEMBER
              </p>
            </div>
          </div>

          <form action={logout}>
            <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600">
              <LogOut size={17} />
              <span className="hidden sm:inline">Keluar</span>
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-7 px-5 py-8">

        {/* WELCOME */}
        <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#07182B] via-[#0B2948] to-[#008FC5] p-7 text-white shadow-xl md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 right-52 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-sky-100">
              <span className="h-2 w-2 rounded-full bg-sky-300" />
              MEMBER PORTAL
            </div>

            <h1 className="mt-5 text-3xl font-black tracking-tight md:text-4xl">
              Selamat Datang!
            </h1>

            <p className="mt-3 text-sm leading-7 text-sky-100">
              Selamat datang di Portal Digital Anggota SPKA DPD 9 Jember.
              Akses informasi dan layanan keanggotaan melalui satu portal
              yang mudah dan praktis.
            </p>

            <div className="mt-6 inline-flex max-w-full items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-xs font-medium text-white">
              <ShieldCheck size={17} className="shrink-0 text-sky-300" />
              <span className="break-all">{email}</span>
            </div>
          </div>
        </section>

        {/* STATUS */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <ShieldCheck size={23} />
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-700">
                AKTIF
              </span>
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Status Login
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0B2948]">
              Terverifikasi
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              Akses akun berhasil diverifikasi melalui OTP.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <CreditCard size={23} />
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Kartu Anggota
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0B2948]">
              Layanan Kartu
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              Informasi layanan kartu anggota SPKA.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
                <FileText size={23} />
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Informasi Organisasi
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-[#0B2948]">
              SPKA Digital
            </h3>
            <p className="mt-2 text-xs text-slate-400">
              Pusat informasi DPD 9 Jember.
            </p>
          </div>
        </section>

        {/* ACCOUNT */}
        <section className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <UserRound size={23} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Informasi Akun
                </h2>
                <p className="text-xs text-slate-400">
                  Identitas akun yang sedang digunakan
                </p>
              </div>
            </div>

            <div className="grid gap-6 py-6 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  ALAMAT EMAIL
                </p>
                <p className="mt-2 break-all text-sm font-bold text-[#0B2948]">
                  {email}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  METODE AUTENTIKASI
                </p>
                <p className="mt-2 text-sm font-bold text-[#0B2948]">
                  Email OTP
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  STATUS SESI
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm font-bold text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Sedang Login
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400">
                  PORTAL
                </p>
                <p className="mt-2 text-sm font-bold text-[#0B2948]">
                  SPKA DPD 9 Jember
                </p>
              </div>
            </div>
          </div>

          {/* SECURITY */}
          <div className="rounded-2xl bg-[#0B2948] p-6 text-white shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-sky-300">
              <ShieldCheck size={25} />
            </div>

            <h2 className="mt-5 text-lg font-extrabold">
              Keamanan Akun
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-300">
              Akun Anda menggunakan verifikasi kode OTP melalui email
              untuk membantu menjaga keamanan akses portal.
            </p>

            <div className="mt-6 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-200">
                <Clock3 size={15} />
                Verifikasi berhasil
              </div>
            </div>
          </div>
        </section>

        {/* QUICK INFO */}
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <Building2 size={23} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  SPKA DPD 9 Jember
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Solidaritas dan Kesejahteraan Pekerja Kereta Api
                </p>
              </div>
            </div>

            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B2948] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#008FC5]"
            >
              Kunjungi Website
              <ArrowRight size={15} />
            </a>
          </div>
        </section>

        <footer className="pb-5 pt-3 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} SPKA Digital — DPD 9 Jember
          <p className="mt-1">
            Sistem Informasi Keanggotaan Digital
          </p>
        </footer>
      </div>
    </main>
  );
}
