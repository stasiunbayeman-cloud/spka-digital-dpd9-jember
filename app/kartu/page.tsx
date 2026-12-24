
import { redirect } from "next/navigation";
import { Shell } from "@/components/shell";
import { createClient } from "@/lib/supabase/server";
import {
  CreditCard,
  ShieldCheck,
  LockKeyhole,
  Sparkles,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function Cards() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <Shell mode="member">
      <div className="mx-auto max-w-5xl space-y-6">

        {/* HEADER */}
       <section
  className="relative isolate overflow-hidden rounded-3xl p-5 text-white shadow-[0_18px_50px_rgba(11,41,72,0.18)] sm:p-8"
  style={{
    background: "linear-gradient(135deg, #0B2948 0%, #10466D 52%, #008FC5 100%)",
  }}
>
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-sky-300/10 blur-3xl" />

          <div className="relative">
            <div className="text-[10px] font-bold tracking-[0.22em] text-sky-200 sm:text-xs">
              SPKA DIGITAL • DPD 9 JEMBER
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black tracking-tight sm:text-4xl">
                  Kartu Anggota Digital
                </h1>
                <p className="mt-2 max-w-lg text-xs leading-6 text-blue-100 sm:text-sm">
                  Akses informasi dan identitas keanggotaan SPKA
                  melalui kartu anggota digital.
                </p>
              </div>

              <div className="hidden rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-sm sm:block">
                <CreditCard size={38} />
              </div>
            </div>

            <div className="mt-6 border-t border-white/20 pt-4">
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 shadow-sm backdrop-blur-sm">
                <ShieldCheck size={18} className="shrink-0 text-[#FFD08A]" />
                <span className="text-xs font-semibold tracking-wide text-white sm:text-sm">
                  Layanan Kartu Resmi Anggota SPKA
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* INFORMASI KARTU */}
        <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-sky-100 p-3 text-[#008FC5]">
                <CreditCard size={23} />
              </div>
              <div>
                <h2 className="font-extrabold text-[#0B2948]">
                  Kartu Anggota Saya
                </h2>
                <p className="text-xs text-slate-500">
                  Informasi penerbitan kartu digital.
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <div className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-sky-100 text-[#008FC5]">
                <LockKeyhole size={30} />
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-[#0B2948]">
                Kartu Digital Belum Tersedia
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Modul penerbitan kartu anggota sedang dipersiapkan.
                Desain dan data kartu akan mengikuti format resmi
                KTA SPKA.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-700">
                <Sparkles size={14} />
                Dalam tahap pengembangan
              </div>
            </div>
          </div>
        </section>

      </div>
    </Shell>
  );
}
