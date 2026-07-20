import type {Metadata, Viewport} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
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
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    siteName: 'Rabisco Radical',
    title: 'Rabisco Radical — Remodelações e Construção',
    description:
      'Remodelações de interiores, obras chave na mão, tetos falsos e divisórias. Cumprimos prazos e materializamos a sua visão.',
  },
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
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Space+Grotesk:wght@400;500;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
