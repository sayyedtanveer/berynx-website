'use client';
import { motion } from 'framer-motion';

const techs = [
  'OpenAI', 'Azure', 'Dynamics 365', 'Power Platform', 'React', 'Python',
  'Kubernetes', 'LangChain', 'Salesforce', 'ServiceNow', 'Docker', '.NET',
  'Terraform', 'Power BI', 'AutoGen', 'CrewAI', 'TypeScript', 'Node.js',
];

export default function TechTicker() {
  const doubled = [...techs, ...techs];

  return (
    <div className="relative overflow-hidden py-7" style={{ background: '#0a0a08', borderTop: '1px solid rgba(201,168,76,0.1)', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
      <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to right, #0a0a08, transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none" style={{ background: 'linear-gradient(to left, #0a0a08, transparent)' }} />

      <motion.div
        className="flex gap-5 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((tech, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap cursor-default transition-colors"
            style={{
              background: 'rgba(201,168,76,0.05)',
              border: '1px solid rgba(201,168,76,0.12)',
              color: '#8b7040',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#c9a84c', opacity: 0.7 }} />
            {tech}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
