
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CalendarDays } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Indra Dwi Kusuma Terpilih sebagai Ketua SPKA DPD 9 Jember',
  description:
    'Indra Dwi Kusuma terpilih sebagai Ketua SPKA DPD 9 Jember periode 2026–2029 pada 7 Desember 2026.',
  alternates: {
    canonical: '/berita/indra-dwi-kusuma',
  },
};

export default function BeritaIndraPage() {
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
            src="/berita-indra-dwi-kusuma.webp"
            alt="Dokumentasi Indra Dwi Kusuma sebagai Ketua SPKA DPD 9 Jember"
            className="max-h-[520px] w-full object-contain"
          />

          <div className="p-6 sm:p-10">
            <div className="text-xs font-black tracking-widest text-[#F58634]">
              BERITA ORGANISASI
            </div>

            <h1 className="mt-4 text-3xl font-black leading-tight text-[#007EAD] sm:text-4xl">
              Indra Dwi Kusuma Terpilih sebagai Ketua SPKA DPD 9 Jember
              Periode 2026–2029
            </h1>

            <div className="mt-5 flex items-center gap-2 text-sm text-slate-500">
              <CalendarDays size={18} />
              7 Desember 2026
            </div>

            <div className="mt-8 space-y-5 text-base leading-8 text-slate-600">
              <p>
                <strong>JEMBER, 7 Desember 2026</strong> – Indra Dwi Kusuma
                terpilih sebagai Ketua Serikat Pekerja Kereta Api (SPKA)
                DPD 9 Jember untuk periode kepengurusan 2026–2029.
              </p>

              <p>
                Terpilihnya Indra Dwi Kusuma menjadi awal kepemimpinan
                baru yang diharapkan mampu memperkuat solidaritas,
                meningkatkan kebersamaan, serta mendorong organisasi
                agar semakin solid, profesional, dan berorientasi pada
                kesejahteraan anggota.
              </p>

              {/* FOTO DOKUMENTASI MUSDA LUB */}
              <figure className="my-8">
                <img
                  src="/berita-indra-musdalub.webp.JPG"
                  alt="Suasana kegiatan Musyawarah Daerah Luar Biasa SPKA DPD 9 Jember"
                  className="w-full rounded-xl object-contain shadow-md"
                />
                <figcaption className="mt-3 text-center text-sm italic text-slate-500">
                  Suasana kegiatan Musyawarah Daerah Luar Biasa (MUSDALUB)
                  SPKA DPD 9 Jember.
                </figcaption>
              </figure>

              <p>
                Kepemimpinan baru ini diharapkan dapat memperkuat peran
                SPKA DPD 9 Jember dalam menampung aspirasi, memperjuangkan
                kepentingan anggota, serta membangun komunikasi yang baik
                di lingkungan organisasi.
              </p>

              {/* FOTO DOKUMENTASI BENDERA */}
              <figure className="my-8">
                <img
                  src="/berita-indra-bendera-spka.webp.JPG"
                  alt="Dokumentasi pengibaran bendera Merah Putih dan bendera SPKA"
                  className="w-full rounded-xl object-contain shadow-md"
                />
                <figcaption className="mt-3 text-center text-sm italic text-slate-500">
                  Dokumentasi bendera Merah Putih dan bendera SPKA dalam
                  kegiatan organisasi.
                </figcaption>
              </figure>

              <p>
                Dengan dukungan seluruh pengurus dan anggota, SPKA DPD 9
                Jember diharapkan terus berkembang dan memberikan
                kontribusi nyata bagi pekerja perkeretaapian.
              </p>

              <p className="font-bold text-[#007EAD]">
                Selamat dan sukses kepada Indra Dwi Kusuma. Semoga amanah
                dalam menjalankan tugas serta membawa SPKA DPD 9 Jember
                semakin maju, solid, dan sejahtera.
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
