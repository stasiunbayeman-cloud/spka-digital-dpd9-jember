
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { Shell } from '@/components/shell';
import SubmitButton from '@/components/submit-button';
import {
  MessageSquareText,
  Clock,
  CheckCircle2,
  LoaderCircle,
  Trash2,
  User,
  ShieldCheck,
  FileText,
  Inbox,
} from 'lucide-react';

export const dynamic = 'force-dynamic';

const ADMIN_UID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

async function verifyAdmin() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || user.id !== ADMIN_UID) {
    redirect('/login/admin');
  }

  return supabase;
}

async function updateAspirasi(formData: FormData) {
  'use server';

  const id = String(formData.get('id') || '').trim();
  const status = String(formData.get('status') || '').trim();
  const tanggapan = String(formData.get('tanggapan') || '').trim();

  const allowedStatuses = ['Menunggu', 'Diproses', 'Selesai'];

  if (!id || !allowedStatuses.includes(status)) {
    throw new Error('ID atau status aspirasi tidak valid.');
  }

  if (tanggapan.length > 5000) {
    throw new Error('Tanggapan maksimal 5000 karakter.');
  }

  // Verifikasi Admin sebelum memperbarui aspirasi.
  const supabase = await verifyAdmin();

  console.log('SPKA: Memproses pembaruan aspirasi:', id);

  const { data, error } = await supabase
    .from('aspirasi')
    .update({
      status,
      tanggapan_admin: tanggapan || null,
    })
    .eq('id', id)
    .select('id, status, tanggapan_admin')
    .maybeSingle();

  if (error) {
    console.error('SPKA UPDATE ASPIRASI ERROR:', error);
    throw new Error(`Gagal menyimpan tanggapan: ${error.message}`);
  }

  if (!data) {
    throw new Error(
      'Aspirasi tidak ditemukan atau tidak dapat diperbarui. Periksa ID dan kebijakan akses Supabase.'
    );
  }

  console.log('SPKA: Aspirasi berhasil diperbarui:', data.id);

  revalidatePath('/aspirasi-admin');
  revalidatePath('/aspirasi');
  revalidatePath('/aspirasi');
}
async function deleteAspirasi(formData: FormData) {
  'use server';

  const id = String(formData.get('id') || '');

  if (!id) {
    throw new Error('ID aspirasi tidak valid.');
  }

  await verifyAdmin();

  const supabase = await createClient();

  const { error } = await supabase
    .from('aspirasi')
    .delete()
    .eq('id', id);

  if (error) {
    throw new Error(`Gagal menghapus aspirasi: ${error.message}`);
  }

  revalidatePath('/aspirasi-admin');
  revalidatePath('/aspirasi');
}

