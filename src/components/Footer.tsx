'use client';
import { Zap, Mail, Globe, ExternalLink, ArrowRight, Factory } from 'lucide-react';
import Link from 'next/link';

const productLinks = [
  { label: 'MedTrack ERP Overview',     href: '/products/medtrack'          },
  { label: 'Raw Material & BOM Control',href: '/products/medtrack#modules'  },
  { label: 'Work Orders & Shop Floor',  href: '/products/medtrack#modules'  },
  { label: '6-Tier Procurement Engine', href: '/products/medtrack#features' },
  { label: 'Pricing Plans & Free Tier', href: '/products/medtrack#pricing'  },
  { label: 'Schedule Live Plant Pilot', href: '/products/medtrack#cta'      },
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
    <footer
      style={{
        background: 'linear-gradient(180deg, #EEF6F1 0%, #E4F0EA 100%)',
        borderTop: '1px solid rgba(23,107,82,0.12)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/#home" className="flex items-center gap-2.5 mb-4">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--emerald)', boxShadow: '0 2px 10px rgba(23,107,82,0.30)' }}
              >
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold">
                <span style={{ color: 'var(--deep-forest)' }}>Bery</span>
                <span style={{ color: 'var(--emerald)' }}>Nx</span>
              </span>
            </Link>

            <p className="text-xs leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
              Transforming businesses through intelligence, innovation, and technology.
              Leading enterprise consulting and proprietary SaaS engineering.
            </p>

            {/* MedTrack promo */}
            <div
              className="p-3.5 rounded-xl mb-5"
              style={{
                background: 'rgba(255,255,255,0.65)',
                border: '1px solid rgba(30,90,150,0.18)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Factory className="w-3.5 h-3.5" style={{ color: '#1a5276' }} />
                <span className="text-xs font-bold" style={{ color: 'var(--deep-forest)' }}>Our Flagship SaaS: MedTrack ERP</span>
              </div>
              <p className="text-[11px] mb-2" style={{ color: 'var(--text-muted)' }}>
                Multi-tenant Manufacturing ERP for discrete &amp; process plants.
              </p>
              <Link
                href="/products/medtrack"
                className="inline-flex items-center gap-1 text-[11px] font-bold"
                style={{ color: '#1a5276' }}
              >
                Explore MedTrack <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5">
              {[
                { icon: ExternalLink, href: 'https://linkedin.com/company/berynx', label: 'LinkedIn' },
                { icon: Mail,         href: 'mailto:info@berynx.com',              label: 'Email'    },
                { icon: Globe,        href: 'https://www.berynx.com',              label: 'Website'  },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.65)',
                    border: '1px solid rgba(23,107,82,0.14)',
                    color: 'var(--text-muted)',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(23,107,82,0.36)';
                    (e.currentTarget as HTMLAnchorElement).style.color       = 'var(--emerald)';
                    (e.currentTarget as HTMLAnchorElement).style.background  = 'rgba(255,255,255,0.90)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(23,107,82,0.14)';
                    (e.currentTarget as HTMLAnchorElement).style.color       = 'var(--text-muted)';
                    (e.currentTarget as HTMLAnchorElement).style.background  = 'rgba(255,255,255,0.65)';
                  }}
                >
                  <s.icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* SaaS Products */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--deep-forest)' }}>SaaS Products</h4>
            <ul className="space-y-2.5">
              {productLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-xs flex items-center gap-1 group transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all flex-shrink-0" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--deep-forest)' }}>Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <Link
                    href="/#services"
                    className="text-xs flex items-center gap-1 group transition-colors"
                    style={{ color: 'var(--text-muted)' }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all flex-shrink-0" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: 'var(--deep-forest)' }}>Contact</h4>
            <ul className="space-y-3 mb-6">
              {[
                { icon: Mail,         label: 'info@berynx.com',     href: 'mailto:info@berynx.com'              },
                { icon: Globe,        label: 'www.berynx.com',       href: 'https://www.berynx.com'              },
                { icon: ExternalLink, label: 'BeryNx Technologies', href: 'https://linkedin.com/company/berynx' },
              ].map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                  <item.icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: 'var(--emerald)', opacity: 0.7 }} />
                  <a
                    href={item.href}
                    className="transition-colors"
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div
              className="p-3.5 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.65)',
                border: '1px solid rgba(23,107,82,0.16)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
              }}
            >
              <p className="text-xs font-medium mb-1" style={{ color: 'var(--text-secondary)' }}>Ready to transform?</p>
              <Link
                href="/#contact"
                className="text-xs transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
              >
                Talk to our experts →
              </Link>
            </div>
          </div>
        </div>

        <div className="section-divider mb-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} BeryNx Technologies. All rights reserved.
          </p>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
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
