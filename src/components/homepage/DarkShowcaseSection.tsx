'use client';

import { useEffect, useState } from 'react';

const PRINT_PIPELINE = [
  { num: '01', label: 'Concept', spec: 'Functional brief' },
  { num: '02', label: 'Design', spec: '64 × 42 mm CAD' },
  { num: '03', label: 'Slicing', spec: '0.20 mm · 25% gyroid' },
  { num: '04', label: 'Printing', spec: '235°C PETG pass' },
  { num: '05', label: 'Finished', spec: 'Tolerance verified' },
];

export function DarkShowcaseSection() {
  const [activeStep, setActiveStep] = useState(2);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PRINT_PIPELINE.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);
  return (
    <section className="hp-dark" aria-labelledby="dark-showcase-title">
      <div className="hp-dark-stars" aria-hidden="true" />
      <div className="hp-dark-orb" aria-hidden="true" />

      <div className="hp-shell">
        <header className="hp-heading center">
          <span>PRACTICAL BY DESIGN</span>
          <h2 id="dark-showcase-title">
            From Your First Idea
            <br />
            <strong>to Your First Product.</strong>
          </h2>
          <p>
            Build practical understanding across design, print preparation, fabrication and
            real-world product creation.
          </p>
        </header>

        {/* Panel 01: Main Wide Technical Demonstration */}
        <article className="hp-dark-main">
          <div className="hp-dark-main-copy">
            <span>01 · DESIGN TO PRINT</span>
            <h3>A clear workflow for turning concepts into physical objects.</h3>
            <p>
              Move through the exact engineering decisions that shape a printable CAD model, a
              reliable slicer profile and a clean finished result.
            </p>
            <div className="hp-dark-steps">
              {[
                ['Shape the idea', 'Define dimensions, wall thickness & function'],
                ['Prepare the model', 'Orient part, set infill & generate toolpaths'],
                ['Print and review', 'Monitor extrusion & verify final tolerances'],
              ].map(([title, sub], i) => (
                <div className="hp-dark-step" key={title}>
                  <i>0{i + 1}</i>
                  <div>
                    <strong>{title}</strong>
                    <small>{sub}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hp-tech-console" data-active-step={activeStep} aria-label="Animated CAD to print pipeline">
              {/* Top Telemetry Header */}
              <div className="hp-tech-console-top">
                <div className="hp-tech-title">
                  <span className="hp-tech-dot" />
                  <span>
                    STAGE {PRINT_PIPELINE[activeStep].num} · {PRINT_PIPELINE[activeStep].label.toUpperCase()}
                  </span>
                </div>
                <div className="hp-tech-badges">
                  <span>0.20 mm · PETG</span>
                  <b>ACTIVE BUILD</b>
                </div>
              </div>

              {/* Structured Bento Grid: Left CAD Inspector + Right Live Print Chamber */}
              <div className="hp-tech-bento">
                <div className={`hp-tech-card ${activeStep <= 1 ? 'is-focused' : ''}`}>
                  <div className="hp-tech-card-head">
                    <small>CAD GEOMETRY</small>
                    <span>±0.2 mm</span>
                  </div>
                  <div className="hp-tech-cad-box">
                    <div className="hp-tech-cad-scan" aria-hidden="true" />
                    <svg viewBox="0 0 180 110" aria-hidden="true" fill="none">
                      <defs>
                        <linearGradient id="cadFill" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#9865FF" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#6F00FF" stopOpacity="0.08" />
                        </linearGradient>
                      </defs>
                      {/* Dimension guides */}
                      <line x1="34" y1="14" x2="146" y2="14" stroke="#E0AF64" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
                      <circle cx="34" cy="14" r="2" fill="#E0AF64" />
                      <circle cx="146" cy="14" r="2" fill="#E0AF64" />
                      {/* Isometric Enclosure */}
                      <g className="hp-cad-float">
                        <path
                          className="hp-cad-wire"
                          d="M42 36L90 18L138 36V76L90 94L42 76V36Z"
                          fill="url(#cadFill)"
                          stroke="#9865FF"
                          strokeWidth="1.6"
                        />
                        <path d="M42 36L90 54L138 36M90 54V94" stroke="#C7A3FF" strokeWidth="1.4" />
                        <path
                          d="M60 44L90 32L120 44L90 56L60 44Z"
                          stroke="#E0AF64"
                          strokeWidth="1"
                          strokeDasharray="3 2"
                        />
                      </g>
                    </svg>
                  </div>
                  <div className="hp-tech-specs">
                    <div>
                      <span>Wall</span>
                      <b>2.4 mm</b>
                    </div>
                    <div>
                      <span>Infill</span>
                      <b>25% Gyroid</b>
                    </div>
                  </div>
                </div>

                <div className={`hp-tech-card ${activeStep >= 2 ? 'is-focused' : ''}`}>
                  <div className="hp-tech-card-head">
                    <small>PRINT CHAMBER</small>
                    <span>235°C / 75°C</span>
                  </div>
                  <div className="hp-tech-printer-box">
                    <svg viewBox="0 0 190 110" aria-hidden="true" fill="none">
                      {/* Printer Frame */}
                      <path d="M24 94V16h142v78M14 98h162" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
                      {/* Moving Gantry Rail */}
                      <line x1="24" y1="34" x2="166" y2="34" stroke="#475569" strokeWidth="2" />
                      {/* Nozzle Carriage */}
                      <g className="hp-print-nozzle">
                        <rect x="82" y="24" width="26" height="16" rx="4" fill="#131628" stroke="#9865FF" strokeWidth="1.4" />
                        <path d="M90 40h10l-3 8h-4l-3-8z" fill="#9865FF" />
                        <circle className="hp-nozzle-glow" cx="95" cy="51" r="4" fill="#E0AF64" />
                      </g>
                      {/* Progressive Staggered Build Layers */}
                      <g className="hp-print-layers" strokeWidth="2.8" strokeLinecap="round">
                        <line x1="56" y1="90" x2="134" y2="90" stroke="#6F00FF" />
                        <line x1="59" y1="84" x2="131" y2="84" stroke="#6F00FF" />
                        <line x1="62" y1="78" x2="128" y2="78" stroke="#8B35FF" />
                        <line x1="65" y1="72" x2="125" y2="72" stroke="#8B35FF" />
                        <line x1="68" y1="66" x2="122" y2="66" stroke="#9865FF" />
                        <line x1="71" y1="60" x2="119" y2="60" stroke="#E0AF64" />
                      </g>
                    </svg>
                  </div>
                  <div className="hp-tech-progress-row">
                    <span>Layer progression</span>
                    <div className="hp-tech-progress-track">
                      <i />
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom 5-Stage Connected Pipeline */}
              <div className="hp-tech-pipeline">
                <div className="hp-tech-rail" aria-hidden="true">
                  <i style={{ width: `${(activeStep / (PRINT_PIPELINE.length - 1)) * 100}%` }} />
                </div>
                <ol className="hp-tech-steps">
                  {PRINT_PIPELINE.map((step, i) => (
                    <li
                      key={step.num}
                      className={i === activeStep ? 'is-active' : i < activeStep ? 'is-done' : ''}
                      onClick={() => setActiveStep(i)}
                    >
                      <span className="hp-step-node">{step.num}</span>
                      <strong>{step.label}</strong>
                      <small>{step.spec}</small>
                    </li>
                  ))}
                </ol>
              </div>
          </div>
        </article>

        {/* Panels 02 & 03: Two-Column Technical Demonstrations */}
        <div className="hp-dark-grid">
          <article>
            <span>02 · PRODUCT DEVELOPMENT</span>
            <h3>Create with confidence.</h3>
            <p>
              Understand how prototypes, wall tolerances and structured iteration support stronger,
              more reliable products.
            </p>
            <div className="hp-dev-panel" aria-hidden="true">
              <div className="hp-dev-scan" />
              <div className="hp-dev-row">
                <span>Wall Thickness</span>
                <b>2.4 mm · Pass</b>
              </div>
              <div className="hp-dev-row">
                <span>Overhang Angle</span>
                <b>42° · No Supports</b>
              </div>
              <div className="hp-dev-row">
                <span>Clearance Fit</span>
                <b>0.25 mm · Verified</b>
              </div>
            </div>
          </article>

          <article>
            <span>03 · PRACTICAL APPLICATIONS</span>
            <h3>Think beyond the print.</h3>
            <p>
              Explore functional product lines, material economics and repeatable desktop
              manufacturing decisions.
            </p>
            <div className="hp-mfg-panel" aria-hidden="true">
              <div className="hp-mfg-bars">
                {[38, 62, 48, 84, 70, 92, 64, 78].map((h, idx) => (
                  <i key={idx} style={{ height: `${h}%`, animationDelay: `${idx * 120}ms` }} />
                ))}
              </div>
              <div className="hp-mfg-pill">Batch Consistency · 98.4%</div>
            </div>
          </article>
        </div>

        {/* Learning Support Presentation */}
        <div className="hp-support">
          <div className="hp-support-copy">
            <h2>
              Structured learning.
              <br />
              <strong>Practical understanding.</strong>
            </h2>
            <p>
              Follow a connected learning path built around clear visual explanations, repeatable
              workflows and real-world product applications.
            </p>
            <div className="hp-support-list">
              <div>
                <strong>Guided learning resources</strong>
                <small>Step-by-step modules covering hardware, CAD and slicing.</small>
              </div>
              <div>
                <strong>Practical demonstrations</strong>
                <small>See real printer setups, calibration checks and finished prints.</small>
              </div>
              <div>
                <strong>Real-world applications</strong>
                <small>Connect technical skills to functional products and business models.</small>
              </div>
            </div>
          </div>

          <div className="hp-support-visual" aria-hidden="true">
            <div className="hp-support-card">
              <div className="hp-support-badge">✓</div>
              <strong>Verified Print Workflow</strong>
              <span>Design · Slice · Calibrate · Produce</span>
              <div className="hp-support-meter">
                <i />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
