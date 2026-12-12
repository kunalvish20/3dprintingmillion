import { HomePage } from '@/components/homepage/HomePage';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Explore 3D Printing, CAD & Product Creation | 3D Printing Millionaire',
  description: 'Explore the 3D Printing Millionaire learning platform, practical CAD, additive manufacturing and product creation resources.',
  path: '/future-prod',
});
export default function FutureProdPage() { return <HomePage />; }
