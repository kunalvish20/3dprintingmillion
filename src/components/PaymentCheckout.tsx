'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { FACEBOOK_DISCLAIMER } from '@/config/brand';
import { LegalLinks } from './LegalLinks';

type Success = { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string };
type OrderResult = { orderId?: string; amount?: number; currency?: string; key?: string; status?: string; error?: string };
type CheckoutInstance = { open: () => void; on: (event: string, callback: () => void) => void };
type RazorpayOptions = {
  key: string; amount: number; currency: string; order_id: string; name: string; description: string;
  prefill: { name: string; email: string; contact: string }; theme: { color: string };
  handler: (result: Success) => void; modal: { ondismiss: () => void };
};
declare global { interface Window { Razorpay?: new (options: RazorpayOptions) => CheckoutInstance } }

let sdkPromise: Promise<void> | null = null;
function loadSdk() {
  if (window.Razorpay) return Promise.resolve();
  if (!sdkPromise) sdkPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    const timer = window.setTimeout(() => { script.remove(); reject(new Error('Razorpay took too long to load. Please retry.')); }, 15000);
    script.onload = () => { clearTimeout(timer); if (window.Razorpay) resolve(); else reject(new Error('Razorpay could not load.')); };
    script.onerror = () => { clearTimeout(timer); script.remove(); reject(new Error('Razorpay could not load. Check your connection.')); };
    document.head.appendChild(script);
  }).catch(error => { sdkPromise = null; throw error; });
  return sdkPromise;
}
async function post(path: string, body: object = {}): Promise<OrderResult> {
  const response = await fetch(`/api/razorpay/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), cache: 'no-store' });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Payment service unavailable.');
  return result;
}

export function CheckoutForm({ configured, mode }: { configured: boolean; mode: 'test' | 'live' | null }) {
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(configured);
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const lock = useRef(false);

  const go = useCallback((result: OrderResult) => {
    if (result.status === 'paid') { window.location.assign('/thank-you'); return true; }
    return false;
  }, []);
  const check = useCallback(async (quiet = false) => {
    try {
      const result = await post('status');
      if (go(result)) return true;
      if (result.status === 'pending' || result.status === 'closed') {
        setPending(true);
        setMessage('A payment needs confirmation. Please do not pay again. Check status or contact the seller.');
      } else {
        setPending(false);
        if (!quiet) setMessage(result.status === 'no_order' ? 'No payment attempt found in this browser.' : 'No captured payment found. You can retry if no money was debited.');
      }
      return false;
    } catch (error) {
      if (!quiet) setMessage(error instanceof Error ? error.message : 'Could not check payment status.');
      return false;
    }
  }, [go]);
  useEffect(() => {
    if (!configured) return;
    const timer = window.setTimeout(() => { void check(true).finally(() => setChecking(false)); }, 0);
    return () => window.clearTimeout(timer);
  }, [configured, check]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (lock.current || pending || !configured) return;
    lock.current = true;
    setBusy(true);
    setMessage('');
    const data = new FormData(event.currentTarget);
    const details = { name: String(data.get('name') || '').trim(), contact: String(data.get('contact') || '').trim(), email: String(data.get('email') || '').trim() };
    const release = () => { lock.current = false; setBusy(false); };
    try {
      await loadSdk();
      const order = await post('order', details);
      setAttempted(true);
      if (go(order)) return;
      if (!order.key || !order.orderId || !order.amount || !order.currency || !window.Razorpay) throw new Error('Invalid checkout response.');
      let verifying = false;
      const checkout = new window.Razorpay({
        key: order.key, amount: order.amount, currency: order.currency, order_id: order.orderId,
        name: '3D Printing Millionaire', description: 'Live business masterclass', prefill: details,
        theme: { color: '#b7872d' },
        modal: { ondismiss: () => { if (verifying) return; setMessage('Checkout closed. If any amount was debited, check payment status before trying again.'); release(); } },
        handler: async result => {
          verifying = true;
          setPending(true);
          setMessage('Verifying your payment securely…');
          try {
            const verified = await post('verify', result);
            if (go(verified)) return;
            for (let i = 0; i < 4; i++) {
              await new Promise(resolve => setTimeout(resolve, 1800));
              if (go(await post('status'))) return;
            }
            setMessage('Payment confirmation is pending. Do not pay again. Use Check payment status.');
          } catch (error) {
            setMessage(`${error instanceof Error ? error.message : 'Verification failed.'} Do not pay again until status is confirmed.`);
          } finally { release(); }
        },
      });
      checkout.on('payment.failed', () => setMessage('Payment did not complete. You can retry in Razorpay, or check status if your account was debited.'));
      checkout.open();
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Unable to open checkout.'); release(); }
  }

  return <>
    {mode === 'test' && <div className="pay-notice">Test mode — no real money will be collected.</div>}
    {!configured && <div className="pay-notice">Payments are not configured yet. Please try again later.</div>}
    <form className="pay-form" onSubmit={submit}>
      <label>Full name<input name="name" placeholder="Your full name" autoComplete="name" required minLength={2} maxLength={100} /></label>
      <label>Mobile number<input name="contact" type="tel" placeholder="9876543210" autoComplete="tel" inputMode="tel" pattern="(?:\+91)?[6-9][0-9]{9}" title="Enter a valid 10 digit Indian mobile number" required maxLength={18} /></label>
      <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={150} /></label>
      <button className="pay-gold" type="submit" disabled={busy || checking || pending || !configured}>{busy ? 'Processing…' : checking ? 'Checking payment…' : 'Continue to Razorpay'} <span aria-hidden="true">↗</span></button>
    </form>
    {message && <p className="pay-notice" role="status">{message}</p>}
    {(pending || attempted) && <button className="pay-status" type="button" disabled={busy || checking || !configured} onClick={async () => { setChecking(true); await check(); setChecking(false); }}>Check payment status</button>}
    <p className="pay-fine">Payments are processed by Razorpay. Your payment details are shown in its secure checkout.</p>
    <LegalLinks />
  </>;
}

export default function PaymentCheckout({ configured, mode }: { configured: boolean; mode: 'test' | 'live' | null }) {
  return <main className="pay-shell"><div className="pay-container">
    <header className="pay-top"><Link className="pay-brand" href="/"><span className="pay-logo">3D</span><span>PRINTING<br /><b>MILLIONAIRE</b></span></Link><span className="pay-secure">Secure checkout</span></header>
    <Link className="pay-back" href="/">← Back to masterclass</Link>
    <div className="pay-heading"><span className="pay-kicker">YOUR NEXT CHAPTER</span><h1>Let&apos;s get you <em>started.</em></h1><p>One step closer to building your own 3D printing business.</p></div>
    <div className="pay-grid"><section className="pay-card"><div className="pay-step">01 / YOUR DETAILS</div><h2>Complete your enrolment</h2><p className="pay-muted">Enter your details to continue to Razorpay.</p><CheckoutForm configured={configured} mode={mode} /></section>
      <aside className="pay-summary"><span className="pay-kicker">02 / COURSE SUMMARY</span><div className="pay-cover"><span>THE LIVE MASTERCLASS</span><strong>Build. Print.<br /><em>Grow.</em></strong><small>3D PRINTING MILLIONAIRE</small></div><h2>3D Printing Millionaire</h2><p className="pay-muted">Your complete business roadmap</p><ul className="pay-list">{['6 live masterclass sessions', 'Recordings & learning resources', 'Private community & support', '5 exclusive bonuses'].map(item => <li key={item}><span>✓</span>{item}</li>)}</ul><div className="pay-methods">UPI · Cards · Net Banking <small>Powered by Razorpay</small></div></aside></div>
    <footer className="pay-footer">© {new Date().getFullYear()} 3D Printing Millionaire<LegalLinks /><p className="facebook-disclaimer">{FACEBOOK_DISCLAIMER}</p></footer>
  </div></main>;
}
