
import { Shell } from '@/components/shell';
import {
  LockKeyhole,
  Database,
  ShieldCheck,
  Server,
  KeyRound,
  Info,
  CheckCircle2,
} from 'lucide-react';

const settings = [
  {
    icon: LockKeyhole,
    title: 'Akses Pengurus',
    description:
      'Akun admin dikelola melalui Supabase Authentication. Jangan membagikan akun bersama.',
    status: 'Pengelolaan melalui Supabase',
    color: 'amber',
  },
  {
    icon: Database,
    title: 'Database',
    description:
      'Penyimpanan menggunakan PostgreSQL Supabase dengan Row Level Security.',
    status: 'PostgreSQL Supabase',
    color: 'sky',
  },
  {
    icon: ShieldCheck,
    title: 'Keamanan Data',
    description:
      'Row Level Security digunakan untuk membantu membatasi akses data berdasarkan kebijakan yang telah ditentukan.',
    status: 'Menggunakan RLS',
    color: 'green',
  },
  {
    icon: Server,
    title: 'Infrastruktur Aplikasi',
    description:
      'Aplikasi SPKA Digital dibangun menggunakan Next.js dan dideploy melalui Vercel.',
    status: 'Next.js · Vercel',
    color: 'blue',
  },
];

export default function SettingsPage() {
  return (
    <Shell mode="admin">
      <div className="mx-auto min-w-0 max-w-7xl space-y-6">

        {/* HEADER */}
        <section
          className="relative isolate overflow-hidden rounded-2xl p-5 text-white shadow-[0_18px_50px_rgba(11,41,72,0.18)] sm:rounded-3xl sm:p-8"
          style={{
            background:
              'linear-gradient(135deg, #0B2948 0%, #10466D 52%, #008FC5 100%)',
          }}
        >
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-24 right-24 h-64 w-64 rounded-full border-[30px] border-white/5" />

          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-sky-100 sm:text-xs">
              <ShieldCheck size={15} />
              SPKA DIGITAL · DPD 9 JEMBER
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Pengaturan Sistem
                </h1>

                <p className="mt-2 max-w-xl text-xs leading-relaxed text-sky-100 sm:text-sm">
                  Informasi konfigurasi aplikasi, pengelolaan akses pengurus,
                  dan keamanan sistem SPKA Digital.
                </p>
              </div>

              <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex">
                <LockKeyhole size={32} />
              </div>
            </div>
          </div>
        </section>

        {/* INFORMASI PENGATURAN */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-[#0B2948]">
              Konfigurasi Aplikasi
            </h2>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">
              Informasi komponen utama yang digunakan dalam sistem.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
            {settings.map((item, index) => {
              const Icon = item.icon;

              const iconColor =
                item.color === 'amber'
                  ? 'bg-amber-50 text-[#b58a36]'
                  : item.color === 'sky'
                    ? 'bg-sky-50 text-sky-600'
                    : item.color === 'green'
                      ? 'bg-green-50 text-green-600'
                      : 'bg-blue-50 text-blue-600';

              return (
                <article
                  key={index}
                  className="group min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconColor}`}
                    >
                      <Icon size={24} />
                    </div>

                    <span className="text-xs font-bold text-slate-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-[#0B2948]">
                    {item.title}
                  </h3>

                  <p className="mt-2 min-h-[60px] text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-green-600"
                    />
                    <span className="text-xs font-semibold text-slate-600">
                      {item.status}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* INFORMASI KEAMANAN */}
        <section className="overflow-hidden rounded-2xl border border-amber-100 bg-amber-50/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#b58a36] shadow-sm">
              <KeyRound size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Panduan Keamanan Akun
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Gunakan akun pribadi untuk mengakses aplikasi. Jangan
                membagikan kata sandi, kode autentikasi, atau kredensial
                Supabase kepada pihak lain.
              </p>
            </div>
          </div>
        </section>

        {/* CATATAN */}
        <section className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm">
              <Info size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Informasi Pengaturan
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Halaman ini berfungsi sebagai pusat informasi konfigurasi
                sistem. Perubahan akun, autentikasi, database, dan kebijakan
                keamanan tetap dilakukan melalui layanan pengelola terkait.
              </p>
            </div>
          </div>
        </section>

      </div>
    </Shell>
  );
}
