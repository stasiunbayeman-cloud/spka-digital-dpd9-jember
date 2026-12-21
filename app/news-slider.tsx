
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const slides = [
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
    setActive((active - 1 + slides.length) % slides.length);
  };

  const next = () => {
    setActive((active + 1) % slides.length);
  };

  return (
    <section className="bg-slate-100 px-5 py-10 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-1 w-10 rounded-full bg-[#F58634]" />
          <span className="text-xs font-black tracking-[3px] text-[#007EAD]">
            BERITA UTAMA
          </span>
        </div>

        <div className="relative grid overflow-hidden rounded-2xl bg-[#006B96] shadow-xl lg:grid-cols-2">
          <div className="relative min-h-[260px] lg:min-h-[420px]">
            <img
              src={current.image}
              alt={current.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </div>

          <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
            <span className="mb-4 w-fit rounded-full bg-[#F58634] px-4 py-2 text-[10px] font-black tracking-widest">
              {current.category}
            </span>

            <p className="text-sm text-white/70">{current.date}</p>

            <h2 className="mt-4 text-2xl font-black leading-tight sm:text-3xl">
              {current.title}
            </h2>

            <p className="mt-5 leading-7 text-white/85">
              {current.description}
            </p>

            <Link
              href={current.href}
              className="mt-7 inline-flex w-fit items-center rounded-lg bg-white px-5 py-3 font-bold text-[#007EAD] transition hover:bg-[#FFD0A8]"
            >
              Baca Selengkapnya
              <ArrowRight size={18} className="ml-2" />
            </Link>

            <div className="mt-9 flex items-center gap-3">
              <button
                onClick={previous}
                aria-label="Berita sebelumnya"
                className="rounded-full border border-white/40 p-2 transition hover:bg-white/20"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex items-center gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.title}
                    onClick={() => setActive(index)}
                    aria-label={`Tampilkan berita ${index + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      active === index
                        ? 'w-8 bg-[#F58634]'
                        : 'w-2 bg-white/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Berita berikutnya"
                className="rounded-full border border-white/40 p-2 transition hover:bg-white/20"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
