import JsonLd from '@/components/json-ld';
import { site, socials } from '@/constants/site';

export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    description: site.description,
    url: site.url,
    image: `${site.url}/images/mario-for-portfolio.png`,
    email: site.email,
    nationality: 'Bulgarian',
    knowsAbout: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'PostgreSQL',
      'Docker',
      'AWS',
      'Python',
      'Tailwind CSS',
      'Full Stack Development',
      'Web Development',
      'Software Engineering',
      'AI Engineering',
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'SAP',
      url: 'https://www.sap.com',
    },
    sameAs: socials.map(({ href }) => href),
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'JavaScript Web Developer',
        credentialCategory: 'Certificate',
        recognizedBy: {
          '@type': 'Organization',
          name: 'SoftUni',
          url: 'https://softuni.bg',
        },
      },
    ],
    award: ['Best Prototype Award - SAP Innoweeks 2026'],
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': site.url,
    },
  };

  return <JsonLd data={structuredData} />;
}
