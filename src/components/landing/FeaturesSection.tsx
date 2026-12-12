'use client';

import React from 'react';
import { UploadCloud, Palette, Move, Layout, Printer, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: UploadCloud,
    title: 'Type an album, skip the typing',
    description:
      'Search any release or paste a tracklist straight from Spotify, Bandcamp, or Wikipedia. Song titles and runtimes balance into columns automatically.',
  },
  {
    icon: Palette,
    title: 'Colors pulled straight from the sleeve',
    description:
      'Automatically samples 5 matching tonal swatches from your cover art so paper, ink, and accent blocks harmonize like a studio print.',
  },
  {
    icon: Move,
    title: 'Drag anything, zero harsh seams',
    description:
      'Move, resize, or hide any element directly on the sheet with smart snap guides—and melt cover photography smoothly into the paper base.',
  },
  {
    icon: Layout,
    title: '5 gallery-tested poster styles',
    description:
      'Switch between Swiss Palette Grids, Brutalist Hairline Rules, Cinematic Splits, Archival Linen, and Modern Vinyl Sleeves without losing edits.',
  },
  {
    icon: Printer,
    title: 'Sized for IKEA, Target & local print shops',
    description:
      'Download sharp 300 DPI PNG, JPG, PDF, or Vector SVG files calibrated for A4, A3, A2, 12×12″ LP sleeves, 18×24″, and 24×36″ frames.',
  },
  {
    icon: ShieldCheck,
    title: '100% free, private & zero watermarks',
    description:
      'Everything renders directly in your browser. Zero accounts, zero server uploads, zero tracking cookies, and zero surprise paywalls at download.',
  },
];

export function FeaturesSection() {
  return (
    <section
      className="w-full px-4 sm:px-8 py-16 sm:py-24 bg-[var(--bg)] border-t border-[var(--border-color)] transition-colors duration-200"
      id="features"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-12">
        <div className="max-w-2xl">
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--text)] font-[350] tracking-[-0.03em] leading-[1.08]">
            Drafted with precision and physical restraint
          </h2>
          <p className="text-base text-[var(--text2)] mt-3 leading-relaxed font-normal">
            Every tool is designed to give you archival print precision without cluttered software chrome.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--border-color)] border border-[var(--border-color)] rounded-2xl overflow-hidden">
          {FEATURES.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[var(--surface)] p-6 sm:p-8 flex flex-col gap-3"
              >
                <Icon size={18} strokeWidth={1.5} className="text-[var(--text2)] shrink-0" />
                <h3 className="text-base text-[var(--text)] font-medium mt-1">
                  {f.title}
                </h3>
                <p className="text-sm text-[var(--text2)] leading-relaxed font-normal">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
