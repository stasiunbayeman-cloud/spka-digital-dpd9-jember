
'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Mail, LoaderCircle, ShieldCheck } from 'lucide-react';

export default function ResetRequestPage() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function sendReset() {
    if (loading) return;

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(
        'stasiunbayeman@gmail.com',
        {
          redirectTo: 'https://www.spka9jember.id/reset-password',
        }
      );

      if (error) throw error;

      setMessage(
        'Email pemulihan berhasil dikirim. Silakan periksa inbox Admin.'
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Gagal mengirim email pemulihan.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07182B] px-5 py-10">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl">

        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-50 text-[#008FC5]">
          <Mail size={30} />
        </div>

        <h1 className="text-2xl font-black text-[#0B2948]">
          Pemulihan Akun Admin
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-500">
          Kirim tautan pemulihan ke email Admin SPKA Digital.
        </p>

        <p className="mt-5 rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-700">
          stasiunbayeman@gmail.com
        </p>

        {message && (
          <p className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-700">
            {message}
          </p>
        )}

        {error && (
          <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          onClick={sendReset}
          disabled={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#008FC5] px-5 py-4 text-sm font-bold text-white disabled:opacity-60"
        >
          {loading ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <ShieldCheck size={19} />
          )}

          Kirim Email Pemulihan
        </button>

      </div>
    </main>
  );
}
