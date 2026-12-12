import { CourseLandingPage } from '@/components/CourseLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { course } from '@/config/program';
import { buildPageMetadata, getWorkshopSchemas } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: '3D Printing Business Masterclass India | 3D Printing Millionaire',
  description: course.hero.description,
  path: '/',
  ogImage: '/images/hero-course.webp',
});

export default function Page() {
  return <><JsonLd data={getWorkshopSchemas()} /><CourseLandingPage />{process.env.NEXT_PUBLIC_META_PIXEL_ENABLED !== 'false' && <noscript>{/* eslint-disable-next-line @next/next/no-img-element */}<img alt="" height="1" width="1" style={{display:'none'}} src="https://www.facebook.com/tr?id=1114141651676309&ev=PageView&noscript=1" /></noscript>}</>;
}
