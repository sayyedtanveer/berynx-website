'use client';
import { Zap, Mail, Globe, ExternalLink, ArrowRight } from 'lucide-react';

const quickLinks = [
  { label: 'Home', href: '#home' }, { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' }, { label: 'Technologies', href: '#technologies' },
  { label: 'Industries', href: '#industries' }, { label: 'Case Studies', href: '#case-studies' },
  { label: 'Contact', href: '#contact' },
];

const serviceLinks = ['Artificial Intelligence', 'Intelligent Automation', 'Cloud Solutions', 'Enterprise Applications', 'Data & Analytics', 'Managed Services'];

export default function Footer() {
  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(201,168,76,0.1)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)', boxShadow: '0 4px 16px rgba(201,168,76,0.2)' }}>
                <Zap className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-bold">
                <span className="text-white">Bery</span>
                <span style={{ background: 'linear-gradient(135deg, #f5c842, #c9a84c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Nx</span>
              </span>
            </a>
            <p className="text-sm leading-relaxed mb-5" style={{ color: '#4a3d28' }}>
              Transforming businesses through intelligence, innovation, and technology. Your trusted digital transformation partner.
            </p>
            <div className="flex gap-3">
              {[
                { icon: ExternalLink, href: 'https://linkedin.com/company/berynx', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:info@berynx.com', label: 'Email' },
                { icon: Globe, href: 'https://www.berynx.com', label: 'Website' },
              ].map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                  style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.12)', color: '#6b5c40' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,168,76,0.15)'; (e.currentTarget as HTMLAnchorElement).style.color = '#c9a84c'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,168,76,0.06)'; (e.currentTarget as HTMLAnchorElement).style.color = '#6b5c40'; }}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider mb-5 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm flex items-center gap-1 group transition-colors" style={{ color: '#4a3d28' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#a89070'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#4a3d28'; }}
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </a>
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
                  <a href="#services" className="text-sm flex items-center gap-1 group transition-colors" style={{ color: '#4a3d28' }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#a89070'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#4a3d28'; }}
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    {service}
                  </a>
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
                <li key={item.label} className="flex items-center gap-2 text-sm" style={{ color: '#4a3d28' }}>
                  <item.icon className="w-4 h-4 flex-shrink-0" style={{ color: '#c9a84c' }} />
                  <a href={item.href} className="hover:text-[#a89070] transition-colors">{item.label}</a>
                </li>
              ))}
            </ul>
            <div className="p-4 rounded-xl" style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.14)' }}>
              <p className="text-xs font-medium mb-1" style={{ color: '#c9a84c' }}>Ready to transform?</p>
              <a href="#contact" className="text-xs text-[#6b5c40] hover:text-[#a89070] transition-colors">Talk to our experts →</a>
            </div>
          </div>
        </div>

        {/* Gold divider */}
        <div className="gold-divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: '#2e2516' }}>© {new Date().getFullYear()} BeryNx Technologies. All rights reserved.</p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-xs transition-colors" style={{ color: '#2e2516' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#6b5c40'; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = '#2e2516'; }}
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
