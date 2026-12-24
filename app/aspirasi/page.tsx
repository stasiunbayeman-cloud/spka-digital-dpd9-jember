
import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  MessageSquareText,
  Send,
  Clock3,
  CheckCircle2,
  FileText,
  ArrowLeft,
  UserRound,
  ShieldCheck,
} from 'lucide-react';

import { createClient } from '@/lib/supabase/server';
import { Shell } from '@/components/shell';

type Aspirasi = {
  id: string;
  ticket_no: string;
  kategori: string;
  subjek: string;
  pesan: string;
  status: string;
  tanggapan_admin: string | null;
  created_at: string;
};

async function kirimAspirasi(formData: FormData) {
  'use server';

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const kategori = String(formData.get('kategori') || '');
  const subjek = String(formData.get('subjek') || '').trim();
  const pesan = String(formData.get('pesan') || '').trim();

  if (
    !['Aspirasi', 'Kritik', 'Saran'].includes(kategori) ||
    subjek.length < 5 ||
    subjek.length > 150 ||
    pesan.length < 10 ||
    pesan.length > 5000
  ) {
    redirect('/aspirasi?error=validasi');
  }

  const { error } = await supabase.from('aspirasi').insert({
    user_id: user.id,
    member_id: null,
    kategori,
    subjek,
    pesan,
  });

  if (error) {
    console.error('Gagal mengirim aspirasi:', error.message);
    redirect('/aspirasi?error=simpan');
  }

  redirect('/aspirasi?terkirim=1');
}

