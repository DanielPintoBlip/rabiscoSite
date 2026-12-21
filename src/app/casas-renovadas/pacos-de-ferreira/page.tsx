import type { Metadata } from 'next';
import HouseDetail from './house-detail';

export const metadata: Metadata = {
  title: 'Apartamento T2+1 Renovado em Paços de Ferreira | 120m²',
  description:
    'Apartamento T2+1 renovado com 120 m² em Paços de Ferreira: cozinha equipada, 2 casas de banho, lugar de estacionamento, layout open space e janelas panorâmicas. Obra concluída e vendida.',
  alternates: {
    canonical: '/casas-renovadas/pacos-de-ferreira',
  },
  openGraph: {
    type: 'article',
    title: 'Apartamento T2+1 Renovado em Paços de Ferreira | 120m²',
    description:
      '120 m² renovados, cozinha equipada, 2 WC, estacionamento e layout open space. A poucos minutos do centro de Paços de Ferreira.',
    url: '/casas-renovadas/pacos-de-ferreira',
    images: ['/obras/pacos-ferreira/vendido.jpg'],
  },
};

export default function Page() {
  return <HouseDetail />;
}
