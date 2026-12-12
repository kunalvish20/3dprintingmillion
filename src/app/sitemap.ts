import type { MetadataRoute } from 'next';
import { ALL_SUBPAGE_LIST } from '@/config/subpages';
import { LEGAL_PAGES } from '@/config/legal';
import { getSiteUrl } from '@/lib/seo';

const SITE_LAST_MODIFIED = new Date('2026-12-12T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  return [
    {
      url: baseUrl,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/future-prod`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    ...ALL_SUBPAGE_LIST.map((page) => ({
      url: `${baseUrl}${page.href}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...LEGAL_PAGES.map((page) => ({
      url: `${baseUrl}${page.href}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency: 'yearly' as const,
      priority: 0.3,
    })),
  ];
}
