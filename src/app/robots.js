import { site } from '@/data/site';

/** Search engines AND AI/answer engines are explicitly welcome (this helps GEO – Generative Engine Optimisation). */
const aiCrawlers = [
  'GPTBot',
  'ChatGPT-User',
  'OAI-SearchBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'Bingbot',
  'Googlebot',
  'Applebot',
  'DuckAssistBot',
  'Amazonbot',
  'MistralAI-User',
  'cohere-ai',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
      { userAgent: aiCrawlers, allow: '/', disallow: ['/api/'] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
