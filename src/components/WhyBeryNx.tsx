'use client';
import { motion } from 'framer-motion';
import { Globe, Cpu, Award, Wrench, Layers, Lightbulb, Heart, TrendingUp, Handshake } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const differentiators = [
  { icon: Globe,      title: 'End-to-End Digital Transformation Partner',    desc: 'From strategy to implementation and managed operations — we are your single partner throughout the transformation journey.' },
  { icon: Cpu,        title: 'Deep Expertise Across AI, Automation & Cloud', desc: 'Specialized teams with certified expertise in the most critical technology domains driving enterprise transformation.' },
  { icon: Award,      title: 'Strong Microsoft Technology Practice',         desc: 'Gold-level competency in Microsoft Azure, Dynamics 365, and Power Platform with a proven implementation track record.' },
  { icon: Wrench,     title: 'Enterprise-Grade Engineering Standards',        desc: 'We follow rigorous engineering practices including architecture governance, security by design, and code quality standards.' },
  { icon: Layers,     title: 'Flexible Engagement Models',                   desc: 'Fixed cost, T&M, dedicated teams, or staff augmentation — we adapt to your procurement and delivery preferences.' },
  { icon: Lightbulb,  title: 'Innovation-Driven Approach',                   desc: 'We continuously evaluate emerging technologies to ensure our clients benefit from the latest advancements.' },
  { icon: Heart,      title: 'Customer-Centric Delivery',                    desc: 'Client satisfaction is our north star. We align every decision and deliverable with your business objectives.' },
  { icon: TrendingUp, title: 'Scalable and Future-Ready Solutions',          desc: 'Architecture designed for growth, resilience, and adaptability to evolving business and technology landscapes.' },
  { icon: Handshake,  title: 'Long-Term Strategic Partnership',              desc: 'We invest in understanding your business deeply to serve as a trusted advisor, not just a vendor.' },
];

export default function WhyBeryNx() {
  return (
    <SectionWrapper id="why-berynx" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Why BeryNx" title="Why Choose " highlight="BeryNx Technologies" subtitle="What sets us apart as your preferred digital transformation partner." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {differentiators.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 group cursor-default"
              style={{ background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.08)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.22)'; (e.currentTarget as HTMLDivElement).style.background = 'rgba(201,168,76,0.05)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.08)'; (e.currentTarget as HTMLDivElement).style.background = 'rgba(201,168,76,0.03)'; }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300" style={{ background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.18)' }}>
                <item.icon className="w-5 h-5" style={{ color: '#c9a84c' }} />
              </div>
              <h3 className="text-base font-bold text-white mb-2 leading-snug">{item.title}</h3>
              <p className="text-sm text-[#6b5c40] leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
