
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronRight, ArrowRight } from 'lucide-react';

const menuItems = [
  { label: 'Beranda', href: '/' },
  { label: 'Profil', href: '/profil' },
  { label: 'Struktur Organisasi', href: '/struktur-organisasi' },
  { label: 'Berita', href: '/#berita' },
  { label: 'Pengumuman', href: '/#pengumuman' },
  { label: 'Galeri', href: '/#galeri' },
  { label: 'Kontak', href: '/#kontak' },
];

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">

        <Link href="/" className="flex shrink-0 items-center gap-3">
          <img
            src="/logo-spka.png"
            alt="Logo SPKA"
            className="h-14 w-20 object-contain"
          />
          <div>
            <div className="text-lg font-black tracking-wide text-[#00AFEF]">
              SPKA
            </div>
            <div className="text-[10px] font-bold tracking-[2px] text-slate-600">
              DPD 9 JEMBER
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-4 text-xs font-semibold text-slate-600 lg:flex xl:gap-5 xl:text-sm">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition hover:text-[#008FC5]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-lg bg-[#00AFEF] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#008FC5] sm:inline-flex"
          >
            Login Pengurus
            <ArrowRight size={16} className="ml-2" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isOpen}
            className="grid h-11 w-11 place-items-center rounded-lg border border-sky-200 text-[#008FC5] transition hover:bg-sky-50"
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 top-[77px] z-40 bg-slate-900/30"
          />

          <div className="absolute right-5 top-full z-50 mt-2 w-[min(340px,calc(100vw-40px))] overflow-hidden rounded-xl border border-sky-100 bg-white shadow-2xl lg:right-8">
            <div className="border-b border-sky-100 bg-sky-50 px-5 py-4">
              <p className="text-xs font-bold tracking-[2px] text-[#F58634]">
                NAVIGASI WEBSITE
              </p>
              <p className="mt-1 font-black text-[#007EAD]">
                SPKA DPD 9 JEMBER
              </p>
            </div>

            <nav className="p-2">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-[#008FC5]"
                >
                  {item.label}
                  <ChevronRight size={17} className="text-[#00AFEF]" />
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
