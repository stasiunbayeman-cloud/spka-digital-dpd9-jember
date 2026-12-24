
'use client';

import { Shell } from '@/components/shell';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  UserPlus,
  ShieldCheck,
  Users,
  ArrowLeft,
  Save,
  LoaderCircle,
  UserRound,
} from 'lucide-react';

export default function NewMember() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;

    setBusy(true);
    setMsg('');

    const f = new FormData(e.currentTarget);
    const payload = Object.fromEntries(f.entries());

    try {
      const { error } = await createClient()
        .from('members')
        .insert({
          ...payload,
          member_number: String(payload.member_number).trim(),
          status: payload.status || 'aktif',
        });

      if (error) {
        setMsg(error.message);
        return;
      }

      router.push('/anggota');
      router.refresh();
    } catch {
      setMsg('Terjadi kesalahan saat menyimpan data anggota.');
    } finally {
      setBusy(false);
    }
  }

  const fields = [
    ['member_number', 'Nomor Anggota *', 'text'],
    ['full_name', 'Nama Lengkap *', 'text'],
    ['nip', 'NIP', 'text'],
    ['phone', 'Nomor Telepon', 'tel'],
    ['email', 'Email', 'email'],
    ['work_unit', 'Unit Kerja', 'text'],
    ['position', 'Jabatan', 'text'],
    ['region', 'Wilayah Kerja', 'text'],
    ['join_date', 'Tanggal Bergabung', 'date'],
  ];

  return (
    <Shell>
      <div className="mx-auto w-full max-w-5xl space-y-6 pb-8">

        {/* HEADER PREMIUM */}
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
              MEMBER MANAGEMENT SYSTEM
            </div>

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold tracking-widest text-sky-200 sm:text-sm">
                  SPKA DIGITAL · DPD 9 JEMBER
                </p>
                <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-4xl">
                  Input Anggota Baru
                </h1>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-sky-100 sm:text-sm">
                  Tambahkan identitas dan informasi keanggotaan ke dalam
                  database resmi SPKA DPD 9 Jember.
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:h-16 sm:w-16">
                <UserPlus size={30} />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-[10px] text-sky-100 sm:text-xs">
              <span className="flex items-center gap-2">
                <Users size={14} />
                Database Keanggotaan
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={14} />
                Akses Administrator
              </span>
            </div>
          </div>
        </section>

        {/* FORM */}
        <form
          onSubmit={submit}
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
        >
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-50 p-3 text-[#008FC5]">
                <UserRound size={22} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Identitas Keanggotaan
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Lengkapi informasi anggota dengan benar.
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {fields.map(([name, label, type]) => (
                <label
                  key={name}
                  className="block min-w-0 text-sm font-semibold text-[#0B2948]"
                >
                  {label}
                  <input
                    name={name}
                    type={type}
                    required={
                      name === 'member_number' || name === 'full_name'
                    }
                    disabled={busy}
                    className="mt-2 min-h-12 w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#008FC5] focus:bg-white focus:ring-4 focus:ring-sky-100 disabled:opacity-60"
                  />
                </label>
              ))}

              <label className="block min-w-0 text-sm font-semibold text-[#0B2948]">
                Status Keanggotaan
                <select
                  name="status"
                  disabled={busy}
                  className="mt-2 min-h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-700 outline-none transition focus:border-[#008FC5] focus:bg-white focus:ring-4 focus:ring-sky-100"
                >
                  <option value="aktif">Aktif</option>
                  <option value="nonaktif">Nonaktif</option>
                  <option value="pensiun">Pensiun</option>
                </select>
              </label>

              <label className="block text-sm font-semibold text-[#0B2948] sm:col-span-2">
                Alamat
                <textarea
                  name="address"
                  rows={3}
                  disabled={busy}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-normal text-slate-700 outline-none transition focus:border-[#008FC5] focus:bg-white focus:ring-4 focus:ring-sky-100 disabled:opacity-60"
                  placeholder="Masukkan alamat lengkap anggota..."
                />
              </label>
            </div>

            {msg && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                <p className="font-bold">Gagal menyimpan data anggota</p>
                <p className="mt-1 break-words">{msg}</p>
              </div>
            )}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/70 p-5 sm:flex-row sm:justify-between sm:p-6">
            <button
              type="button"
              disabled={busy}
              onClick={() => router.back()}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
            >
              <ArrowLeft size={17} />
              Batal
            </button>

            <button
              type="submit"
              disabled={busy}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
              style={{
                background:
                  'linear-gradient(90deg, #0B2948, #008FC5)',
              }}
            >
              {busy ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Menyimpan Data...
                </>
              ) : (
                <>
                  <Save size={18} />
                  Simpan Anggota
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </Shell>
  );
}
