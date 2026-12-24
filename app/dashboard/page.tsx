
import { Shell } from '@/components/shell';
import { redirect } from 'next/navigation';
import {
  Users,
  UserCheck,
  UserPlus,
  ArrowLeftRight,
  FileText,
  Plus,
  ArrowUpRight,
  TrainFront,
  MapPin,
  Building2,
  Clock3,
  ShieldCheck,
  ChartNoAxesCombined,
  ChevronRight,
  Search,
  Network,
  Activity,
} from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

const ADMIN_ID = '5b025cce-63ea-4da8-b60b-62bbee7f7766';

const DPC_LIST = [
  { nama: 'Jember', ikon: MapPin, zona: 'Zona Tengah' },
  { nama: 'Ketapang', ikon: MapPin, zona: 'Zona Timur' },
  { nama: 'Kantor Daop', ikon: Building2, zona: 'Zona Tengah' },
  { nama: 'Probolinggo', ikon: TrainFront, zona: 'Zona Barat' },
  { nama: 'Kalisat', ikon: MapPin, zona: 'Zona Timur' },
  { nama: 'Kalibaru', ikon: MapPin, zona: 'Zona Timur' },
  { nama: 'Pasuruan', ikon: MapPin, zona: 'Zona Barat' },
  { nama: 'Tanggul', ikon: Clock3, zona: 'Zona Barat' },
];

const WARNA_DPC = [
  'bg-[#008FC5]',
  'bg-[#0B2948]',
  'bg-sky-500',
  'bg-indigo-500',
  'bg-cyan-600',
  'bg-blue-700',
  'bg-slate-500',
  'bg-slate-300',
];

function angka(value: number) {
  return new Intl.NumberFormat('id-ID').format(value);
}

