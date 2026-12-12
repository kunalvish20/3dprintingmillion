'use client';

import { useEffect, useRef } from 'react';
import { CheckoutForm } from './PaymentCheckout';
import '../app/payment/payment.css';
import './enrollment-dialog.css';

export function EnrollmentDialog({ open, onClose, mode }: { open: boolean; onClose: () => void; mode: 'test' | 'live' | null }) {
  const trigger = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => document.querySelector<HTMLInputElement>('.enroll-dialog input')?.focus(), 0);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab') return;
      const dialog = document.querySelector<HTMLElement>('.enroll-dialog');
      const focusable = dialog?.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled), a[href]');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      trigger.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return <div className="enroll-overlay" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="enroll-dialog pay-shell" role="dialog" aria-modal="true" aria-labelledby="enroll-title">
      <button className="enroll-close" type="button" aria-label="Close enrolment form" onClick={onClose}>×</button>
      <div className="enroll-mark">3D</div>
      <span className="pay-kicker">JOIN THE LIVE MASTERCLASS</span>
      <h2 id="enroll-title">Start your 3D printing journey.</h2>
      <p className="enroll-intro">Fill in your details to continue to secure Razorpay checkout.</p>
      <div className="enroll-form"><CheckoutForm configured={mode !== null} mode={mode} /></div>
    </section>
  </div>;
}
