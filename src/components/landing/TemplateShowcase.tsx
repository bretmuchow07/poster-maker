'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const TEMPLATES = [
  {
    id: 'cosmos',
    name: 'Archival Linen Atelier',
    tag: 'Archival linen',
    description: 'Warm off-white linen paper, refined editorial serif type, registration marks, and a 5-color swatch strip.',
    image: '/examples/cosmos.png',
    link: '/editor?template=cosmos&artist=Echo+Velocity&album=Linen+Gallery+Archive',
  },
  {
    id: 'palette',
    name: 'Swiss Palette Grid',
    tag: 'Swiss grid',
    description: 'Clean 2-column gallery layout with framed cover art, 5 extracted color swatches, numbered tracklist, and signature line.',
    image: '/examples/palette.png',
    link: '/editor?template=palette&artist=Echo+Velocity&album=Neo-Construct+04',
  },
  {
    id: 'minimal',
    name: 'Brutalist Inset Rule',
    tag: 'Hairline border',
    description: 'Dyed paper framed by a crisp hairline border, slashed track stream above centered cover art, and bold album typography below.',
    image: '/examples/minimal.png',
    link: '/editor?template=minimal&artist=Studio+Recordings&album=Chromatic+Static',
  },
  {
    id: 'split',
    name: 'Cinematic Split',
    tag: 'Edge blend',
    description: 'Full-bleed cover photography that melts smoothly into dark paper, paired with a bold title echo and 2-column tracks.',
    image: '/examples/split.png',
    link: '/editor?template=split&artist=Solene+Grey&album=Nocturne+Protocol',
  },
  {
    id: 'modern',
    name: 'Modern Studio',
    tag: 'Vinyl sleeve',
    description: 'Edge-to-edge album artwork front and center, stacked bold titles, scannable streaming QR code, and parental advisory badge.',
    image: '/examples/modern.png',
    link: '/editor?template=modern',
  },
];

export function TemplateShowcase() {
  return (
    <section
      className="w-full px-4 sm:px-8 py-16 sm:py-24 max-w-7xl mx-auto bg-[var(--bg)] transition-colors duration-200"
      id="templates"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
        <h2 className="font-serif-display text-[var(--text)] text-3xl sm:text-4xl leading-[1.08] tracking-[-0.03em] font-[350]">
          Five distinct drafting frameworks
        </h2>
        <p className="text-[var(--text2)] text-base max-w-md font-normal leading-relaxed">
          Every style comes pre-calibrated with baseline grids, typographic hierarchy, and palette sampling. Click any design to launch directly in the studio.
        </p>
      </div>

      {/* 5 Archetypes Grid with HyperFrames InView and Spring Hover Lift */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEMPLATES.map((tmpl, idx) => (
          <motion.div
            key={tmpl.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6, scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            className="flex flex-col group cursor-pointer"
          >
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-[var(--surface2)] border border-[var(--border-color)] shadow-sm group-hover:shadow-lg transition-shadow duration-300">
              <Image
                src={tmpl.image}
                alt={tmpl.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <Link
                href={tmpl.link}
                className="absolute inset-0 z-10 flex items-end p-4 sm:p-6 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300"
              >
                <span className="h-9 px-4 inline-flex items-center gap-1.5 bg-[var(--surface)] text-[var(--text)] text-sm font-medium rounded-[16px] border border-[var(--border-color)] shadow-sm">
                  <span>Try this style</span>
                  <ArrowUpRight size={15} strokeWidth={1.5} />
                </span>
              </Link>
            </div>

            <div className="pt-4 flex flex-col gap-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <Link
                  href={tmpl.link}
                  className="text-base font-medium text-[var(--text)] hover:opacity-80 transition-opacity duration-150"
                >
                  {tmpl.name}
                </Link>
                <span className="font-mono text-xs text-[var(--text3)] shrink-0">
                  {tmpl.tag}
                </span>
              </div>
              <p className="text-sm text-[var(--text2)] leading-relaxed font-normal">
                {tmpl.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
