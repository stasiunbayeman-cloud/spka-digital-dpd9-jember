
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronRight, ArrowRight, LockKeyhole } from 'lucide-react';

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
    <header className="sticky top-0 z-30 border-b border-sky-100 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-2 sm:px-5 sm:py-3 lg:px-8">

        {/* LOGO */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3"
        >
          <img
            src="/logo-spka.png"
            alt="Logo SPKA"
            className="h-11 w-16 object-contain sm:h-14 sm:w-20"
          />

          <div>
            <div className="text-base font-black tracking-wide text-[#00AFEF] sm:text-lg">
              SPKA
            </div>
            <div className="whitespace-nowrap text-[9px] font-bold tracking-[1.5px] text-slate-600 sm:text-[10px] sm:tracking-[2px]">
              DPD 9 JEMBER
            </div>
          </div>
        </Link>

        {/* MENU DESKTOP */}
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

        {/* TOMBOL KANAN */}
        <div className="flex shrink-0 items-center gap-3">

          <Link
            href="/login"
            className="hidden rounded-lg bg-[#00AFEF] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#008FC5] sm:inline-flex"
          >
            Login Anggota
            <ArrowRight size={16} className="ml-2" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isOpen}
            className="grid h-10 w-10 place-items-center rounded-xl border border-sky-200 bg-white text-[#008FC5] transition hover:bg-sky-50 sm:h-11 sm:w-11"
          >
            {isOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* LAPISAN PENUTUP MENU */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 bg-slate-950/30"
          />

          {/* DROPDOWN */}
        <div className="absolute right-3 top-full z-50 mt-2 w-[min(340px,calc(100vw-24px))] max-h-[calc(100dvh-90px)] overflow-y-auto overscroll-contain rounded-2xl border border-sky-100 bg-white shadow-2xl sm:right-5 lg:right-8">

            <div className="border-b border-sky-100 bg-gradient-to-r from-sky-50 to-white px-5 py-4">
              <p className="text-[10px] font-bold tracking-[2px] text-[#F58634]">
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
                  className="flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-sky-50 hover:text-[#008FC5]"
                >
                  {item.label}
                  <ChevronRight size={17} className="text-[#00AFEF]" />
                </Link>
              ))}
            </nav>

            {/* AKSES LOGIN */}
            <div className="border-t border-slate-100 bg-slate-50/70 p-4">
              <p className="mb-3 px-1 text-[10px] font-bold tracking-[2px] text-slate-400">
                AKSES PORTAL
              </p>

              <div className="space-y-2">
                {/* LOGIN ANGGOTA */}
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between rounded-xl bg-gradient-to-r from-[#008FC5] to-[#00AFEF] px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-sky-500/20 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <span>Login Anggota</span>
                  <ArrowRight size={17} />
                </Link>

                {/* LOGIN ADMIN */}
                <Link
                  href="/login/admin"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-[#0B2948] bg-[#0B2948] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#123B60]"
                >
                  <span className="flex items-center gap-2">
                    <LockKeyhole size={16} />
                    Login Admin
                  </span>
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>

          </div>
        </>
      )}
    </header>
  );
}
