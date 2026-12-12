'use client';

import React from 'react';
import Link from 'next/link';
import { Github, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { PressroomLockupHorizontal } from '@/components/PressroomBrand';

export function Footer() {
  return (
    <footer className="w-full bg-[var(--surface)] border-t border-[var(--border-color)] py-12 px-4 sm:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[var(--border-color)]">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              className="inline-flex items-center self-start text-[var(--text)] hover:opacity-85 transition-opacity duration-150"
              title="Pressroom — Music Print Studio"
            >
              <PressroomLockupHorizontal className="h-9 sm:h-10 w-auto" />
            </Link>
            <p className="text-sm text-[var(--text2)]">
              Independent music print studio. Make Music Visible — in-browser with zero tracking.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm text-[var(--text2)]" aria-label="Footer navigation">
            <a href="#templates" className="hover:text-[var(--text)] transition-colors duration-150">
              Templates
            </a>
            <a href="#features" className="hover:text-[var(--text)] transition-colors duration-150">
              Features
            </a>
            <a href="#formats" className="hover:text-[var(--text)] transition-colors duration-150">
              Print Sizes
            </a>
            <a href="#faq" className="hover:text-[var(--text)] transition-colors duration-150">
              FAQ
            </a>
            <Link href="/about" className="hover:text-[var(--text)] transition-colors duration-150">
              About
            </Link>
            <Link href="/privacy" className="hover:text-[var(--text)] transition-colors duration-150">
              Privacy
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/bretmuchow07/poster-maker"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface2)] border border-[var(--border-color)] transition-colors duration-150"
              title="View Source on GitHub"
              aria-label="View Source on GitHub"
            >
              <Github size={16} strokeWidth={1.5} />
            </motion.a>

            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }}>
              <Link
                href="/editor"
                className="h-9 px-4 rounded-[16px] inline-flex items-center gap-1.5 text-sm font-medium text-[var(--bg)] bg-[var(--text)] hover:opacity-90 transition-opacity duration-150"
              >
                <span>Open Studio</span>
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--text3)] gap-3">
          <p className="text-center sm:text-left tabular-nums">
            &copy; {new Date().getFullYear()} Pressroom (PR–001). All album cover rights belong to their respective artists.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 tabular-nums">
            <span>300 DPI Export</span>
            <span>•</span>
            <span>Zero Cookies</span>
            <span>•</span>
            <span>Client-Side</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
