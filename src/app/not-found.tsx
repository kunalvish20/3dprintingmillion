import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center px-6 py-20">
      <div className="max-w-xl w-full text-center rounded-2xl border border-[#E8DDF5]/15 bg-[#131628] p-10 shadow-2xl">
        <span className="inline-block rounded-full border border-[#E0AF64]/40 bg-[#E0AF64]/10 px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-[#E0AF64]">
          404 • Page Not Found
        </span>
        <h1 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight text-white">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-white/75">
          The page you are looking for may have moved or is unavailable. Return to the main
          platform or explore the 6-session 3D Printing Millionaire workshop.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto rounded-lg bg-[#C9932F] hover:bg-[#AD7723] px-6 py-3.5 text-sm font-semibold text-[#1D1B16] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/future-prod"
            className="w-full sm:w-auto rounded-lg border border-[#E0AF64]/50 hover:bg-[#E0AF64]/10 px-6 py-3.5 text-sm font-semibold text-[#E0AF64] transition-colors"
          >
            Explore Learning Platform
          </Link>
        </div>
      </div>
    </main>
  );
}
