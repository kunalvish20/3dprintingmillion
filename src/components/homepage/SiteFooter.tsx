import Link from 'next/link';
import { Brand } from './HeroSection';
import { FACEBOOK_DISCLAIMER } from '@/config/brand';
import { LegalLinks } from '@/components/LegalLinks';

interface SiteFooterProps {
  backToTopHref?: string;
}

export function SiteFooter({ backToTopHref = '#top' }: SiteFooterProps) {
  return (
    <div className="hp-closing">
      <div className="hp-closing-columns" aria-hidden="true" />
      <div className="hp-closing-glow" aria-hidden="true" />

      <section className="hp-final" aria-labelledby="closing-title">
        <div className="hp-shell">
          <h2 id="closing-title">
            Ready to Turn Your Ideas Into <strong>Reality?</strong>
          </h2>
          <p>
            Take the next step towards understanding 3D printing, developing practical skills and
            exploring what you can create.
          </p>
          <div className="hp-actions">
            <Link className="hp-btn" href="/">
              Join the Workshop
            </Link>
            <Link className="hp-btn outline" href="/programs/learning-journey">
              Explore Programs
            </Link>
          </div>
        </div>
      </section>

      <footer className="hp-footer" aria-label="Site footer">
        <div className="hp-footer-topline" aria-hidden="true" />
        <div className="hp-shell hp-footer-grid">
          <div className="hp-footer-brand">
            <Link href="/future-prod" aria-label="3D Printing Millionaire learning platform">
              <Brand light />
            </Link>
            <p>
              Explore 3D printing, practical product creation and entrepreneurial opportunities
              built for makers and creators.
            </p>
            <span className="hp-footer-pill">
              <span className="hp-footer-dot" aria-hidden="true" />
              6 Live Sessions • Practical 3D Printing
            </span>
          </div>
          <div>
            <b>Programs</b>
            <Link href="/programs/learning-journey">Learning Journey</Link>
            <Link href="/programs/design-cad">Design &amp; CAD</Link>
            <Link href="/programs/print-create">Print &amp; Create</Link>
            <Link href="/programs/who-its-for">Who It&apos;s For</Link>
          </div>
          <div>
            <b>Resources</b>
            <Link href="/resources/tools-technology">Tools &amp; Technology</Link>
            <Link href="/resources/material-guide">Material Guide</Link>
            <Link href="/resources/learning-studio">Learning Studio</Link>
            <Link href="/resources/creator-stories">Creator Stories</Link>
          </div>
          <div className="hp-footer-card">
            <div className="hp-footer-card-head">
              <b>Next Step</b>
              <span className="hp-footer-card-tag">6 Live Sessions</span>
            </div>
            <h3 className="hp-footer-card-title">Start building with 3D printing</h3>
            <p className="hp-footer-card-copy">
              Learn CAD fundamentals, print preparation, and real-world product creation.
            </p>
            <div className="hp-footer-card-actions">
              <Link className="hp-footer-cta" href="/">
                <span>Join Workshop</span>
                <span className="hp-footer-cta-arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="hp-shell hp-copy">
          <div className="hp-copy-meta">
            <span>© 2026 3D Printing Millionaire. All rights reserved.</span>
            <span className="hp-copy-sep" aria-hidden="true">•</span>
            <span className="hp-copy-note">Educational workshop; outcomes depend on effort &amp; execution.</span>
          </div>
          <a className="hp-back-top" href={backToTopHref} aria-label="Back to top of page">
            <span>Back to top</span>
            <span className="hp-back-top-arrow" aria-hidden="true">↑</span>
          </a>
        </div>
        <div className="hp-shell hp-legal-links"><LegalLinks /></div>
        <p className="hp-shell facebook-disclaimer">{FACEBOOK_DISCLAIMER}</p>

        <div className="hp-shell hp-footer-word-wrap" aria-hidden="true">
          <div className="hp-footer-word">3D Printing Millionaire</div>
        </div>
      </footer>
    </div>
  );
}
