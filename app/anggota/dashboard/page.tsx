
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Shell } from '@/components/shell';
import {
  Users,
  UserCheck,
  UserRoundPlus,
  ArrowLeftRight,
  MapPin,
  Building2,
  Clock3,
  ArrowUpRight,
  ChartNoAxesCombined,
  Network,
  CreditCard,
  Mail,
} from 'lucide-react';

const DPCS = [
  { name: 'Jember', zone: 'ZONA TENGAH', icon: MapPin },
  { name: 'Ketapang', zone: 'ZONA TIMUR', icon: MapPin },
  { name: 'Kantor Daop', zone: 'ZONA TENGAH', icon: Building2 },
  { name: 'Probolinggo', zone: 'ZONA BARAT', icon: Building2 },
  { name: 'Kalisat', zone: 'ZONA TIMUR', icon: MapPin },
  { name: 'Kalibaru', zone: 'ZONA TIMUR', icon: MapPin },
  { name: 'Pasuruan', zone: 'ZONA BARAT', icon: MapPin },
  { name: 'Tanggul', zone: 'ZONA BARAT', icon: Clock3 },
];

function normalize(value: string | null | undefined) {
  return (value || '').trim().toLowerCase();
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color,
  background,
}: {
  title: string;
  value: number;
  description: string;
  icon: React.ElementType;
  color: string;
  background: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_8px_24px_rgba(11,41,72,0.06)] transition hover:-translate-y-1 hover:shadow-md sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold leading-tight text-slate-500 sm:text-xs">
            {title}
          </p>
          <p className="mt-2 text-[22px] font-extrabold tracking-tight text-[#0B2948] sm:mt-3 sm:text-3xl">
            {value.toLocaleString('id-ID')}
          </p>
          <p className="mt-1.5 text-[10px] leading-snug text-slate-400 sm:mt-2 sm:text-[11px]">
            {description}
          </p>
        </div>
        <div className={`rounded-xl p-2.5 ${background} ${color} sm:rounded-2xl sm:p-3`}>
          <Icon size={20} className="sm:h-[23px] sm:w-[23px]" />
        </div>
      </div>
    </div>
  );
}
export default async function AnggotaDashboard({
  searchParams,
}: {
  searchParams: Promise<{
  dpc?: string;
  q?: string;
  semua?: string;
  page?: string;
}>;
}) {
  const params = await searchParams;
 const selectedDpc = params.dpc || '';
const searchQuery = params.q || '';
const showAllMembers = params.semua === '1';
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  // PENGATURAN PAGINATION
  const pageSize = 25;
  const currentPage = Math.max(
    1,
    Number.parseInt(params.page || '1', 10) || 1
  );

  const searchTerm = searchQuery.trim().replace(/[(),]/g, ' ');

  let membersPageQuery = supabase
    .from('members')
    .select('nama, nomor_anggota, dpc, status, created_at', {
      count: 'exact',
    })
    .order('created_at', { ascending: false })
    .range(
      (currentPage - 1) * pageSize,
      currentPage * pageSize - 1
    );

  if (selectedDpc) {
    membersPageQuery = membersPageQuery.ilike('dpc', selectedDpc);
  }

  if (searchTerm) {
    membersPageQuery = membersPageQuery.or(
      `nama.ilike.%${searchTerm}%,nomor_anggota.ilike.%${searchTerm}%`
    );
  }

  const [
    { data: membersData },
    { count: pendingTransfers, error: transferError },
    { data: paginatedMembersData, count: filteredCount },
  ] = await Promise.all([
    supabase
      .from('members')
      .select('nama, nomor_anggota, dpc, status, created_at')
      .order('created_at', { ascending: false }),

    supabase
      .from('transfers')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pending'),

    membersPageQuery,
  ]);
   const members = membersData || [];

  // DATA ANGGOTA SESUAI HALAMAN
  const filteredMembers = paginatedMembersData || [];
  const totalFilteredMembers = filteredCount ?? 0;
  const totalPages = Math.max(
    1,
    Math.ceil(totalFilteredMembers / pageSize)
  );

  const total = members.length;
  const active = members.filter(
    (member) => normalize(member.status) === 'aktif'
  ).length;
  const candidate = members.filter(
    (member) => normalize(member.status) === 'calon'
  ).length;
  const inactive = members.filter(
    (member) => normalize(member.status) === 'nonaktif'
  ).length;

  const dpcStats = DPCS.map((dpc) => {
    const count = members.filter(
      (member) => normalize(member.dpc) === normalize(dpc.name)
    ).length;

    return {
      ...dpc,
      count,
      percentage: total > 0 ? (count / total) * 100 : 0,
    };
  });

  const latestMembers = members.slice(0, 5);

  const activePercent = total > 0 ? (active / total) * 100 : 0;
  const candidatePercent = total > 0 ? (candidate / total) * 100 : 0;
  const inactivePercent = total > 0 ? (inactive / total) * 100 : 0;

  const donutBackground =
    total > 0
      ? `conic-gradient(#0097CC 0% ${activePercent}%, #FF9800 ${activePercent}% ${activePercent + candidatePercent}%, #94A3B8 ${activePercent + candidatePercent}% 100%)`
      : '#E2E8F0';

    const email = user.email || 'Anggota SPKA';  
  const buildPageHref = (targetPage: number) => {
    const query = new URLSearchParams();

    if (selectedDpc) query.set('dpc', selectedDpc);
    if (searchQuery) query.set('q', searchQuery);
    if (showAllMembers) query.set('semua', '1');

    query.set('page', String(targetPage));

    return `/anggota/dashboard?${query.toString()}#daftar-anggota`;
  };

  return (
    <Shell mode="member">
      <div className="space-y-5 pb-6 sm:space-y-7 sm:pb-8">

        {/* HEADER */}
        <section className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#008FC5] sm:text-[10px] sm:tracking-[0.2em]">
              <Network size={15} />
              Member Overview
            </div>
            <h1 className="text-[22px] font-extrabold tracking-tight text-[#0B2948] sm:text-2xl">
              Dashboard Anggota
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
              Informasi keanggotaan SPKA Daerah Operasi 9 Jember.
            </p>
          </div>

          <div className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3 shadow-sm sm:w-auto sm:px-4">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-sky-50 text-[#008FC5]">
              <Mail size={17} />
            </div>
            <div className="min-w-0 flex-1 sm:max-w-[210px]">
              <p className="text-[10px] font-semibold uppercase text-slate-400">
                Akun Anggota
              </p>
              <p className="truncate break-all text-[11px] font-bold text-[#0B2948] sm:text-xs">
                {email}
              </p>
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <StatCard
            title="Total Anggota"
            value={total}
            description="Seluruh anggota terdaftar"
            icon={Users}
            color="text-[#008FC5]"
            background="bg-sky-50"
          />
          <StatCard
            title="Anggota Aktif"
            value={active}
            description="Keanggotaan aktif"
            icon={UserCheck}
            color="text-emerald-600"
            background="bg-emerald-50"
          />
          <StatCard
            title="Calon Anggota"
            value={candidate}
            description="Dalam proses keanggotaan"
            icon={UserRoundPlus}
            color="text-orange-500"
            background="bg-orange-50"
          />
          <StatCard
            title="Mutasi Tertunda"
            value={pendingTransfers ?? 0}
            description={
              transferError
                ? 'Data mutasi belum dapat diakses'
                : 'Menunggu proses persetujuan'
            }
            icon={ArrowLeftRight}
            color="text-indigo-600"
            background="bg-indigo-50"
          />
        </section>
      
{/* PENCARIAN ANGGOTA */}
<section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
  <div className="mb-3">
    <h2 className="font-extrabold text-[#0B2948]">
      {selectedDpc
        ? `Cari Anggota DPC ${selectedDpc}`
        : 'Cari Anggota SPKA'}
    </h2>

    <p className="mt-1 text-xs text-slate-500">
      Cari berdasarkan nama atau nomor anggota.
      {selectedDpc
        ? ` Pencarian dibatasi untuk DPC ${selectedDpc}.`
        : ' Pencarian mencakup seluruh wilayah DPC.'}
    </p>
  </div>

  <form
    action="/anggota/dashboard#daftar-anggota"
    method="GET"
    className="flex flex-col gap-2 sm:flex-row"
  >
    {selectedDpc && (
      <input
        type="hidden"
        name="dpc"
        value={selectedDpc}
      />
    )}

    {showAllMembers && (
      <input
        type="hidden"
        name="semua"
        value="1"
      />
    )}

    <input
      type="search"
      name="q"
      defaultValue={searchQuery}
      placeholder="Masukkan nama atau nomor anggota..."
      className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#008FC5] focus:bg-white focus:ring-2 focus:ring-sky-100"
    />

    <div className="flex gap-2">
      <button
        type="submit"
        className="flex-1 rounded-xl bg-[#008FC5] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0076A5] sm:flex-none"
      >
        Cari Anggota
      </button>

      {searchQuery && (
        <Link
          href={
            selectedDpc
              ? `/anggota/dashboard?dpc=${encodeURIComponent(selectedDpc)}`
              : showAllMembers
                ? '/anggota/dashboard?semua=1'
                : '/anggota/dashboard'
          }
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50"
        >
          Reset
        </Link>
      )}
    </div>
  </form>
</section>

              {/* DPC NETWORK */}
        <section>
          <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#008FC5]">
                <Network size={15} />
                Network Membership
              </div>

              <h2 className="text-lg font-extrabold text-[#0B2948] sm:text-xl">
                Sebaran Anggota per DPC
              </h2>

              <p className="mt-1 text-[11px] leading-relaxed text-slate-500 sm:text-xs">
                Pilih wilayah untuk melihat daftar anggota.
              </p>
            </div>

            <Link
              href="/anggota/dashboard"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#008FC5] hover:underline"
            >
              Lihat Semua DPC <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            {dpcStats.map((dpc) => {
              const Icon = dpc.icon;

              return (
                <Link
                  key={dpc.name}
                  href={`/anggota/dashboard?dpc=${encodeURIComponent(dpc.name)}#daftar-anggota`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_8px_24px_rgba(11,41,72,0.06)] transition hover:-translate-y-1 hover:shadow-lg sm:p-5"
                >
                  <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full bg-sky-50 transition group-hover:bg-sky-100" />

                  <div className="relative">
                    <div className="mb-3 flex items-start justify-between gap-2 sm:mb-5">
                      <div className="rounded-xl bg-sky-100 p-2.5 text-[#008FC5] sm:p-3">
                        <Icon size={21} />
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="text-slate-300 transition group-hover:text-[#008FC5]"
                      />
                    </div>

                    <p className="text-[10px] font-bold tracking-wider text-slate-400">
                      {dpc.zone}
                    </p>

                    <h3 className="mt-1 text-sm font-extrabold leading-snug text-[#0B2948] sm:text-lg">
                      DPC {dpc.name}
                    </h3>

                    <div className="mt-3 flex items-end justify-between">
                      <span className="text-2xl font-extrabold text-[#008FC5] sm:text-3xl">
                        {dpc.count}
                      </span>

                      <span className="pb-1 text-[9px] text-slate-400 sm:text-[10px]">
                        Anggota
                      </span>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100 sm:mt-4">
                      <div
                        className="h-full rounded-full bg-[#008FC5]"
                        style={{ width: `${dpc.percentage}%` }}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-1 text-[9px] sm:text-[10px]">
                      <span className="text-slate-400">
                        {dpc.percentage.toFixed(1)}% dari total
                      </span>

                      <span className="font-bold text-[#008FC5]">
                        Buka ›
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
{/* DAFTAR ANGGOTA PER DPC */}
{(selectedDpc || searchQuery || showAllMembers) && (
  <section
    id="daftar-anggota"
    className="scroll-mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
  >
    <div className="border-b border-slate-100 p-4 sm:p-5">
            <h2 className="font-extrabold text-[#0B2948]">
       {selectedDpc
  ? `Daftar Anggota DPC ${selectedDpc}`
  : searchQuery
    ? 'Hasil Pencarian Seluruh Anggota'
    : 'Seluruh Anggota SPKA'}
      </h2>
                     <p className="mt-1 text-[11px] text-slate-400">
              {selectedDpc
                ? `Menampilkan ${totalFilteredMembers} anggota dari DPC ${selectedDpc}.`
                : searchQuery
                  ? `Menampilkan ${totalFilteredMembers} hasil pencarian dari seluruh DPC.`
                  : `Menampilkan seluruh ${totalFilteredMembers} anggota SPKA.`}
            </p>

  <Link
  href="/anggota/dashboard?semua=1#daftar-anggota"
  className="flex items-center gap-1 text-xs font-bold text-[#008FC5] hover:underline"
>
  Lihat Semua <ArrowUpRight size={15} />
</Link>
    </div>

    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-left">
        <thead className="bg-slate-50">
          <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
            <th className="px-4 py-3">No.</th>
            <th className="px-4 py-3">Nama Anggota</th>
            <th className="px-4 py-3">Nomor Anggota</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {filteredMembers.length > 0 ? (
            filteredMembers.map((member, index) => (
              <tr
                key={`${member.nomor_anggota || member.nama}-${index}`}
                className="text-xs transition hover:bg-sky-50/50"
              >
                <td className="px-4 py-3 text-slate-400">
                                   {(currentPage - 1) * pageSize + index + 1}
                </td>
                <td className="px-4 py-3 font-bold text-[#0B2948]">
                  {member.nama}
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {member.nomor_anggota || '-'}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-sky-50 px-2.5 py-1 text-[10px] font-bold text-[#008FC5]">
                    {member.status || 'Belum ada status'}
                  </span>
                </td>
              </tr>
            ))
                     ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-xs text-slate-400"
                  >
                                       {searchQuery
                      ? `Tidak ditemukan anggota dengan kata kunci "${searchQuery}".`
                      : selectedDpc
                        ? `Belum ada anggota pada DPC ${selectedDpc}.`
                        : 'Belum ada data anggota.'}
                  </td>
                </tr>
              )}
        </tbody>
      </table>
     </div>

    {/* PAGINATION */}
    {totalFilteredMembers > 0 && (
      <div className="flex flex-col gap-3 border-t border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          Menampilkan{' '}
          {(currentPage - 1) * pageSize + 1}
          {'–'}
          {Math.min(
            currentPage * pageSize,
            totalFilteredMembers
          )}
          {' dari '}
          {totalFilteredMembers} anggota
        </p>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          {currentPage > 1 ? (
            <Link
              href={buildPageHref(currentPage - 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#008FC5] transition hover:bg-sky-50"
            >
              ← Sebelumnya
            </Link>
          ) : (
            <span className="rounded-lg border border-slate-100 px-3 py-2 text-xs text-slate-300">
              ← Sebelumnya
            </span>
          )}

          <span className="whitespace-nowrap text-xs font-bold text-[#0B2948]">
            Halaman {currentPage} dari {totalPages}
          </span>

          {currentPage < totalPages ? (
            <Link
              href={buildPageHref(currentPage + 1)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#008FC5] transition hover:bg-sky-50"
            >
              Berikutnya →
            </Link>
          ) : (
            <span className="rounded-lg border border-slate-100 px-3 py-2 text-xs text-slate-300">
              Berikutnya →
            </span>
          )}
        </div>
      </div>
    )}
  </section>
)}

        {/* CHARTS */}
        <section className="grid gap-5 xl:grid-cols-2">

          {/* MEMBERSHIP COMPOSITION */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_rgba(11,41,72,0.06)] sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <ChartNoAxesCombined size={21} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Komposisi Keanggotaan
                </h2>
                <p className="text-[11px] text-slate-400">
                  Persentase berdasarkan status anggota
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-center justify-around gap-5 sm:mt-7 sm:flex-row sm:gap-7">
              <div
                className="relative grid h-36 w-36 shrink-0 place-items-center rounded-full sm:h-44 sm:w-44"
                style={{ background: donutBackground }}
              >
                <div className="grid h-24 w-24 place-items-center rounded-full bg-white shadow-inner sm:h-28 sm:w-28">
                  <div className="text-center">
                    <p className="text-2xl font-extrabold text-[#0B2948]">
                      {total}
                    </p>
                    <p className="text-[9px] text-slate-400 sm:text-[10px]">
                      Total Anggota
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full min-w-0 flex-1 space-y-3 sm:min-w-[150px] sm:space-y-5">
                {[
                  {
                    name: 'Aktif',
                    value: active,
                    percent: activePercent,
                    color: 'bg-[#0097CC]',
                  },
                  {
                    name: 'Calon',
                    value: candidate,
                    percent: candidatePercent,
                    color: 'bg-orange-500',
                  },
                  {
                    name: 'Nonaktif',
                    value: inactive,
                    percent: inactivePercent,
                    color: 'bg-slate-400',
                  },
                ].map((item) => (
                  <div key={item.name}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                        <span className="text-xs text-slate-600">
                          {item.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-[#0B2948]">
                          {item.value}
                        </p>
                        <p className="text-[9px] text-slate-400 sm:text-[10px]">
                          {item.percent.toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* DPC PERCENTAGE */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_8px_24px_rgba(11,41,72,0.06)] sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <ChartNoAxesCombined size={21} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Persentase per DPC
                </h2>
                <p className="text-[11px] text-slate-400">
                  Kontribusi setiap DPC terhadap total anggota
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-4 sm:mt-7 sm:space-y-5">
              {dpcStats.map((dpc) => (
                <div key={dpc.name}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-600">
                      {dpc.name}
                    </span>
                    <span className="break-all text-[11px] font-bold text-[#0B2948] sm:text-xs">
                      {dpc.count} · {dpc.percentage.toFixed(1)}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#008FC5] transition-all"
                      style={{ width: `${dpc.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* LATEST MEMBERS */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:p-5">
            <div>
              <h2 className="font-extrabold text-[#0B2948]">
                Anggota Terbaru
              </h2>
              <p className="mt-1 text-[11px] text-slate-400">
                Lima anggota terakhir yang ditambahkan.
              </p>
            </div>
<Link
  href="/anggota/dashboard?semua=1#daftar-anggota"
  className="flex items-center gap-1 text-xs font-bold text-[#008FC5] hover:underline"
>
  Lihat Semua <ArrowUpRight size={15} />
</Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3.5 sm:px-5 sm:py-4">Nama Anggota</th>
                  <th className="px-4 py-3.5 sm:px-5 sm:py-4">NIPP</th>
                  <th className="px-4 py-3.5 sm:px-5 sm:py-4">DPC</th>
                  <th className="px-4 py-3.5 sm:px-5 sm:py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {latestMembers.length > 0 ? (
                  latestMembers.map((member, index) => (
                    <tr
                      key={`${member.nomor_anggota || member.nama}-${index}`}
                      className="text-xs transition hover:bg-sky-50/50"
                    >
                      <td className="px-4 py-3.5 font-bold text-[#0B2948] sm:px-5 sm:py-4">
                        {member.nama}
                      </td>
                      <td className="px-4 py-3.5 text-slate-500 sm:px-5 sm:py-4">
                        {member.nomor_anggota || '-'}
                      </td>
                      <td className="px-4 py-3.5 text-slate-500 sm:px-5 sm:py-4">
                        {member.dpc || '-'}
                      </td>
                      <td className="px-4 py-3.5 sm:px-5 sm:py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${
                            normalize(member.status) === 'aktif'
                              ? 'bg-emerald-50 text-emerald-600'
                              : normalize(member.status) === 'calon'
                                ? 'bg-orange-50 text-orange-600'
                                : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {member.status || 'Belum ada status'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-5 py-10 text-center text-xs text-slate-400"
                    >
                      Belum ada data anggota.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-200 pt-5 text-center text-[11px] text-slate-400">
          © {new Date().getFullYear()} SPKA Digital — DPD 9 Jember
          <p className="mt-1">
            Sistem Informasi Keanggotaan Digital
          </p>
        </footer>
      </div>
    </Shell>
  );
}
