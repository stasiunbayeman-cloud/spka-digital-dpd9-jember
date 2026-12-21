
export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Serikat Pekerja Kereta Api DPD 9 Jember',
    alternateName: 'SPKA DPD 9 Jember',
    url: 'https://www.spka9jember.id',
    logo: 'https://www.spka9jember.id/logo-spka.png',
    description:
      'Website resmi SPKA DPD 9 Jember, Serikat Pekerja Kereta Api.',
    areaServed: {
      '@type': 'AdministrativeArea',
      name: 'Wilayah Daop 9 Jember',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, '\\u003c'),
      }}
    />
  );
}
