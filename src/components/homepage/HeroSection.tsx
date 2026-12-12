'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Brand, SiteNavbar } from './SiteNavbar';

export { Brand };

interface HeroSectionProps {
  onSelectStage: (index: number) => void;
}

export function HeroSection({ onSelectStage }: HeroSectionProps) {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);
  const [activeSidebarNav, setActiveSidebarNav] = useState(0);

  // Cycle active workflow step (Design -> Prepare -> Print -> Review)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const id = window.setInterval(() => {
      setActiveWorkflowStep((prev) => (prev + 1) % 4);
    }, 2000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <>
      <SiteNavbar currentPath="/future-prod" onSelectStage={onSelectStage} />

      <section className="hp-hero" id="top">
        <div className="hp-hero-ambient" aria-hidden="true" />
        <div className="hp-light-columns" aria-hidden="true" />
        <div className="hp-hero-glow" aria-hidden="true" />

        <div className="hp-hero-copy hp-shell">
          <span className="hp-eyebrow">
            <i /> Your Gateway to the World of 3D Printing
          </span>
          <h1>
            Turn Your Ideas Into <strong>Reality.</strong>
            <br />{' '}
            <strong>Master 3D Printing.</strong> Create Real Products.
            <br />{' '}
            <strong>Build Your Own Business.</strong>
          </h1>
          <p>
            Learn practical 3D printing skills, explore product design, and discover how to transform
            your ideas into real-world products and business opportunities.
          </p>
          <div className="hp-actions">
            <a className="hp-btn outline" href="#journey">
              Explore Programs
            </a>
            <Link className="hp-btn" href="/">
              Join the Live Course →
            </Link>
          </div>
          <p className="hp-hero-proof">6 live sessions &bull; Recordings included &bull; Beginner friendly</p>
        </div>

        <div className="hp-hero-world hp-shell">
          {/* Left Course Preview Card */}
          <article className="hp-float hp-course">
            <div className="hp-course-media">
              <Image
                src="/images/hero-course.webp"
                alt="A learner working with a 3D printer and modelling software"
                fill
                priority
                sizes="256px"
              />
              <span className="hp-course-badge">★ Practical</span>
            </div>
            <strong>3D Printing &amp; Product Design</strong>
            <small>Learn · Design · Print</small>
            <div className="hp-course-progress">
              <span className="hp-course-bar">
                <i />
              </span>
              <b>4 Modules</b>
            </div>
          </article>

          {/* Bottom-Left Workshop Notification Card */}
          <Link href="/" className="hp-float hp-workshop">
            <div className="hp-workshop-meta">
              <span className="hp-live-dot" />
              <span>LIVE WORKSHOP</span>
            </div>
            <strong>3D Printing Fundamentals</strong>
            <small>Guided hands-on session</small>
            <span className="hp-workshop-cta">Explore Workshop →</span>
          </Link>

          {/* Bottom-Center Animated Learning Visualization */}
          <div className="hp-float hp-path" aria-label="Learning progression curve">
            <div className="hp-path-head">
              <div>
                <small>LEARNING PROGRESSION</small>
                <strong>4-Stage Path</strong>
              </div>
              <span className="hp-path-pill">Idea → Product</span>
            </div>
            <svg viewBox="0 0 260 88" className="hp-path-svg" aria-hidden="true">
              <defs>
                <linearGradient id="hpPathGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C9932F" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#C9932F" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path
                className="hp-path-area"
                d="M12 72 C52 68, 66 44, 96 48 C126 52, 144 26, 178 28 C210 30, 224 14, 248 12 L248 82 L12 82 Z"
                fill="url(#hpPathGrad)"
              />
              <path
                className="hp-path-line"
                d="M12 72 C52 68, 66 44, 96 48 C126 52, 144 26, 178 28 C210 30, 224 14, 248 12"
                fill="none"
                stroke="#C9932F"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="12" cy="72" r="3.5" fill="#C9932F" />
              <circle cx="96" cy="48" r="3.5" fill="#C9932F" />
              <circle cx="178" cy="28" r="3.5" fill="#C9932F" />
              <circle className="hp-path-pulse" cx="248" cy="12" r="5" fill="#10b981" />
            </svg>
            <div className="hp-path-labels">
              {['Idea', 'Design', 'Print', 'Product'].map((label) => (
                <b key={label}>{label}</b>
              ))}
            </div>
          </div>

          {/* Right Portrait + Overlapping Workflow + Finished Product */}
          <div className="hp-float hp-portrait">
            <Image
              src="/images/hero-creator.webp"
              alt="Indian product creator examining a printed object"
              fill
              priority
              sizes="220px"
            />
          </div>

          <div className="hp-workflow" aria-label="3D printing workflow steps">
            {['Design', 'Prepare', 'Print', 'Review'].map((step, i) => (
              <span key={step} className={activeWorkflowStep === i ? 'is-active' : ''}>
                <i>{i + 1}</i>
                <b>{step}</b>
              </span>
            ))}
          </div>

          <div className="hp-product-card">
            <span className="hp-product-shape">
              <Image
                src="/images/finished-print.webp"
                alt="Finished violet 3D-printed pencil cup"
                fill
                sizes="130px"
              />
            </span>
            <small>Finished product</small>
          </div>

          {/* Main Learning Showcase (Connected to Hero Lower Glow) */}
          <div className="hp-showcase" role="region" aria-label="Illustrative learning studio preview">
            <aside>
              <Brand light />
              <nav aria-label="Showcase modules">
                <b>Learning Studio</b>
                {['Overview', 'CAD Design', 'Slicing Setup', 'Material Guide', 'Print Review'].map(
                  (item, idx) => (
                    <button
                      key={item}
                      type="button"
                      className={activeSidebarNav === idx ? 'active' : ''}
                      onClick={() => setActiveSidebarNav(idx)}
                    >
                      {item}
                    </button>
                  )
                )}
              </nav>
              <small>Illustrative curriculum preview</small>
            </aside>

            <div className="hp-dashboard">
              <header>
                <span>Practical Learning Workspace</span>
                <span className="hp-dash-pill">4-Stage Curriculum</span>
              </header>

              <div className="hp-lesson">
                <figure>
                  <Image
                    src="/images/learning-demonstration.webp"
                    alt="Instructor demonstrating a desktop 3D printer to a learner"
                    fill
                    sizes="600px"
                  />
                  <span className="hp-lesson-label">Workshop demonstration</span>
                </figure>
                <div className="hp-lesson-info">
                  <small>MODULE 01 · FOUNDATIONS</small>
                  <b>From digital idea to physical object</b>
                  <p>Calibrate the build plate, understand filament flow and inspect your first print.</p>
                  <span className="hp-lesson-bar">
                    <i />
                  </span>
                </div>
              </div>

              <div className="hp-dashboard-row">
                <article className="hp-dash-cad">
                  <small>CAD MODELLING</small>
                  <b>Parametric enclosure</b>
                  <div className="hp-cad-preview">
                    <svg viewBox="0 0 120 64" aria-hidden="true">
                      <rect
                        x="18"
                        y="10"
                        width="84"
                        height="44"
                        rx="8"
                        fill="none"
                        stroke="#C9932F"
                        strokeWidth="1.8"
                        strokeDasharray="4 3"
                      />
                      <rect
                        x="30"
                        y="18"
                        width="60"
                        height="28"
                        rx="4"
                        fill="#C9932F18"
                        stroke="#F4D27E"
                        strokeWidth="1.5"
                      />
                      <line x1="18" y1="6" x2="102" y2="6" stroke="#E0AF64" strokeWidth="1.2" />
                    </svg>
                    <span>64 × 42 mm</span>
                  </div>
                </article>

                <article className="hp-dash-mat">
                  <small>MATERIAL SELECTION</small>
                  <b>Filament comparison</b>
                  <div className="hp-materials">
                    <span>
                      <i style={{ height: '72%' }} />
                      <b>PLA</b>
                    </span>
                    <span>
                      <i style={{ height: '92%' }} />
                      <b>PETG</b>
                    </span>
                    <span>
                      <i style={{ height: '58%' }} />
                      <b>TPU</b>
                    </span>
                  </div>
                </article>

                <article className="hp-dash-gallery">
                  <small>FINISHED OUTPUT</small>
                  <b>Product gallery</b>
                  <div className="hp-mini-thumb">
                    <Image
                      src="/images/finished-print.webp"
                      alt="3D printed ribbed organizer"
                      fill
                      sizes="140px"
                    />
                  </div>
                </article>
              </div>
            </div>

            <div className="hp-flow">
              <small>PRINT JOURNEY</small>
              <b>From idea to object</b>
              {[
                ['Design your idea', 'Sketch & model dimensions'],
                ['Prepare your model', 'Slice layers & supports'],
                ['Start printing', 'Monitor first layer & bed'],
                ['Review the result', 'Test fit & surface finish'],
              ].map(([stepTitle, stepSub], i) => (
                <div className="hp-flow-step" key={stepTitle}>
                  <i>{i + 1}</i>
                  <div>
                    <strong>{stepTitle}</strong>
                    <span>{stepSub}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
