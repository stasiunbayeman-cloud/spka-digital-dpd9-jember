
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { LockKeyhole } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function Login() {
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const router = useRouter();

  async function sendOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setError('');
    setMessage('');

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          shouldCreateUser: true,
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      setOtpSent(true);
      setMessage('Kode OTP telah dikirim. Silakan periksa inbox email Anda.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengirim kode OTP.'
      );
    } finally {
      setBusy(false);
    }
  }

  async function verifyOtp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setError('');
    setMessage('');

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.verifyOtp({
        email: email.trim(),
        token: token.trim(),
        type: 'email',
      });

      if (error) {
        setError('Kode OTP salah atau sudah kedaluwarsa. Silakan coba lagi.');
        return;
      }

      router.replace('/dashboard');
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat memverifikasi OTP.'
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#10243b] p-5">
      <div className="w-full max-w-[420px] rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-7 flex items-center gap-3">
         <div className="flex h-12 w-12 shrink-0 items-center justify-center">
  <Image
    src="/logo-spka.png"
    alt="Logo SPKA"
    width={48}
    height={48}
    className="h-12 w-12 object-contain"
    priority
  />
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

        <h1 className="text-2xl font-bold">Login Anggota</h1>

        <p className="mb-7 mt-1 text-sm text-slate-500">
          Masuk menggunakan alamat email dan kode OTP.
        </p>

        {!otpSent ? (
          <form onSubmit={sendOtp} className="space-y-4">
            <label className="block text-sm font-semibold">
              Alamat Email

              <input
                className="field mt-2"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Masukkan email Anda"
                disabled={busy}
              />
            </label>

            {error && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="btn w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? 'Mengirim kode...' : 'Kirim Kode OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} className="space-y-4">
            <div className="rounded-lg bg-sky-50 p-3 text-sm text-sky-700">
              Kode OTP dikirim ke <strong>{email}</strong>
            </div>

            <label className="block text-sm font-semibold">
              Kode OTP

              <input
                className="field mt-2 text-center tracking-[0.4em]"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                required
                value={token}
                onChange={(e) =>
                  setToken(e.target.value.replace(/\D/g, '').slice(0, 6))
                }
                placeholder="000000"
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
              disabled={busy || token.length !== 6}
              className="btn w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? 'Memverifikasi...' : 'Verifikasi dan Masuk'}
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setOtpSent(false);
                setToken('');
                setError('');
                setMessage('');
              }}
              className="w-full text-sm font-semibold text-[#008FC5] hover:underline"
            >
              Ganti alamat email
            </button>

            <button
              type="button"
              disabled={busy}
              onClick={sendOtp as unknown as React.MouseEventHandler<HTMLButtonElement>}
              className="w-full text-sm text-slate-500 hover:underline"
            >
              Kirim ulang kode OTP
            </button>
          </form>
        )}

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
          <LockKeyhole size={14} />
          Akses SPKA DIGITAL DPD 9 JEMBER
        </div>
      </div>
    </div>
  );
}
