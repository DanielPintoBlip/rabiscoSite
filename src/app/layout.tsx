import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.rabiscoradical.pt'),
  verification: {
    google: 'zJK2QpP7fWcg6MadKTfU_t3203gGom9O6EjN1HHVWYg',
  },
  title: {
    default: 'Rabisco Radical — Remodelações e Construção',
    template: '%s | Rabisco Radical',
  },
  description:
    'Remodelações de interiores, obras chave na mão, tetos falsos e divisórias. Engenharia e design para projetos residenciais, comerciais e corporativos.',
  keywords: [
    'remodelações',
    'renovações',
    'obras chave na mão',
    'tetos falsos',
    'divisórias',
    'pladur',
    'design de interiores',
    'construção',
    'Paços de Ferreira',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    siteName: 'Rabisco Radical',
    url: '/',
    title: 'Rabisco Radical — Remodelações e Construção',
    description:
      'Remodelações de interiores, obras chave na mão, tetos falsos e divisórias. Cumprimos prazos e materializamos a sua visão.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Rabisco Radical — Remodelações que transformam espaços',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rabisco Radical — Remodelações e Construção',
    description:
      'Remodelações de interiores, obras chave na mão, tetos falsos e divisórias.',
    images: ['/og-image.jpg'],
  },
};

const SITE_URL = 'https://www.rabiscoradical.pt';

// Structured data so Google can identify the business by name.
const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${SITE_URL}/#empresa`,
  name: 'Rabisco Radical',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/og-image.jpg`,
  description:
    'Remodelações de interiores, obras chave na mão, tetos falsos e divisórias em Paços de Ferreira.',
  email: 'rabiscoradical@gmail.com',
  telephone: '+351910953444',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Paços de Ferreira',
    addressRegion: 'Porto',
    addressCountry: 'PT',
  },
  areaServed: [
    { '@type': 'City', name: 'Paços de Ferreira' },
    { '@type': 'AdministrativeArea', name: 'Porto' },
  ],
  knowsAbout: [
    'Remodelações de interiores',
    'Obras chave na mão',
    'Tetos falsos',
    'Divisórias em pladur',
    'Consultoria de design',
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Rabisco Radical',
  url: SITE_URL,
  inLanguage: 'pt-PT',
  publisher: { '@id': `${SITE_URL}/#empresa` },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-PT">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([businessJsonLd, websiteJsonLd]) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
