
'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { LockKeyhole, ShieldCheck, LoaderCircle, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function Login() {
 const [email, setEmail] = useState('');
const emailRef = useRef<HTMLInputElement>(null);
const [token, setToken] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
 const [resendCountdown, setResendCountdown] = useState(0);

useEffect(() => {
  if (resendCountdown <= 0) return;

  const timer = window.setTimeout(() => {
    setResendCountdown((current) => Math.max(current - 1, 0));
  }, 1000);

  return () => window.clearTimeout(timer);
}, [resendCountdown]);

  const router = useRouter();

async function sendOtp(
  e: React.FormEvent<HTMLFormElement> | React.MouseEvent<HTMLButtonElement>
) {
  e.preventDefault();

  if (busy) return;

  const emailValue = emailRef.current?.value.trim() || email.trim();

  if (!emailValue) {
    setError('Silakan masukkan alamat email terlebih dahulu.');
    return;
  }

  setEmail(emailValue);
  setBusy(true);
  setError('');
  setMessage('');

  try {
    const supabase = createClient();

    const { error } = await supabase.auth.signInWithOtp({
      email: emailValue,
      options: {
        shouldCreateUser: true,
      },
    });

   if (error) {
  const errorMessage = error.message;

  if (errorMessage.toLowerCase().includes('for security purposes')) {
    setError(
      'Demi keamanan akun, permintaan kode OTP dibatasi. Silakan tunggu beberapa saat sebelum mencoba kembali.'
    );
  } else {
    setError(
      'Gagal mengirim kode OTP. Silakan coba kembali beberapa saat lagi.'
    );
  }

  return;
}

  setOtpSent(true);
setResendCountdown(60);
setMessage('Kode OTP berhasil dikirim. Silakan periksa inbox email Anda.');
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

    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: token.trim(),
      type: 'email',
    });

    if (verifyError) {
      setError(
        'Kode OTP salah atau sudah kedaluwarsa. Silakan coba lagi.'
      );
      setBusy(false);
      return;
    }

    // Ambil identitas akun setelah OTP berhasil diverifikasi.
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setError('Sesi login tidak ditemukan. Silakan coba kembali.');
      setBusy(false);
      return;
    }

    // UID khusus Administrator.
    const ADMIN_UID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

    // Tentukan tujuan berdasarkan identitas akun.
    const destination =
      user.id === ADMIN_UID
        ? '/dashboard'
        : '/anggota/dashboard';

    // Debug identitas dan tujuan login.
    console.log('SPKA LOGIN ROLE CHECK:', {
      email: user.email,
      userId: user.id,
      isAdmin: user.id === ADMIN_UID,
      destination,
    });

    setMessage('Verifikasi berhasil. Mengalihkan ke dashboard...');

    // Arahkan pengguna sesuai hak akses.
    window.location.replace(destination);

    setMessage('Verifikasi berhasil. Mengalihkan ke dashboard...');

    // Pastikan navigasi dilakukan setelah sesi berhasil terbaca.
    window.location.replace(destination);

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : 'Terjadi kesalahan saat memverifikasi OTP.'
    );
    setBusy(false);
  }
}

  


return (
  <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07182B] px-5 py-12">
{/* Background decoration */}
<div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#00AFEF]/15 blur-[60px]" />
<div className="pointer-events-none absolute -bottom-32 -right-24 h-72 w-72 rounded-full bg-[#008FC5]/15 blur-[60px]" />

    <div className="relative z-10 w-full max-w-[460px]">

 {/* KEMBALI KE BERANDA */}
<div className="mb-5 flex justify-center">
  <Link
    href="/"
    className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white"
  >
    <ArrowLeft size={17} />
    Kembali ke Beranda
  </Link>
</div>

