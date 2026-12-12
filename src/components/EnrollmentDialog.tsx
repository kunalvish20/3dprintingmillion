'use client';

import { useEffect, useRef } from 'react';
import { DeftformEmbed } from './DeftformEmbed';
import './enrollment-dialog.css';

export function EnrollmentDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    dialog.querySelector('button')?.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={dialogRef}
      className="enroll-dialog"
      aria-label="Masterclass enrolment form"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="enroll-dialog-content">
        <button className="enroll-close" type="button" aria-label="Close enrolment form" onClick={onClose}>&times;</button>
        <DeftformEmbed />
      </div>
    </dialog>
  );
}
