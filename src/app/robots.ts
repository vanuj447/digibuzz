import type { MetadataRoute } from 'next';
import { site } from '@/data/site';
import { indexable } from '@/lib/indexing';

export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: '*', disallow: '/' } };

  // Specific user-agent groups need the same API exclusion as the wildcard.
  const publicPages = { allow: '/', disallow: '/api/' };
  return {
    rules: [
      { userAgent: '*', ...publicPages },
      { userAgent: ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'], ...publicPages },
    ],
    sitemap: site.url + '/sitemap.xml',
  };
}
