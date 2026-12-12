'use client';

import Link from 'next/link';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-6 py-20">
      <div className="max-w-xl w-full text-center rounded-2xl border border-[#E8DDF5]/15 bg-[#131628] p-10 shadow-2xl">
        <span className="inline-block rounded-full border border-[#E0AF64]/40 bg-[#E0AF64]/10 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-[#E0AF64]">
          Something Went Wrong
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white">
          Unable to load this view.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-white/75">
          An unexpected error occurred while rendering this page. Please try again or return to
          the homepage.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full sm:w-auto rounded-lg bg-[#C9932F] hover:bg-[#AD7723] px-6 py-3.5 text-sm font-semibold text-[#1D1B16] transition-colors cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="w-full sm:w-auto rounded-lg border border-white/20 hover:bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
