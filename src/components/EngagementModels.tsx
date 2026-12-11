'use client';
import { motion } from 'framer-motion';
import { DollarSign, Clock, Users, UserPlus, Headphones } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const models = [
  { icon: DollarSign, title: 'Fixed Cost Projects',         popular: false, desc: 'Well-defined scope with a fixed budget and timeline. Ideal for discrete projects with clear requirements.',      features: ['Clear deliverables & milestones','Predictable budget','Defined project timeline','Risk transferred to BeryNx'] },
  { icon: Clock,      title: 'Time & Material',             popular: false, desc: 'Flexible engagement billed by actual effort. Best for evolving requirements and exploratory projects.',          features: ['Maximum flexibility','Iterative development','Pay for actual effort','Scope can evolve'] },
  { icon: Users,      title: 'Dedicated Development Teams', popular: true,  desc: 'A fully dedicated team embedded in your organization, aligned to your processes and culture.',                 features: ['Full-time dedicated team','Deep domain alignment','Long-term continuity','Consistent team velocity'] },
  { icon: UserPlus,   title: 'Staff Augmentation',          popular: false, desc: 'Extend your existing team with our specialized talent on demand, scaling up or down as needed.',               features: ['On-demand talent access','Rapid onboarding','Flexible team scaling','Specialized expertise'] },
  { icon: Headphones, title: 'Managed Services',            popular: false, desc: 'Ongoing operational support and management of your technology platforms with defined SLAs.',                   features: ['SLA-backed delivery','24/7 monitoring & support','Proactive management','Continuous improvement'] },
];

export default function EngagementModels() {
  return (
    <SectionWrapper
      id="engagement"
      className="py-24 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--surface-01)' }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Engagement Models"
          title="Flexible Ways to "
          highlight="Work With Us"
          subtitle="Choose the engagement model that best aligns with your business needs, budget, and delivery preferences."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model, i) => (
            <motion.div
              key={model.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1"
              style={
                model.popular
                  ? {
                      background: 'rgba(23,107,82,0.07)',
                      border: '1px solid rgba(23,107,82,0.32)',
                      boxShadow: '0 8px 32px rgba(23,107,82,0.12), inset 0 1px 0 rgba(255,255,255,0.8)',
                    }
                  : {
                      background: 'rgba(255,255,255,0.65)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      border: '1px solid rgba(23,107,82,0.10)',
                      boxShadow: '0 2px 12px rgba(23,107,82,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
                    }
              }
            >
              {model.popular && (
                <div className="absolute -top-3 left-6">
                  <span
                    className="px-3 py-0.5 text-xs font-bold rounded-full"
                    style={{
                      background: 'var(--emerald)',
                      color: '#ffffff',
                      boxShadow: '0 2px 10px rgba(23,107,82,0.35)',
                    }}
                  >
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: model.popular ? 'var(--emerald)' : 'rgba(23,107,82,0.08)',
                  border: '1px solid rgba(23,107,82,0.22)',
                  boxShadow: model.popular ? '0 4px 14px rgba(23,107,82,0.28)' : 'none',
                }}
              >
                <model.icon
                  className="w-5 h-5"
                  style={{ color: model.popular ? '#ffffff' : 'var(--emerald)' }}
                />
              </div>

              <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--deep-forest)' }}>{model.title}</h3>
              <p className="text-xs leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>{model.desc}</p>

              <ul className="space-y-2 mb-6">
                {model.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: 'var(--emerald)', opacity: 0.7 }}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="block text-center py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
                style={
                  model.popular
                    ? {
                        background: 'var(--emerald)',
                        color: '#ffffff',
                        boxShadow: '0 2px 12px rgba(23,107,82,0.30)',
                      }
                    : {
                        background: 'rgba(255,255,255,0.75)',
                        color: 'var(--text-secondary)',
                        border: '1px solid rgba(23,107,82,0.16)',
                      }
                }
                onMouseEnter={(e) => {
                  if (!model.popular) {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(23,107,82,0.32)';
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(23,107,82,0.06)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!model.popular) {
                    (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)';
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(23,107,82,0.16)';
                    (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.75)';
                  }
                }}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
