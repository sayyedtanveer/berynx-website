'use client';
import { motion } from 'framer-motion';
import { Brain, Layers, Cog, Headphones, ArrowRight } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const caseStudies = [
  {
    icon: Brain,
    tag: 'Generative AI',
    title: 'AI-Powered Enterprise Knowledge Assistant',
    challenge: 'Employees struggled to locate information across multiple disparate systems, leading to productivity loss and inconsistent customer service.',
    solution: 'Implemented an AI-powered enterprise knowledge assistant using Generative AI and RAG architecture, integrating with existing enterprise systems.',
    benefits: ['Faster information retrieval', 'Improved employee productivity', 'Reduced support workload'],
  },
  {
    icon: Layers,
    tag: 'Microsoft Dynamics 365',
    title: 'Dynamics 365 Integration Program',
    challenge: 'Disconnected CRM, ERP, and service management systems causing excessive manual effort, data inconsistencies, and poor reporting visibility.',
    solution: 'Integrated CRM, ERP, and Service Management platforms using Microsoft Dynamics 365, Power Platform, and custom API orchestration layers.',
    benefits: ['Improved data accuracy', 'Reduced manual intervention', 'Enhanced reporting capabilities'],
  },
  {
    icon: Cog,
    tag: 'Intelligent Automation',
    title: 'Intelligent Automation Initiative',
    challenge: 'High-volume manual processing operations across finance, HR, and operations consuming significant human resources and introducing errors.',
    solution: 'Implemented RPA using UiPath and workflow automation using Power Automate, with process mining to identify optimization opportunities.',
    benefits: ['Significant productivity improvements', 'Reduced processing times', 'Improved compliance'],
  },
  {
    icon: Headphones,
    tag: 'Managed Services',
    title: 'Application Support Transformation',
    challenge: 'Frequent production issues, slow incident resolution times, and lack of proactive monitoring impacting business continuity.',
    solution: 'Implemented SLA-based managed support services with 24/7 monitoring, AIOps-driven incident detection, and structured escalation procedures.',
    benefits: ['Reduced downtime', 'Improved response times', 'Increased business continuity'],
  },
];

export default function CaseStudies() {
  return (
    <SectionWrapper
      id="case-studies"
      className="py-24 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--surface-01)' }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Case Studies"
          title="Proven Impact, Real "
          highlight="Results"
          subtitle="Explore how we've helped enterprises overcome complex challenges and achieve transformative outcomes."
        />
        <div className="grid lg:grid-cols-2 gap-6">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8 glass-card glass-card-hover"
              style={{
                background: 'rgba(255,255,255,0.68)',
                border: '1px solid rgba(23,107,82,0.10)',
              }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'rgba(23,107,82,0.10)',
                    border: '1px solid rgba(23,107,82,0.22)',
                  }}
                >
                  <cs.icon className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                </div>
                <div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                    style={{
                      background: 'rgba(23,107,82,0.08)',
                      color: 'var(--emerald)',
                      border: '1px solid rgba(23,107,82,0.18)',
                    }}
                  >
                    {cs.tag}
                  </span>
                  <h3 className="text-base font-bold mt-1.5" style={{ color: 'var(--deep-forest)' }}>{cs.title}</h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>Challenge</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{cs.challenge}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>Solution</p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{cs.solution}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>Key Benefits</p>
                  <ul className="space-y-1">
                    {cs.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <span
                          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: 'var(--emerald)', opacity: 0.75 }}
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                className="mt-6 flex items-center gap-1 text-xs font-medium group transition-colors"
                style={{ color: 'var(--text-muted)' }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--emerald)')}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)')}
              >
                Read Full Case Study
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
