'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowLeft, ArrowRight, Layers, Sparkles } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { label: 'Overview',    href: '#overview'     },
  { label: 'ERP Modules', href: '#modules'      },
  { label: 'Why MedTrack',href: '#features'     },
  { label: 'Pricing Plans',href: '#pricing'     },
  { label: 'Case Study',  href: '#testimonials' },
];

export default function MedTrackNavbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={
        scrolled
          ? {
              background: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(15,23,42,0.1)',
              boxShadow: '0 2px 20px rgba(15,23,42,0.08)',
            }
          : {
              background: 'rgba(255,255,255,0.8)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              borderBottom: '1px solid rgba(15,23,42,0.07)',
            }
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo & parent attribution */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-all"
              style={{
                color: '#475569',
                background: '#f1f5f9',
                border: '1px solid #e2e8f0',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#3b82f6')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = '#475569')}
            >
              <ArrowLeft className="w-3.5 h-3.5 text-blue-600" />
              BeryNx Home
            </Link>

            <div className="h-5 w-px bg-slate-200" />

            <Link href="/products/medtrack" className="flex items-center gap-2.5 group">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.08 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
                style={{
                  background: 'linear-gradient(135deg, #2563eb, #22d3ee)',
                  boxShadow: '0 4px 16px rgba(37,99,235,0.25)',
                }}
              >
                <Layers className="w-5 h-5 text-white" />
              </motion.div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 leading-none">
                  <span className="text-xl font-black tracking-tight text-slate-900">Med</span>
                  <span
                    className="text-xl font-black tracking-tight"
                    style={{
                      background: 'linear-gradient(135deg, #2563eb, #22d3ee)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Track
                  </span>
                  <span
                    className="ml-1 text-[10px] font-bold tracking-wider px-1.5 py-0.5 rounded uppercase"
                    style={{ background: '#eff6ff', color: '#2563eb', border: '1px solid #bfdbfe' }}
                  >
                    ERP
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-semibold tracking-wide mt-0.5">
                  Manufacturing SaaS by BeryNx
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1 p-1.5 rounded-full" style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200"
                style={{ color: '#475569' }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#2563eb';
                  (e.currentTarget as HTMLAnchorElement).style.background = '#fff';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#475569';
                  (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#pricing"
              className="px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200"
              style={{ color: '#374151', background: '#fff', border: '1px solid #e2e8f0' }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = '#93c5fd')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = '#e2e8f0')}
            >
              Compare Plans
            </a>
            <motion.a
              href="#cta"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white rounded-xl transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                boxShadow: '0 4px 16px rgba(37,99,235,0.3)',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Book Plant Demo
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

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-b border-slate-200 px-4 py-5"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors"
                  style={{ color: '#374151' }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#2563eb';
                    (e.currentTarget as HTMLAnchorElement).style.background = '#eff6ff';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.color = '#374151';
                    (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                  }}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-slate-200 flex flex-col gap-2">
                <a
                  href="#pricing"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-bold rounded-xl"
                  style={{ color: '#374151', background: '#f8fafc', border: '1px solid #e2e8f0' }}
                >
                  View Pricing
                </a>
                <a
                  href="#cta"
                  onClick={() => setMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-bold text-white rounded-xl"
                  style={{ background: 'linear-gradient(135deg, #2563eb, #0891b2)', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}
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
