# Razorpay + Meta Pixel setup

## Local preview

1. Install Node 22, run `npm ci`, copy `.env.example` to `.env.local` and run `npm run dev`.
2. Landing: http://localhost:3000/ — enrolment buttons open a form for name, Indian mobile number and email, then Razorpay checkout. The learning platform at /future-prod uses the same popup for its call-to-action buttons.
3. Payment: http://localhost:3000/payment — direct checkout fallback with the same form. The site does not display the course price; Razorpay shows the payable amount before a student confirms payment.
4. Preview confirmation: http://localhost:3000/thank-you?preview=1 — no keys required, explicitly labeled preview, no Purchase event.
5. Actual confirmation: http://localhost:3000/thank-you — success only with a verified server-issued signed receipt cookie.

## Razorpay

Open https://dashboard.razorpay.com/ and select Test Mode. Generate API keys in Account & Settings / API Keys (dashboard labels may vary). Copy into `.env.local`: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`. Never prefix secret with NEXT_PUBLIC or commit it. Set `NEXT_PUBLIC_COURSE_AMOUNT_PAISE=500000` for ₹5,000; change to `100` for a ₹1 test only. Set the same price at deployment; restart dev/rebuild after changing it. No email allowlist. Any valid customer can enter details. Configure automatic payment capture in Razorpay. Production requires activated merchant account, live keys, allowed domain and HTTPS, actual privacy/refund/terms/support pages, and approved price. The amount is the total, no separately added tax; confirm tax handling with your business. Run `npm run build` and `npm start` on a Next.js Node/serverless host (not static-only hosting).

The server creates an INR order, stores a signed HttpOnly order session, verifies the callback signature using that server-known order, and fetches the payment from Razorpay to confirm order, amount, currency and captured status. Checkout retries reuse the same unpaid order in the same browser. Status recovery checks order payments with Razorpay and can recover a successful payment if the browser callback was lost. Never retry a debited payment without checking status. Order and receipt cookies expire after seven days; a changed browser or cleared cookie requires merchant reconciliation in the Razorpay dashboard. Captured payments and contact details are available in Razorpay; this site does not maintain its own durable order database, send confirmation emails, auto-enrol students, or implement webhook-based fulfilment. Webhook secret is not required for this browser/API flow; production asynchronous fulfilment and cross-device recovery require a durable DB and authenticated webhook processing. There is no fake success path. Test-mode success is labeled and never sends live Purchase.

## Meta Pixel

ID `1114141651676309` is installed once in the root layout. PageView fires on route changes; InitiateCheckout fires when the enrolment popup opens or on entry to `/payment`. The verified `/thank-you` sends Purchase using actual captured amount in rupees and `INR`, with Razorpay payment ID as eventID. Browser localStorage and in-memory guard reduce repeat Purchase on refresh (not global exactly-once; clearing storage, other devices, ad blockers, browser restrictions may affect attribution). The preview sends no Pixel events on a direct load. No server Conversions API is configured. Set `NEXT_PUBLIC_META_PIXEL_ENABLED=false` to disable. Enable the provided Pixel only after implementing any legally required consent and privacy disclosures; no consent banner is included. Test mode still sends PageView and InitiateCheckout unless disabled. No name/email/phone sent explicitly to Meta by this implementation. Inspect events in Meta Events Manager Test Events and Meta Pixel Helper. Use a separate test pixel or disable the live pixel for test checkout traffic. Verify live Purchase in a controlled transaction only after account activation. Do not test by fabricating a Purchase on preview.

Official references: https://razorpay.com/docs/api/orders/create/ and https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/ .

## Local verification

Run `npm run test:payments` for offline mocked API checks, then `npm run typecheck`, `npm run build`, and real Razorpay Test Mode checkout. Check that successful test payments redirect to `/thank-you`, wrong signatures fail, pending status does not show success, and preview does not send Purchase. Current package was tested against mocked provider responses; live gateway and full Next.js build were not run because credentials and registry access were unavailable.
