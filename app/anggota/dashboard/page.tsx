
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Image from 'next/image';
import {
  LogOut,
  ShieldCheck,
  UserRound,
  CreditCard,
  FileText,
} from 'lucide-react';

export default async function AnggotaDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  async function logout() {
    'use server';

    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/login');
  }

  const email = user.email || 'Anggota SPKA';

  return (
    <main className="min-h-screen bg-[#F3F7FB]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-spka.png"
              alt="Logo SPKA"
              width={48}
              height={48}
              className="object-contain"
            />
            <div>
              <h2 className="font-extrabold text-[#0B2948]">
                SPKA DIGITAL
              </h2>
              <p className="text-xs text-slate-500">
                Portal Anggota DPD 9 Jember
              </p>
            </div>
          </div>

          <form action={logout}>
            <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-red-50 hover:text-red-600">
              <LogOut size={17} />
              Keluar
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B2948] via-[#07527C] to-[#008FC5] p-8 text-white shadow-xl md:p-12">
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-bold tracking-[0.2em] text-sky-200">
              PORTAL ANGGOTA
            </p>

            <h1 className="mt-4 text-3xl font-extrabold md:text-4xl">
              Selamat Datang!
            </h1>

            <p className="mt-3 text-sm leading-7 text-sky-100">
              Selamat datang di Portal Anggota SPKA DPD 9 Jember.
              Silakan gunakan portal ini untuk mengakses layanan
              dan informasi keanggotaan.
            </p>
          </div>

          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[45px] border-white/10" />
          <div className="absolute -bottom-32 right-40 h-64 w-64 rounded-full bg-white/5" />
        </section>

        <section className="mt-7 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#008FC5]">
              <ShieldCheck size={25} />
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Status Login
            </p>
            <p className="mt-1 text-lg font-bold text-emerald-600">
              Terverifikasi
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <CreditCard size={25} />
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Kartu Anggota
            </p>
            <p className="mt-1 text-lg font-bold text-[#0B2948]">
              Portal Anggota
            </p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
              <FileText size={25} />
            </div>
            <p className="mt-5 text-sm text-slate-500">
              Layanan Anggota
            </p>
            <p className="mt-1 text-lg font-bold text-[#0B2948]">
              SPKA Digital
            </p>
          </div>
        </section>

        <section className="mt-7 rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
              <UserRound size={24} />
            </div>
            <div>
              <h2 className="font-bold text-[#0B2948]">
                Informasi Akun
              </h2>
              <p className="text-sm text-slate-500">
                Informasi akun yang sedang digunakan
              </p>
            </div>
          </div>

          <div className="py-6">
            <p className="text-xs font-medium text-slate-400">
              EMAIL LOGIN
            </p>
            <p className="mt-2 break-all font-semibold text-[#0B2948]">
              {email}
            </p>
            <p className="mt-5 text-sm text-slate-500">
              Anda berhasil masuk menggunakan verifikasi OTP.
              Sesi akun Anda sedang aktif.
            </p>
          </div>
        </section>

        <footer className="py-9 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} SPKA Digital — DPD 9 Jember
        </footer>
      </div>
    </main>
  );
}