export default async function AspirasiAdminPage() {
  const supabase = await verifyAdmin();

  const { data: aspirasi, error } = await supabase
    .from('aspirasi')
    .select(
      'id, user_id, ticket_no, kategori, subjek, pesan, status, tanggapan_admin, created_at'
    )
    .order('created_at', { ascending: false });

  const documents = aspirasi ?? [];

  const menunggu = documents.filter(
    (item) => item.status === 'Menunggu'
  ).length;

  const diproses = documents.filter(
    (item) => item.status === 'Diproses'
  ).length;

  const selesai = documents.filter(
    (item) => item.status === 'Selesai'
  ).length;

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
                  Aspirasi Anggota
                </h1>

                <p className="mt-2 max-w-xl text-xs leading-relaxed text-sky-100 sm:text-sm">
                  Kelola aspirasi, kritik, dan saran anggota serta berikan
                  tanggapan secara terstruktur dan transparan.
                </p>
              </div>

              <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:flex">
                <MessageSquareText size={32} />
              </div>
            </div>
          </div>
        </section>

        {/* PESAN ERROR */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            Gagal mengambil data: {error.message}
          </div>
        )}

        {/* STATISTIK */}
        <div className="grid min-w-0 grid-cols-2 gap-3 lg:grid-cols-4">

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">
                Total Aspirasi
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <MessageSquareText size={18} />
              </div>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-[#0B2948] sm:text-3xl">
              {documents.length}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Seluruh pengajuan
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">
                Menunggu
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <Clock size={18} />
              </div>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-orange-500 sm:text-3xl">
              {menunggu}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Belum ditindaklanjuti
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">
                Diproses
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <LoaderCircle size={18} />
              </div>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-blue-600 sm:text-3xl">
              {diproses}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Sedang ditangani
            </p>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">
                Selesai
              </p>
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <CheckCircle2 size={18} />
              </div>
            </div>

            <p className="mt-3 text-2xl font-extrabold text-green-600 sm:text-3xl">
              {selesai}
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              Sudah diselesaikan
            </p>
          </div>
        </div>

        {/* DAFTAR ASPIRASI */}
        <section className="min-w-0">
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#0B2948]">
                Daftar Aspirasi Masuk
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Tinjau dan kelola pengajuan dari anggota.
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-sky-700">
              <Inbox size={14} />
              {documents.length} Pengajuan
            </span>
          </div>

          {documents.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center sm:p-12">
              <MessageSquareText
                size={40}
                className="mx-auto mb-3 text-slate-300"
              />

              <p className="font-semibold text-slate-700">
                Belum ada aspirasi masuk
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Aspirasi anggota akan muncul di halaman ini.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {documents.map((item) => (
                <article
                  key={item.id}
                  className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="space-y-4 p-4 sm:p-5">

                    {/* KATEGORI DAN STATUS */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-sky-50 px-3 py-1.5 text-xs font-semibold text-[#008FC5]">
                          {item.kategori}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                            item.status === 'Selesai'
                              ? 'bg-green-50 text-green-700'
                              : item.status === 'Diproses'
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-orange-50 text-orange-700'
                          }`}
                        >
                          {item.status || 'Menunggu'}
                        </span>
                      </div>

                      <span className="text-xs text-slate-400">
                        {new Date(item.created_at).toLocaleString('id-ID', {
                          dateStyle: 'medium',
                          timeStyle: 'short',
                          timeZone: 'Asia/Jakarta',
                        })}
                      </span>
                    </div>

                    {/* SUBJEK */}
                    <div>
                      <h3 className="break-words text-base font-bold text-[#0B2948] sm:text-lg">
                        {item.subjek}
                      </h3>

                      <p className="mt-1 text-xs text-slate-400">
                        Tiket: {item.ticket_no || item.id.slice(0, 8)}
                      </p>
                    </div>

                    {/* PESAN ANGGOTA */}
                    <div className="rounded-xl bg-slate-50 p-4">
                      <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500">
                        <User size={14} />
                        Pesan Anggota
                      </div>

                      <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                        {item.pesan}
                      </p>
                    </div>

                    {/* TANGGAPAN ADMIN */}
                    <details className="group overflow-hidden rounded-xl border border-sky-100">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 bg-sky-50/60 px-4 py-3 text-sm font-semibold text-[#008FC5] transition hover:bg-sky-50">
                        <span className="flex items-center gap-2">
                          <FileText size={16} />
                          Berikan Tanggapan / Ubah Status
                        </span>

                        <span className="text-xs transition-transform group-open:rotate-180">
                          ▼
                        </span>
                      </summary>

                      <form
                        action={updateAspirasi}
                        className="space-y-4 border-t border-sky-100 p-4"
                      >
                        <input
                          type="hidden"
                          name="id"
                          value={item.id}
                        />

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Status Aspirasi
                          </label>

                          <select
                            name="status"
                            defaultValue={item.status || 'Menunggu'}
                            className="w-full rounded-xl border border-slate-200 bg-white p-3 text-sm outline-none transition focus:border-[#008FC5] focus:ring-2 focus:ring-sky-100"
                          >
                            <option value="Menunggu">Menunggu</option>
                            <option value="Diproses">Diproses</option>
                            <option value="Selesai">Selesai</option>
                          </select>
                        </div>

                        <div>
                          <label className="mb-2 block text-sm font-semibold text-slate-700">
                            Tanggapan Pengurus
                          </label>

                          <textarea
                            name="tanggapan"
                            rows={4}
                            maxLength={5000}
                            defaultValue={item.tanggapan_admin || ''}
                            placeholder="Tuliskan tanggapan untuk anggota..."
                            className="w-full resize-y rounded-xl border border-slate-200 p-3 text-sm outline-none transition focus:border-[#008FC5] focus:ring-2 focus:ring-sky-100"
                          />
                          <p className="mt-1 text-right text-[11px] text-slate-400">
                            Maksimal 5.000 karakter
                          </p>
                        </div>

                        <SubmitButton />
                      </form>
                    </details>

                    {/* HAPUS ASPIRASI */}
                    <form
                      action={deleteAspirasi}
                      className="flex justify-end border-t border-slate-100 pt-3"
                    >
                      <input
                        type="hidden"
                        name="id"
                        value={item.id}
                      />

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={15} />
                        Hapus Aspirasi
                      </button>
                    </form>

                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </Shell>
  );
}
