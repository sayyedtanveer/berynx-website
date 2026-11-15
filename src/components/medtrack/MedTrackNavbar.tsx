'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowLeft, ArrowRight, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'ERP Modules', href: '#modules' },
  { label: 'Why MedTrack', href: '#features' },
  { label: 'Pricing Plans', href: '#pricing' },
  { label: 'Case Study', href: '#testimonials' },
];

export default function MedTrackNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200/90 shadow-sm shadow-slate-200/50'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo & Parent attribution */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-blue-600" />
              <span>BeryNx Home</span>
            </Link>

            <div className="h-5 w-px bg-slate-200" />

            <Link href="/products/medtrack" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.08 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-500 flex items-center justify-center shadow-md shadow-blue-500/25"
              >
                <Layers className="w-5 h-5 text-white" />
              </motion.div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-xl font-black tracking-tight text-slate-900">Med</span>
                  <span className="text-xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                    Track
                  </span>
                  <span className="ml-1 text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200 uppercase">
                    ERP
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-semibold tracking-wide mt-0.5">
                  Manufacturing SaaS by BeryNx
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-1 bg-slate-100/80 border border-slate-200/80 p-1.5 rounded-full shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 hover:bg-white rounded-full transition-all duration-200 shadow-none hover:shadow-sm"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#pricing"
              className="px-4 py-2 text-xs font-bold text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-400 rounded-xl bg-white hover:bg-slate-50 shadow-sm transition-all duration-200"
            >
              Compare Plans
            </a>
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 shadow-md shadow-blue-500/25 transition-all duration-200"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Book Plant Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-blue-600"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/98 backdrop-blur-2xl border-b border-slate-200 px-4 py-5 shadow-xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2.5 text-sm font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
                <a
                  href="#pricing"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-bold text-slate-700 border border-slate-200 rounded-xl bg-slate-50"
                >
                  View Pricing
                </a>
                <a
                  href="#cta"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-bold text-white rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 shadow-md"
                >
                  Schedule Live Walkthrough
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
