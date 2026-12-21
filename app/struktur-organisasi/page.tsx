
import type { Metadata } from 'next';
import StrukturOrganisasi from './struktur-organisasi';

export const metadata: Metadata = {
  title: 'Struktur Organisasi',
  description:
    'Susunan pengurus SPKA DPD 9 Jember periode 2026–2029.',
  alternates: {
    canonical: '/struktur-organisasi',
  },
};

export default function StrukturOrganisasiPage() {
  return <StrukturOrganisasi />;
}

