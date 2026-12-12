'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { DEVICE_SCREENS, EDITORIAL_STORIES, SKILLS, TECH_AREAS } from './data';
import { Brand } from './HeroSection';
import { SiteFooter } from './SiteFooter';

export function ToolRows() {
  return (
    <div className="hp-tool-rows" aria-label="3D printing tools and capabilities">
      {[0, 1].map((row) => (
        <div key={row} className={row === 1 ? 'is-reverse' : ''}>
          {[...TECH_AREAS, ...TECH_AREAS].map((area, i) => (
            <span key={`${row}-${i}`}>
              <i aria-hidden="true">{area.icon}</i>
              {area.name}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function DevicesAndFooterSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  function moveStory(direction: number) {
    const total = EDITORIAL_STORIES.length;
    const nextSlide = (activeSlide + direction + total) % total;
    setActiveSlide(nextSlide);
    const track = trackRef.current;
    const card = track?.children[nextSlide] as HTMLElement | undefined;
    if (track && card) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const offset =
        card.offsetLeft - track.clientWidth / 2 + card.clientWidth / 2;
      track.scrollTo({
        left: Math.max(0, offset),
        behavior: reduced ? 'instant' : 'smooth',
      });
    }
  }

  return (
    <>
      {/* Section 9: Technology Ecosystem */}
      <section className="hp-section hp-ecosystem">
        <div className="hp-shell">
          <div className="hp-split-copy">
            <h2>
              Connected to the
              <br />
              <strong>technology ecosystem.</strong>
            </h2>
            <p>
              Build familiarity with the tools, slicing software, materials and processes that
              connect modern product design and digital manufacturing.
            </p>
          </div>
          <ToolRows />
        </div>
      </section>

      {/* Section 10: Supporting Skills & Capabilities */}
      <section className="hp-section hp-skills">
        <div className="hp-shell">
          <header className="hp-heading center">
            <div className="hp-skills-badge" aria-hidden="true">
              3D
            </div>
            <span>SKILLS THAT CONNECT</span>
            <h2>
              Essential Skills.
              <br />
              <strong>Real-World Capabilities.</strong>
            </h2>
            <p>
              Develop a balanced skillset across digital modelling, print preparation, fabrication
              and product thinking.
            </p>
          </header>

          <div className="hp-skill-grid">
            {SKILLS.map((skill) => (
              <article key={skill.title}>
                <i aria-hidden="true">{skill.icon}</i>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Immersive Multi-Device Showcase */}
      <section className="hp-devices" aria-labelledby="devices-title">
        <div className="hp-devices-sticky">
          <div className="hp-shell">
            <header className="hp-heading center">
              <span>LEARN ACROSS DEVICES</span>
              <h2 id="devices-title">
                A Connected Learning Experience.
                <br />
                <strong>Wherever You Are.</strong>
              </h2>
              <p>
                Explore the responsive workshop experience across the screens you already use—from
                planning and CAD review to print preparation.
              </p>
            </header>
          </div>

          <div className="hp-device-world">
            {DEVICE_SCREENS.map((screen, i) => (
              <div
                className={`hp-phone phone-${i}`}
                key={screen.step}
                style={{ '--phone-index': i } as React.CSSProperties}
              >
                <div className="hp-phone-notch" aria-hidden="true" />
                <div className="hp-phone-status" aria-hidden="true">
                  <span>9:41</span>
                  <span>●●●</span>
                </div>
                <header>
                  <Brand />
                </header>
                <div className="hp-phone-body">
                  <div className="hp-phone-top">
                    <small>{screen.step}</small>
                    <span>{screen.badge}</span>
                  </div>
                  <b>{screen.title}</b>
                  <p>{screen.subtitle}</p>
                  <div className="hp-phone-art">
                    <Image
                      src={screen.image}
                      alt={screen.title}
                      fill
                      sizes="280px"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 12: Portrait-Based Editorial Carousel */}
      <section className="hp-section hp-stories" aria-labelledby="stories-title">
        <div className="hp-shell">
          <div className="hp-split-copy">
            <h2 id="stories-title">
              Explore what people
              <br />
              <strong>create with 3D printing.</strong>
            </h2>
            <p>
              An editorial look at practical applications and the makers, designers and small
              studios using additive manufacturing.
            </p>
          </div>

          <div
            className="hp-story-track"
            ref={trackRef}
            role="region"
            aria-label="Editorial creator showcase"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') moveStory(1);
              if (e.key === 'ArrowLeft') moveStory(-1);
            }}
          >
            {EDITORIAL_STORIES.map((story, i) => (
              <article
                key={story.title}
                className={i === activeSlide ? 'is-active' : ''}
                onClick={() => setActiveSlide(i)}
              >
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  sizes="(max-width: 800px) 80vw, 360px"
                />
                <div className="hp-story-overlay">
                  <small>{story.tag}</small>
                  <p className="hp-story-quote">&ldquo;{story.quote}&rdquo;</p>
                  <h3>{story.title}</h3>
                  <span>{story.role}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="hp-story-controls">
            <button
              type="button"
              aria-label="Previous editorial card"
              onClick={() => moveStory(-1)}
            >
              ←
            </button>
            <span>
              {activeSlide + 1} / {EDITORIAL_STORIES.length}
            </span>
            <button
              type="button"
              aria-label="Next editorial card"
              onClick={() => moveStory(1)}
            >
              →
            </button>
          </div>
        </div>
      </section>

      {/* Sections 13 & 14: Continuous Dark Conversion CTA & Atmospheric Footer */}
      <SiteFooter backToTopHref="#top" />
    </>
  );
}
