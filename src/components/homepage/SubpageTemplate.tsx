'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useRef, useState, type MouseEvent } from 'react';
import { EnrollmentDialog } from '@/components/EnrollmentDialog';
import { MobileEnrollBar } from '@/components/MobileEnrollBar';
import { useStickyEnrollment } from '@/components/useStickyEnrollment';
import { trackInitiateCheckout } from '@/components/MetaPixel';
import { SUBPAGES, type SubpageConfig } from '@/config/subpages';
import { SiteFooter } from './SiteFooter';
import { SiteNavbar } from './SiteNavbar';
import './homepage.css';

export function SubpageTemplate({ page, paymentMode }: { page: SubpageConfig; paymentMode: 'test' | 'live' | null }) {
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stickyVisible = useStickyEnrollment(rootRef, '.hp-subhero-copy .hp-btn:not(.outline)');
  const openEnrollment = useCallback(() => { trackInitiateCheckout(); setEnrollmentOpen(true); }, []);
  const closeEnrollment = useCallback(() => setEnrollmentOpen(false), []);
  const onJoinClick = (event: MouseEvent<HTMLDivElement>) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a');
    if (link?.getAttribute('href') === '/' && link.matches('.hp-btn, .hp-footer-cta')) {
      event.preventDefault();
      openEnrollment();
    }
  };
  const relatedPages = page.relatedHrefs
    .map((href) => Object.values(SUBPAGES).find((p) => p.href === href))
    .filter((p): p is SubpageConfig => Boolean(p));

  return (
    <div className="hp" id="subpage-top" ref={rootRef} onClickCapture={onJoinClick}>
      {/* Shared Floating Pill Header */}
      <SiteNavbar currentPath={page.href} />

      {/* Editorial Subpage Hero */}
      <main>
      <section className="hp-subhero">
        <div className="hp-shell hp-subhero-grid">
          <div className="hp-subhero-copy">
            <div className="hp-subhero-crumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span>{page.category}</span>
            </div>
            <span className="hp-subhero-eyebrow">{page.eyebrow}</span>
            <h1>
              {page.titleLight} <strong>{page.titleBold}</strong>
            </h1>
            <p>{page.subtitle}</p>
            <div className="hp-actions">
              <button type="button" className="hp-btn" onClick={openEnrollment}>
                Join the Workshop
              </button>
              <Link className="hp-btn outline" href="/future-prod">
                Back to Overview
              </Link>
            </div>
            <p className="hp-subhero-proof">6 live sessions &bull; Recordings included &bull; Beginner friendly</p>

            <dl className="hp-subhero-stats">
              {page.highlights.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hp-subhero-media">
            <Image
              src={page.heroImage}
              alt={page.heroImageAlt}
              fill
              priority
              sizes="(max-width: 860px) 100vw, 540px"
            />
          </div>
        </div>
      </section>

      {/* Structured 3-Column Highlights */}
      <section className="hp-section hp-skills">
        <div className="hp-shell">
          <header className="hp-heading center">
            <span>{page.category.toUpperCase()}</span>
            <h2>
              {page.cardsHeading}
            </h2>
            <p>{page.cardsSubheading}</p>
          </header>

          <div className="hp-sub-cards">
            {page.cards.map((card) => (
              <article key={card.title} className="hp-sub-card">
                <span className="hp-sub-card-tag">{card.tag}</span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <div className="hp-sub-card-foot">
                  <span>Outcome</span>
                  <b>{card.deliverable}</b>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Split Deep-Dive Section */}
      <section className="hp-section hp-sub-split">
        <div className="hp-shell hp-sub-split-grid">
          <div className="hp-sub-split-media">
            <Image
              src={page.splitImage}
              alt={page.splitImageAlt}
              fill
              loading="eager"
              sizes="(max-width: 860px) 100vw, 520px"
            />
          </div>
          <div className="hp-sub-split-copy">
            <span className="hp-subhero-eyebrow">{page.splitEyebrow}</span>
            <h2>
              {page.splitTitleLight} <strong>{page.splitTitleBold}</strong>
            </h2>
            <p>{page.splitDescription}</p>
            <ul className="hp-sub-list">
              {page.splitPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <aside className="hp-sub-callout" aria-label={page.callout.title}>
              <b>{page.callout.title}</b>
              <p>{page.callout.body}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Pages */}
      {relatedPages.length > 0 ? (
        <section className="hp-section hp-sub-related">
          <div className="hp-shell">
            <header className="hp-heading center">
              <span>CONTINUE EXPLORING</span>
              <h2>Related Programs &amp; Resources</h2>
            </header>
            <div className={`hp-sub-cards ${relatedPages.length === 2 ? 'is-two' : ''}`}>
              {relatedPages.map((rel) => (
                <Link key={rel.href} href={rel.href} className="hp-sub-card hp-sub-link-card">
                  <span className="hp-sub-card-tag">{rel.category}</span>
                  <h3>{rel.eyebrow}</h3>
                  <p>{rel.subtitle}</p>
                  <span className="hp-sub-link-more">
                    Explore <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      </main>

      <SiteFooter backToTopHref="#subpage-top" />
      <MobileEnrollBar visible={stickyVisible && !enrollmentOpen} onClick={openEnrollment} />
      <EnrollmentDialog open={enrollmentOpen} onClose={closeEnrollment} mode={paymentMode} />
    </div>
  );
}
