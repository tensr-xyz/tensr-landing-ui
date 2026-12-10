import { MetadataRoute } from 'next';

const aiBots = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Google-Extended',
  'Bingbot',
  'Applebot-Extended',
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api', '/signin'],
      },
      ...aiBots.map(userAgent => ({
        userAgent,
        allow: '/',
        disallow: ['/api', '/signin'],
      })),
    ],
    sitemap: 'https://www.tensr.xyz/sitemap.xml',
  };
}