{/* Brand */}
<div className="mb-7 text-center">
        <p className="text-xs font-bold tracking-[0.35em] text-[#00AFEF]">
          SPKA DIGITAL
        </p>
        <p className="mt-2 text-sm text-slate-400">
          Sistem Informasi Anggota
        </p>
      </div>

      {/* Login Card */}
      <div className="rounded-[28px] border border-white/60 bg-white p-7 shadow-[0_25px_80px_rgba(0,0,0,0.35)] sm:p-10">

        {/* Logo and identity */}
        <div className="mb-9 flex items-center gap-4">
          <div className="flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-2xl bg-sky-50 p-2">
            <Image
              src="/logo-spka.png"
              alt="Logo SPKA"
              width={58}
              height={58}
              className="h-full w-full object-contain"
              priority
            />
          </div>

          <div>
            <h2 className="text-xl font-black tracking-wide text-[#0B2948]">
              SPKA DIGITAL
            </h2>
            <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#008FC5]">
              DPD 9 JEMBER
            </p>
            <div className="mt-2 h-1 w-12 rounded-full bg-[#00AFEF]" />
          </div>
        </div>

        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-[28px] font-extrabold tracking-tight text-[#0B2948]">
            Login Anggota
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Selamat datang kembali. Masuk menggunakan alamat email
            dan kode OTP Anda.
          </p>
        </div>

        {!otpSent ? (
          <form onSubmit={sendOtp} className="space-y-5">
            <label className="block text-sm font-bold text-[#0B2948]">
              Alamat Email
<input
  ref={emailRef}
  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-[#00AFEF] focus:bg-white focus:ring-4 focus:ring-sky-100"
  type="email"
  name="email"
  autoComplete="email"
  inputMode="email"
  autoCapitalize="none"
  spellCheck={false}
  required
  placeholder="nama@email.com"
  disabled={busy}
/>
            </label>

            {error && (
              <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {message && (
              <p className="rounded-xl border border-green-100 bg-green-50 p-3 text-sm text-green-700">
                {message}
              </p>
            )}


<button
  type="submit"
  disabled={busy}
  style={{
    background: busy
      ? '#006F9D'
      : 'linear-gradient(90deg, #008FC5, #00AFEF)',
    color: '#FFFFFF',
  }}
  className="relative w-full overflow-hidden rounded-xl px-5 py-4 text-sm font-bold !text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed"
>
  {busy && (
    <span className="absolute inset-0 animate-pulse bg-white/20" />
  )}

  <span className="relative z-10 flex items-center justify-center gap-2 !text-white">
    {busy ? (
      <>
        <LoaderCircle size={20} className="animate-spin" />
        Mengirim kode OTP...
      </>
    ) : (
      'Kirim Kode OTP'
    )}
  </span>
</button>

          </form>
        ) : (
          <form onSubmit={verifyOtp} className="space-y-5">
            <div className="rounded-xl border border-sky-100 bg-sky-50 p-4 text-sm leading-relaxed text-sky-800">
              Kode OTP telah dikirim ke:
              <strong className="mt-1 block break-all">{email}</strong>
            </div>

            <label className="block text-sm font-bold text-[#0B2948]">
              Kode OTP

              <input
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-xl font-bold tracking-[0.5em] text-[#0B2948] outline-none transition placeholder:text-slate-300 focus:border-[#00AFEF] focus:bg-white focus:ring-4 focus:ring-sky-100"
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
              <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

         
<button
  type="submit"
  disabled={busy || token.length !== 6}
  style={{
    background: token.length === 6
      ? 'linear-gradient(110deg, #005B8E 0%, #008FC5 50%, #00AFEF 100%)'
      : '#64748B',
    backgroundColor: token.length === 6 ? '#008FC5' : '#64748B',
    color: '#FFFFFF',
    WebkitTextFillColor: '#FFFFFF',
    border: '1px solid #00AFEF',
    opacity: token.length === 6 ? 1 : 0.65,
    boxShadow: busy
      ? '0 0 18px rgba(0,175,239,0.75), 0 0 38px rgba(0,175,239,0.45)'
      : token.length === 6
        ? '0 0 12px rgba(0,175,239,0.45), 0 0 28px rgba(0,175,239,0.25)'
        : 'none',
    WebkitAppearance: 'none',
    appearance: 'none',
  }}
  className="group relative !block !w-full overflow-hidden rounded-xl px-5 py-4 text-sm font-extrabold tracking-wide !text-white transition-all duration-300 hover:-translate-y-1 active:scale-[0.98] disabled:cursor-not-allowed"
>
  {/* CAHAYA BERJALAN */}
  {token.length === 6 && (
    <span
      className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[45%] animate-premium-shimmer"
      style={{
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.70), transparent)',
      }}
    />
  )}

  {/* EFEK GLOW LOADING */}
  {busy && (
    <span className="pointer-events-none absolute inset-0 z-[2] animate-pulse bg-white/15" />
  )}

  {/* TEKS DAN IKON */}
  <span
    className="relative z-10 flex items-center justify-center gap-2"
    style={{
      color: '#FFFFFF',
      WebkitTextFillColor: '#FFFFFF',
    }}
  >
    {busy ? (
      <>
        <LoaderCircle size={21} className="animate-spin" />
        Memproses Login...
      </>
    ) : (
      <>
        <ShieldCheck size={20} />
        Verifikasi dan Masuk
        <ArrowLeft size={17} className="rotate-180" />
      </>
    )}
  </span>
</button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
               setOtpSent(false);
setToken('');
setError('');
setMessage('');
setResendCountdown(0);
              }}
              className="w-full text-sm font-semibold text-[#008FC5] hover:underline"
            >
              Ganti alamat email
            </button>
<button
  type="button"
  disabled={busy || resendCountdown > 0}
  onClick={sendOtp}
  className={`w-full text-sm font-semibold transition ${
    busy || resendCountdown > 0
      ? 'cursor-not-allowed text-slate-400'
      : 'text-[#008FC5] hover:underline'
  }`}
>
  {resendCountdown > 0 ? (
    `Kirim ulang OTP dalam 00:${String(resendCountdown).padStart(2, '0')}`
  ) : (
    'Kirim ulang kode OTP'
  )}
</button>
          </form>
        )}

        {/* Security notice */}
        <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
            <ShieldCheck size={19} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#0B2948]">
              Akses Aman dan Terverifikasi
            </p>
            <p className="mt-1 text-[11px] text-slate-400">
              SPKA DIGITAL DPD 9 JEMBER
            </p>
          </div>
          <div className="ml-auto text-slate-300">
            <LockKeyhole size={17} />
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="mt-7 text-center text-xs text-slate-500">
        © 2026 SPKA DPD 9 Jember. Solidaritas dan Kesejahteraan.
      </p>
    </div>
  </main>
);
}
