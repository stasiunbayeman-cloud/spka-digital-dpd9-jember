
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Image from 'next/image';
import {
  LogOut,
  UserRound,
  MapPin,
  Phone,
  Mail,
  BriefcaseBusiness,
  BadgeCheck,
  Clock3,
  ArrowRightLeft,
  FileText,
  ShieldCheck,
} from 'lucide-react';

function statusStyle(status: string) {
  switch (status?.toLowerCase()) {
    case 'aktif':
      return 'bg-emerald-50 text-emerald-700';
    case 'calon':
      return 'bg-amber-50 text-amber-700';
    case 'nonaktif':
      return 'bg-rose-50 text-rose-700';
    default:
      return 'bg-slate-100 text-slate-600';
  }
}

function formatDate(date: string | null) {
  if (!date) return '-';

  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default async function AnggotaDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  async function logout() {
    'use server';

    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/login');
  }

  // Mengambil profil anggota berdasarkan akun yang sedang login
  const { data: member } = await supabase
    .from('members')
    .select(`
      id,
      nomor_anggota,
      nama,
      email,
      no_hp,
      alamat,
      wilayah,
      jabatan,
      kedudukan,
      unit_kerja,
      dpc,
      status
    `)
    .eq('user_id', user.id)
    .maybeSingle();

  // Mengambil riwayat mutasi milik anggota tersebut
  let transfers: {
    id: string;
    jenis_mutasi: string;
    wilayah_asal: string | null;
    wilayah_tujuan: string | null;
    tanggal_mutasi: string | null;
    status: string;
    created_at: string;
  }[] = [];

  if (member) {
    const { data } = await supabase
      .from('transfers')
      .select(`
        id,
        jenis_mutasi,
        wilayah_asal,
        wilayah_tujuan,
        tanggal_mutasi,
        status,
        created_at
      `)
      .eq('member_id', member.id)
      .order('created_at', { ascending: false })
      .limit(5);

    transfers = data ?? [];
  }

  const nama = member?.nama || user.email?.split('@')[0] || 'Anggota';

  return (
    <main className="min-h-screen bg-slate-50">
      {/* HEADER */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-spka.png"
              alt="Logo SPKA"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
            <div>
              <p className="font-bold tracking-wide text-[#0B2948]">
                SPKA DIGITAL
              </p>
              <p className="text-xs text-slate-500">
                Portal Anggota DPD 9 Jember
              </p>
            </div>
          </div>

          <form action={logout}>
            <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-rose-50 hover:text-rose-600">
              <LogOut size={16} />
              Keluar
            </button>
          </form>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        {/* SAMBUTAN */}
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0B2948] via-[#07527C] to-[#008FC5] p-7 text-white shadow-lg md:p-9">
          <div className="relative z-10">
            <p className="text-sm font-semibold tracking-widest text-sky-200">
              PORTAL ANGGOTA
            </p>
            <h1 className="mt-3 text-2xl font-bold md:text-3xl">
              Selamat Datang, {nama}!
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-sky-100">
              Selamat datang di Portal Anggota SPKA DPD 9 Jember.
              Pantau informasi keanggotaan dan administrasi Anda
              melalui halaman ini.
            </p>
          </div>
          <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-white/5" />
        </section>

        {/* STATUS ANGGOTA */}
        <section className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Status Keanggotaan</p>
              <BadgeCheck className="text-emerald-600" size={22} />
            </div>
            {member ? (
              <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-sm font-bold capitalize ${statusStyle(member.status)}`}>
                {member.status}
              </span>
            ) : (
              <p className="mt-3 font-semibold text-slate-500">
                Belum terhubung
              </p>
            )}
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Nomor Anggota</p>
              <ShieldCheck className="text-sky-600" size={22} />
            </div>
            <p className="mt-3 text-lg font-bold text-[#0B2948]">
              {member?.nomor_anggota || '-'}
            </p>
          </div>

          <div className="rounded-xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Riwayat Mutasi</p>
              <ArrowRightLeft className="text-orange-500" size={22} />
            </div>
            <p className="mt-3 text-lg font-bold text-[#0B2948]">
              {transfers.length} data terbaru
            </p>
          </div>
        </section>

        {/* PROFIL DAN INFORMASI */}
        <section className="mt-7 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="rounded-xl bg-sky-50 p-3 text-sky-700">
                <UserRound size={23} />
              </div>
              <div>
                <h2 className="font-bold text-[#0B2948]">
                  Profil Anggota
                </h2>
                <p className="text-sm text-slate-500">
                  Informasi identitas dan keanggotaan Anda
                </p>
              </div>
            </div>

            {member ? (
              <div className="grid gap-x-8 gap-y-5 pt-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-400">Nama Lengkap</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.nama}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Nomor Anggota</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.nomor_anggota || '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Kedudukan</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.kedudukan || '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Jabatan</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.jabatan || '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Unit Kerja</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.unit_kerja || '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">DPC</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.dpc || '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Wilayah</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.wilayah || '-'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Nomor HP</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.no_hp || '-'}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-xs text-slate-400">Alamat</p>
                  <p className="mt-1 font-semibold text-slate-800">
                    {member.alamat || '-'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-10 text-center">
                <UserRound className="mx-auto text-slate-300" size={42} />
                <h3 className="mt-4 font-bold text-[#0B2948]">
                  Profil Anggota Belum Terhubung
                </h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-500">
                  Akun Anda sudah berhasil masuk, tetapi data keanggotaan
                  belum dihubungkan oleh Admin. Silakan hubungi pengurus
                  untuk menghubungkan akun dengan data anggota Anda.
                </p>
                <p className="mt-4 text-sm font-medium text-sky-700">
                  {user.email}
                </p>
              </div>
            )}
          </div>

          {/* INFORMASI AKUN */}
          <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <ShieldCheck size={23} />
              </div>
              <div>
                <h2 className="font-bold text-[#0B2948]">
                  Informasi Akun
                </h2>
                <p className="text-sm text-slate-500">
                  Akun login Anda
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Mail size={16} />
                  <p className="text-xs">Email Terdaftar</p>
                </div>
                <p className="mt-2 break-all text-sm font-semibold text-slate-700">
                  {user.email}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-slate-400">
                  <Phone size={16} />
                  <p className="text-xs">Nomor HP</p>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-700">
                  {member?.no_hp || '-'}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-slate-400">
                  <MapPin size={16} />
                  <p className="text-xs">Wilayah</p>
                </div>
                <p className="mt-2 text-sm font-semibold text-slate-700">
                  {member?.wilayah || '-'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RIWAYAT MUTASI */}
        <section className="mt-7 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
            <div className="rounded-xl bg-orange-50 p-3 text-orange-600">
              <ArrowRightLeft size={23} />
            </div>
            <div>
              <h2 className="font-bold text-[#0B2948]">
                Riwayat Mutasi
              </h2>
              <p className="text-sm text-slate-500">
                Informasi mutasi keanggotaan Anda
              </p>
            </div>
          </div>

          {transfers.length > 0 ? (
            <div className="mt-5 space-y-4">
              {transfers.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-100 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="font-semibold text-[#0B2948]">
                      {item.jenis_mutasi}
                    </p>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(item.status)}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    {item.wilayah_asal || '-'} → {item.wilayah_tujuan || '-'}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    Tanggal mutasi: {formatDate(item.tanggal_mutasi)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-9 text-center">
              <FileText className="mx-auto text-slate-300" size={36} />
              <p className="mt-3 font-semibold text-slate-600">
                Belum Ada Riwayat Mutasi
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Riwayat mutasi Anda akan ditampilkan di sini.
              </p>
            </div>
          )}
        </section>

        <footer className="py-8 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} SPKA Digital — DPD 9 Jember
        </footer>
      </div>
    </main>
  );
}
