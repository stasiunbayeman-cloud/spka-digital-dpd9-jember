
'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Users,
  Network,
  MapPin,
  ShieldCheck,
  BriefcaseBusiness,
  Scale,
  HeartHandshake,
  Megaphone,
  Trophy,
  Shield,
  MessageSquareText,
} from 'lucide-react';

const leaders = [
  { role: 'Ketua DPD', name: 'Indra Dwi Kusuma' },
  { role: 'Ketua 1', name: 'Bagus Taufiqurrohman' },
  { role: 'Ketua 2', name: 'Ahmad Zahroni' },
  { role: 'Ketua 3', name: 'Aris Rimbawan' },
];

const secretariat = [
  { role: 'Sekretaris 1', name: 'Rusdi Kurniawan' },
  { role: 'Sekretaris 2', name: 'Maulana Yahya Bimaseno' },
];

const treasurers = [
  { role: 'Bendahara 1', name: 'Supriyadi' },
  { role: 'Bendahara 2', name: 'Daniel Dwi N' },
];

const departments = [
  {
    number: 1,
    title: 'Organisasi, Kaderisasi & Keanggotaan',
    leader: 'Imam Arifin Gozali',
    icon: Users,
    summary: 'Pengelolaan organisasi, kaderisasi, dan administrasi keanggotaan.',
    members: [
      ['Seksi Acara', 'Welli Ananda'],
      ['Seksi Kegiatan', 'Bimo Eko Ardi P'],
      ['Seksi Pengembangan SDM', 'Faqih Putra Darmawan'],
      ['Seksi Data Anggota & Sistem Organisasi', 'Machrus Izunnahdi'],
      ['Seksi Pekerja Muda', 'Gianini Hemalila'],
    ],
  },
  {
    number: 2,
    title: 'Advokasi Hukum & Hubungan Industrial',
    leader: 'Lucky Andrea',
    icon: Scale,
    summary: 'Pendampingan hukum anggota, pengawasan PKB, dan hubungan industrial.',
    members: [
      ['Seksi Pembelaan & Pendampingan Anggota', 'Agus Permana Putra'],
      ['Seksi Pengawasan PKB & Regulasi', 'Pristian Eko N'],
      ['Seksi LKS Bipartit', 'Fandy Prabowo Eka'],
      ['Seksi Hubungan Industrial', 'Eryko Septiady D'],
    ],
  },
  {
    number: 3,
    title: 'Kesejahteraan, K3 & Sosial',
    leader: 'Dr. Yoka Bismayuda P',
    icon: HeartHandshake,
    summary: 'Pengawalan kesejahteraan, keselamatan kerja, kesehatan, dan solidaritas sosial.',
    members: [
      ['Seksi Kesejahteraan & Ekonomi', 'Hermawan'],
      ['Seksi Keselamatan Kerja', 'Didit TNC'],
      ['Seksi Kesehatan Kerja', 'Utbah Yusroni M'],
      ['Seksi Sosial dan Tanggap Bencana', 'Ogy Chandra R'],
    ],
  },
  {
    number: 4,
    title: 'Komunikasi, Media & Humas',
    leader: "Moch Ma'ruf",
    icon: Megaphone,
    summary: 'Publikasi digital, konten visual, dan hubungan kelembagaan.',
    members: [
      ['Seksi Publikasi Digital', 'A Nizar'],
      ['Seksi Hubungan Eksternal', 'Fahmi Agus PS'],
      ['Seksi Design Grafis dan Konten Visual', 'Bagus DS'],
    ],
  },
  {
    number: 5,
    title: 'Minat Bakat, Olahraga, Seni & Pekerja Perempuan',
    leader: 'Alief Ibnu Afandi',
    icon: Trophy,
    summary: 'Pengembangan minat bakat, olahraga, seni, dan perlindungan pekerja perempuan.',
    members: [
      ['Seksi Olahraga', 'Jefri Pradiansyah'],
      ['Seksi Kesenian dan Hobi Kreatif', 'Eza Widi Andika'],
      ['Seksi Pekerja Perempuan', 'Ariestia Ika W'],
    ],
  },
  {
    number: 6,
    title: 'Keamanan dan Protokoler',
    leader: 'Aris Dwi Wicaksono',
    icon: Shield,
    summary: 'Pengamanan agenda organisasi, deteksi dini, dan koordinasi tanggap darurat.',
    members: [
      ['Seksi Pengaman Agenda & Satgas Organisasi', 'Nofian Bagus W'],
      ['Seksi Tanggap Darurat & Koordinasi Lintas Barat', 'Prasetyo Eko H'],
      ['Seksi Tanggap Darurat & Koordinasi Lintas Timur', 'Eddy Sudrajat'],
      ['Seksi Deteksi Dini & Perlindungan Keamanan Anggota', 'Iqbal Amali'],
    ],
  },
  {
    number: 7,
    title: 'Aspirasi Anggota',
    leader: 'Syam Nendi P',
    icon: MessageSquareText,
    summary: 'Penjaringan aspirasi, verifikasi kajian, dan pengawalan tindak lanjut.',
    members: [
      ['Seksi Penjaringan dan Kanal Aspirasi', 'Maulana Haidir'],
      ['Seksi Verifikasi dan Pengkajian Aspirasi', 'Masardi Sukma Ragenda'],
      ['Seksi Pengawalan Tindak Lanjut dan Umpan Balik', 'M Bastian Arif'],
    ],
  },
];

const zones = [
  {
    title: 'Zona Barat',
    station: 'Stasiun Pasuruan (PS)',
    area: 'DPC Pasuruan – DPC Probolinggo – DPC Tanggul',
  },
  {
    title: 'Zona Tengah',
    station: 'Stasiun Jember (JR)',
    area: 'DPC Jember – DPC Kantor Daop',
  },
  {
    title: 'Zona Timur',
    station: 'Stasiun Ketapang (KTG)',
    area: 'DPC Kalisat – DPC Kalibaru – DPC Ketapang',
  },
];

function PersonCard({
  role,
  name,
}: {
  role: string;
  name: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
        {role}
      </p>
      <p className="mt-1 font-bold text-slate-900">{name}</p>
    </div>
  );
}
