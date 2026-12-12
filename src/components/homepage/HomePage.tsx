'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { EnrollmentDialog } from '../EnrollmentDialog';
import { MobileEnrollBar } from '../MobileEnrollBar';
import { useStickyEnrollment } from '../useStickyEnrollment';
import { trackInitiateCheckout } from '../MetaPixel';
import './homepage.css';
import { HeroSection } from './HeroSection';
import { ToolRows, DevicesAndFooterSection } from './DevicesAndFooterSection';
import { JourneySection } from './JourneySection';
import { AudienceSection } from './AudienceSection';
import { DarkShowcaseSection } from './DarkShowcaseSection';

export function HomePage({ paymentMode }: { paymentMode: 'test' | 'live' | null }) {
  const [activeStage, setActiveStage] = useState(0);
  const [activeAudience, setActiveAudience] = useState(0);
  const [enrollmentOpen, setEnrollmentOpen] = useState(false);
  const closeEnrollment = useCallback(() => setEnrollmentOpen(false), []);
  const openEnrollment = useCallback(() => { trackInitiateCheckout(); setEnrollmentOpen(true); }, []);
  const homepageRef = useRef<HTMLElement>(null);
  const stickyVisible = useStickyEnrollment(homepageRef, '.hp-hero-copy .hp-btn:not(.outline)');
  const onCtaClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target instanceof Element ? event.target : null;
    const link = target?.closest<HTMLAnchorElement>('a');
    if (link?.getAttribute('href') === '/' && link.matches('.hp-btn, .hp-stage-cta, .hp-footer-cta')) {
      event.preventDefault();
      openEnrollment();
    }
  };

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const devicesSection = homepageRef.current?.querySelector('.hp-devices');
    const fallbackElements = CSS.supports('animation-timeline: view()')
      ? null
      : homepageRef.current?.querySelectorAll('.hp-showcase');

    let frame = 0;
    let currentDeviceScroll = 0.5;
    let targetDeviceScroll = 0.5;

    function computeTarget() {
      if (!(devicesSection instanceof HTMLElement)) return;
      if (preference.matches) {
        targetDeviceScroll = 0.5;
        currentDeviceScroll = 0.5;
        devicesSection.style.setProperty('--device-scroll', '0.5');
        return;
      }
      const rect = devicesSection.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      targetDeviceScroll = Math.max(0, Math.min(1, -rect.top / travel));
    }

    function tick() {
      frame = 0;
      let needsMore = false;

      if (devicesSection instanceof HTMLElement) {
        const diff = targetDeviceScroll - currentDeviceScroll;
        if (Math.abs(diff) > 0.0003 && !preference.matches) {
          currentDeviceScroll += diff * 0.12;
          needsMore = true;
        } else {
          currentDeviceScroll = targetDeviceScroll;
        }
        devicesSection.style.setProperty('--device-scroll', currentDeviceScroll.toFixed(5));
      }

      fallbackElements?.forEach((element) => {
        if (!(element instanceof HTMLElement)) return;
        const bounds = element.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(
            1,
            (window.innerHeight - bounds.top) / (0.45 * (window.innerHeight + bounds.height))
          )
        );
        element.style.setProperty('--scroll-progress', String(preference.matches ? 1 : progress));
        element.classList.add('hp-motion-fallback');
      });

      if (needsMore) {
        frame = requestAnimationFrame(tick);
      }
    }

    function schedule() {
      computeTarget();
      if (!frame) {
        frame = requestAnimationFrame(tick);
      }
    }

    computeTarget();
    currentDeviceScroll = targetDeviceScroll;
    tick();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
      fallbackElements?.forEach((element) => element.classList.remove('hp-motion-fallback'));
    };
  }, []);

  return (
    <main className="hp" ref={homepageRef} onClickCapture={onCtaClick}>
      <HeroSection onSelectStage={setActiveStage} />

      <section className="hp-tools" id="tools">
        <p>Explore the technology behind modern 3D printing</p>
        <ToolRows />
      </section>

      <JourneySection activeStage={activeStage} onSelectStage={setActiveStage} />
      <AudienceSection activeAudience={activeAudience} onSelectAudience={setActiveAudience} />
      <DarkShowcaseSection />
      <DevicesAndFooterSection />
      <MobileEnrollBar visible={stickyVisible && !enrollmentOpen} onClick={openEnrollment} />
      <EnrollmentDialog open={enrollmentOpen} onClose={closeEnrollment} mode={paymentMode} />
    </main>
  );
}
