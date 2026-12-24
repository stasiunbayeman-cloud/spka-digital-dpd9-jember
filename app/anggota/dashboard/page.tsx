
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
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B2948]">
            {value.toLocaleString('id-ID')}
          </p>
          <p className="mt-2 text-[11px] text-slate-400">{description}</p>
        </div>
        <div className={`rounded-2xl p-3 ${background} ${color}`}>
          <Icon size={23} />
        </div>
      </div>
    </div>
  );
}

export default async function AnggotaDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const [
    { data: membersData },
    { count: pendingTransfers, error: transferError },
  ] = await Promise.all([
    supabase
      .from('members')
      .select('nama, nomor_anggota, dpc, status, created_at')
      .order('created_at', { ascending: false }),

    supabase
      .from('transfers')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'pending'),
  ]);

  const members = membersData || [];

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

  return (
    <Shell mode="member">
      <div className="space-y-7 pb-8">

        {/* HEADER */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#008FC5]">
              <Network size={15} />
              Member Overview
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0B2948]">
              Dashboard Anggota
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Informasi keanggotaan SPKA Daerah Operasi 9 Jember.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-sky-50 text-[#008FC5]">
              <Mail size={17} />
            </div>
            <div className="max-w-[210px]">
              <p className="text-[10px] font-semibold uppercase text-slate-400">
                Akun Anggota
              </p>
              <p className="truncate text-xs font-bold text-[#0B2948]">
                {email}
              </p>
            </div>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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

        {/* DPC NETWORK */}
        <section>
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#008FC5]">
                <Network size={15} />
                Network Membership
              </div>
              <h2 className="text-xl font-extrabold text-[#0B2948]">
                Sebaran Anggota per DPC
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Pilih wilayah untuk melihat daftar anggota.
              </p>
            </div>

            <Link
              href="/anggota"
              className="flex items-center gap-1 text-xs font-bold text-[#008FC5] hover:underline"
            >
              Lihat semua anggota <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dpcStats.map((dpc) => {
              const Icon = dpc.icon;

              return (
                <Link
                  key={dpc.name}
                  href={`/anggota?dpc=${encodeURIComponent(dpc.name)}`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full bg-sky-50 transition group-hover:bg-sky-100" />

                  <div className="relative">
                    <div className="mb-5 flex items-start justify-between">
                      <div className="rounded-xl bg-sky-100 p-3 text-[#008FC5]">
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

                    <h3 className="mt-1 text-lg font-extrabold text-[#0B2948]">
                      DPC {dpc.name}
                    </h3>

                    <div className="mt-3 flex items-end justify-between">
                      <span className="text-3xl font-extrabold text-[#008FC5]">
                        {dpc.count}
                      </span>
                      <span className="pb-1 text-[10px] text-slate-400">
                        Anggota
                      </span>
                    </div>

                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#008FC5]"
                        style={{ width: `${dpc.percentage}%` }}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between text-[10px]">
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

        {/* CHARTS */}
        <section className="grid gap-5 xl:grid-cols-2">

          {/* MEMBERSHIP COMPOSITION */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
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

            <div className="mt-7 flex flex-wrap items-center justify-around gap-7">
              <div
                className="relative grid h-44 w-44 shrink-0 place-items-center rounded-full"
                style={{ background: donutBackground }}
              >
                <div className="grid h-28 w-28 place-items-center rounded-full bg-white shadow-inner">
                  <div className="text-center">
                    <p className="text-2xl font-extrabold text-[#0B2948]">
                      {total}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      Total Anggota
                    </p>
                  </div>
                </div>
              </div>

              <div className="min-w-[150px] flex-1 space-y-5">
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
                        <p className="text-[10px] text-slate-400">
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
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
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

            <div className="mt-7 space-y-5">
              {dpcStats.map((dpc) => (
                <div key={dpc.name}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="text-xs text-slate-600">
                      {dpc.name}
                    </span>
                    <span className="text-xs font-bold text-[#0B2948]">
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
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="font-extrabold text-[#0B2948]">
                Anggota Terbaru
              </h2>
              <p className="mt-1 text-[11px] text-slate-400">
                Lima anggota terakhir yang ditambahkan.
              </p>
            </div>

            <Link
              href="/anggota"
              className="flex items-center gap-1 text-xs font-bold text-[#008FC5] hover:underline"
            >
              Lihat Semua <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-slate-50">
                <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  <th className="px-5 py-4">Nama Anggota</th>
                  <th className="px-5 py-4">NIPP</th>
                  <th className="px-5 py-4">DPC</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {latestMembers.length > 0 ? (
                  latestMembers.map((member, index) => (
                    <tr
                      key={`${member.nomor_anggota || member.nama}-${index}`}
                      className="text-xs transition hover:bg-sky-50/50"
                    >
                      <td className="px-5 py-4 font-bold text-[#0B2948]">
                        {member.nama}
                      </td>
                      <td className="px-5 py-4 text-slate-500">
                        {member.nomor_anggota || '-'}
                      </td>
                      <td className="px-5 py-4 text-slate-500">
                        {member.dpc || '-'}
                      </td>
                      <td className="px-5 py-4">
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
