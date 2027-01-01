
import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import OrganizationSchema from './organization-schema';
import { Suspense } from 'react';
import TopLoadingBar from '@/components/top-loading-bar';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.spka9jember.id'),

  title: {
    default: 'SPKA DPD 9 Jember | Serikat Pekerja Kereta Api',
    template: '%s | SPKA DPD 9 Jember',
  },

  description:
    'Website resmi SPKA DPD 9 Jember, Serikat Pekerja Kereta Api. Pusat informasi organisasi, profil, berita kegiatan, pengumuman, dokumentasi, dan informasi pekerja perkeretaapian wilayah Daop 9 Jember.',

  applicationName: 'SPKA DPD 9 Jember',

  keywords: [
    'SPKA',
    'SPKA DPD 9 Jember',
    'Serikat Pekerja Kereta Api',
    'SPKA Jember',
    'SPKA Daop 9',
    'Pekerja Kereta Api Jember',
    'Organisasi SPKA',
  ],

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'SPKA DPD 9 Jember | Serikat Pekerja Kereta Api',
    description:
      'Portal informasi resmi SPKA DPD 9 Jember. Mengenal organisasi, berita kegiatan, pengumuman, dan dokumentasi Serikat Pekerja Kereta Api.',
    url: 'https://www.spka9jember.id',
    siteName: 'SPKA DPD 9 Jember',
    locale: 'id_ID',
    type: 'website',
  },

  twitter: {
    card: 'summary',
    title: 'SPKA DPD 9 Jember | Serikat Pekerja Kereta Api',
    description:
      'Portal informasi SPKA DPD 9 Jember, Serikat Pekerja Kereta Api.',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="id">
   <body>
  <Suspense fallback={null}>
    <TopLoadingBar />
  </Suspense>

  <OrganizationSchema />
  {children}
</body>
    </html>
  );
}
