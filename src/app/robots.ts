import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/admin/', '/api/'],
      },
      // AI crawlers are welcome, but a named group replaces the * rules for that bot, so each group repeats the
      // admin and API exclusions (the map's tower data under /api/ is 3 MB per request and is not content)
      ...['GPTBot', 'Google-Extended', 'ClaudeBot', 'PerplexityBot', 'Amazonbot', 'anthropic-ai', 'Bytespider', 'CCBot'].map((userAgent) => ({ userAgent, allow: '/', disallow: ['/admin', '/admin/', '/api/'] })),
      // Search and answer crawlers named explicitly, so there is no doubt they are welcome
      ...['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'Perplexity-User', 'Applebot-Extended', 'meta-externalagent', 'Bingbot', 'Googlebot'].map((userAgent) => ({ userAgent, allow: '/', disallow: ['/admin', '/admin/', '/api/'] })),
    ],
    sitemap: 'https://preconstructionmiami.net/sitemap.xml',
  };
}
