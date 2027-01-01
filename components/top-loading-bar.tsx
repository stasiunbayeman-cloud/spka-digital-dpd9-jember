
'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export default function TopLoadingBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();

  const [visible, setVisible] = useState(false);
  const [complete, setComplete] = useState(false);

  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function startLoading() {
    if (timer.current) {
      clearTimeout(timer.current);
    }

    setComplete(false);
    setVisible(true);
  }

  // Mendeteksi navigasi melalui Link dan tautan biasa.
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement;
      const anchor = target.closest('a');

      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const url = new URL(anchor.href, window.location.href);

      if (url.origin !== window.location.origin) return;

      // Abaikan perpindahan hash pada halaman yang sama.
      if (
        url.pathname === window.location.pathname &&
        url.search === window.location.search
      ) {
        return;
      }

      startLoading();
    }

    function handlePopState() {
      startLoading();
    }

    document.addEventListener('click', handleClick, true);
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Menghentikan animasi ketika halaman tujuan selesai berpindah.
  useEffect(() => {
    if (!visible) return;

    setComplete(true);

    timer.current = setTimeout(() => {
      setVisible(false);
      setComplete(false);
    }, 350);

    return () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    };
  }, [pathname, search]);

  if (!visible) return null;

  return (
    <div
      className="fixed left-0 right-0 top-0 z-[9999] h-[3px] overflow-hidden"
      aria-label="Memuat halaman"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={complete ? 100 : undefined}
    >
      <div
        className="h-full rounded-r-full bg-gradient-to-r from-[#008FC5] via-[#00AFEF] to-[#67D8FF]"
        style={{
          width: complete ? '100%' : '38%',
          animation: complete
            ? 'none'
            : 'topLoadingSweep 1.2s ease-in-out infinite',
          transition: complete ? 'width 300ms ease-out' : 'none',
          boxShadow: '0 0 10px rgba(0,175,239,0.65)',
        }}
      />

      <style jsx>{`
        @keyframes topLoadingSweep {
          0% {
            transform: translateX(-110%);
          }
          100% {
            transform: translateX(280%);
          }
        }
      `}</style>
    </div>
  );
}
