'use client';

import { useRef } from 'react';
import Script from 'next/script';

const DEFTFORM_FORM_ID = 'e3fe7f1c-0d7b-4dbc-9ad9-464929d86c83';
const DEFTFORM_EMBED_URL = 'https://cdn.deftform.com/embed.js';

type DeftformWindow = Window & {
  initDeftform?: (index?: number) => void;
  reinitDeftform?: () => void;
};

export function DeftformEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  const init = () => {
    const container = containerRef.current;
    if (!container || container.querySelector('iframe')) return;
    const deftform = window as DeftformWindow;
    if (deftform.reinitDeftform) {
      deftform.reinitDeftform();
      return;
    }
    if (deftform.initDeftform) {
      const index = Array.from(document.getElementsByClassName('deftform')).indexOf(container);
      if (index >= 0) deftform.initDeftform(index);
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
        data-form-auto-height="1"
      />
      <Script src={DEFTFORM_EMBED_URL} strategy="afterInteractive" onReady={init} />
    </>
  );
}