function formatTanggal(value: string) {
  return new Date(value).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function statusStyle(status: string) {
  switch (status) {
    case 'Selesai':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'Diproses':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    default:
      return 'bg-amber-50 text-amber-700 border-amber-200';
  }
}

export default async function AspirasiPage({
  searchParams,
}: {
  searchParams: Promise<{
    terkirim?: string;
    error?: string;
  }>;
}) {
  const params = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  // Mengambil riwayat aspirasi milik akun yang sedang login
  const { data, error } = await supabase
    .from('aspirasi')
    .select(
      'id, ticket_no, kategori, subjek, pesan, status, tanggapan_admin, created_at'
    )
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Gagal mengambil riwayat aspirasi:', error.message);
  }

  const aspirasi: Aspirasi[] = (data || []) as Aspirasi[];

  const totalMenunggu = aspirasi.filter(
    (item) => item.status === 'Menunggu'
  ).length;

  const totalDiproses = aspirasi.filter(
    (item) => item.status === 'Diproses'
  ).length;

  const totalSelesai = aspirasi.filter(
    (item) => item.status === 'Selesai'
  ).length;

  return (
    <Shell mode="member">
      <div className="mx-auto max-w-6xl space-y-6">

{/* HEADER HALAMAN */}
<section
  className="relative isolate overflow-hidden rounded-3xl p-5 text-white shadow-[0_18px_50px_rgba(11,41,72,0.18)] sm:p-8"
  style={{
    background: "linear-gradient(135deg, #0B2948 0%, #10466D 52%, #008FC5 100%)",
  }}
>
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
  <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-300/10 blur-3xl" />

  <div className="relative">
    <div className="text-[10px] font-bold tracking-[0.22em] text-sky-200 sm:text-xs">
      SPKA DIGITAL • DPD 9 JEMBER
    </div>

    <div className="mt-4 flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-white sm:text-4xl">
          Aspirasi Anggota
        </h1>

        <p className="mt-2 max-w-lg text-xs leading-6 text-blue-100 sm:text-sm">
          Sampaikan aspirasi, kritik, dan saran untuk kemajuan
          organisasi dan kesejahteraan seluruh anggota SPKA.
        </p>
      </div>

      <div className="hidden rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:block">
        <MessageSquareText size={36} className="text-white" />
      </div>
    </div>

    <div className="mt-6 border-t border-white/20 pt-4">
      <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 shadow-sm backdrop-blur-sm">
        <ShieldCheck
          size={18}
          className="shrink-0 text-[#FFD08A]"
        />
        <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
          Kanal Aspirasi Resmi Anggota SPKA
        </span>
      </div>
    </div>

    <div className="mt-4">
      <Link
        href="/anggota/dashboard"
        className="inline-flex items-center gap-2 text-xs font-semibold text-sky-100 transition hover:text-white"
      >
        <ArrowLeft size={15} />
        Kembali ke Dashboard
      </Link>
    </div>
  </div>
</section>

        {/* NOTIFIKASI */}
        {params.terkirim === '1' && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            <div>
              <p className="font-bold">Aspirasi berhasil dikirim!</p>
              <p className="mt-1">
                Aspirasi Anda telah tercatat. Silakan pantau statusnya
                pada bagian riwayat aspirasi.
              </p>
            </div>
          </div>
        )}

        {params.error === 'validasi' && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            Periksa kembali kategori, subjek, dan isi aspirasi Anda.
          </div>
        )}

        {params.error === 'simpan' && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            Aspirasi belum berhasil disimpan. Silakan coba kembali.
          </div>
        )}

        {/* INFORMASI PENGIRIM */}
        <div className="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50 p-4">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[#008FC5]">
            <UserRound size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-[#0B2948]">
              Aspirasi Terbuka
            </p>
            <p className="text-xs leading-5 text-slate-600">
              Semua pengguna yang sudah login dapat menyampaikan
              aspirasi tanpa harus terdaftar sebagai anggota di database.
            </p>
          </div>
        </div>

        {/* STATISTIK */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Menunggu</p>
              <Clock3 className="text-amber-500" size={21} />
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#0B2948]">
              {totalMenunggu}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Belum ditindaklanjuti
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Diproses</p>
              <MessageSquareText className="text-blue-500" size={21} />
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#0B2948]">
              {totalDiproses}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Sedang ditindaklanjuti
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Selesai</p>
              <CheckCircle2 className="text-emerald-500" size={21} />
            </div>
            <p className="mt-3 text-3xl font-extrabold text-[#0B2948]">
              {totalSelesai}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Telah diselesaikan
            </p>
          </div>
        </div>

        {/* FORM ASPIRASI */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 bg-slate-50 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-sky-100 text-[#008FC5]">
                <MessageSquareText size={22} />
              </div>
              <div>
                <h2 className="font-bold text-[#0B2948]">
                  Sampaikan Aspirasi Anda
                </h2>
                <p className="text-xs text-slate-500">
                  Formulir terbuka untuk seluruh pengguna yang login.
                </p>
              </div>
            </div>
          </div>

          <form action={kirimAspirasi} className="space-y-5 p-6">
            <div>
              <label
                htmlFor="kategori"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Kategori Aspirasi
              </label>
              <select
                id="kategori"
                name="kategori"
                required
                defaultValue=""
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#008FC5] focus:ring-2 focus:ring-sky-100"
              >
                <option value="" disabled>
                  Pilih kategori
                </option>
                <option value="Aspirasi">Aspirasi</option>
                <option value="Kritik">Kritik</option>
                <option value="Saran">Saran</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="subjek"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Judul / Subjek
              </label>
              <input
                id="subjek"
                name="subjek"
                type="text"
                required
                minLength={5}
                maxLength={150}
                placeholder="Contoh: Usulan peningkatan fasilitas anggota"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#008FC5] focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div>
              <label
                htmlFor="pesan"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Isi Aspirasi
              </label>
              <textarea
                id="pesan"
                name="pesan"
                required
                minLength={10}
                maxLength={5000}
                rows={5}
                placeholder="Tuliskan aspirasi, kritik, atau saran Anda secara jelas dan sopan..."
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#008FC5] focus:ring-2 focus:ring-sky-100"
              />
              <p className="mt-2 text-xs text-slate-400">
                Minimal 10 karakter dan maksimal 5.000 karakter.
              </p>
            </div>

            <div className="rounded-xl bg-sky-50 p-4 text-xs leading-5 text-sky-800">
              <p className="font-bold">Informasi pengiriman</p>
              <p className="mt-1">
                Aspirasi akan diteruskan kepada pengurus SPKA DPD 9
                Jember. Nomor tiket dibuat otomatis setelah aspirasi
                berhasil disimpan.
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2948] px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-[#123b63] sm:w-auto"
            >
              <Send size={17} />
              Kirim Aspirasi
            </button>
          </form>
        </div>

        {/* RIWAYAT ASPIRASI */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
            <FileText className="text-[#008FC5]" size={22} />
            <div>
              <h2 className="font-bold text-[#0B2948]">
                Riwayat Aspirasi
              </h2>
              <p className="text-xs text-slate-500">
                Pantau perkembangan aspirasi yang pernah dikirim.
              </p>
            </div>
          </div>

          {aspirasi.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <MessageSquareText
                className="mx-auto text-slate-300"
                size={38}
              />
              <p className="mt-3 font-semibold text-slate-600">
                Belum ada aspirasi
              </p>
              <p className="mt-1 text-sm text-slate-400">
                Aspirasi yang Anda kirim akan muncul di sini.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {aspirasi.map((item) => (
                <div key={item.id} className="p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-bold tracking-wide text-[#008FC5]">
                        {item.ticket_no}
                      </p>
                      <h3 className="mt-1 font-bold text-[#0B2948]">
                        {item.subjek}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.kategori} · {formatTanggal(item.created_at)}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full border px-3 py-1 text-xs font-bold ${statusStyle(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {item.pesan}
                  </p>

                  {item.tanggapan_admin && (
                    <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50 p-4">
                      <p className="text-xs font-bold text-[#008FC5]">
                        Tanggapan Pengurus
                      </p>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-700">
                        {item.tanggapan_admin}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </Shell>
  );
}
