
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CalendarDays } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pengurus SPKA DPD 9 Jember Mengikuti Upacara Hari Bela Negara ke-78',
  description:
    'Pengurus SPKA DPD 9 Jember mengikuti upacara peringatan Hari Bela Negara ke-78 Tahun 2026 di Kantor Daop 9 Jember.',
  alternates: {
    canonical: '/berita/hari-bela-negara',
  },
};

export default function HariBelaNegaraPage() {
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
          {/* FOTO UTAMA */}
          <img
            src="/berita-hari-bela-negara-2.JPG"
            alt="Pengurus SPKA DPD 9 Jember dalam kegiatan peringatan Hari Bela Negara"
            className="max-h-[520px] w-full object-contain"
          />

          <div className="p-6 sm:p-10">
            <div className="text-xs font-black tracking-widest text-[#F58634]">
              KEGIATAN ORGANISASI
            </div>

            <h1 className="mt-4 text-3xl font-black leading-tight text-[#007EAD] sm:text-4xl">
              Pengurus SPKA DPD 9 Jember Mengikuti Upacara Peringatan Hari
              Bela Negara ke-78 Tahun 2026
            </h1>

            <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={18} />
              19 Desember 2026
            </div>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              <p>
                <strong>JEMBER, 19 Desember 2026</strong> – Pengurus
                Serikat Pekerja Kereta Api (SPKA) DPD 9 Jember mengikuti
                upacara peringatan Hari Bela Negara ke-78 Tahun 2026
                yang diselenggarakan di Kantor Daop 9 Jember.
              </p>

              <p>
                Keikutsertaan pengurus SPKA DPD 9 Jember dalam kegiatan
                tersebut merupakan bentuk partisipasi dalam memperingati
                Hari Bela Negara sekaligus menumbuhkan semangat kebangsaan,
                persatuan, dan tanggung jawab dalam kehidupan bermasyarakat
                serta lingkungan kerja.
              </p>

              <figure className="my-8">
                <img
                  src="/berita-hari-bela-negara-1.JPG"
                  alt="Suasana upacara peringatan Hari Bela Negara"
                  className="w-full rounded-xl object-contain shadow-md"
                />
                <figcaption className="mt-3 text-center text-sm italic text-slate-500">
                  Suasana upacara peringatan Hari Bela Negara di Kantor
                  Daop 9 Jember.
                </figcaption>
              </figure>

              <p>
                Peringatan Hari Bela Negara menjadi momentum untuk
                mengingat pentingnya semangat cinta tanah air, menjaga
                persatuan, dan berkontribusi sesuai dengan peran
                masing-masing.
              </p>

              <figure className="my-8">
                <img
                  src="/berita-hari-bela-negara-3.JPG"
                  alt="Dokumentasi kebersamaan pengurus SPKA DPD 9 Jember"
                  className="w-full rounded-xl object-contain shadow-md"
                />
                <figcaption className="mt-3 text-center text-sm italic text-slate-500">
                  Dokumentasi kebersamaan pengurus SPKA DPD 9 Jember.
                </figcaption>
              </figure>

              <p>
                Melalui kegiatan ini, SPKA DPD 9 Jember turut menunjukkan
                komitmen untuk terus membangun solidaritas, kebersamaan,
                dan semangat pengabdian dalam lingkungan perkeretaapian.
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
