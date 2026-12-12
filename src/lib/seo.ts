import type { Metadata } from 'next';
import { course } from '@/config/program';
import type { SubpageConfig } from '@/config/subpages';

export const SITE_NAME = '3D Printing Millionaire';
export const DEFAULT_OG_IMAGE = '/images/hero-course.webp';

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      images: [
        {
          url: ogImage,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

export function getOrganizationSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
  };
}

export function getWebsiteSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: siteUrl,
    description:
      'Explore 3D printing, practical product design, additive manufacturing and business opportunities with 3D Printing Millionaire.',
  };
}

export function getWorkshopSchemas() {
  const siteUrl = getSiteUrl();
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: course.brand,
      description: course.hero.description,
      provider: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: siteUrl,
      },
      url: siteUrl,
      inLanguage: 'en-IN',
      educationalLevel: 'Beginner',
      coursePrerequisites: 'No prior 3D printing experience required',
      hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT6H' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: course.faqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: answer,
        },
      })),
    },
  ];
}

export function getSubpageSchemas(page: SubpageConfig) {
  const siteUrl = getSiteUrl();
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `${page.eyebrow} | ${SITE_NAME}`,
      description: page.subtitle,
      url: `${siteUrl}${page.href}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: siteUrl,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: page.eyebrow,
          item: `${siteUrl}${page.href}`,
        },
      ],
    },
  ];
}
