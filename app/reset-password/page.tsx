
'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { LockKeyhole, LoaderCircle, ShieldCheck } from 'lucide-react';

export default function ResetPasswordPage() {
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const supabase = createClient();

    async function initialize() {
      try {
        const hash = window.location.hash;
        const params = new URLSearchParams(hash.replace(/^#/, ''));

        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');
        const type = params.get('type');

        if (type === 'recovery' && accessToken && refreshToken) {
          const { error } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });

          if (error) throw error;

          window.history.replaceState(
            null,
            '',
            window.location.pathname
          );
        }

        const { data, error } = await supabase.auth.getSession();

        if (error || !data.session) {
          throw new Error(
            'Sesi pemulihan tidak valid atau sudah kedaluwarsa. Minta tautan baru.'
          );
        }

        const { data: userData } = await supabase.auth.getUser();

        if (
          userData.user?.id !==
          '82b4c1c4-173d-4a0f-839b-240db31273e0'
        ) {
          await supabase.auth.signOut();
          throw new Error('Akun yang digunakan bukan akun Administrator.');
        }

        setReady(true);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Gagal memeriksa sesi pemulihan.'
        );
      }
    }

    initialize();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }

    if (password !== confirm) {
      setError('Konfirmasi password tidak sama.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({ password });

      if (error) throw error;

      setSuccess('Password berhasil diperbarui.');

      await supabase.auth.signOut();

      setTimeout(() => {
        window.location.replace('/login/admin');
      }, 1500);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Gagal memperbarui password.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07182B] px-5 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">

        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-[#008FC5]">
            <LockKeyhole size={30} />
          </div>

          <h1 className="text-2xl font-black text-[#0B2948]">
            Pemulihan Password
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            SPKA DIGITAL DPD 9 JEMBER
          </p>
        </div>

        {!ready ? (
          <div className="py-5 text-center">
            {error ? (
              <p className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
                {error}
              </p>
            ) : (
              <p className="text-sm text-slate-500">
                <LoaderCircle className="mx-auto mb-3 animate-spin" />
                Memeriksa tautan pemulihan...
              </p>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-bold text-[#0B2948]">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800"
                placeholder="Masukkan password lama"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-[#0B2948]">
                Konfirmasi Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800"
                placeholder="Ulangi password"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {success && (
              <p className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                {success}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#008FC5] px-5 py-4 text-sm font-bold text-white disabled:opacity-60"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <ShieldCheck size={19} />
              )}
              Simpan Password
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
