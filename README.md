# 3D Printing Millionaire — Workshop Website

Updated Next.js project with the workshop as the main homepage and the existing learning-platform homepage preserved.

## Start locally

Requires Node.js compatible with the locked Next.js version (Node 22 recommended), npm and internet access to install dependencies and fetch the Google fonts used in the original project.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. Copy `.env.example` to `.env.local` to configure the website before production deployment. Then run `npm run build` and `npm start` for production.

## Routes

- `/` — revised workshop landing page
- `/workshop` — permanent redirect to `/`
- `/future-prod` — original learning-platform homepage, with working workshop links
- Existing `/programs/*` and `/resources/*` pages retained
- `/sitemap.xml` and `/sitemap.txt` — indexable canonical URL lists
- `/robots.txt` and `/llms.txt` — crawler guidance and AI-readable site overview

## Production configuration

Set `NEXT_PUBLIC_SITE_URL` to your actual public HTTPS domain. See `PAYMENTS.md` for Razorpay and Meta Pixel setup. The pricing CTA now leads to `/payment`; the confirmation is `/thank-you`, and `/thank-you?preview=1` shows a safe preview without a transaction. Set the price in paise with `NEXT_PUBLIC_COURSE_AMOUNT_PAISE` (default 500000 = ₹5,000). Rebuild after changing public environment variables. Without video configuration, a poster or factory image is shown instead of a fake player. Payment is disabled until valid Razorpay keys are configured.

The revised content follows the supplied reference images and one-page Why Now PDF. The latest founder reference was used (₹2 crore yearly revenue, 50 machines, 80 to 2,500 sq ft), superseding the earlier ₹1.5 crore reference. Verify these claims, factory photo authenticity, course timing, session inclusions, 100+ page book, discounts, file licensing, printer value, and giveaway rules before publishing. Add the actual giveaway terms and applicable legal/privacy policies before accepting registrations. No income or SEO ranking/conversion rate is guaranteed.

## Prior landing-page QA status

- Parsed all 34 TypeScript/TSX source files using TypeScript; no syntax errors.
- Parsed workshop CSS; no top-level CSS syntax errors.
- Tested a static rendering of the updated workshop component in Chromium at widths 320, 390, 768, 1024, and 1440 px; document width matched viewport and no card internal horizontal overflow was detected. This was a static approximation, not a running Next.js application.
- Full `npm ci`, Next.js build, type checking, and real application E2E were not possible in the editing environment because registry DNS/network access was blocked and the original dependencies were not fully cached.

To run the included real-app test locally, start `npm run dev -- --port 3100` in one terminal, then in another run:

```bash
npx playwright install chromium
npm run test:e2e
npm run typecheck
npm run lint
npm run build
```

The older reference-capture scripts and historical completion notes are retained as project history; `tests/verify.mjs` is the updated route and workshop smoke test.
