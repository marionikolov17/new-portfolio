import { site } from '@/constants/site';

export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Mario Nikolov',
    jobTitle: site.role,
    description: site.description,
    url: 'https://www.marionikolovdev.com',
    image: 'https://www.marionikolovdev.com/images/mario-for-portfolio.png',
    email: 'marionikolovdev@gmail.com',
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
    sameAs: [
      'https://github.com/marionikolov17',
      'https://www.linkedin.com/in/marionikolovdev',
      'https://www.instagram.com/marionikolov17',
    ],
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
      '@id': 'https://www.marionikolovdev.com',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escape "<" so the data can never close the script tag.
        __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
      }}
    />
  );
}
