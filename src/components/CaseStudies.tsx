'use client';
import { motion } from 'framer-motion';
import { Brain, Layers, Cog, Headphones, CheckCircle2, ArrowRight } from 'lucide-react';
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
    <SectionWrapper id="case-studies" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#0a0a08' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Case Studies" title="Proven Impact, Real " highlight="Results" subtitle="Explore how we've helped enterprises overcome complex challenges and achieve transformative outcomes." />

        <div className="grid lg:grid-cols-2 gap-6">
          {caseStudies.map((cs, i) => (
            <motion.div
              key={cs.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300"
              style={{ background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.08)' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.2)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(201,168,76,0.07)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.08)'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)', boxShadow: '0 4px 16px rgba(201,168,76,0.2)' }}>
                  <cs.icon className="w-6 h-6 text-black" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#c9a84c' }}>{cs.tag}</span>
                  <h3 className="text-lg font-bold text-white mt-1">{cs.title}</h3>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#4a3d28' }}>Challenge</p>
                  <p className="text-sm text-[#6b5c40] leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#4a3d28' }}>Solution</p>
                  <p className="text-sm text-[#6b5c40] leading-relaxed">{cs.solution}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#4a3d28' }}>Key Benefits</p>
                  <ul className="space-y-1">
                    {cs.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm" style={{ color: '#a89070' }}>
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: '#c9a84c' }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button className="mt-6 flex items-center gap-1 text-sm font-medium transition-colors group" style={{ color: '#c9a84c' }}>
                Read Full Case Study
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
