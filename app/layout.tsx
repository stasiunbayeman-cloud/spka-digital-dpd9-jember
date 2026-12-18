import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'SPKA Digital | DPD 9 Jember', description: 'Sistem Informasi Keanggotaan SPKA DPD 9 Jember' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="id"><body>{children}</body></html>; }
