'use client';
import { useState, useRef, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Cog, Code2, Layout, Cloud, BarChart3, Headphones, ChevronDown, ArrowRight } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const services = [
  { icon: Brain,      title: 'Artificial Intelligence & Generative AI',  items: ['AI Strategy & Consulting','Enterprise AI Copilots','AI Agents','RAG Solutions','Conversational AI','Knowledge Assistants','NLP','Machine Learning','Document Intelligence'] },
  { icon: Cog,        title: 'Intelligent Automation & RPA',             items: ['Robotic Process Automation','Hyperautomation','Workflow Automation','OCR Solutions','Process Mining','Automation CoE'] },
  { icon: Code2,      title: 'Enterprise Application Development',       items: ['Custom Software Development','Web Applications','SaaS Platforms','API Development','Legacy Modernization','Enterprise Mobility'] },
  { icon: Layout,     title: 'Enterprise Platforms',                     items: ['Microsoft Dynamics 365','Power Platform','Power Apps','Power Automate','Power BI','Copilot Studio','Salesforce','ServiceNow','ERP Solutions'] },
  { icon: Cloud,      title: 'Cloud Solutions & DevOps',                 items: ['Cloud Consulting','Cloud Migration','Kubernetes','Infrastructure as Code','CI/CD Pipelines','Cloud Security'] },
  { icon: BarChart3,  title: 'Data & Analytics',                        items: ['Data Engineering','Data Warehousing','Business Intelligence','Dashboard Development','Predictive Analytics'] },
  { icon: Headphones, title: 'Managed Services',                        items: ['L1 Support','L2 Support','L3 Support','Incident Management','Application Maintenance','Managed Cloud Services'] },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [open, setOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientY - rect.top)  / rect.height - 0.5) * 4;
    const y = -((e.clientX - rect.left) / rect.width  - 0.5) * 4;
    setTilt({ x, y });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(23,107,82,0.28)';
          (e.currentTarget as HTMLDivElement).style.boxShadow  = '0 8px 32px rgba(23,107,82,0.10), inset 0 1px 0 rgba(255,255,255,0.9)';
        }}
        onMouseLeave={(e) => {
          setTilt({ x: 0, y: 0 });
          (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(23,107,82,0.10)';
          (e.currentTarget as HTMLDivElement).style.boxShadow  = '0 2px 12px rgba(23,107,82,0.05), inset 0 1px 0 rgba(255,255,255,0.8)';
        }}
        className="rounded-2xl overflow-hidden h-full"
        style={{
          background: 'rgba(255,255,255,0.68)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(23,107,82,0.10)',
          boxShadow: '0 2px 12px rgba(23,107,82,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.18s ease, border-color 0.22s, box-shadow 0.22s',
        }}
      >
        <button
          onClick={() => setOpen(!open)}
          className="w-full p-6 text-left flex items-start gap-4"
          aria-expanded={open}
        >
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: open ? 'var(--emerald)' : 'rgba(23,107,82,0.08)',
              border: '1px solid rgba(23,107,82,0.22)',
              transition: 'background 0.2s',
            }}
          >
            <service.icon
              className="w-5 h-5"
              style={{ color: open ? '#ffffff' : 'var(--emerald)' }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold leading-snug" style={{ color: 'var(--deep-forest)' }}>
              {service.title}
            </h3>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{service.items.length} capabilities</p>
          </div>
          <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <ChevronDown className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--text-muted)' }} />
          </motion.div>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-6 pb-6">
                <div className="pt-4 flex flex-wrap gap-2" style={{ borderTop: '1px solid rgba(23,107,82,0.10)' }}>
                  {service.items.map((item, i) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.025 }}
                      className="px-2.5 py-1 text-xs rounded-full"
                      style={{
                        background: 'rgba(23,107,82,0.07)',
                        border: '1px solid rgba(23,107,82,0.16)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="mt-4 flex items-center gap-1 text-xs font-medium group transition-colors"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--emerald)')}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-muted)')}
                >
                  Explore this service
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <SectionWrapper
      id="services"
      className="py-24 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--surface-base)' }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Our Services"
          title="End-to-End Digital "
          highlight="Transformation"
          subtitle="Comprehensive technology services designed to accelerate your digital journey and deliver measurable business outcomes."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
