'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AUDIENCES } from './data';

interface AudienceSectionProps {
  activeAudience: number;
  onSelectAudience: (index: number) => void;
}

export function AudienceSection({ activeAudience, onSelectAudience }: AudienceSectionProps) {
  const current = AUDIENCES[activeAudience];

  return (
    <section className="hp-section hp-audience" id="audience">
      <div className="hp-shell">
        <header className="hp-heading center">
          <span>WHO IT&apos;S FOR</span>
          <h2>
            Built for People Who
            <br />
            <strong>Want to Create More.</strong>
          </h2>
          <p>
            Whether you are starting from scratch or adding digital manufacturing to your craft, the
            curriculum meets you where you are.
          </p>
        </header>

        <div className="hp-audience-tabs" role="tablist" aria-label="Target audiences">
          {AUDIENCES.map((item, i) => (
            <button
              key={item.label}
              type="button"
              role="tab"
              aria-selected={activeAudience === i}
              onClick={() => onSelectAudience(i)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <article
          key={current.label}
          className="hp-audience-panel"
          role="tabpanel"
          aria-label={current.label}
        >
          <Image
            src={current.image}
            alt={current.imageAlt}
            fill
            sizes="(max-width: 800px) 100vw, 1250px"
          />
          <div className="hp-audience-card">
            <small>FOR {current.label.toUpperCase()}</small>
            <h3>
              <span>{current.accentTitle}</span> {current.titleRest}
            </h3>
            <p>{current.description}</p>
            <div className="hp-audience-chips">
              {current.highlights.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
            <Link href="/">Explore the workshop →</Link>
          </div>
        </article>
      </div>
    </section>
  );
}
