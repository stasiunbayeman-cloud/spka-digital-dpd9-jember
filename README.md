# SPKA Digital — DPD 9 Jember

Aplikasi internal untuk pencatatan anggota, mutasi wilayah, administrasi, dan pelaporan keanggotaan.

## Stack
- Next.js App Router + TypeScript
- Supabase Auth + PostgreSQL + private Storage
- Tailwind CSS
- GitHub untuk source control; Vercel untuk deployment

## Menjalankan lokal
1. Install Node.js 20 atau lebih baru.
2. Buat project di https://supabase.com dan salin Project URL serta anon/public key.
3. Salin `.env.example` menjadi `.env.local`, lalu isi kredensial Supabase.
4. Di Supabase SQL Editor, jalankan seluruh isi `supabase/schema.sql`.
5. Di Supabase Authentication, buat akun untuk pengurus. Nonaktifkan public sign-up agar tidak ada pendaftaran akun mandiri.
6. Jalankan:
   ```bash
   npm install
   npm run dev
   ```
7. Buka http://localhost:3000 dan login menggunakan akun pengurus.

## Deploy dan GitHub
1. Buat repository GitHub private, misalnya `spka-digital-dpd9-jember`.
2. Push seluruh source code ke repository tersebut.
3. Import repository ke Vercel.
4. Tambahkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di Vercel Environment Variables.
5. Deploy.

## Keamanan penting sebelum produksi
- Jangan pernah memasukkan `service_role` key ke frontend atau repository.
- Batasi akun Supabase Auth hanya untuk pengurus yang berwenang; matikan sign-up publik.
- Kebijakan RLS awal mengizinkan seluruh user terautentikasi mengelola data. Untuk produksi multi-level, ubah menjadi role-based access dan batasi peran sebelum menambah akun admin/operator.
- Buat bucket Storage `member-documents` dalam mode private dan pasang policy RLS Storage untuk authenticated users. Jangan simpan dokumen identitas di bucket publik.
- Aktifkan MFA untuk akun pengurus, backup database, dan audit log sebelum data riil dimasukkan.
- Lakukan uji pemulihan backup dan persetujuan kebijakan privasi organisasi.

## Modul pada starter ini
- Login admin (Supabase Auth)
- Dashboard statistik anggota dan mutasi yang diajukan
- Daftar dan pencarian anggota
- Form input anggota
- Pencatatan dan daftar pengajuan mutasi
- Ringkasan laporan per wilayah
- Kerangka halaman administrasi, kartu anggota, dan pengaturan
Deployment trigger update - 25 December 2026.
Halaman administrasi dokumen, penerbitan KTA, persetujuan mutasi, export Excel/PDF, audit log, dan role-based permissions masih perlu dilengkapi sebelum operasional penuh.
