
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Shell } from '@/components/shell';
import {
  ShieldCheck,
  UserRound,
  CreditCard,
  FileText,
  Clock3,
  Mail,
  ArrowUpRight,
  Building2,
  LockKeyhole,
} from 'lucide-react';

export default async function AnggotaDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const email = user.email || 'Anggota SPKA';

  const initial = email.charAt(0).toUpperCase();

  const cards = [
    {
      title: 'Status Akses',
      value: 'Terverifikasi',
      description: 'Login OTP berhasil',
      icon: ShieldCheck,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      accent: 'bg-emerald-500',
    },
    {
      title: 'Portal Keanggotaan',
      value: 'SPKA Digital',
      description: 'DPD 9 Jember',
      icon: CreditCard,
      color: 'text-[#008FC5]',
      bg: 'bg-sky-50',
      accent: 'bg-[#008FC5]',
    },
    {
      title: 'Keamanan Akun',
      value: 'Terlindungi',
      description: 'Autentikasi email OTP',
      icon: LockKeyhole,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      accent: 'bg-indigo-500',
    },
  ];

  return (
    <Shell>
      <div className="space-y-7 pb-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2948] via-[#10466D] to-[#008FC5] p-7 text-white shadow-xl md:p-9">
          <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-white/5" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-sky-100">
                <span className="h-2 w-2 rounded-full bg-sky-300" />
                MEMBER DASHBOARD
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Dashboard Anggota
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
                Selamat datang di Sistem Informasi Keanggotaan
                Serikat Pekerja Kereta Api Daerah Operasi 9 Jember.
              </p>

              <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-medium text-white">
                <Mail size={15} className="shrink-0 text-sky-200" />
                <span className="break-all">{email}</span>
              </div>
            </div>

            <div className="hidden h-28 w-28 items-center justify-center rounded-3xl border border-white/20 bg-white/10 text-5xl font-black text-white shadow-lg sm:flex">
              {initial}
            </div>
          </div>
        </section>

        {/* SECTION TITLE */}
        <section>
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#008FC5]">
              Account Overview
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#0B2948]">
              Ringkasan Akun
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.title}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {card.title}
                      </p>
                      <h3 className="mt-3 text-xl font-extrabold text-[#0B2948]">
                        {card.value}
                      </h3>
                      <p className="mt-2 text-xs text-slate-400">
                        {card.description}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${card.bg} ${card.color}`}>
                      <Icon size={24} />
                    </div>
                  </div>

                  <div className="mt-5 h-1 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full w-2/3 rounded-full ${card.accent}`} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ACCOUNT INFORMATION */}
        <section className="grid gap-5 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-6 xl:col-span-2">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <UserRound size={22} />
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

            <div className="grid gap-6 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Email Terdaftar
                </p>
                <p className="mt-2 break-all text-sm font-bold text-[#0B2948]">
                  {email}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Metode Login
                </p>
                <p className="mt-2 text-sm font-bold text-[#0B2948]">
                  Email One-Time Password
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Status Sesi
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm font-bold text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Sedang Aktif
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Organisasi
                </p>
                <p className="mt-2 text-sm font-bold text-[#0B2948]">
                  SPKA DPD 9 Jember
                </p>
              </div>
            </div>
          </div>

          {/* SECURITY CARD */}
          <div className="relative overflow-hidden rounded-2xl bg-[#0B2948] p-6 text-white shadow-lg">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[25px] border-white/5" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                <ShieldCheck size={25} />
              </div>

              <h2 className="mt-5 text-lg font-extrabold">
                Keamanan Akun
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-300">
                Akses portal menggunakan sistem verifikasi OTP
                melalui email untuk membantu menjaga keamanan akun.
              </p>

              <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs font-semibold text-sky-200">
                <Clock3 size={15} />
                Autentikasi berhasil
              </div>
            </div>
          </div>
        </section>

        {/* QUICK INFORMATION */}
        <section>
          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#008FC5]">
              Member Services
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#0B2948]">
              Layanan Portal Anggota
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <a
              href="/kartu"
              className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                  <CreditCard size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0B2948]">
                    Kartu Anggota
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Lihat layanan kartu keanggotaan
                  </p>
                </div>
              </div>
              <ArrowUpRight size={19} className="text-slate-400 transition group-hover:text-[#008FC5]" />
            </a>

            <a
              href="/"
              className="group flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <Building2 size={23} />
                </div>
                <div>
                  <h3 className="font-bold text-[#0B2948]">
                    Website Organisasi
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Informasi resmi SPKA DPD 9 Jember
                  </p>
                </div>
              </div>
              <ArrowUpRight size={19} className="text-slate-400 transition group-hover:text-[#008FC5]" />
            </a>
          </div>
        </section>

        <footer className="border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} SPKA Digital — DPD 9 Jember
          <p className="mt-1">
            Sistem Informasi Keanggotaan Digital
          </p>
        </footer>
      </div>
    </Shell>
  );
}
