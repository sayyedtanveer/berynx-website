'use client';
import { motion } from 'framer-motion';
import { DollarSign, Clock, Users, UserPlus, Headphones, CheckCircle2 } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const models = [
  { icon: DollarSign, title: 'Fixed Cost Projects',        popular: false, desc: 'Well-defined scope with a fixed budget and timeline. Ideal for discrete projects with clear requirements.',               features: ['Clear deliverables & milestones','Predictable budget','Defined project timeline','Risk transferred to BeryNx'] },
  { icon: Clock,      title: 'Time & Material',            popular: false, desc: 'Flexible engagement billed by actual effort. Best for evolving requirements and exploratory projects.',                features: ['Maximum flexibility','Iterative development','Pay for actual effort','Scope can evolve'] },
  { icon: Users,      title: 'Dedicated Development Teams',popular: true,  desc: 'A fully dedicated team embedded in your organization, aligned to your processes and culture.',                        features: ['Full-time dedicated team','Deep domain alignment','Long-term continuity','Consistent team velocity'] },
  { icon: UserPlus,   title: 'Staff Augmentation',         popular: false, desc: 'Extend your existing team with our specialized talent on demand, scaling up or down as needed.',                      features: ['On-demand talent access','Rapid onboarding','Flexible team scaling','Specialized expertise'] },
  { icon: Headphones, title: 'Managed Services',           popular: false, desc: 'Ongoing operational support and management of your technology platforms with defined SLAs.',                          features: ['SLA-backed delivery','24/7 monitoring & support','Proactive management','Continuous improvement'] },
];

export default function EngagementModels() {
  return (
    <SectionWrapper id="engagement" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#0a0a08' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Engagement Models" title="Flexible Ways to " highlight="Work With Us" subtitle="Choose the engagement model that best aligns with your business needs, budget, and delivery preferences." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {models.map((model, i) => (
            <motion.div
              key={model.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative rounded-2xl p-7 hover:-translate-y-1 transition-all duration-300"
              style={
                model.popular
                  ? { background: 'rgba(201,168,76,0.07)', border: '1px solid rgba(201,168,76,0.35)', boxShadow: '0 8px 32px rgba(201,168,76,0.12)' }
                  : { background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.08)' }
              }
            >
              {model.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 text-xs font-bold rounded-full text-black" style={{ background: 'linear-gradient(135deg, #c9a84c, #f5c842)', boxShadow: '0 4px 12px rgba(201,168,76,0.3)' }}>
                    Most Popular
                  </span>
                </div>
              )}

              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)', boxShadow: '0 4px 16px rgba(201,168,76,0.2)' }}>
                <model.icon className="w-6 h-6 text-black" />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{model.title}</h3>
              <p className="text-sm text-[#6b5c40] leading-relaxed mb-5">{model.desc}</p>

              <ul className="space-y-2 mb-6">
                {model.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm" style={{ color: '#a89070' }}>
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: '#c9a84c' }} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="block text-center py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
                style={
                  model.popular
                    ? { background: 'linear-gradient(135deg, #c9a84c, #f5c842)', color: '#000', boxShadow: '0 4px 16px rgba(201,168,76,0.25)' }
                    : { background: 'rgba(201,168,76,0.06)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.18)' }
                }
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
