import { ALL_SUBPAGE_LIST } from '@/config/subpages';
import { LEGAL_PAGES } from '@/config/legal';
import { getSiteUrl } from '@/lib/seo';
export function GET() {
  const base = getSiteUrl();
  const urls = ['/', '/future-prod', ...ALL_SUBPAGE_LIST.map(p => p.href), ...LEGAL_PAGES.map(p => p.href)];
  return new Response(urls.map(p => `${base}${p}`).join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
