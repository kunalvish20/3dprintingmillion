'use client';

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

const DEFTFORM_FORM_ID = 'e3fe7f1c-0d7b-4dbc-9ad9-464929d86c83';
const DEFTFORM_EMBED_URL = 'https://cdn.deftform.com/embed.js';
const DEFTFORM_SHARE_URL = `https://share.deftform.com/${DEFTFORM_FORM_ID}`;

type DeftformWindow = Window & { initDeftform?: (index: number) => void };
type DeftformFrame = HTMLIFrameElement & { iframeResizer?: { disconnect: () => void } };

export function DeftformEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'embedded' | 'unavailable'>('loading');

  useEffect(() => {
    const container = containerRef.current;
    const timer = window.setTimeout(() => {
      setStatus(current => current === 'loading' ? 'unavailable' : current);
    }, 8000);
    return () => {
      window.clearTimeout(timer);
      container?.querySelector<DeftformFrame>('iframe')?.iframeResizer?.disconnect();
    };
  }, []);

  const init = () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (!container.querySelector('iframe')) {
        const index = Array.from(document.getElementsByClassName('deftform')).indexOf(container);
        if (index >= 0) (window as DeftformWindow).initDeftform?.(index);
      }
      const frame = container.querySelector('iframe');
      if (frame) frame.title = 'Masterclass enquiry form';
      else setStatus('unavailable');
    } catch {
      setStatus('unavailable');
    }
  };

  return (
    <>
      <div
        ref={containerRef}
        className="deftform"
        data-form-id={DEFTFORM_FORM_ID}
        data-form-width="100%"
        data-form-align="center"
        data-form-init="0"
        hidden={status === 'unavailable'}
        onLoadCapture={event => { if (event.target instanceof HTMLIFrameElement) setStatus('embedded'); }}
      />
      {status === 'loading' && <p className="enroll-intro" role="status">Loading the enquiry form…</p>}
      {status === 'unavailable' && <p className="enroll-intro" role="status">
        The form could not load here.{' '}
        <a className="underline" href={DEFTFORM_SHARE_URL} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.
      </p>}
      <Script src={DEFTFORM_EMBED_URL} strategy="afterInteractive" onReady={init} onError={() => setStatus('unavailable')} />
    </>
  );
}
