'use client';
import { motion } from 'framer-motion';
import { Landmark, Shield, Heart, ShoppingCart, Factory, Truck, Radio, GraduationCap, Building2, Home, Briefcase } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const industries = [
  { icon: Landmark,      title: 'Banking & Financial Services', desc: 'Core banking modernization, regulatory compliance, and AI-driven risk management.' },
  { icon: Shield,        title: 'Insurance',                   desc: 'Claims automation, underwriting AI, and digital policyholder experiences.' },
  { icon: Heart,         title: 'Healthcare',                  desc: 'Patient data platforms, clinical AI, and healthcare workflow automation.' },
  { icon: ShoppingCart,  title: 'Retail & E-Commerce',         desc: 'Personalization engines, inventory intelligence, and omnichannel platforms.' },
  { icon: Factory,       title: 'Manufacturing',               desc: 'Smart factory solutions, predictive maintenance, and supply chain optimization.' },
  { icon: Truck,         title: 'Logistics & Supply Chain',    desc: 'Route optimization, demand forecasting, and warehouse automation.' },
  { icon: Radio,         title: 'Telecommunications',          desc: 'Network analytics, customer experience platforms, and BSS/OSS modernization.' },
  { icon: GraduationCap, title: 'Education',                   desc: 'Learning management systems, AI tutoring, and institution management solutions.' },
  { icon: Building2,     title: 'Government',                  desc: 'Digital governance platforms, citizen services, and compliance automation.' },
  { icon: Home,          title: 'Real Estate',                 desc: 'Property management platforms, valuation AI, and smart building solutions.' },
  { icon: Briefcase,     title: 'Professional Services',       desc: 'Knowledge management, client portals, and professional automation tools.' },
];

export default function Industries() {
  return (
    <SectionWrapper
      id="industries"
      className="py-24 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--surface-base)' }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Industries"
          title="Industries We "
          highlight="Serve"
          subtitle="Deep domain expertise across key verticals, delivering tailored technology solutions that address industry-specific challenges."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.045, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-6 glass-card glass-card-hover group cursor-default"
              style={{
                background: 'rgba(255,255,255,0.65)',
                border: '1px solid rgba(23,107,82,0.10)',
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: 'rgba(23,107,82,0.08)',
                  border: '1px solid rgba(23,107,82,0.18)',
                }}
              >
                <industry.icon className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
              </div>
              <h3 className="text-sm font-semibold mb-1.5" style={{ color: 'var(--deep-forest)' }}>{industry.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{industry.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
