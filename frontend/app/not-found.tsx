import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#060507] text-zinc-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-rose-900/40 bg-[#110b0e] p-8 text-center shadow-2xl shadow-rose-950/30">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-950/60 border border-rose-800/50 text-rose-400">
          <ShieldCheck className="h-6 w-6" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">404 Error</p>
        <h1 className="mt-2 text-2xl font-bold text-white">Page Not Found</h1>
        <p className="mt-3 text-sm text-zinc-400">
          The page you are looking for does not exist. Return to the main Vape Shop Kanpur store to
          browse authentic devices and delivery zones.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#800020] hover:bg-[#9f1239] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}
