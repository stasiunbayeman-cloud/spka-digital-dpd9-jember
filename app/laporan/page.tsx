
import { Shell } from '@/components/shell';
import { createClient } from '@/lib/supabase/server';
import {
  ChartNoAxesCombined,
  Users,
  UserCheck,
  MapPin,
  ShieldCheck,
  Building2,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function Reports() {
  const s = await createClient();

  const { data, error } = await s
    .from('members')
    .select('status,region,work_unit');

  const members = data || [];

  const total = members.length;
  const active = members.filter((x) => x.status === 'aktif').length;
  const inactive = members.filter((x) => x.status !== 'aktif').length;

  const byRegion = Object.entries(
    members.reduce((a: Record<string, number>, x) => {
      const k = x.region?.trim() || 'Belum diisi';
      a[k] = (a[k] || 0) + 1;
      return a;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  const byWorkUnit = Object.entries(
    members.reduce((a: Record<string, number>, x) => {
      const k = x.work_unit?.trim() || 'Belum diisi';
      a[k] = (a[k] || 0) + 1;
      return a;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  const maxRegion = Math.max(
    ...byRegion.map(([, count]) => count),
    1
  );

  const maxWorkUnit = Math.max(
    ...byWorkUnit.map(([, count]) => count),
    1
  );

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
                  Laporan Keanggotaan
                </h1>

                <p className="mt-2 max-w-xl text-xs leading-relaxed text-sky-100 sm:text-sm">
                  Ringkasan dan rekapitulasi data anggota berdasarkan status,
                  wilayah, dan unit kerja yang tersimpan di database.
                </p>
              </div>

              <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex">
                <ChartNoAxesCombined size={32} />
              </div>
            </div>
          </div>
        </section>

        {/* ERROR */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Gagal mengambil data laporan: {error.message}
          </div>
        )}

        {/* STATISTIK */}
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Total Anggota
              </p>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <Users size={21} />
              </div>
            </div>

            <p className="mt-4 text-3xl font-extrabold text-[#0B2948]">
              {total}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Seluruh data anggota
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Anggota Aktif
              </p>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <UserCheck size={21} />
              </div>
            </div>

            <p className="mt-4 text-3xl font-extrabold text-green-600">
              {active}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Status keanggotaan aktif
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                Anggota Nonaktif
              </p>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <Users size={21} />
              </div>
            </div>

            <p className="mt-4 text-3xl font-extrabold text-orange-500">
              {inactive}
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Status selain aktif
            </p>
          </div>
        </div>

        {/* REKAP WILAYAH */}
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <MapPin size={22} />
            </div>

            <div>
              <h2 className="font-bold text-[#0B2948]">
                Rekap Anggota per Wilayah
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Distribusi jumlah anggota berdasarkan wilayah.
              </p>
            </div>
          </div>

          {byRegion.length ? (
            <div className="space-y-5">
              {byRegion.map(([name, count]) => (
                <div key={name} className="min-w-0">
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                    <span className="min-w-0 break-words font-medium text-slate-700">
                      {name}
                    </span>

                    <span className="shrink-0 font-bold text-[#0B2948]">
                      {count} anggota
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(count / maxRegion) * 100}%`,
                        background:
                          'linear-gradient(90deg, #008FC5, #0B2948)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-slate-400">
              Belum ada data wilayah.
            </p>
          )}
        </section>

        {/* REKAP UNIT KERJA */}
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-[#b58a36]">
              <Building2 size={22} />
            </div>

            <div>
              <h2 className="font-bold text-[#0B2948]">
                Rekap Anggota per Unit Kerja
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Distribusi jumlah anggota berdasarkan unit kerja.
              </p>
            </div>
          </div>

          {byWorkUnit.length ? (
            <div className="space-y-5">
              {byWorkUnit.map(([name, count]) => (
                <div key={name} className="min-w-0">
                  <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                    <span className="min-w-0 break-words font-medium text-slate-700">
                      {name}
                    </span>

                    <span className="shrink-0 font-bold text-[#0B2948]">
                      {count} anggota
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(count / maxWorkUnit) * 100}%`,
                        background:
                          'linear-gradient(90deg, #F58634, #b58a36)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-sm text-slate-400">
              Belum ada data unit kerja.
            </p>
          )}
        </section>

        {/* INFORMASI */}
        <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-sky-700 shadow-sm">
              <ChartNoAxesCombined size={20} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Informasi Laporan
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Laporan ini menampilkan ringkasan berdasarkan data anggota
                yang tersimpan di database. Perubahan data keanggotaan akan
                tercermin ketika halaman laporan dimuat kembali.
              </p>
            </div>
          </div>
        </div>

      </div>
    </Shell>
  );
}
