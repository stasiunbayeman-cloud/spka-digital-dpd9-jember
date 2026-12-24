
'use client';

import { Shell } from '@/components/shell';
import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

export default function Mutasi() {
  const [members, setMembers] = useState<any[]>([]);
  const [rows, setRows] = useState<any[]>([]);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  async function load() {
    const c = createClient();

    const [{ data: m }, { data: r }] = await Promise.all([
      c
        .from('members')
        .select('id,member_number,full_name,region')
        .eq('status', 'aktif')
        .order('full_name'),

      c
        .from('transfers')
        .select('*,members(full_name,member_number)')
        .order('created_at', { ascending: false }),
    ]);

    setMembers(m || []);
    setRows(r || []);
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage('');

    const f = new FormData(e.currentTarget);
    const p = Object.fromEntries(f.entries());

    const { error } = await createClient()
      .from('transfers')
      .insert({ ...p, status: 'diajukan' });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Pengajuan mutasi berhasil dicatat.');
      (e.target as HTMLFormElement).reset();
      load();
    }

    setBusy(false);
  }

  return (
    <Shell>
      {/* HEADER */}
      <section
        className="relative isolate mb-6 overflow-hidden rounded-2xl p-5 text-white shadow-[0_18px_50px_rgba(11,41,72,0.18)] sm:rounded-3xl sm:p-8"
        style={{
          background:
            'linear-gradient(135deg, #0B2948 0%, #10466D 52%, #008FC5 100%)',
        }}
      >
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 right-24 h-64 w-64 rounded-full border-[30px] border-white/5" />

        <div className="relative z-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wider text-sky-100 sm:text-xs">
            SPKA DIGITAL · DPD 9 JEMBER
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
            Mutasi Wilayah
          </h1>

          <p className="mt-2 max-w-xl text-xs leading-relaxed text-sky-100 sm:text-sm">
            Catat perpindahan wilayah kerja anggota dan pantau proses
            administrasi mutasi secara terstruktur.
          </p>
        </div>
      </section>

      {/* FORM DAN RIWAYAT */}
      <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[.9fr_1.1fr]">
        <form
          onSubmit={submit}
          className="panel min-w-0 space-y-4 p-4 sm:p-5"
        >
          <div>
            <h2 className="font-bold text-slate-800">
              Catat Pengajuan Mutasi
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Lengkapi data perpindahan wilayah anggota.
            </p>
          </div>

          <label className="block text-sm font-semibold text-slate-700">
            Pilih Anggota
            <select name="member_id" required className="field mt-2 w-full">
              <option value="">Pilih anggota</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.member_number} — {m.full_name}
                </option>
              ))}
            </select>
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Wilayah Asal
            <input
              name="from_region"
              required
              className="field mt-2 w-full"
              placeholder="Masukkan wilayah asal"
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Wilayah Tujuan
            <input
              name="to_region"
              required
              className="field mt-2 w-full"
              placeholder="Masukkan wilayah tujuan"
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Tanggal Pengajuan
            <input
              name="request_date"
              type="date"
              required
              className="field mt-2 w-full"
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Catatan
            <textarea
              name="notes"
              rows={3}
              className="field mt-2 w-full"
              placeholder="Tambahkan catatan jika diperlukan"
            />
          </label>

          {message && (
            <p className="rounded-xl bg-sky-50 p-3 text-sm text-sky-800">
              {message}
            </p>
          )}

          <button
            disabled={busy}
            className="btn btn-gold w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? 'Menyimpan...' : 'Simpan Pengajuan'}
          </button>
        </form>

        {/* RIWAYAT MUTASI */}
        <div className="panel min-w-0 overflow-hidden">
          <div className="border-b border-slate-100 p-4 sm:p-5">
            <h2 className="font-bold text-slate-800">Riwayat Mutasi</h2>
            <p className="mt-1 text-xs text-slate-500">
              Daftar pengajuan mutasi anggota.
            </p>
          </div>

          <div className="w-full overflow-x-auto overscroll-x-contain">
            <table className="table w-full min-w-[520px]">
              <thead>
                <tr>
                  <th>Anggota</th>
                  <th>Asal → Tujuan</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {rows.length ? (
                  rows.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <div className="font-semibold text-slate-700">
                          {r.members?.full_name || '—'}
                        </div>
                        <div className="text-xs text-slate-400">
                          {r.members?.member_number || ''}
                        </div>
                      </td>

                      <td>
                        <div className="text-sm">
                          {r.from_region} → {r.to_region}
                        </div>
                      </td>

                      <td>
                        <span className="pill pill-amber">{r.status}</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={3}
                      className="py-10 text-center text-slate-400"
                    >
                      Belum ada riwayat mutasi.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Shell>
  );
}
