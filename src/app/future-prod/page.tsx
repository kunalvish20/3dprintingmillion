import { HomePage } from '@/components/homepage/HomePage';
import { buildPageMetadata } from '@/lib/seo';
import { config } from '@/lib/razorpay';

export const dynamic = 'force-dynamic';

export const metadata = buildPageMetadata({
  title: 'Explore 3D Printing, CAD & Product Creation | 3D Printing Millionaire',
  description: 'Explore the 3D Printing Millionaire learning platform, practical CAD, additive manufacturing and product creation resources.',
  path: '/future-prod',
});
export default function FutureProdPage() { let paymentMode: 'test' | 'live' | null = null; try { paymentMode = config().mode; } catch {} return <HomePage paymentMode={paymentMode} />; }
