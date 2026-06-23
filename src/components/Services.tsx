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
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 7;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        background: 'rgba(201,168,76,0.03)',
        border: '1px solid rgba(201,168,76,0.08)',
        transition: 'border-color 0.2s, box-shadow 0.2s',
      }}
      className="rounded-2xl overflow-hidden hover:shadow-xl group"
      onMouseEnter={(e) => { (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(201,168,76,0.25)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 32px rgba(201,168,76,0.08)'; }}

    >
      <button onClick={() => setOpen(!open)} className="w-full p-6 text-left flex items-start gap-4" aria-expanded={open}>
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)', boxShadow: '0 4px 16px rgba(201,168,76,0.2)' }}
        >
          <service.icon className="w-6 h-6 text-black" />
        </motion.div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-white leading-snug group-hover:text-[#f5c842] transition-colors">{service.title}</h3>
          <p className="text-sm text-[#6b5c40] mt-1">{service.items.length} capabilities</p>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronDown className="w-5 h-5 text-[#6b5c40] mt-1 flex-shrink-0" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <div className="pt-4 flex flex-wrap gap-2" style={{ borderTop: '1px solid rgba(201,168,76,0.08)' }}>
                {service.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="px-3 py-1 text-xs rounded-full cursor-default transition-all"
                    style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.12)', color: '#a89070' }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
              <a href="#contact" className="mt-4 flex items-center gap-1 text-xs font-medium transition-colors group" style={{ color: '#c9a84c' }}>
                Explore this service <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Services() {
  return (
    <SectionWrapper id="services" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Our Services" title="End-to-End Digital " highlight="Transformation" subtitle="Comprehensive technology services designed to accelerate your digital journey and deliver measurable business outcomes." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
