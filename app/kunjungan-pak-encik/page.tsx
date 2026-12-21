
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CalendarDays } from 'lucide-react';

export const metadata: Metadata = {
  title: 'SPKA DPD 9 Jember Jenguk Pak Encik di Jember Klinik',
  description:
    'Kunjungan pengurus SPKA DPD 9 Jember sebagai bentuk kepedulian dan solidaritas kepada Pak Encik.',
  alternates: {
    canonical: '/berita/kunjungan-pak-encik',
  },
};

export default function KunjunganPakEncikPage() {
  return (
    <main className="min-h-screen bg-sky-50">
      <div className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 font-semibold text-[#008FC5] hover:text-[#F58634]"
        >
          <ArrowLeft size={18} />
          Kembali ke Beranda
        </Link>

        <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
          {/* FOTO UTAMA ARTIKEL */}
          <img
            src="/kunjungan-pak-encik-4.JPG.JPG"
            alt="Dokumentasi kunjungan pengurus SPKA DPD 9 Jember kepada Pak Encik"
            className="max-h-[520px] w-full object-contain"
          />

          <div className="p-6 sm:p-10">
            <div className="text-xs font-black tracking-widest text-[#F58634]">
              KEGIATAN ORGANISASI
            </div>

            <h1 className="mt-4 text-3xl font-black leading-tight text-[#007EAD] sm:text-4xl">
              SPKA DPD 9 Jember Tunjukkan Kepedulian, Jenguk Pak Encik di Jember Klinik
            </h1>

            <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={18} />
              Kegiatan kepedulian SPKA
            </div>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              <p>
                Sebagai bentuk kepedulian dan solidaritas antarpekerja,
                pengurus SPKA DPD 9 Jember melakukan kunjungan untuk
                menjenguk Pak Encik yang sedang menjalani perawatan
                di Jember Klinik.
              </p>

              <p>
                Kunjungan tersebut dilakukan oleh anggota pengurus
                SPKA DPD 9 Jember, yaitu Bapak Anton, Hendra, Rusdi,
                Alief, dan dr. Yoka. Kehadiran mereka merupakan wujud
                perhatian dan dukungan organisasi kepada sesama pekerja.
              </p>

              <figure className="my-8">
                <img
                  src="/kunjungan-pak-encik-1.webp.JPG"
                  alt="Dokumentasi kunjungan pengurus SPKA"
                  className="w-full rounded-xl object-contain shadow-md"
                />
                <figcaption className="mt-3 text-center text-sm italic text-slate-500">
                  Dokumentasi kunjungan pengurus SPKA DPD 9 Jember.
                </figcaption>
              </figure>

              <p>
                Melalui kunjungan ini, SPKA DPD 9 Jember ingin
                menunjukkan bahwa nilai solidaritas dan kebersamaan
                tidak hanya diwujudkan melalui kegiatan organisasi,
                tetapi juga melalui kepedulian terhadap sesama anggota
                dan pekerja.
              </p>

              <figure className="my-8">
                <img
                  src="/kunjungan-pak-encik-2.JPG.JPG"
                  alt="Anggota SPKA dalam kegiatan kunjungan"
                  className="w-full rounded-xl object-contain shadow-md"
                />
                <figcaption className="mt-3 text-center text-sm italic text-slate-500">
                  Anggota SPKA DPD 9 Jember turut hadir dalam kunjungan.
                </figcaption>
              </figure>

              <figure className="my-8">
                <img
                  src="/kunjungan-pak-encik-3.webp.JPG"
                  alt="Dokumentasi kegiatan kepedulian SPKA"
                  className="w-full rounded-xl object-contain shadow-md"
                />
                <figcaption className="mt-3 text-center text-sm italic text-slate-500">
                  Dokumentasi kebersamaan dalam kegiatan kunjungan.
                </figcaption>
              </figure>

              <p>
                SPKA DPD 9 Jember berharap Pak Encik diberikan
                kelancaran dalam menjalani perawatan dan segera
                diberikan kesembuhan.
              </p>

              <p className="font-bold text-[#007EAD]">
                Solidaritas bukan sekadar semboyan, tetapi diwujudkan
                melalui kepedulian dan kebersamaan.
              </p>
            </div>

            <div className="mt-10 border-t border-slate-100 pt-6">
              <p className="font-bold text-[#007EAD]">
                SPKA DPD 9 JEMBER
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Solidaritas • Profesionalitas • Kesejahteraan
              </p>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
