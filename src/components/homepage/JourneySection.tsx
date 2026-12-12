'use client';

import Image from 'next/image';
import Link from 'next/link';
import { STAGES } from './data';

interface JourneySectionProps {
  activeStage: number;
  onSelectStage: (index: number) => void;
}

function StageVisual({ stageIndex }: { stageIndex: number }) {
  const stage = STAGES[stageIndex];

  return (
    <div className="hp-stage-visual">
      <div className="hp-stage-photo">
        <Image
          src={stage.image}
          alt={stage.imageAlt}
          fill
          sizes="(max-width: 800px) 100vw, 48vw"
        />
        <span className="hp-stage-tag">{stage.tag}</span>
      </div>

      {stageIndex === 0 && (
        <div className="hp-stage-widget is-blue" aria-hidden="true">
          <div className="hp-w-head">
            <span>PRINTER CALIBRATION</span>
            <b>Ready</b>
          </div>
          <div className="hp-w-bars">
            <div>
              <span>Bed Level</span>
              <i>
                <b style={{ width: '94%' }} />
              </i>
            </div>
            <div>
              <span>First Layer</span>
              <i>
                <b style={{ width: '88%' }} />
              </i>
            </div>
            <div>
              <span>Extrusion Flow</span>
              <i>
                <b style={{ width: '96%' }} />
              </i>
            </div>
          </div>
        </div>
      )}

      {stageIndex === 1 && (
        <div className="hp-stage-widget is-orange" aria-hidden="true">
          <div className="hp-w-head">
            <span>CAD TOLERANCE CHECK</span>
            <b>±0.2 mm</b>
          </div>
          <svg viewBox="0 0 220 68" className="hp-w-cad">
            <rect
              x="16"
              y="14"
              width="86"
              height="40"
              rx="6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
            <rect
              x="28"
              y="22"
              width="62"
              height="24"
              rx="4"
              fill="currentColor"
              fillOpacity="0.16"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path d="M122 18h82M122 34h64M122 50h74" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          </svg>
        </div>
      )}

      {stageIndex === 2 && (
        <div className="hp-stage-widget is-green" aria-hidden="true">
          <div className="hp-w-head">
            <span>SLICER PROFILE · PETG</span>
            <b>0.20 mm</b>
          </div>
          <div className="hp-w-metrics">
            <div>
              <small>NOZZLE</small>
              <b>235°C</b>
            </div>
            <div>
              <small>BED</small>
              <b>75°C</b>
            </div>
            <div>
              <small>INFILL</small>
              <b>25% Gyroid</b>
            </div>
          </div>
        </div>
      )}

      {stageIndex === 3 && (
        <div className="hp-stage-widget is-purple" aria-hidden="true">
          <div className="hp-w-head">
            <span>PRODUCT BATCH PLAN</span>
            <b>On Demand</b>
          </div>
          <div className="hp-w-steps">
            <span>Prototype</span>
            <span>Validate</span>
            <span>Batch Print</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function JourneySection({ activeStage, onSelectStage }: JourneySectionProps) {
  const current = STAGES[activeStage];

  return (
    <section className="hp-section hp-journey" id="journey">
      <div className="hp-shell">
        <div className="hp-split-heading">
          <header className="hp-heading">
            <span>THE COMPLETE JOURNEY</span>
            <h2>
              More Than Just Learning.
              <br />
              <strong>A Complete 3D Printing Journey.</strong>
            </h2>
            <p>
              Practical learning designed to help you understand the technology, create real
              products and explore meaningful applications.
            </p>
          </header>
        </div>

        <div className="hp-tabs" role="tablist" aria-label="Learning journey stages">
          {STAGES.map((stage, i) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={activeStage === i}
              onClick={() => onSelectStage(i)}
            >
              <i>0{i + 1}</i>
              <span>{stage.tabLabel}</span>
            </button>
          ))}
        </div>

        <article
          key={current.id}
          className="hp-stage"
          data-stage={activeStage}
          role="tabpanel"
          aria-label={current.tabLabel}
        >
          <div className="hp-stage-columns" aria-hidden="true" />
          <div className="hp-stage-copy">
            <span className="hp-stage-pill">{current.eyebrow}</span>
            <h3>{current.title}</h3>
            <p>{current.description}</p>
            <ul>
              {current.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <Link href="/" className="hp-stage-cta">
              Explore the workshop →
            </Link>
          </div>
          <StageVisual stageIndex={activeStage} />
        </article>
      </div>
    </section>
  );
}
