import type {Metadata, Viewport} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  metadataBase: new URL('https://www.rabiscoradical.pt'),
  verification: {
    google: 'zJK2QpP7fWcg6MadKTfU_t3203gGom9O6EjN1HHVWYg',
    other: {
      // Bing Webmaster Tools (also feeds ChatGPT search and Copilot).
      'msvalidate.01': '3905D96F50CED4D4364FF54ED3149989',
    },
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

// Self-hosted at build time: no render-blocking request to Google Fonts.
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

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
    'Obras completas chave na mão em Paços de Ferreira e no distrito do Porto: remodelação integral de moradias e apartamentos, lojas, escritórios e stands de automóveis.',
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
  sameAs: [
    'https://www.facebook.com/p/Rabisco-Radical-Constru%C3%A7%C3%B5es-61592426597276/',
    'https://www.instagram.com/rabiscoradical.construcoes/',
  ],
  knowsAbout: [
    'Remodelação integral de moradias e apartamentos',
    'Remodelação de lojas e espaços comerciais',
    'Remodelação de escritórios',
    'Construção e remodelação de stands de automóveis',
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
    <html lang="pt-PT" className={`${inter.variable} ${spaceGrotesk.variable}`}>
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
