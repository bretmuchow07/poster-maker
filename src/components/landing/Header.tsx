'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Github, ArrowUpRight, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PressroomLockupHorizontal, PressroomMark } from '@/components/PressroomBrand';

export const DotClusterLogo = PressroomMark;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      window.addEventListener('keydown', handleEscape);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="sticky top-0 z-50 w-full bg-[var(--landing-header-bg)] backdrop-blur-md border-b border-[var(--border-color)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center text-[var(--text)] hover:opacity-85 transition-opacity duration-150 shrink-0"
          title="Pressroom — Music Print Studio"
        >
          <PressroomLockupHorizontal className="h-7 sm:h-8 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[var(--text2)]" aria-label="Primary navigation">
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
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com/bretmuchow07/poster-maker"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex w-9 h-9 rounded-full items-center justify-center text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
            title="View Source on GitHub"
            aria-label="GitHub Repository"
          >
            <Github size={16} strokeWidth={1.5} />
          </motion.a>

          <ThemeToggle size={16} />

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/editor"
              className="h-9 px-4 rounded-[16px] inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[var(--bg)] bg-[var(--text)] hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
            >
              <span>
                <span className="hidden min-[380px]:inline">Open </span>Studio
              </span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </Link>
          </motion.div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--border-color)] bg-[var(--surface)] px-4 py-3 flex flex-col gap-1 text-sm"
        >
          <a
            href="#templates"
            onClick={() => setIsMenuOpen(false)}
            className="px-3 py-2.5 rounded-lg text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
          >
            Templates
          </a>
          <a
            href="#features"
            onClick={() => setIsMenuOpen(false)}
            className="px-3 py-2.5 rounded-lg text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
          >
            Features
          </a>
          <a
            href="#formats"
            onClick={() => setIsMenuOpen(false)}
            className="px-3 py-2.5 rounded-lg text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
          >
            Print Sizes
          </a>
          <a
            href="#faq"
            onClick={() => setIsMenuOpen(false)}
            className="px-3 py-2.5 rounded-lg text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
          >
            FAQ
          </a>
          <div className="h-px bg-[var(--border-color)] my-1" />
          <Link
            href="/about"
            onClick={() => setIsMenuOpen(false)}
            className="px-3 py-2.5 rounded-lg text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
          >
            About Pressroom
          </Link>
          <Link
            href="/privacy"
            onClick={() => setIsMenuOpen(false)}
            className="px-3 py-2.5 rounded-lg text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150"
          >
            Privacy Policy
          </Link>
          <a
            href="https://github.com/bretmuchow07/poster-maker"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className="px-3 py-2.5 rounded-lg text-[var(--text2)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition-colors duration-150 flex items-center gap-2"
          >
            <Github size={16} strokeWidth={1.5} />
            <span>GitHub Repository</span>
          </a>
        </nav>
      )}
    </motion.header>
  );
}
