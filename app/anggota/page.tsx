
import { Shell } from '@/components/shell';
import Link from 'next/link';
import {
  Plus,
  Search,
  Users,
  UserCheck,
  UserRoundPlus,
  MapPin,
  ArrowLeft,
  ArrowUpRight,
  Network,
  ChartNoAxesCombined,
  Building2,
  Filter,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

const ADMIN_UID = '5b025cce-63ea-4da8-b60b-62bbee7f7766';

const DPC_LIST = [
  { nama: 'Jember', zona: 'Zona Tengah', warna: '#008FC5' },
  { nama: 'Ketapang', zona: 'Zona Timur', warna: '#0B2948' },
  { nama: 'Kantor Daop', zona: 'Zona Tengah', warna: '#2875A5' },
  { nama: 'Probolinggo', zona: 'Zona Barat', warna: '#008FC5' },
  { nama: 'Kalisat', zona: 'Zona Timur', warna: '#2875A5' },
  { nama: 'Kalibaru', zona: 'Zona Timur', warna: '#0B2948' },
  { nama: 'Pasuruan', zona: 'Zona Barat', warna: '#008FC5' },
  { nama: 'Tanggul', zona: 'Zona Barat', warna: '#64748b' },
];

export default async function Members({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; dpc?: string }>;
}) {
  const { q = '', dpc = '' } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login/admin');
  if (user.id !== ADMIN_UID) redirect('/anggota/dashboard');

  const safeQ = q.replace(/[(),]/g, ' ').trim();

  let query = supabase
    .from('members')
    .select(
      'id, nomor_anggota, nama, email, no_hp, jabatan, unit_kerja, wilayah, dpc, status, created_at'
    )
    .order('created_at', { ascending: false })
    .limit(200);

  if (safeQ) {
    query = query.or(
      `nama.ilike.%${safeQ}%,nomor_anggota.ilike.%${safeQ}%`
    );
  }

  if (DPC_LIST.some((item) => item.nama === dpc)) {
    query = query.ilike('dpc', dpc);
  }

const [
  { data, error },
  { count: total },
  { count: aktif },
  { count: calon },
  { count: nonaktif },
  dpcCounts,
] = await Promise.all([
    query,
    supabase.from('members').select('*', { count: 'exact', head: true }),
    supabase.from('members').select('*', { count: 'exact', head: true }).eq('status', 'aktif'),
    supabase.from('members').select('*', { count: 'exact', head: true }).eq('status', 'calon'),
    supabase.from('members').select('*', { count: 'exact', head: true }).eq('status', 'nonaktif'),
    Promise.all(
      DPC_LIST.map(async (item) => {
        const { count } = await supabase
          .from('members')
          .select('*', { count: 'exact', head: true })
          .ilike('dpc', item.nama);

        return { nama: item.nama, count: count ?? 0 };
      })
    ),
  ]);

  const members = data || [];
  const totalAnggota = total ?? 0;
  const aktifCount = aktif ?? 0;
  const calonCount = calon ?? 0;
  const nonaktifCount = nonaktif ?? 0;

  const getCount = (nama: string) =>
    dpcCounts.find((item) => item.nama === nama)?.count ?? 0;

  const percent = (value: number) =>
    totalAnggota > 0 ? (value / totalAnggota) * 100 : 0;

  const stats = [
    {
      label: 'Total Anggota',
      value: totalAnggota,
      description: 'Seluruh anggota terdaftar',
      icon: Users,
      color: 'text-[#008FC5]',
      bg: 'bg-sky-50',
    },
    {
      label: 'Anggota Aktif',
      value: aktifCount,
      description: 'Keanggotaan aktif',
      icon: UserCheck,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'Calon Anggota',
      value: calonCount,
      description: 'Dalam proses keanggotaan',
      icon: UserRoundPlus,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
    {
      label: 'Wilayah DPC',
      value: DPC_LIST.length,
      description: 'Wilayah organisasi',
      icon: Network,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
  ];

  return (
    <Shell>
      <div className="space-y-7 pb-8">

        {/* HERO */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2948] via-[#10466D] to-[#008FC5] p-6 text-white shadow-xl md:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-white/5 blur-2xl" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-sky-100">
                <span className="h-2 w-2 rounded-full bg-sky-300" />
                MEMBER MANAGEMENT SYSTEM
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">
                Data Anggota
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 md:text-base">
                Pusat database dan pengelolaan keanggotaan Serikat Pekerja
                Kereta Api Daerah Operasi 9 Jember.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold">
                  Administrator
                </span>
                <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold">
                  SPKA DIGITAL · DPD 9 JEMBER
                </span>
              </div>
            </div>

            <Link
              href="/anggota/baru"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#0B2948] shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-50"
            >
              <Plus size={18} />
              Tambah Anggota
            </Link>
          </div>
        </section>

        {/* STATISTICS */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#008FC5]">
                Membership Overview
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#0B2948]">
                Ringkasan Keanggotaan
              </h2>
            </div>
            <span className="hidden rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-[#008FC5] sm:block">
              Data Keanggotaan
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        {stat.label}
                      </p>
                      <h3 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B2948]">
                        {stat.value.toLocaleString('id-ID')}
                      </h3>
                      <p className="mt-2 text-xs text-slate-400">
                        {stat.description}
                      </p>
                    </div>

                    <div className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                      <Icon size={23} />
                    </div>
                  </div>
                  <div className="mt-5 h-1 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#0B2948] to-[#008FC5]" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* DPC NETWORK */}
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#008FC5]">
                Network Membership
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#0B2948]">
                Sebaran Anggota per DPC
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Pilih wilayah untuk melihat daftar nama anggotanya.
              </p>
            </div>

            <Link
              href="/anggota"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#008FC5] hover:text-[#0B2948]"
            >
              Lihat semua anggota
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {DPC_LIST.map((item, index) => {
              const count = getCount(item.nama);
              const percentage = percent(count);

              return (
                <Link
                  key={item.nama}
                  href={`/anggota?dpc=${encodeURIComponent(item.nama)}`}
                  className={`group relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                    dpc === item.nama
                      ? 'border-[#008FC5] ring-2 ring-[#008FC5]/20'
                      : 'border-slate-200/80'
                  }`}
                >
                  <div
                    className="absolute left-0 top-0 h-1 w-full"
                    style={{ backgroundColor: item.warna }}
                  />

                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                      {item.zona}
                    </span>
                    <div className="rounded-lg bg-sky-50 p-2 text-[#008FC5] transition group-hover:bg-[#008FC5] group-hover:text-white">
                      <Building2 size={17} />
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-[#0B2948]">
                    DPC {item.nama}
                  </h3>

                  <div className="mt-2 flex items-end justify-between">
                    <div>
                      <p className="text-3xl font-extrabold tracking-tight text-[#008FC5]">
                        {count.toLocaleString('id-ID')}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">Anggota</p>
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>

                  <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: item.warna,
                      }}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs font-bold text-[#008FC5]">
                      {item.nama === 'Tanggul' && count === 0
                        ? 'Data menyusul'
                        : 'Buka wilayah'}
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#008FC5]"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* COMPOSITION */}
        <section className="grid gap-5 xl:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <ChartNoAxesCombined size={21} />
              </div>
              <div>
                <h3 className="font-extrabold text-[#0B2948]">
                  Komposisi Keanggotaan
                </h3>
                <p className="text-xs text-slate-400">
                  Persentase berdasarkan status anggota
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
              <div
                className="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
                style={{
                  background:
                    totalAnggota > 0
                      ? `conic-gradient(#008FC5 0% ${percent(aktifCount)}%, #E9A23B ${percent(aktifCount)}% ${percent(aktifCount) + percent(calonCount)}%, #CBD5E1 ${percent(aktifCount) + percent(calonCount)}% 100%)`
                      : '#E2E8F0',
                }}
              >
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                  <span className="text-3xl font-extrabold text-[#0B2948]">
                    {totalAnggota.toLocaleString('id-ID')}
                  </span>
                  <span className="text-xs text-slate-400">Total Anggota</span>
                </div>
              </div>

              <div className="w-full space-y-4">
                {[
                  {
                    label: 'Aktif',
                    value: aktifCount,
                    color: '#008FC5',
                  },
                  {
                    label: 'Calon',
                    value: calonCount,
                    color: '#E9A23B',
                  },
                  {
                    label: 'Nonaktif',
                    value: nonaktifCount,
                    color: '#CBD5E1',
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="flex items-center gap-2 font-semibold text-slate-600">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        {item.label}
                      </span>
                      <span className="font-bold text-[#0B2948]">
                        {item.value.toLocaleString('id-ID')} · {percent(item.value).toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${percent(item.value)}%`,
                          backgroundColor: item.color,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm md:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Network size={21} />
              </div>
              <div>
                <h3 className="font-extrabold text-[#0B2948]">
                  Persentase per DPC
                </h3>
                <p className="text-xs text-slate-400">
                  Kontribusi setiap DPC terhadap total anggota
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {DPC_LIST.map((item) => {
                const count = getCount(item.nama);
                const percentage = percent(count);

                return (
                  <div key={item.nama}>
                    <div className="mb-1.5 flex justify-between gap-3 text-sm">
                      <span className="font-semibold text-slate-600">
                        {item.nama}
                      </span>
                      <span className="font-bold text-[#0B2948]">
                        {count.toLocaleString('id-ID')} · {percentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: item.warna,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* MEMBER TABLE */}
        <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 md:p-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#008FC5]">
                Member Directory
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-[#0B2948]">
                {dpc ? `Anggota DPC ${dpc}` : 'Database Anggota'}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Menampilkan {members.length} data anggota terbaru
              </p>
            </div>

            <Link
              href="/anggota/baru"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B2948] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#008FC5]"
            >
              <Plus size={15} />
              Tambah Anggota
            </Link>
          </div>

          <div className="border-b border-slate-100 bg-slate-50/70 p-4">
            <form action="/anggota" method="GET" className="flex flex-col gap-3 sm:flex-row">
              {dpc && <input type="hidden" name="dpc" value={dpc} />}

              <div className="relative flex-1">
                <Search
                  className="absolute left-3 top-3 text-slate-400"
                  size={17}
                />
                <input
                  name="q"
                  defaultValue={q}
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#008FC5] focus:ring-2 focus:ring-sky-100"
                  placeholder="Cari nama atau NIPP anggota..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008FC5] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0B2948]"
              >
                <Search size={16} />
                Cari Anggota
              </button>

              <Link
                href={dpc ? `/anggota?dpc=${encodeURIComponent(dpc)}` : '/anggota'}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-100"
              >
                <Filter size={16} />
                Filter
              </Link>
            </form>
          </div>

         {error ? (
  <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-5">
    <div className="font-bold text-red-700">
      Gagal Mengambil Data Anggota
    </div>

    <p className="mt-2 text-sm text-red-600">
      Pesan Supabase:
    </p>

    <pre className="mt-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-white p-3 text-xs text-red-700">
      {JSON.stringify(error, null, 2)}
    </pre>
  </div>
) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4">No.</th>
                    <th className="px-5 py-4">Identitas Anggota</th>
                    <th className="px-5 py-4">NIPP / Nomor</th>
                    <th className="px-5 py-4">DPC</th>
                    <th className="px-5 py-4">Unit Kerja</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {members.length > 0 ? (
                    members.map((member, index) => (
                      <tr
                        key={member.id}
                        className="transition hover:bg-sky-50/50"
                      >
                        <td className="px-5 py-4 text-slate-400">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B2948] to-[#008FC5] text-sm font-bold text-white">
                              {(member.nama || 'A').charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-bold text-[#0B2948]">
                                {member.nama}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                {member.jabatan || 'Jabatan belum diisi'}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 font-semibold text-slate-600">
                          {member.nomor_anggota || '—'}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {member.dpc || '—'}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {member.unit_kerja || '—'}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-bold ${
                              member.status === 'aktif'
                                ? 'bg-emerald-50 text-emerald-700'
                                : member.status === 'calon'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            {member.status || 'Belum diisi'}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-5 py-16 text-center">
                        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
                          <Users size={27} />
                        </div>
                        <p className="font-bold text-slate-600">
                          Data anggota tidak ditemukan
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Silakan ubah kata kunci atau pilih DPC lainnya.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
            <span>SPKA DIGITAL · DPD 9 JEMBER</span>
            <span>Maksimal 200 data terbaru</span>
          </div>
        </section>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#008FC5] transition hover:text-[#0B2948]"
        >
          <ArrowLeft size={16} />
          Kembali ke Dashboard Admin
        </Link>
      </div>
    </Shell>
  );
}
