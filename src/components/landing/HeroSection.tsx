'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Real album poster mockups representing Pressroom's 5 drafting archetypes
const FLOATING_TILES = [
  {
    id: 1,
    template: 'palette',
    title: 'Swiss Palette Grid',
    image: '/examples/palette.png',
    size: 'w-24 h-24 sm:w-32 sm:h-32',
    position: 'top-8 left-4 sm:top-12 sm:left-12 lg:left-24',
    rotation: '-rotate-3',
    delay: 0.1,
  },
  {
    id: 2,
    template: 'minimal',
    title: 'Brutalist Inset Rule',
    image: '/examples/minimal.png',
    size: 'w-28 h-28 sm:w-36 sm:h-36',
    position: 'top-10 right-4 sm:top-14 sm:right-12 lg:right-28',
    rotation: 'rotate-4',
    delay: 0.18,
  },
  {
    id: 3,
    template: 'cosmos',
    title: 'Archival Linen Atelier',
    image: '/examples/cosmos.png',
    size: 'w-24 h-24 sm:w-28 sm:h-28',
    position: 'bottom-6 left-6 sm:bottom-12 sm:left-20 lg:left-36',
    rotation: 'rotate-2',
    delay: 0.26,
  },
  {
    id: 4,
    template: 'split',
    title: 'Cinematic Split Fade',
    image: '/examples/split.png',
    size: 'w-28 h-28 sm:w-32 sm:h-32',
    position: 'bottom-8 right-6 sm:bottom-14 sm:right-20 lg:right-32',
    rotation: '-rotate-2',
    delay: 0.32,
  },
  {
    id: 5,
    template: 'modern',
    title: 'Modern Studio Sleeve',
    image: '/examples/modern.png',
    size: 'w-20 h-20 sm:w-24 sm:h-24 hidden md:block',
    position: 'top-1/2 -translate-y-1/2 left-2 sm:left-8',
    rotation: '-rotate-6',
    delay: 0.22,
  },
  {
    id: 6,
    template: 'palette',
    title: '5-Swatch Extraction',
    image: '/examples/palette.png',
    size: 'w-20 h-20 sm:w-24 sm:h-24 hidden md:block',
    position: 'top-1/2 -translate-y-1/2 right-2 sm:right-8',
    rotation: 'rotate-6',
    delay: 0.28,
  },
];

export function HeroSection() {
  return (
    <section className="relative w-full min-h-0 lg:min-h-[85vh] flex flex-col items-center justify-center px-4 sm:px-8 pt-16 sm:pt-20 pb-14 sm:pb-20 overflow-hidden bg-[var(--bg)] transition-colors duration-300">
      {/* HyperFrames Ambient Glow Bloom Layer */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 blur-3xl transition-opacity duration-700"
        style={{
          background: 'radial-gradient(circle at 50% 45%, var(--accent-subtle) 0%, transparent 65%)',
        }}
      />

      {/* Floating Album Poster Tiles pinned around the Hero (Desktop only) */}
      <div className="hidden lg:block absolute inset-0 max-w-7xl mx-auto pointer-events-none">
        {FLOATING_TILES.map((tile) => (
          <motion.div
            key={tile.id}
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: tile.delay, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute ${tile.position} pointer-events-auto group`}
          >
            <motion.div
              whileHover={{ scale: 1.06, rotate: 0, y: -6 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              className={`relative overflow-hidden rounded-[14px] ${tile.size} ${tile.rotation} transition-shadow duration-300 border border-[var(--border-color)] bg-[var(--surface)] shadow-md hover:shadow-xl cursor-pointer`}
            >
              <Link
                href={`/editor?template=${tile.template}`}
                aria-label={`Open ${tile.title} template`}
                title={`Try ${tile.title} in Studio`}
                className="block relative w-full h-full"
              >
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  sizes="(min-width: 1024px) 160px, 1px"
                  className="object-cover select-none"
                />
              </Link>
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Centered Editorial Text Stack (Capped group stagger <= 0.5s) */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.08, delayChildren: 0.05 },
          },
        }}
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"
      >
        {/* Eyebrow Label: All-caps stamp */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="mb-5"
        >
          <span className="font-serif-display font-medium text-[13px] sm:text-[14px] tracking-normal text-[var(--text)] uppercase px-3.5 py-1 bg-[var(--surface)] border border-[var(--border-color)] rounded-full shadow-xs">
            MUSIC PRINT STUDIO • EST. 2026
          </span>
        </motion.div>

        {/* Hero Headline: Whisper-Weight 350 Serif */}
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 16 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="font-serif-display text-[var(--text)] text-[40px] sm:text-[62px] md:text-[72px] leading-[0.95] sm:leading-[0.88] tracking-[-1.5px] sm:tracking-[-3.5px] font-[350] mb-5 sm:mb-6"
        >
          Make Music Visible.
        </motion.h1>

        {/* Subtitle Body */}
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="text-[var(--text2)] text-[15px] sm:text-[18px] leading-[1.5] max-w-xl mx-auto mb-8 sm:mb-9 font-normal"
        >
          Skip the $45 Etsy markup and the hour in Canva. Search any album, pull its exact colors and tracklist in seconds, and download a crisp 300 DPI print sized for standard frames—free, with zero signup or watermarks.
        </motion.p>

        {/* Two-Button Row: Primary Filled + Secondary Outlined (Press-Release Spring) */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 12 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
          }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xs sm:max-w-none sm:w-auto"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <Link
              href="/editor"
              className="w-full sm:w-auto h-12 px-6 rounded-[16px] inline-flex items-center justify-center gap-2 text-[15px] font-medium text-[var(--bg)] bg-[var(--text)] hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>Start Designing Free</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }} className="w-full sm:w-auto">
            <a
              href="#templates"
              className="w-full sm:w-auto h-12 px-6 rounded-[16px] inline-flex items-center justify-center text-[15px] font-medium text-[var(--text)] bg-[var(--surface)] border border-[var(--border-color)] hover:bg-[var(--surface2)] transition-colors"
            >
              <span>View 5 Styles</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Mobile / Tablet Poster Archetype Preview Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10 w-full max-w-md sm:max-w-xl lg:hidden">
          {[
            { template: 'palette', title: 'Swiss Palette', image: '/examples/palette.png' },
            { template: 'minimal', title: 'Brutalist Rule', image: '/examples/minimal.png' },
            { template: 'cosmos', title: 'Archival Linen', image: '/examples/cosmos.png' },
            { template: 'split', title: 'Cinematic Split', image: '/examples/split.png' },
          ].map((item) => (
            <Link
              key={item.template}
              href={`/editor?template=${item.template}`}
              className="group relative aspect-[4/5] rounded-[14px] overflow-hidden border border-[var(--border-color)] bg-[var(--surface)] shadow-sm"
              title={item.title}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 45vw, 160px"
                className="object-cover select-none group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
