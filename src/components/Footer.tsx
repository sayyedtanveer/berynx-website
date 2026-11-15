'use client';
import { Zap, Mail, Globe, ExternalLink, ArrowRight, Factory, Sparkles } from 'lucide-react';
import Link from 'next/link';

const quickLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About Us', href: '/#about' },
  { label: 'Technologies', href: '/#technologies' },
  { label: 'Industries', href: '/#industries' },
  { label: 'Case Studies', href: '/#case-studies' },
  { label: 'Contact', href: '/#contact' },
];

const productLinks = [
  { label: 'MedTrack ERP Overview', href: '/products/medtrack' },
  { label: 'Raw Material & BOM Control', href: '/products/medtrack#modules' },
  { label: 'Work Orders & Shop Floor', href: '/products/medtrack#modules' },
  { label: '6-Tier Procurement Engine', href: '/products/medtrack#features' },
  { label: 'Pricing Plans & Free Tier', href: '/products/medtrack#pricing' },
  { label: 'Schedule Live Plant Pilot', href: '/products/medtrack#cta' },
];

const serviceLinks = [
  'Artificial Intelligence & GenAI',
  'Intelligent Automation & RPA',
  'Enterprise Applications & SaaS',
  'Cloud Solutions & DevOps',
  'Data & Analytics Intelligence',
  'Managed Services',
];

export default function Footer() {
  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(201,168,76,0.1)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/#home" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #c9a84c, #8b6914)',
                  boxShadow: '0 4px 16px rgba(201,168,76,0.2)',
                }}
              >
                <Zap className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-white">Bery</span>
                <span
                  style={{
                    background: 'linear-gradient(135deg, #f5c842, #c9a84c)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Nx
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#8a7658' }}>
              Transforming businesses through intelligence, innovation, and technology. Leading enterprise consulting and proprietary SaaS engineering.
            </p>

            {/* MedTrack Featured Highlight Box in Footer */}
            <div className="p-3.5 rounded-xl mb-5 bg-gradient-to-r from-blue-950/40 to-cyan-950/30 border border-blue-500/30">
              <div className="flex items-center gap-2 mb-1">
                <Factory className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-white">Our Flagship SaaS: MedTrack ERP</span>
              </div>
              <p className="text-[11px] text-slate-400 mb-2 leading-tight">
                Multi-tenant Manufacturing ERP for discrete &amp; process plants.
              </p>
              <Link
                href="/products/medtrack"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300"
              >
                <span>Explore MedTrack Product</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="flex gap-3">
              {[
                { icon: ExternalLink, href: 'https://linkedin.com/company/berynx', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:info@berynx.com', label: 'Email' },
                { icon: Globe, href: 'https://www.berynx.com', label: 'Website' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: 'rgba(201,168,76,0.06)',
                    border: '1px solid rgba(201,168,76,0.12)',
                    color: '#6b5c40',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,168,76,0.15)';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#c9a84c';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,168,76,0.06)';
                    (e.currentTarget as HTMLAnchorElement).style.color = '#6b5c40';
                  }}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* SaaS Products Column */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white flex items-center gap-1.5">
              <span>SaaS Products</span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                PROPRIETARY
              </span>
            </h4>
            <ul className="space-y-2">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs sm:text-sm flex items-center gap-1 group transition-colors text-slate-400 hover:text-cyan-300"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-cyan-400" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    href="/#services"
                    className="text-xs sm:text-sm flex items-center gap-1 group transition-colors"
                    style={{ color: '#8a7658' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#c9a84c'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#8a7658'; }}
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white">Contact</h4>
            <ul className="space-y-3 mb-6">
              {[
                { icon: Mail, label: 'info@berynx.com', href: 'mailto:info@berynx.com' },
                { icon: Globe, label: 'www.berynx.com', href: 'https://www.berynx.com' },
                { icon: ExternalLink, label: 'BeryNx Technologies', href: 'https://linkedin.com/company/berynx' },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-xs sm:text-sm" style={{ color: '#8a7658' }}>
                  <item.icon className="w-4 h-4 flex-shrink-0" style={{ color: '#c9a84c' }} />
                  <a href={item.href} className="hover:text-[#c9a84c] transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
            <div
              className="p-4 rounded-xl"
              style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.14)' }}
            >
              <p className="text-xs font-medium mb-1" style={{ color: '#c9a84c' }}>Ready to transform?</p>
              <Link href="/#contact" className="text-xs text-[#8a7658] hover:text-[#c9a84c] transition-colors">
                Talk to our experts →
              </Link>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="gold-divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: '#6b5c40' }}>
            © {new Date().getFullYear()} BeryNx Technologies. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors"
                style={{ color: '#6b5c40' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#c9a84c'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#6b5c40'; }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
