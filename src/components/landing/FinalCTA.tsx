'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Palette } from 'lucide-react';
import { motion } from 'framer-motion';

export function FinalCTA() {
  return (
    <section className="w-full px-4 sm:px-8 py-16 sm:py-24 bg-[var(--bg)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full bg-[var(--surface)] border border-[var(--border-color)] p-8 sm:p-12 rounded-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8 shadow-sm"
        >
          {/* Subtle Ambient Glow Bloom */}
          <div
            className="absolute -right-20 -bottom-20 w-80 h-80 pointer-events-none opacity-25 dark:opacity-15 blur-3xl rounded-full"
            style={{
              background: 'radial-gradient(circle, var(--accent-subtle) 0%, transparent 70%)',
            }}
          />

          <div className="flex flex-col gap-3 max-w-xl relative z-10">
            <h2 className="font-serif-display text-3xl sm:text-5xl text-[var(--text)] font-[350] leading-[1.06] tracking-[-0.03em]">
              Put your favorite album on your wall tonight
            </h2>
            <p className="text-base text-[var(--text2)] leading-relaxed font-normal">
              Search any album, tweak colors or tracks right on the sheet, and download a 300 DPI print file sized for standard frames. Free, private, zero watermarks.
            </p>
          </div>

          <div className="flex items-center relative z-10 w-full sm:w-auto shrink-0">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
              <Link
                href="/editor"
                className="w-full sm:w-auto h-12 px-6 rounded-[16px] inline-flex items-center justify-center gap-2 bg-[var(--text)] text-[var(--bg)] text-[15px] font-medium hover:opacity-90 transition-opacity shadow-sm"
              >
                <Palette size={16} strokeWidth={1.5} />
                <span>Make Your First Poster Free</span>
                <ArrowUpRight size={16} strokeWidth={1.5} />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
