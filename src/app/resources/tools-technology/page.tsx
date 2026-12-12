import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { SubpageTemplate } from '@/components/homepage/SubpageTemplate';
import { SUBPAGES } from '@/config/subpages';
import { config } from '@/lib/razorpay';
import { buildPageMetadata, getSubpageSchemas } from '@/lib/seo';

const page = SUBPAGES['resources/tools-technology'];

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: `${page.eyebrow} | 3D Printing Millionaire`,
  description: page.subtitle,
  path: page.href,
  ogImage: page.heroImage,
});

export default function ToolsTechnologyPage() {
  let paymentMode: 'test' | 'live' | null = null;
  try { paymentMode = config().mode; } catch {}
  return (
    <>
      <JsonLd data={getSubpageSchemas(page)} />
      <SubpageTemplate page={page} paymentMode={paymentMode} />
    </>
  );
}
