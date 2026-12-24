
import { Shell } from '@/components/shell';
import {
  FolderCheck,
  ShieldCheck,
  FileText,
  ArrowRight,
  LockKeyhole,
} from 'lucide-react';

const modules = [
  {
    icon: FolderCheck,
    title: 'Dokumen Anggota',
    description: 'Ruang penyimpanan dan pengelolaan dokumen setiap anggota.',
    number: '01',
  },
  {
    icon: ShieldCheck,
    title: 'Verifikasi Data',
    description: 'Pemeriksaan kelengkapan dan keabsahan data keanggotaan.',
    number: '02',
  },
  {
    icon: FileText,
    title: 'Arsip Administrasi',
    description: 'Pengelolaan riwayat perubahan dan dokumen organisasi.',
    number: '03',
  },
];

export default function Admin() {
  return (
    <Shell>
      <div className="min-w-0 space-y-6">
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

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
              Administrasi Keanggotaan
            </h1>

            <p className="mt-2 max-w-xl text-xs leading-relaxed text-sky-100 sm:text-sm">
              Pusat pengelolaan dokumen, verifikasi data, dan kelengkapan
              administrasi anggota SPKA DPD 9 Jember.
            </p>
          </div>
        </section>

        {/* INFORMASI MODUL */}
        <div>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Modul Administrasi
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Pilihan layanan pengelolaan administrasi keanggotaan.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {modules.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group relative min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-[#b58a36]">
                      <Icon size={25} />
                    </div>

                    <span className="text-sm font-bold tracking-widest text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-800">
                      <LockKeyhole size={12} />
                      Tahap berikutnya
                    </span>

                    <ArrowRight
                      size={17}
                      className="text-slate-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-sky-600"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* INFORMASI */}
        <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm">
              <ShieldCheck size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Pengembangan Modul Administrasi
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Modul ini disiapkan sebagai pusat administrasi keanggotaan.
                Fitur penyimpanan dokumen, verifikasi data, dan arsip akan
                dikembangkan pada tahap selanjutnya.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
