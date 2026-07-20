import type { MetadataRoute } from 'next';

// Required for `output: "export"` (static hosting on GitHub Pages).
export const dynamic = 'force-static';

const BASE_URL = 'https://www.rabiscoradical.pt';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/construcoes`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/casas-renovadas/pacos-de-ferreira`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
