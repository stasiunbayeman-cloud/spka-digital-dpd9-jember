
import { Shell } from '@/components/shell';
import { redirect } from 'next/navigation';
import {
  Users,
  UserCheck,
  ArrowLeftRight,
  FileText,
  Plus,
  ArrowUpRight,
} from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function Dashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Hanya akun Admin resmi yang boleh masuk.
  if (
    !user ||
    user.id !== '5b025cce-63ea-4da8-b60b-62bbee7f7766'
  ) {
    redirect('/login/admin');
  }

  // Menghitung anggota dan data mutasi.
  const awalBulan = new Date();
  awalBulan.setDate(1);
  awalBulan.setHours(0, 0, 0, 0);

  const [
    { count: total },
    { count: aktif },
    { count: mutasi },
    { count: baru },
    { data: anggotaTerbaru },
  ] = await Promise.all([
    supabase
      .from('members')
      .select('*', { count: 'exact', head: true }),

    supabase
      .from('members')
      .select('*', { count: 'exact', head: true })
      .ilike('status', 'aktif'),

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
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  const statistik = [
    {
      judul: 'Total Anggota',
      nilai: total ?? 0,
      ikon: Users,
      warna: 'bg-sky-50 text-sky-600',
    },
    {
      judul: 'Anggota Aktif',
      nilai: aktif ?? 0,
      ikon: UserCheck,
      warna: 'bg-emerald-50 text-emerald-600',
    },
    {
      judul: 'Mutasi Tertunda',
      nilai: mutasi ?? 0,
      ikon: ArrowLeftRight,
      warna: 'bg-orange-50 text-orange-600',
    },
    {
      judul: 'Anggota Baru Bulan Ini',
      nilai: baru ?? 0,
      ikon: FileText,
      warna: 'bg-indigo-50 text-indigo-600',
    },
  ];

  return (
    <Shell>
      <div className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-sky-600">
              SPKA DIGITAL — DPD 9 JEMBER
            </p>
            <h1 className="mt-1 text-2xl font-bold text-[#0B2948]">
              Dashboard Admin
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Ringkasan informasi dan aktivitas organisasi.
            </p>
          </div>

          <Link
            href="/anggota/baru"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#008FC5] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-900/10 transition hover:bg-[#0B2948]"
          >
            <Plus size={18} />
            Tambah Anggota
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statistik.map((item) => {
            const Icon = item.ikon;

            return (
              <div
                key={item.judul}
                className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {item.judul}
                    </p>
                    <p className="mt-3 text-3xl font-bold text-[#0B2948]">
                      {item.nilai}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${item.warna}`}>
                    <Icon size={23} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
              <div>
                <h2 className="font-bold text-[#0B2948]">
                  Anggota Terbaru
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Lima data anggota terakhir yang ditambahkan.
                </p>
              </div>

              <Link
                href="/anggota"
                className="inline-flex items-center gap-1 text-sm font-semibold text-sky-600 hover:text-[#0B2948]"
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
                    <th className="px-5 py-4 font-semibold">Email</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {anggotaTerbaru?.length ? (
                    anggotaTerbaru.map((anggota: any) => (
                      <tr key={anggota.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-semibold text-[#0B2948]">
                          {anggota.nama ||
                            anggota.full_name ||
                            anggota.name ||
                            '-'}
                        </td>
                        <td className="px-5 py-4 text-slate-500">
                          {anggota.email || '-'}
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                            {anggota.status || 'Belum ditentukan'}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-5 py-10 text-center text-slate-400"
                      >
                        Belum ada data anggota.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-[#0B2948]">
              Akses Cepat
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Menu pengelolaan administrasi.
            </p>

            <div className="mt-5 space-y-3">
              <Link
                href="/anggota/baru"
                className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:border-sky-200 hover:bg-sky-50"
              >
                <span className="flex items-center gap-3">
                  <Users className="text-sky-600" size={20} />
                  <span className="text-sm font-semibold text-slate-700">
                    Anggota Baru
                  </span>
                </span>
                <ArrowUpRight size={17} className="text-slate-400" />
              </Link>

              <Link
                href="/mutasi"
                className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:border-sky-200 hover:bg-sky-50"
              >
                <span className="flex items-center gap-3">
                  <ArrowLeftRight className="text-sky-600" size={20} />
                  <span className="text-sm font-semibold text-slate-700">
                    Data Mutasi
                  </span>
                </span>
                <ArrowUpRight size={17} className="text-slate-400" />
              </Link>

              <Link
                href="/laporan"
                className="flex items-center justify-between rounded-xl border border-slate-100 p-4 transition hover:border-sky-200 hover:bg-sky-50"
              >
                <span className="flex items-center gap-3">
                  <FileText className="text-sky-600" size={20} />
                  <span className="text-sm font-semibold text-slate-700">
                    Laporan
                  </span>
                </span>
                <ArrowUpRight size={17} className="text-slate-400" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </Shell>
  );
}
