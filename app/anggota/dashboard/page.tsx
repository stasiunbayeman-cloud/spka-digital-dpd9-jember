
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
  LockKeyhole,
  ShieldCheck,
} from 'lucide-react';

const DPCS = [
  {
    name: 'Jember',
    zone: 'ZONA TENGAH',
    icon: MapPin,
    fill: '#287BC4',
    iconBg: '#1764A8',
    accent: '#FFFFFF',
  },
  {
    name: 'Ketapang',
    zone: 'ZONA TIMUR',
    icon: MapPin,
    fill: '#CE4653',
    iconBg: '#AD3341',
    accent: '#FFFFFF',
  },
  {
    name: 'Kantor Daop',
    zone: 'ZONA TENGAH',
    icon: Building2,
    fill: '#25865A',
    iconBg: '#176D46',
    accent: '#FFFFFF',
  },
  {
    name: 'Probolinggo',
    zone: 'ZONA BARAT',
    icon: Building2,
    fill: '#D8AA32',
    iconBg: '#B98C20',
    accent: '#172033',
  },
  {
    name: 'Kalisat',
    zone: 'ZONA TIMUR',
    icon: MapPin,
    fill: '#356BB0',
    iconBg: '#25568F',
    accent: '#FFFFFF',
  },
  {
    name: 'Kalibaru',
    zone: 'ZONA TIMUR',
    icon: MapPin,
    fill: '#D97843',
    iconBg: '#B95D30',
    accent: '#FFFFFF',
  },
  {
    name: 'Pasuruan',
    zone: 'ZONA BARAT',
    icon: MapPin,
    fill: '#25827D',
    iconBg: '#176A65',
    accent: '#FFFFFF',
  },
  {
    name: 'Tanggul',
    zone: 'ZONA BARAT',
    icon: Clock3,
    fill: '#7957B1',
    iconBg: '#60418F',
    accent: '#FFFFFF',
  },
];
function normalize(value: string | null | undefined) {
  return (value || '').trim().toLowerCase();
}
function getWelcomeName(email: string | null | undefined) {
  if (!email) return 'Anggota SPKA';

  const username = email.split('@')[0].toLowerCase();

  // Penyesuaian nama akun Stasiun Bayeman
  if (username === 'stasiunbayeman') {
    return 'Stasiun Bayeman';
  }

  return username
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());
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
 .select('nama, nomor_anggota, jabatan, kedudukan, dpc, status, created_at', {
  count: 'exact',
})
    .order('nama', { ascending: true })
    .range(
      (currentPage - 1) * pageSize,
      currentPage * pageSize - 1
    );

  if (selectedDpc) {
    membersPageQuery = membersPageQuery.ilike('dpc', selectedDpc);
  }

  if (searchTerm) {
    membersPageQuery = membersPageQuery.or(
      `nama.ilike.%${searchTerm}%,nomor_anggota.ilike.%${searchTerm}%,jabatan.ilike.%${searchTerm}%,kedudukan.ilike.%${searchTerm}%`
    );
  }

  const [
    { data: membersData },
    { count: pendingTransfers, error: transferError },
    { data: paginatedMembersData, count: filteredCount },
  ] = await Promise.all([
    supabase
      .from('members')
   .select('nama, nomor_anggota, jabatan, kedudukan, dpc, status, created_at')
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

    const welcomeName = getWelcomeName(user.email);  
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

{/* HEADER DASHBOARD ANGGOTA */}
<section
  className="relative isolate overflow-hidden rounded-2xl p-5 text-white shadow-[0_18px_50px_rgba(11,41,72,0.22)] sm:rounded-3xl sm:p-8"
  style={{
    background:
      'linear-gradient(135deg, #0B2948 0%, #07547D 52%, #008FC5 100%)',
  }}
>
  {/* DEKORASI BACKGROUND */}
  <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[45px] border-white/5" />

  <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[55px] border-white/5" />

  <div className="pointer-events-none absolute -bottom-20 right-10 h-60 w-60 rounded-full bg-[#00AFEF]/10 blur-3xl" />

  <div className="relative z-10">

    {/* SAMBUTAN ANGGOTA */}
    <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-wider text-sky-100 backdrop-blur-sm sm:px-4 sm:text-xs">
      <ShieldCheck size={16} className="shrink-0" />
      <span className="truncate">
        SELAMAT DATANG, {welcomeName.toUpperCase()}
      </span>
    </div>

    {/* IDENTITAS ORGANISASI */}
    <p className="text-[11px] font-bold tracking-[0.18em] text-sky-200 sm:text-sm sm:tracking-[0.22em]">
      SPKA DIGITAL · DPD 9 JEMBER
    </p>

    {/* JUDUL */}
    <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
      Dashboard Anggota
    </h1>

    {/* DESKRIPSI */}
    <p className="mt-3 max-w-2xl text-sm leading-7 text-sky-50 sm:text-base sm:leading-8">
      Pusat informasi dan keanggotaan Serikat Pekerja Kereta Api
      Daerah Operasi 9 Jember.
    </p>

    {/* PEMISAH */}
    <div className="my-6 h-px bg-white/20 sm:my-7" />

    {/* INFORMASI SISTEM */}
    <div className="space-y-3 sm:space-y-4">

      <div className="flex items-center gap-3 text-sm text-sky-50 sm:text-base">
        <Network size={21} className="shrink-0" />
        <span>Sistem Keanggotaan Digital</span>
      </div>

      <div className="flex items-center gap-3 text-sm text-sky-50 sm:text-base">
        <Building2 size={21} className="shrink-0" />
        <span>8 Wilayah DPC</span>
      </div>

      <div className="flex items-center gap-3 text-sm text-sky-50 sm:text-base">
        <LockKeyhole size={21} className="shrink-0" />
        <span>Login Anda Terenkripsi</span>
      </div>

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
      Cari berdasarkan nama, NIPP, jabatan, atau kedudukan DPC.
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
  <div className="mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
    <div>
      <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-sky-600 sm:text-xs">
        <Network size={15} />
        Network Membership
      </div>

      <h2 className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
        Sebaran Anggota per DPC
      </h2>

      <p className="mt-1.5 text-xs text-slate-500 sm:text-sm">
        Pilih wilayah untuk melihat daftar anggota.
      </p>
    </div>

    <Link
      href="/anggota/dashboard"
      className="inline-flex items-center gap-2 rounded-xl border border-sky-100 bg-white px-4 py-2.5 text-xs font-semibold text-sky-700 shadow-sm transition-all duration-300 hover:bg-sky-50 hover:shadow-md"
    >
      Lihat Semua DPC
      <ArrowUpRight size={15} />
    </Link>
  </div>

  <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
    {dpcStats.map((dpc) => {
      const Icon = dpc.icon;

      return (
        <Link
          key={dpc.name}
          href={`/anggota/dashboard?dpc=${encodeURIComponent(dpc.name)}#daftar-anggota`}
          className="group relative isolate min-w-0 overflow-hidden rounded-2xl border border-white/80 p-3.5 shadow-[0_5px_20px_rgba(15,45,75,0.045)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(15,45,75,0.11)] sm:rounded-3xl sm:p-5"
          style={{
  background: `linear-gradient(
    145deg,
    ${dpc.fill} 0%,
    ${dpc.fill} 72%,
    rgba(255,255,255,0.16) 150%
  )`,
  boxShadow: `
    0 0 0 1px rgba(255,255,255,0.65),
    0 6px 18px rgba(255,255,255,0.55),
    inset 0 1px 1px rgba(255,255,255,0.30)
  `,
  border: '1px solid rgba(255,255,255,0.35)',
  borderRadius: '20px',
}}
        >
          <div
            className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full opacity-40 transition-transform duration-500 group-hover:scale-125"
            style={{ backgroundColor: dpc.iconBg }}
          />

          <div className="relative">
            <div className="flex items-center justify-between">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12 sm:rounded-2xl"
                style={{
                  backgroundColor: dpc.iconBg,
                  color: dpc.accent,
                }}
              >
                <Icon size={21} strokeWidth={1.8} />
              </div>

              <div
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/50 transition-all duration-300 group-hover:bg-white"
                style={{ color: dpc.accent }}
              >
                <ArrowUpRight size={15} />
              </div>
            </div>

            <div className="mt-4 sm:mt-5">
              <p className="text-[9px] font-bold tracking-[0.15em] text-slate-500/80 sm:text-[10px]">
                {dpc.zone}
              </p>

              <h3 className="mt-1.5 min-h-[36px] text-sm font-bold leading-snug text-slate-800 sm:min-h-0 sm:text-base">
                DPC {dpc.name}
              </h3>
            </div>

            <div className="mt-3 flex items-end justify-between gap-1 sm:mt-4">
              <span
                className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                style={{ color: dpc.accent }}
              >
                {dpc.count.toLocaleString('id-ID')}
              </span>

              <span className="pb-1 text-[9px] font-medium text-slate-500/80 sm:text-[10px]">
                Anggota
              </span>
            </div>

            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/70 sm:mt-4">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${dpc.percentage}%`,
                  backgroundColor: dpc.accent,
                }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-1">
              <span className="text-[9px] font-medium text-slate-500/80 sm:text-[10px]">
                {dpc.percentage.toFixed(1)}% dari total
              </span>

              <span
                className="text-[9px] font-bold transition-transform duration-300 group-hover:translate-x-1 sm:text-[10px]"
                style={{ color: dpc.accent }}
              >
                Buka →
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
    
<table className="w-full min-w-[850px] text-left text-sm">
  <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
    <tr>
      <th className="px-4 py-4">No.</th>
      <th className="px-4 py-4">Nama Anggota</th>
      <th className="px-4 py-4">NIPP</th>
      <th className="px-4 py-4">Jabatan</th>
      <th className="px-4 py-4">Kedudukan DPC</th>
    </tr>
  </thead>

  <tbody className="divide-y divide-slate-100">
   {filteredMembers.length > 0 ? (
  filteredMembers.map((member, index) => (
        <tr
          key={`${member.nomor_anggota || member.nama}-${index}`}
          className="text-xs transition hover:bg-sky-50/50"
        >
          <td className="px-4 py-4 text-slate-400">
           {(currentPage - 1) * pageSize + index + 1}
          </td>

          <td className="px-4 py-4 font-bold text-[#0B2948]">
            {member.nama || '—'}
          </td>

          <td className="px-4 py-4 text-slate-600">
            {member.nomor_anggota || '—'}
          </td>

          <td className="px-4 py-4 text-slate-600">
            {member.jabatan || '—'}
          </td>

          <td className="px-4 py-4">
            <span className="inline-flex rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#008FC5]">
              {member.kedudukan || 'Perlu Verifikasi'}
            </span>
          </td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan={5} className="px-5 py-10 text-center text-xs text-slate-400">
          Belum ada data anggota.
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
<table className="w-full min-w-[850px] text-left text-sm">
  <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wider text-slate-500">
    <tr>
      <th className="px-4 py-4">No.</th>
      <th className="px-4 py-4">Nama Anggota</th>
      <th className="px-4 py-4">NIPP</th>
      <th className="px-4 py-4">Jabatan</th>
      <th className="px-4 py-4">Kedudukan DPC</th>
    </tr>
  </thead>

  <tbody className="divide-y divide-slate-100">
    {latestMembers.length > 0 ? (
      latestMembers.map((member, index) => (
        <tr
          key={`${member.nomor_anggota || member.nama}-${index}`}
          className="text-xs transition hover:bg-sky-50/50"
        >
          <td className="px-4 py-4 text-slate-400">
            {index + 1}
          </td>

          <td className="px-4 py-4 font-bold text-[#0B2948]">
            {member.nama || '—'}
          </td>

          <td className="px-4 py-4 text-slate-600">
            {member.nomor_anggota || '—'}
          </td>

          <td className="px-4 py-4 text-slate-600">
            {member.jabatan || '—'}
          </td>

          <td className="px-4 py-4">
            <span className="inline-flex rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#008FC5]">
              {member.kedudukan || 'Perlu Verifikasi'}
            </span>
          </td>
        </tr>
      ))
    ) : (
      <tr>
        <td colSpan={5} className="px-5 py-10 text-center text-xs text-slate-400">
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
