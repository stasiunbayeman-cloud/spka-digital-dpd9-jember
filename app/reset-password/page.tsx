
'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import {
  LockKeyhole,
  LoaderCircle,
  ShieldCheck,
} from 'lucide-react';

const ADMIN_UID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export default function ResetPasswordPage() {
  const [ready, setReady] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
            'Sesi pemulihan tidak ditemukan atau sudah kedaluwarsa. Silakan minta tautan baru.'
          );
        }

        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError || userData.user?.id !== ADMIN_UID) {
          await supabase.auth.signOut();
          throw new Error(
            'Akun ini bukan akun Administrator SPKA.'
          );
        }

        setReady(true);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'Gagal memeriksa sesi pemulihan.'
        );
      } finally {
        setChecking(false);
      }
    }

    initialize();
  }, []);

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (loading) return;

    setError('');
    setSuccess('');

    if (password.length < 6) {
      setError('Password minimal 6 karakter.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Konfirmasi password tidak sama.');
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.getUser();

      if (error || data.user?.id !== ADMIN_UID) {
        throw new Error('Sesi Administrator tidak valid.');
      }

      const { error: updateError } =
        await supabase.auth.updateUser({ password });

      if (updateError) throw updateError;

      setSuccess(
        'Password berhasil diperbarui. Mengalihkan ke login Admin...'
      );

      await supabase.auth.signOut();

      setTimeout(() => {
        window.location.replace('/login/admin');
      }, 1800);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal memperbarui password.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07182B] px-5 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-10">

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

        {checking ? (
          <div className="py-8 text-center text-sm text-slate-500">
            <LoaderCircle className="mx-auto mb-3 animate-spin" />
            Memeriksa sesi pemulihan...
          </div>
        ) : ready ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <p className="text-sm leading-6 text-slate-500">
              Masukkan password yang ingin digunakan untuk akun Admin.
            </p>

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
                placeholder="Masukkan password"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#008FC5] focus:bg-white"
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
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none focus:border-[#008FC5] focus:bg-white"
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
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#008FC5] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#007EAD] disabled:opacity-60"
            >
              {loading ? (
                <LoaderCircle size={19} className="animate-spin" />
              ) : (
                <ShieldCheck size={19} />
              )}
              Simpan Password
            </button>
          </form>
        ) : (
          <div className="rounded-xl bg-red-50 p-4 text-sm leading-6 text-red-700">
            {error}
          </div>
        )}

        <p className="mt-7 text-center text-xs text-slate-400">
          SPKA DIGITAL • DPD 9 JEMBER
        </p>
      </div>
    </main>
  );
}
