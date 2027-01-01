
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
    {
    category: 'UCAPAN ORGANISASI',
    title: 'Selamat Tahun Baru 2027, Keluarga Besar SPKA DPD 9 Jember',
    date: '1 Januari 2027',
    description:
      'DPD 9 Jember mengucapkan Selamat Tahun Baru 2027. Semoga tahun ini membawa kebahagiaan, kesuksesan, dan harapan baru bagi seluruh keluarga besar SPKA.',
    image: '/ucapan-tahun-baru-2027-spka-dpd9.jpg',
    href: '#flyer-pengumuman',
  },
  {
    category: 'KEGIATAN OLAHRAGA',
    title: 'FORFEO SPKA 2027, Ajang Silaturahmi dan Kebersamaan Pekerja Perkeretaapian',
    date: '5 Januari 2027',
    description:
      'SPKA menggelar Mini Soccer bersama SPKAI Services di Jember Mini Soccer. Kegiatan ini melibatkan 3 tim SPKA dan 1 tim SPKAI Services sebagai wujud solidaritas, sportivitas, dan kebersamaan antarpekerja.',
    image: '/forfeo-spka-mini-soccer-2027.JPG',
    href: '/pengumuman',
  },

  {
    category: 'KEGIATAN ORGANISASI',
    title:
      'Pengurus SPKA DPD 9 Jember Mengikuti Upacara Peringatan Hari Bela Negara ke-78 Tahun 2026',
    date: '19 Desember 2026',
    description:
      'Partisipasi pengurus SPKA DPD 9 Jember dalam upacara peringatan Hari Bela Negara di Kantor Daop 9 Jember.',
    image: '/berita-hari-bela-negara-2.JPG',
    href: '/berita/hari-bela-negara',
  },
  {
    category: 'KEGIATAN ORGANISASI',
    title:
      'SPKA DPD 9 Jember Tunjukkan Kepedulian, Jenguk Pak Encik di Jember Klinik',
    date: 'Kegiatan kepedulian SPKA',
    description:
      'Wujud solidaritas dan kepedulian pengurus SPKA DPD 9 Jember kepada sesama pekerja.',
    image: '/kunjungan-pak-encik-4.JPG.JPG',
    href: '/berita/kunjungan-pak-encik',
  },
  {
    category: 'BERITA ORGANISASI',
    title:
      'Indra Dwi Kusuma Terpilih sebagai Ketua SPKA DPD 9 Jember Periode 2026–2029',
    date: '7 Desember 2026',
    description:
      'Kepemimpinan baru untuk memperkuat solidaritas, profesionalisme, dan kesejahteraan anggota SPKA DPD 9 Jember.',
    image: '/berita-indra-dwi-kusuma.webp',
    href: '/berita/indra-dwi-kusuma',
  },
];

export default function NewsSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const current = slides[active];

  const previous = () => {
    setActive((current) => (current - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setActive((current) => (current + 1) % slides.length);
  };

  return (
    <section className="overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100 px-4 py-8 sm:px-5 sm:py-10 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-7xl">

        {/* JUDUL BAGIAN */}
        <div className="mb-5 flex items-center gap-3 sm:mb-6">
          <span className="h-1 w-9 rounded-full bg-[#F58634] sm:w-10" />
          <span className="text-[10px] font-black tracking-[2.5px] text-[#007EAD] sm:text-xs sm:tracking-[3px]">
            BERITA UTAMA
          </span>
        </div>

        {/* KARTU BERITA */}
        <div className="relative grid overflow-hidden rounded-2xl bg-[#006B96] shadow-xl shadow-slate-900/10 sm:rounded-3xl lg:grid-cols-2">

          {/* GAMBAR BERITA */}
          <div className="relative h-[230px] overflow-hidden sm:h-[320px] lg:h-full lg:min-h-[440px]">
            <img
              src={current.image}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

            {/* LABEL GAMBAR */}
            <div className="absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
              <span className="rounded-full border border-white/30 bg-black/30 px-3 py-1.5 text-[9px] font-bold tracking-wider text-white backdrop-blur-md sm:text-[10px]">
                SPKA DPD 9 JEMBER
              </span>
            </div>
          </div>

          {/* KONTEN BERITA */}
          <div className="flex flex-col justify-center px-5 py-6 text-white sm:px-9 sm:py-9 lg:px-12 lg:py-12">

            {/* KATEGORI */}
            <span className="mb-3 w-fit rounded-full bg-[#F58634] px-3.5 py-2 text-[9px] font-black tracking-widest sm:mb-4 sm:px-4 sm:text-[10px]">
              {current.category}
            </span>

            {/* TANGGAL */}
            <p className="text-xs font-medium text-white/70 sm:text-sm">
              {current.date}
            </p>

            {/* JUDUL */}
            <h2 className="mt-3 text-[21px] font-black leading-snug tracking-tight sm:mt-4 sm:text-3xl sm:leading-tight lg:text-[34px]">
              {current.title}
            </h2>

            {/* DESKRIPSI */}
            <p className="mt-3 text-[13px] leading-6 text-white/85 sm:mt-5 sm:text-base sm:leading-7">
              {current.description}
            </p>

            {/* TOMBOL BACA */}
            <Link
              href={current.href}
              className="mt-5 inline-flex min-h-11 w-fit items-center rounded-xl bg-white px-4 py-3 text-xs font-extrabold text-[#007EAD] shadow-md transition hover:bg-[#FFD0A8] active:scale-[0.98] sm:mt-7 sm:px-5 sm:text-sm"
            >
              Baca Selengkapnya
              <ArrowRight size={17} className="ml-2" />
            </Link>

            {/* NAVIGASI SLIDER */}
            <div className="mt-7 flex items-center justify-between border-t border-white/15 pt-5 sm:mt-9 sm:justify-start sm:gap-4 sm:pt-6">

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Berita sebelumnya"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white transition hover:bg-white/20 active:scale-95 sm:h-11 sm:w-11"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={next}
                  aria-label="Berita berikutnya"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/40 text-white transition hover:bg-white/20 active:scale-95 sm:h-11 sm:w-11"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

              {/* INDIKATOR SLIDE */}
              <div className="flex items-center gap-2 sm:ml-1">
                {slides.map((slide, index) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Tampilkan berita ${index + 1}`}
                    aria-current={active === index ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active === index
                        ? 'w-8 bg-[#F58634]'
                        : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>

              <span className="text-[10px] font-bold tracking-wider text-white/60 sm:hidden">
                {active + 1} / {slides.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
