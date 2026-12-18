
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { TrainFront, LockKeyhole } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const router = useRouter();

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setError('');

    try {
      const supabase = createClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      router.replace('/dashboard');
      router.refresh();
    } catch (err) {
      console.error('Login error:', err);

      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat menghubungkan ke server.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#10243b] p-5">
      <div className="w-full max-w-[420px] rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-7 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#d7a94b] text-[#10243b]">
            <TrainFront size={27} />
          </div>

          <div>
            <div className="font-extrabold tracking-wide">
              SPKA DIGITAL
            </div>
            <div className="text-xs text-slate-500">
              DPD 9 JEMBER
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold">Selamat datang</h1>

        <p className="mb-7 mt-1 text-sm text-slate-500">
          Masuk ke panel administrasi pengurus.
        </p>

        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm font-semibold">
            Email pengurus

            <input
              className="field mt-2"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@organisasi.id"
              disabled={busy}
            />
          </label>

          <label className="block text-sm font-semibold">
            Kata sandi

            <input
              className="field mt-2"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              disabled={busy}
            />
          </label>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn w-full disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? 'Memproses...' : 'Masuk ke Dashboard'}
          </button>
        </form>

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
          <LockKeyhole size={14} />
          Akses terbatas untuk pengurus terdaftar.
        </div>
      </div>
    </div>
  );
}
