import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PressroomLockupStacked } from '@/components/PressroomBrand';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col items-center justify-center px-4 py-16 transition-colors duration-300">
      <div className="max-w-md w-full text-center space-y-6 bg-[var(--surface)] border border-[var(--border-color)] rounded-2xl p-8 shadow-sm">
        <div className="flex justify-center">
          <PressroomLockupStacked className="w-32 h-auto text-[var(--text)]" />
        </div>

        <div className="space-y-2">
          <span className="inline-block font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] font-semibold">
            404 • MISSING PLATE
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-[350] tracking-tight leading-tight">
            This print sheet isn&apos;t in the archive.
          </h1>
          <p className="text-sm text-[var(--text2)] leading-relaxed">
            The page you&apos;re looking for moved or doesn&apos;t exist. Head back to the studio to design your own album print.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
          <Link
            href="/editor"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-foreground)] text-sm font-semibold transition-colors shadow-xs"
          >
            <span>Open Pressroom Studio</span>
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--surface2)] hover:bg-[var(--surface3)] text-[var(--text)] border border-[var(--border-color)] text-sm font-medium transition-colors"
          >
            <ArrowLeft size={15} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
