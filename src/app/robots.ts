import type { MetadataRoute } from 'next';

// Required for `output: "export"` (static hosting on GitHub Pages).
export const dynamic = 'force-static';

// Search and AI crawlers named explicitly so the site stays open to them
// (and can be cited in ChatGPT, Claude, Perplexity, Gemini and Bing Copilot).
const AI_AND_SEARCH_BOTS = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: AI_AND_SEARCH_BOTS, allow: '/' },
    ],
    sitemap: 'https://www.rabiscoradical.pt/sitemap.xml',
  };
}
