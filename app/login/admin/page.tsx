
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import {
  LockKeyhole,
  ShieldCheck,
  LoaderCircle,
  Eye,
  EyeOff,
  ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

const ADMIN_USER_ID = '82b4c1c4-173d-4a0f-839b-240db31273e0';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setError('');

    try {
      const supabase = createClient();

      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        console.error('SUPABASE LOGIN ERROR:', loginError);
        setError(`Login gagal: ${loginError.message}`);
        return;
      }

      if (!data.user || data.user.id !== ADMIN_USER_ID) {
        await supabase.auth.signOut();
        setError('Akun ini tidak memiliki hak akses Administrator.');
        return;
      }

      // Pastikan sesi login benar-benar terbentuk.
      const { data: sessionData, error: sessionError } =
        await supabase.auth.getSession();

      if (sessionError || !sessionData.session) {
        console.error('SESSION ERROR:', sessionError);
        setError('Sesi login belum terbentuk. Silakan coba kembali.');
        return;
      }

      // Pastikan identitas sesi adalah Admin.
      if (sessionData.session.user.id !== ADMIN_USER_ID) {
        await supabase.auth.signOut();
        setError('Identitas Administrator tidak sesuai.');
        return;
      }

      // Arahkan ke Dashboard.
      router.replace('/dashboard');
      router.refresh();

    } catch (err) {
      console.error('ADMIN LOGIN ERROR:', err);
      setError('Terjadi kesalahan saat login. Silakan coba kembali.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07182B] px-5 py-12">

      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#00AFEF]/20 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-[#008FC5]/20 blur-[100px]" />

      <div className="relative z-10 w-full max-w-[460px]">

        <div className="mb-7 text-center">
          <p className="text-xs font-bold tracking-[0.35em] text-[#00AFEF]">
            SPKA DIGITAL
          </p>
          <p className="mt-2 text-sm text-slate-400">
            Administrator Portal
          </p>
        </div>

        <div className="rounded-[28px] border border-white/60 bg-white p-7 shadow-[0_25px_80px_rgba(0,0,0,0.35)] sm:p-10">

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

          <div className="mb-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1.5 text-xs font-bold text-[#008FC5]">
              <ShieldCheck size={15} />
              AREA KHUSUS ADMINISTRATOR
            </div>

            <h1 className="text-[28px] font-extrabold tracking-tight text-[#0B2948]">
              Login Admin
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Masuk menggunakan akun administrator SPKA DPD 9 Jember.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">

            <label className="block text-sm font-bold text-[#0B2948]">
              Email Administrator

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                placeholder="Email administrator"
                disabled={busy}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#00AFEF] focus:bg-white focus:ring-4 focus:ring-sky-100"
              />
            </label>

            <label className="block text-sm font-bold text-[#0B2948]">
              Password

              <div className="relative mt-2">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  placeholder="Masukkan password"
                  disabled={busy}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 pr-12 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#00AFEF] focus:bg-white focus:ring-4 focus:ring-sky-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#008FC5]"
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </label>

            {error && (
              <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={busy || !email.trim() || !password}
              style={{
                background: busy
                  ? '#006F9D'
                  : 'linear-gradient(110deg, #005B8E 0%, #008FC5 50%, #00AFEF 100%)',
                color: '#FFFFFF',
                WebkitTextFillColor: '#FFFFFF',
                border: '1px solid #00AFEF',
                opacity: busy || !email.trim() || !password ? 0.75 : 1,
              }}
              className="relative block w-full overflow-hidden rounded-xl px-5 py-4 text-sm font-extrabold tracking-wide shadow-lg shadow-sky-500/20 transition-all duration-300 hover:-translate-y-0.5 disabled:cursor-not-allowed"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {busy ? (
                  <>
                    <LoaderCircle size={20} className="animate-spin" />
                    Memverifikasi Admin...
                  </>
                ) : (
                  <>
                    <LockKeyhole size={18} />
                    Masuk ke Dashboard Admin
                  </>
                )}
              </span>
            </button>
          </form>

          <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-600">
              <ShieldCheck size={19} />
            </div>

            <div>
              <p className="text-xs font-bold text-[#0B2948]">
                Akses Administrator Terbatas
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Sistem keamanan SPKA DIGITAL
              </p>
            </div>

            <div className="ml-auto text-slate-300">
              <LockKeyhole size={17} />
            </div>
          </div>
        </div>

        <Link
          href="/"
          className="mt-7 flex items-center justify-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Kembali ke Website SPKA
        </Link>

        <p className="mt-5 text-center text-xs text-slate-500">
          © 2026 SPKA DPD 9 Jember
        </p>
      </div>
    </main>
  );
}
