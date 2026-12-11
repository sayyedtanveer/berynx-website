'use client';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, Factory, Zap } from 'lucide-react';
import Link from 'next/link';

const navLinks = [
  { label: 'Home',         href: '/#home',         id: 'home'         },
  { label: 'About',        href: '/#about',        id: 'about'        },
  { label: 'Services',     href: '/#services',     id: 'services'     },
  { label: 'Technologies', href: '/#technologies', id: 'technologies' },
  { label: 'Industries',   href: '/#industries',   id: 'industries'   },
  { label: 'Case Studies', href: '/#case-studies', id: 'case-studies' },
  { label: 'Contact',      href: '/#contact',      id: 'contact'      },
];

export default function Navbar() {
  const [scrolled,       setScrolled]       = useState(false);
  const [menuOpen,       setMenuOpen]       = useState(false);
  const [activeSection,  setActiveSection]  = useState('home');
  const [productsOpen,   setProductsOpen]   = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => { if (e.isIntersecting) setActiveSection(id); },
        { threshold: 0.3 },
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const navBg = scrolled
    ? 'rgba(248,250,248,0.90)'
    : 'rgba(248,250,248,0.0)';
  const navBorder = scrolled
    ? '1px solid rgba(23,107,82,0.12)'
    : '1px solid transparent';

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: navBg,
        backdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px) saturate(1.4)' : 'none',
        borderBottom: navBorder,
        boxShadow: scrolled ? '0 2px 20px rgba(23,107,82,0.08)' : 'none',
        transition: 'background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <Link
            href="/#home"
            className="flex items-center gap-2.5 flex-shrink-0 group"
            style={{ minWidth: 0 }}
          >
            <motion.div
              whileHover={{ scale: 1.06 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
              style={{
                background: 'var(--emerald)',
                boxShadow: '0 2px 12px rgba(23,107,82,0.35)',
              }}
            >
              <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
            </motion.div>

            {/* Brand name — explicit whitespace-nowrap prevents wrapping/clipping */}
            <span
              className="whitespace-nowrap"
              style={{
                fontSize: '1.1875rem',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              <span style={{ color: 'var(--deep-forest)' }}>Bery</span>
              <span
                style={{
                  background: 'linear-gradient(135deg, #176B52 0%, #1e8a68 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Nx
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.slice(0, 3).map((link) => (
              <NavLink key={link.id} link={link} active={activeSection === link.id} />
            ))}

            {/* Products dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                aria-expanded={productsOpen}
                className="flex items-center gap-1.5 px-3 py-2 text-sm rounded-lg transition-colors duration-200"
                style={{ color: productsOpen ? 'var(--emerald)' : 'var(--text-muted)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--emerald)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = productsOpen ? 'var(--emerald)' : 'var(--text-muted)')}
              >
                <span>Our Products</span>
                <span
                  className="text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wide"
                  style={{
                    background: 'rgba(23,107,82,0.10)',
                    color: 'var(--emerald)',
                    border: '1px solid rgba(23,107,82,0.22)',
                  }}
                >
                  SaaS
                </span>
                <motion.div animate={{ rotate: productsOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronDown className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                </motion.div>
              </button>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute top-full left-0 w-80 mt-2 p-2 rounded-2xl z-50"
                    style={{
                      background: 'rgba(248,250,248,0.97)',
                      backdropFilter: 'blur(24px)',
                      WebkitBackdropFilter: 'blur(24px)',
                      border: '1px solid rgba(23,107,82,0.14)',
                      boxShadow: '0 20px 60px rgba(23,107,82,0.12), 0 4px 16px rgba(0,0,0,0.06)',
                    }}
                  >
                    <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest flex items-center justify-between"
                       style={{ color: 'var(--text-muted)' }}>
                      <span>Proprietary SaaS Solutions</span>
                      <span style={{ color: 'var(--emerald)', fontWeight: 700 }}>Live Product</span>
                    </p>

                    <Link
                      href="/products/medtrack"
                      onClick={() => setProductsOpen(false)}
                      className="group/item flex items-start gap-3 p-3 rounded-xl transition-all duration-200"
                      style={{ border: '1px solid transparent' }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(23,107,82,0.06)';
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(23,107,82,0.18)';
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                        (e.currentTarget as HTMLAnchorElement).style.borderColor = 'transparent';
                      }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover/item:scale-105"
                        style={{ background: 'linear-gradient(135deg, #1e3a5f, #1a5276)', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
                      >
                        <Factory className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-sm font-bold" style={{ color: 'var(--deep-forest)' }}>MedTrack ERP</span>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded uppercase"
                                style={{ background: 'rgba(30,90,150,0.12)', color: '#1a5276', border: '1px solid rgba(30,90,150,0.22)' }}>
                            Manufacturing
                          </span>
                        </div>
                        <p className="text-[11px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                          Raw material to finished goods ERP. Multi-level BOMs, work order lifecycle, and QC clearance.
                        </p>
                        <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold"
                             style={{ color: '#1a5276' }}>
                          <span>Explore MedTrack</span>
                          <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </Link>

                    <div className="mt-1 mx-1 px-3 py-2 rounded-lg flex items-center justify-between text-[10px]"
                         style={{ background: 'rgba(23,107,82,0.05)', border: '1px solid rgba(23,107,82,0.10)', color: 'var(--text-muted)' }}>
                      <span>Free Starter Plan Available</span>
                      <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>Self-Service Onboarding</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.slice(3).map((link) => (
              <NavLink key={link.id} link={link} active={activeSection === link.id} />
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block flex-shrink-0">
            <motion.a
              href="/#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary text-sm px-5 py-2.5"
            >
              Get Started
            </motion.a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.div key="close"
                  initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.14 }}>
                  <X className="w-6 h-6" />
                </motion.div>
              ) : (
                <motion.div key="open"
                  initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.14 }}>
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden"
            style={{
              background: 'rgba(248,250,248,0.98)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(23,107,82,0.12)',
            }}
          >
            <div className="px-4 py-5 flex flex-col gap-1">
              {/* MedTrack card */}
              <Link
                href="/products/medtrack"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between p-3.5 rounded-xl mb-3"
                style={{ background: 'rgba(30,58,100,0.06)', border: '1px solid rgba(30,90,150,0.15)' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center"
                       style={{ background: 'linear-gradient(135deg, #1e3a5f, #1a5276)' }}>
                    <Factory className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-sm font-bold" style={{ color: 'var(--deep-forest)' }}>MedTrack ERP</div>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Manufacturing SaaS Suite</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4" style={{ color: '#1a5276' }} />
              </Link>

              {navLinks.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all"
                  style={
                    activeSection === link.id
                      ? { background: 'rgba(23,107,82,0.08)', color: 'var(--emerald)', border: '1px solid rgba(23,107,82,0.22)' }
                      : { color: 'var(--text-secondary)', border: '1px solid transparent' }
                  }
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.28 }}
                className="mt-3 py-3 text-center text-sm font-semibold rounded-xl btn-primary"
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

function NavLink({ link, active }: { link: (typeof navLinks)[0]; active: boolean }) {
  return (
    <a
      href={link.href}
      className="relative px-3 py-2 text-sm rounded-lg transition-colors duration-200"
      style={{ color: active ? 'var(--emerald)' : 'var(--text-muted)' }}
      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--emerald)')}
      onMouseLeave={(e) => (e.currentTarget.style.color = active ? 'var(--emerald)' : 'var(--text-muted)')}
    >
      {active && (
        <motion.span
          layoutId="nav-pill"
          className="absolute inset-0 rounded-lg"
          style={{
            background: 'rgba(23,107,82,0.08)',
            border: '1px solid rgba(23,107,82,0.22)',
          }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        />
      )}
      <span className="relative z-10">{link.label}</span>
    </a>
  );
}
