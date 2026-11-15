'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap, ChevronDown, Layers, ArrowRight, Sparkles, Factory, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { label: 'Home', href: '/#home', id: 'home' },
  { label: 'About', href: '/#about', id: 'about' },
  { label: 'Services', href: '/#services', id: 'services' },
  { label: 'Technologies', href: '/#technologies', id: 'technologies' },
  { label: 'Industries', href: '/#industries', id: 'industries' },
  { label: 'Case Studies', href: '/#case-studies', id: 'case-studies' },
  { label: 'Contact', href: '/#contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [productsOpen, setProductsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080808]/92 backdrop-blur-xl border-b border-[#c9a84c]/15 shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link href="/#home" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#c9a84c] to-[#8b6914] flex items-center justify-center shadow-lg shadow-[#c9a84c]/20"
            >
              <Zap className="w-5 h-5 text-black" />
            </motion.div>
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white">Bery</span>
              <span className="gradient-text">Nx</span>
            </span>
          </Link>

          {/* Desktop Links + Products Dropdown */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.slice(0, 3).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
                  activeSection === link.id
                    ? 'text-[#f5c842]'
                    : 'text-[#a89070] hover:text-white'
                }`}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[#c9a84c]/8 rounded-lg border border-[#c9a84c]/20"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}

            {/* Products Dropdown (Our SaaS Products) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                className="relative px-3 py-2 text-sm rounded-lg transition-all duration-200 flex items-center gap-1 text-[#a89070] hover:text-[#f5c842]"
                aria-expanded={productsOpen}
              >
                <span>Our Products</span>
                <span className="px-1.5 py-0.2 text-[9px] font-bold rounded bg-[#c9a84c]/20 text-[#f5c842] border border-[#c9a84c]/30 uppercase">
                  SaaS
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    productsOpen ? 'rotate-180 text-[#f5c842]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 w-80 mt-1 p-2 rounded-2xl bg-[#0c0d12]/98 border border-[#c9a84c]/30 shadow-2xl shadow-black/80 backdrop-blur-2xl z-50"
                  >
                    <div className="p-2 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#a89070] flex items-center justify-between">
                      <span>Proprietary SaaS Solutions</span>
                      <span className="text-cyan-400 font-mono">Live Product</span>
                    </div>

                    <Link
                      href="/products/medtrack"
                      onClick={() => setProductsOpen(false)}
                      className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] hover:bg-gradient-to-r hover:from-blue-950/40 hover:to-cyan-950/20 border border-white/[0.05] hover:border-blue-500/40 transition-all"
                    >
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 flex items-center justify-center text-white flex-shrink-0 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                        <Factory className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                            MedTrack ERP
                          </h4>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-blue-500/20 text-cyan-300 border border-blue-500/30">
                            MANUFACTURING
                          </span>
                        </div>
                        <p className="text-[11px] text-[#a89070] group-hover:text-slate-300 leading-snug mt-1 transition-colors">
                          Raw material to finished goods ERP. Multi-level BOMs, work order lifecycle, and QC clearance.
                        </p>
                        <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-cyan-400 group-hover:translate-x-0.5 transition-transform">
                          <span>Explore MedTrack Product</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </Link>

                    <div className="mt-1.5 p-2 rounded-lg bg-black/40 border border-white/[0.04] flex items-center justify-between text-[10px] text-[#6b5c40]">
                      <span>Free Starter Plan Available</span>
                      <span className="text-[#c9a84c] font-semibold">Self-Service Onboarding</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(3).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`relative px-3 py-2 text-sm rounded-lg transition-all duration-200 ${
                  activeSection === link.id
                    ? 'text-[#f5c842]'
                    : 'text-[#a89070] hover:text-white'
                }`}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-[#c9a84c]/8 rounded-lg border border-[#c9a84c]/20"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#c9a84c] to-[#f5c842] hover:from-[#d4b55a] hover:to-[#ffd700] text-black rounded-lg transition-all duration-200 shadow-lg shadow-[#c9a84c]/20"
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-[#a89070] hover:text-white"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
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
            className="lg:hidden bg-[#0a0a08]/96 backdrop-blur-xl border-b border-[#c9a84c]/15"
          >
            <div className="px-4 py-4 flex flex-col gap-1">

              {/* MedTrack Featured Card in Mobile Drawer */}
              <Link
                href="/products/medtrack"
                onClick={() => setMenuOpen(false)}
                className="p-3.5 mb-2 rounded-xl bg-gradient-to-r from-blue-950/60 to-cyan-950/40 border border-blue-500/40 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-cyan-400 flex items-center justify-center text-white">
                    <Factory className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white flex items-center gap-1.5">
                      <span>MedTrack ERP</span>
                      <span className="text-[9px] bg-blue-500/20 text-cyan-300 px-1.5 py-0.5 rounded font-bold">
                        OUR PRODUCT
                      </span>
                    </div>
                    <span className="text-xs text-slate-400">Manufacturing SaaS Suite</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </Link>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`px-4 py-3 rounded-lg transition-all text-sm ${
                    activeSection === link.id
                      ? 'bg-[#c9a84c]/10 text-[#f5c842] border border-[#c9a84c]/20'
                      : 'text-[#a89070] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                className="mt-2 px-4 py-3 text-center font-semibold bg-gradient-to-r from-[#c9a84c] to-[#f5c842] text-black rounded-lg"
              >
                Get Started
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
