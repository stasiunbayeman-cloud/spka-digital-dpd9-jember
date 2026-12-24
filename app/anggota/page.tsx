
import { Shell } from '@/components/shell';
import Link from 'next/link';
import { Plus, Search, Users, MapPin, ArrowLeft, Filter } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

const ADMIN_UID = '5b025cce-63ea-4da8-b60b-62bbee7f7766';

const DPC_LIST = [
  'Jember',
  'Ketapang',
  'Kantor Daop',
  'Probolinggo',
  'Kalisat',
  'Kalibaru',
  'Pasuruan',
  'Tanggul',
];

export default async function Members({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; dpc?: string }>;
}) {
  const { q = '', dpc = '' } = await searchParams;
  const supabase = await createClient();

  // Pemeriksaan hak akses administrator
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login/admin');
  if (user.id !== ADMIN_UID) redirect('/anggota/dashboard');

  // Ambil data anggota
  let query = supabase
    .from('members')
    .select(
      'id, nomor_anggota, nama, email, no_hp, jabatan, unit_kerja, wilayah, dpc, status, created_at'
    )
    .order('created_at', { ascending: false })
    .limit(200);

  // Pencarian nama atau nomor anggota/NIPP
  const safeQ = q.replace(/[(),]/g, ' ').trim();

  if (safeQ) {
    query = query.or(
      `nama.ilike.%${safeQ}%,nomor_anggota.ilike.%${safeQ}%`
    );
  }

  // Filter berdasarkan DPC
  if (DPC_LIST.includes(dpc)) {
    query = query.ilike('dpc', dpc);
  }

  const { data, error } = await query;
  const members = data || [];

  const { count: totalCount } = await supabase
    .from('members')
    .select('*', { count: 'exact', head: true });

  const { count: activeCount } = await supabase
    .from('members')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'aktif');

  return (
    <Shell>
      <div className="space-y-6">

        {/* Header */}
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B2948] via-[#10466D] to-[#008FC5] p-6 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-3 text-xs font-bold tracking-[0.2em] text-sky-200">
                MEMBER MANAGEMENT SYSTEM
              </div>

              <h1 className="text-2xl font-extrabold md:text-3xl">
                Data Anggota
              </h1>

              <p className="mt-2 max-w-xl text-sm text-blue-100">
                Database induk keanggotaan Serikat Pekerja Kereta Api
                Daerah Operasi 9 Jember.
              </p>

              <div className="mt-4 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
                  Administrator
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">
                  SPKA DIGITAL · DPD 9 JEMBER
                </span>
              </div>
            </div>

            <Link
              href="/anggota/baru"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B2948] shadow-md transition hover:bg-sky-50"
            >
              <Plus size={17} />
              Tambah Anggota
            </Link>
          </div>
        </div>

        {/* Statistik */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Total Anggota</p>
                <h2 className="mt-2 text-3xl font-extrabold text-[#0B2948]">
                  {totalCount ?? 0}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Seluruh anggota terdaftar
                </p>
              </div>
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <Users size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Anggota Aktif</p>
                <h2 className="mt-2 text-3xl font-extrabold text-emerald-600">
                  {activeCount ?? 0}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Keanggotaan berstatus aktif
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <Users size={25} />
              </div>
            </div>
          </div>
        </div>

        {/* Filter DPC */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <MapPin className="text-[#008FC5]" size={19} />
            <div>
              <h2 className="font-bold text-[#0B2948]">
                Wilayah DPC
              </h2>
              <p className="text-xs text-slate-500">
                Pilih wilayah untuk menyaring daftar anggota.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/anggota"
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                !dpc
                  ? 'bg-[#0B2948] text-white'
                  : 'border border-slate-200 text-slate-600 hover:border-[#008FC5] hover:text-[#008FC5]'
              }`}
            >
              Semua DPC
            </Link>

            {DPC_LIST.map((nama) => (
              <Link
                key={nama}
                href={`/anggota?dpc=${encodeURIComponent(nama)}`}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  dpc === nama
                    ? 'bg-[#008FC5] text-white'
                    : 'border border-slate-200 text-slate-600 hover:border-[#008FC5] hover:text-[#008FC5]'
                }`}
              >
                {nama}
              </Link>
            ))}
          </div>
        </div>

        {/* Pencarian */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <form action="/anggota" method="GET" className="flex flex-col gap-3 sm:flex-row">
            {dpc && <input type="hidden" name="dpc" value={dpc} />}

            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-3 text-slate-400"
                size={18}
              />
              <input
                name="q"
                defaultValue={q}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#008FC5] focus:bg-white"
                placeholder="Cari nama atau NIPP anggota..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B2948] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#008FC5]"
            >
              <Search size={16} />
              Cari Anggota
            </button>
          </form>
        </div>

        {/* Daftar Anggota */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
            <div>
              <h2 className="font-bold text-[#0B2948]">
                {dpc ? `Anggota DPC ${dpc}` : 'Seluruh Data Anggota'}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Menampilkan {members.length} data anggota
                {q ? ` untuk pencarian "${q}"` : ''}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-[#008FC5]">
              <Filter size={14} />
              {dpc || 'Semua Wilayah'}
            </div>
          </div>

          {error ? (
            <div className="p-8 text-center text-sm text-red-600">
              Gagal mengambil data anggota. Periksa struktur database dan
              kebijakan akses Supabase.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4">No.</th>
                    <th className="px-5 py-4">NIPP / No. Anggota</th>
                    <th className="px-5 py-4">Nama Lengkap</th>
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
                        className="transition hover:bg-sky-50/60"
                      >
                        <td className="px-5 py-4 text-slate-400">
                          {index + 1}
                        </td>

                        <td className="px-5 py-4 font-semibold text-[#0B2948]">
                          {member.nomor_anggota || '—'}
                        </td>

                        <td className="px-5 py-4">
                          <div className="font-semibold text-slate-800">
                            {member.nama}
                          </div>
                          <div className="mt-1 text-xs text-slate-400">
                            {member.jabatan || 'Jabatan belum diisi'}
                          </div>
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {member.dpc || '—'}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {member.unit_kerja || '—'}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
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
                      <td
                        colSpan={6}
                        className="px-5 py-16 text-center"
                      >
                        <Users
                          size={35}
                          className="mx-auto mb-3 text-slate-300"
                        />
                        <p className="font-semibold text-slate-600">
                          Data anggota tidak ditemukan.
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Coba kata kunci atau wilayah DPC lainnya.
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
            <span>Maksimal 200 data terbaru ditampilkan.</span>
          </div>
        </div>

        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#008FC5] hover:text-[#0B2948]"
        >
          <ArrowLeft size={16} />
          Kembali ke Dashboard Admin
        </Link>
      </div>
    </Shell>
  );
}
