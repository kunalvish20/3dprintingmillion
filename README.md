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
- `/privacy-policy`, `/terms-and-conditions`, `/refund-policy`, `/contact` ? seller policies and support
- `/sitemap.xml` and `/sitemap.txt` — indexable canonical URL lists
- `/robots.txt` and `/llms.txt` — crawler guidance and AI-readable site overview

## Production configuration

Set `NEXT_PUBLIC_SITE_URL` to your actual public HTTPS domain. See `PAYMENTS.md` for Razorpay and Meta Pixel setup. Homepage enrolment buttons open the student form and then Razorpay; `/payment` remains a direct checkout fallback. The confirmation is `/thank-you`, and `/thank-you?preview=1` shows a safe preview without a transaction. Set the price in paise with `NEXT_PUBLIC_COURSE_AMOUNT_PAISE` (default 500000 = ₹5,000). Rebuild after changing public environment variables. Without video configuration, a poster or factory image is shown instead of a fake player. Payment is disabled until valid Razorpay keys are configured.

The revised content follows the supplied reference images and one-page Why Now PDF. The latest founder reference was used (₹2 crore yearly revenue, 50 machines, 80 to 2,500 sq ft), superseding the earlier ₹1.5 crore reference. Verify these claims, factory photo authenticity, course timing, session inclusions, 100+ page book, discounts, file licensing, printer value, and giveaway rules before publishing. Publish actual giveaway rules before running the printer promotion. The privacy, course terms, refund and support pages are included. No income or SEO ranking/conversion rate is guaranteed.

## Verification

The current site passes TypeScript type checking, payment unit checks, lint (warnings only), the real browser smoke test at mobile and desktop widths, and a production build. The browser test covers enrolment dialogs, legal pages, sitemap entries, payment display, the thank-you preview and responsive overflow.

To run the included real-app test locally, start `npm run dev -- --port 3100` in one terminal, then in another run:

```bash
npx playwright install chromium
npm run test:e2e
npm run typecheck
npm run lint
npm run build
```

The older reference-capture scripts and historical completion notes are retained as project history; `tests/verify.mjs` is the updated route and workshop smoke test.
