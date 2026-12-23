
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import Image from 'next/image';
import { LogOut, UserRound } from 'lucide-react';

export default async function AnggotaDashboard() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  async function logout() {
    'use server';

    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect('/login');
  }

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <Image
              src="/logo-spka.png"
              alt="Logo SPKA"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
            />
            <div>
              <p className="font-bold text-[#0B2948]">
                SPKA DIGITAL
              </p>
              <p className="text-xs text-slate-500">
                Portal Anggota DPD 9 Jember
              </p>
            </div>
          </div>

          <form action={logout}>
            <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              <LogOut size={16} />
              Keluar
            </button>
          </form>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="rounded-2xl bg-gradient-to-r from-[#0B2948] to-[#008FC5] p-8 text-white shadow-lg">
          <p className="text-sm font-medium text-sky-100">
            PORTAL ANGGOTA
          </p>
          <h1 className="mt-3 text-2xl font-bold">
            Selamat Datang!
          </h1>
          <p className="mt-2 text-sm text-sky-100">
            Anda berhasil masuk ke Portal Anggota SPKA DPD 9 Jember.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
              <UserRound size={24} />
            </div>
            <div>
              <h2 className="font-bold text-[#0B2948]">
                Informasi Akun
              </h2>
              <p className="text-sm text-slate-500">
                Email yang digunakan untuk masuk
              </p>
            </div>
          </div>

          <p className="mt-5 break-all rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
            {user.email}
          </p>
        </div>
      </section>
    </main>
  );
}