function Persentase({
  label,
  jumlah,
  total,
  warna,
}: {
  label: string;
  jumlah: number;
  total: number;
  warna: string;
}) {
  const persen = total > 0 ? (jumlah / total) * 100 : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="font-bold text-[#0B2948]">
          {angka(jumlah)} · {persen.toFixed(1)}%
        </span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${warna}`}
          style={{ width: `${Math.min(persen, 100)}%` }}
        />
      </div>
    </div>
  );
}

export default async function Dashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Keamanan Admin tetap dipertahankan.
  if (!user || user.id !== ADMIN_ID) {
    redirect('/login/admin');
  }

  const awalBulan = new Date();
  awalBulan.setDate(1);
  awalBulan.setHours(0, 0, 0, 0);

  const [
    { count: total },
    { count: aktif },
    { count: calon },
    { count: nonaktif },
    { count: mutasi },
    { count: baru },
    { data: anggotaTerbaru },
    ...hasilDpc
  ] = await Promise.all([
    supabase.from('members').select('*', { count: 'exact', head: true }),

    supabase
      .from('members')
      .select('*', { count: 'exact', head: true })
      .ilike('status', 'aktif'),

    supabase
      .from('members')
      .select('*', { count: 'exact', head: true })
      .ilike('status', 'calon'),

    supabase
      .from('members')
      .select('*', { count: 'exact', head: true })
      .ilike('status', 'nonaktif'),

    supabase
      .from('transfers')
      .select('*', { count: 'exact', head: true })
      .ilike('status', 'pending'),

    supabase
      .from('members')
      .select('*', { count: 'exact', head: true })
      .gte('created_at', awalBulan.toISOString()),

    supabase
      .from('members')
      .select('id, nama, nomor_anggota, dpc, status, created_at')
      .order('created_at', { ascending: false })
      .limit(5),

    ...DPC_LIST.map((dpc) =>
      supabase
        .from('members')
        .select('*', { count: 'exact', head: true })
        .ilike('dpc', dpc.nama)
    ),
  ]);

  const totalAnggota = total ?? 0;
  const jumlahAktif = aktif ?? 0;
  const jumlahCalon = calon ?? 0;
  const jumlahNonaktif = nonaktif ?? 0;

  const dpcDenganJumlah = DPC_LIST.map((dpc, index) => ({
    ...dpc,
    jumlah: hasilDpc[index]?.count ?? 0,
  }));

  const statistik = [
    {
      judul: 'Total Anggota',
      nilai: totalAnggota,
      keterangan: 'Seluruh anggota terdaftar',
      ikon: Users,
      warna: 'bg-sky-50 text-[#008FC5]',
    },
    {
      judul: 'Anggota Aktif',
      nilai: jumlahAktif,
      keterangan: 'Keanggotaan aktif',
      ikon: UserCheck,
      warna: 'bg-emerald-50 text-emerald-600',
    },
    {
      judul: 'Calon Anggota',
      nilai: jumlahCalon,
      keterangan: 'Dalam proses keanggotaan',
      ikon: UserPlus,
      warna: 'bg-amber-50 text-amber-600',
    },
    {
      judul: 'Mutasi Tertunda',
      nilai: mutasi ?? 0,
      keterangan: 'Menunggu proses persetujuan',
      ikon: ArrowLeftRight,
      warna: 'bg-indigo-50 text-indigo-600',
    },
  ];

  const totalStatus = jumlahAktif + jumlahCalon + jumlahNonaktif;
  const persenAktif =
    totalStatus > 0 ? (jumlahAktif / totalStatus) * 100 : 0;
  const persenCalon =
    totalStatus > 0 ? (jumlahCalon / totalStatus) * 100 : 0;
  const persenNonaktif =
    totalStatus > 0 ? (jumlahNonaktif / totalStatus) * 100 : 0;

  const diagramStatus =
    totalStatus > 0
      ? `conic-gradient(#008FC5 0% ${persenAktif}%, #F59E0B ${persenAktif}% ${persenAktif + persenCalon}%, #94A3B8 ${persenAktif + persenCalon}% 100%)`
      : '#E2E8F0';

  return (
    <Shell>
      <div className="space-y-7 pb-10">

        {/* HEADER PREMIUM */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2948] via-[#07547D] to-[#008FC5] p-6 text-white shadow-xl shadow-sky-900/15 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="pointer-events-none absolute -bottom-24 right-32 h-64 w-64 rounded-full border-[30px] border-white/5" />

          <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-sky-100">
                <ShieldCheck size={15} />
                MEMBER MANAGEMENT SYSTEM
              </div>

              <p className="text-sm font-semibold tracking-widest text-sky-200">
                SPKA DIGITAL · DPD 9 JEMBER
              </p>

              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Dashboard Admin
              </h1>

              <p className="mt-2 max-w-lg text-sm leading-relaxed text-sky-100">
                Pusat informasi dan pengelolaan keanggotaan Serikat
                Pekerja Kereta Api Daerah Operasi 9 Jember.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/anggota/baru"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B2948] shadow-lg transition hover:-translate-y-0.5 hover:bg-sky-50"
              >
                <Plus size={18} />
                Tambah Anggota
              </Link>

              <Link
                href="/anggota"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                <Users size={18} />
                Data Anggota
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs text-sky-100">
            <span className="flex items-center gap-2">
              <Activity size={15} />
              Sistem Keanggotaan Digital
            </span>
            <span className="flex items-center gap-2">
              <Network size={15} />
              8 Wilayah DPC
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} />
              Akses Administrator
            </span>
          </div>
        </section>

        {/* STATISTIK UTAMA */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistik.map((item) => {
            const Icon = item.ikon;

            return (
              <div
                key={item.judul}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-900/5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.judul}
                    </p>
                    <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B2948]">
                      {angka(item.nilai)}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {item.keterangan}
                    </p>
                  </div>

                  <div className={`rounded-2xl p-3 ${item.warna}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* KARTU DPC */}
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 text-[#008FC5]">
                <Network size={19} />
                <span className="text-xs font-bold uppercase tracking-widest">
                  Network Membership
                </span>
              </div>
              <h2 className="mt-1 text-xl font-extrabold text-[#0B2948]">
                Sebaran Anggota per DPC
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Pilih wilayah untuk melihat daftar nama anggotanya.
              </p>
            </div>

            <Link
              href="/anggota"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#008FC5] hover:text-[#0B2948]"
            >
              Lihat semua anggota
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dpcDenganJumlah.map((dpc, index) => {
              const Icon = dpc.ikon;
              const persen =
                totalAnggota > 0
                  ? (dpc.jumlah / totalAnggota) * 100
                  : 0;

              return (
                <Link
                  key={dpc.nama}
                  href={`/anggota?dpc=${encodeURIComponent(dpc.nama)}`}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl hover:shadow-sky-900/10"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-sky-50 transition group-hover:scale-150" />

                  <div className="relative flex items-start justify-between">
                    <div className="rounded-xl bg-gradient-to-br from-[#E5F5FC] to-[#D7EBF8] p-3 text-[#008FC5]">
                      <Icon size={22} />
                    </div>

                    <ArrowUpRight
                      size={19}
                      className="text-slate-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#008FC5]"
                    />
                  </div>

                  <div className="relative mt-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {dpc.zona}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold text-[#0B2948]">
                      DPC {dpc.nama}
                    </h3>
                    <div className="mt-3 flex items-end justify-between">
                      <span className="text-3xl font-extrabold text-[#008FC5]">
                        {angka(dpc.jumlah)}
                      </span>
                      <span className="pb-1 text-xs text-slate-400">
                        Anggota
                      </span>
                    </div>

                    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full ${WARNA_DPC[index]}`}
                        style={{ width: `${Math.min(persen, 100)}%` }}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      {dpc.nama === 'Tanggul' && dpc.jumlah === 0 ? (
                        <span className="text-xs font-semibold text-amber-600">
                          Data menyusul
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">
                          {persen.toFixed(1)}% dari total
                        </span>
                      )}
                      <span className="flex items-center gap-1 text-xs font-bold text-[#008FC5]">
                        Buka
                        <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* DIAGRAM DAN STATUS */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-50 p-2.5 text-[#008FC5]">
                <ChartNoAxesCombined size={22} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Komposisi Keanggotaan
                </h2>
                <p className="text-xs text-slate-400">
                  Persentase berdasarkan status anggota
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col items-center gap-7 sm:flex-row sm:justify-around">
              <div
                className="relative flex h-48 w-48 shrink-0 items-center justify-center rounded-full"
                style={{ background: diagramStatus }}
              >
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white shadow-inner">
                  <span className="text-3xl font-extrabold text-[#0B2948]">
                    {angka(totalStatus)}
                  </span>
                  <span className="text-xs text-slate-400">
                    Total Anggota
                  </span>
                </div>
              </div>

              <div className="w-full space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#008FC5]" />
                    <span className="text-sm font-medium text-slate-600">
                      Aktif
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-[#0B2948]">
                      {angka(jumlahAktif)}
                    </p>
                    <p className="text-xs text-slate-400">
                      {persenAktif.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-amber-500" />
                    <span className="text-sm font-medium text-slate-600">
                      Calon
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-[#0B2948]">
                      {angka(jumlahCalon)}
                    </p>
                    <p className="text-xs text-slate-400">
                      {persenCalon.toFixed(1)}%
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-slate-400" />
                    <span className="text-sm font-medium text-slate-600">
                      Nonaktif
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-[#0B2948]">
                      {angka(jumlahNonaktif)}
                    </p>
                    <p className="text-xs text-slate-400">
                      {persenNonaktif.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                <ChartNoAxesCombined size={22} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Persentase per DPC
                </h2>
                <p className="text-xs text-slate-400">
                  Kontribusi setiap DPC terhadap total anggota
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-5">
              {dpcDenganJumlah.map((dpc, index) => (
                <Persentase
                  key={dpc.nama}
                  label={dpc.nama}
                  jumlah={dpc.jumlah}
                  total={totalAnggota}
                  warna={WARNA_DPC[index]}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ANGGOTA TERBARU DAN AKSES CEPAT */}
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Anggota Terbaru
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Lima anggota terakhir yang ditambahkan.
                </p>
              </div>

              <Link
                href="/anggota"
                className="inline-flex items-center gap-1 text-sm font-bold text-[#008FC5] hover:text-[#0B2948]"
              >
                Lihat Semua
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Nama Anggota</th>
                    <th className="px-5 py-4 font-semibold">NIPP</th>
                    <th className="px-5 py-4 font-semibold">DPC</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {anggotaTerbaru?.length ? (
                    anggotaTerbaru.map((anggota: any) => (
                      <tr
                        key={anggota.id}
                        className="transition hover:bg-sky-50/60"
                      >
                        <td className="px-5 py-4 font-semibold text-[#0B2948]">
                          {anggota.nama || '-'}
                        </td>
                        <td className="px-5 py-4 text-slate-500">
                          {anggota.nomor_anggota || '-'}
                        </td>
                        <td className="px-5 py-4 text-slate-500">
                          {anggota.dpc || '-'}
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-[#008FC5]">
                            {anggota.status || 'Belum ditentukan'}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-5 py-10 text-center text-slate-400"
                      >
                        Belum ada data anggota.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-extrabold text-[#0B2948]">
              Akses Cepat
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Menu pengelolaan organisasi.
            </p>

            <div className="mt-5 space-y-3">
              {[
                {
                  href: '/anggota',
                  judul: 'Data Anggota',
                  ikon: Users,
                },
                {
                  href: '/anggota/baru',
                  judul: 'Tambah Anggota',
                  ikon: UserPlus,
                },
                {
                  href: '/mutasi',
                  judul: 'Data Mutasi',
                  ikon: ArrowLeftRight,
                },
                {
                  href: '/laporan',
                  judul: 'Laporan',
                  ikon: FileText,
                },
              ].map((menu) => {
                const Icon = menu.ikon;

                return (
                  <Link
                    key={menu.href}
                    href={menu.href}
                    className="group flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:border-sky-200 hover:bg-sky-50"
                  >
                    <span className="flex items-center gap-3">
                      <span className="rounded-lg bg-sky-50 p-2 text-[#008FC5] transition group-hover:bg-white">
                        <Icon size={19} />
                      </span>
                      <span className="text-sm font-semibold text-slate-700">
                        {menu.judul}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-slate-300 transition group-hover:text-[#008FC5]"
                    />
                  </Link>
                );
              })}
            </div>

            <div className="mt-5 rounded-xl bg-gradient-to-br from-[#0B2948] to-[#008FC5] p-4 text-white">
              <div className="flex items-center gap-2">
                <ShieldCheck size={19} />
                <span className="text-sm font-bold">
                  SPKA Digital
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-sky-100">
                Satu sistem, satu data, satu jaringan keanggotaan DPD 9 Jember.
              </p>
            </div>
          </div>
        </section>

        <footer className="border-t border-slate-200 pt-5 text-center text-xs text-slate-400">
          SPKA DIGITAL · DPD 9 JEMBER · Sistem Informasi Keanggotaan
        </footer>
      </div>
    </Shell>
  );
}
