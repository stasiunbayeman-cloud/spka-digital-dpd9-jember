
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/login',
        '/dashboard',
        '/administrasi',
        '/anggota',
        '/kartu',
        '/laporan',
        '/mutasi',
        '/pengaturan',
      ],
    },
    sitemap: 'https://www.spka9jember.id/sitemap.xml',
  };
}
