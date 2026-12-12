'use client';

import React from 'react';
import { motion } from 'framer-motion';

const SIZES = [
  {
    category: 'International ISO A-Series',
    items: [
      { name: 'A4', dim: '210 × 297 mm', use: 'Compact desk framing & archival folios' },
      { name: 'A3', dim: '297 × 420 mm', use: 'Most popular studio & gallery wall format' },
      { name: 'A2', dim: '420 × 594 mm', use: 'Large format exhibition statement artwork' },
    ],
  },
  {
    category: 'Standard US Gallery Frames',
    items: [
      { name: '12 × 12″', dim: '305 × 305 mm', use: '1:1 vinyl sleeve collector square' },
      { name: '18 × 24″', dim: '457 × 610 mm', use: 'Standard retail frame off-the-shelf' },
      { name: '24 × 36″', dim: '610 × 914 mm', use: 'Concert tour print & museum mount' },
    ],
  },
];

export function PrintSpecsSection() {
  return (
    <section
      className="w-full px-4 sm:px-8 py-16 sm:py-24 bg-[var(--bg)] border-y border-[var(--border-color)] transition-colors duration-200"
      id="formats"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-12">
        <div className="max-w-2xl">
          <h2 className="font-serif-display text-3xl sm:text-4xl text-[var(--text)] font-[350] tracking-[-0.03em] leading-[1.08]">
            Calibrated for standard retail frames
          </h2>
          <p className="text-base text-[var(--text2)] mt-3 leading-relaxed font-normal">
            Export 300 DPI high-density print files calibrated for standard frames without custom matting costs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
          {SIZES.map((col, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <h3 className="text-sm font-medium text-[var(--text)] pb-3 border-b border-[var(--border-color)]">
                {col.category}
              </h3>

              <div className="divide-y divide-[var(--border-color)] border-b border-[var(--border-color)]">
                {col.items.map((item) => (
                  <div
                    key={item.name}
                    className="py-4 flex flex-col min-[360px]:flex-row justify-between min-[360px]:items-baseline gap-2"
                  >
                    <div className="min-w-0">
                      <span className="text-base text-[var(--text)] font-medium tabular-nums block">
                        {item.name}
                      </span>
                      <span className="text-sm text-[var(--text2)] font-normal block mt-0.5">
                        {item.use}
                      </span>
                    </div>
                    <span className="font-mono text-xs sm:text-sm text-[var(--text2)] tabular-nums shrink-0 whitespace-nowrap">
                      {item.dim}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
