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
    <div
      className="relative overflow-hidden py-5"
      style={{
        background: 'rgba(255,255,255,0.60)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop:    '1px solid rgba(23,107,82,0.10)',
        borderBottom: '1px solid rgba(23,107,82,0.10)',
      }}
    >
      <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
           style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.9), transparent)' }} />
      <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
           style={{ background: 'linear-gradient(to left, rgba(255,255,255,0.9), transparent)' }} />

      <motion.div
        className="flex gap-3 w-max"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((tech, i) => (
          <div
            key={i}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap"
            style={{
              background: 'rgba(255,255,255,0.75)',
              border:     '1px solid rgba(23,107,82,0.14)',
              color:      'var(--text-secondary)',
            }}
          >
            <span style={{
              width: '4px', height: '4px', borderRadius: '50%',
              background: 'var(--emerald)', opacity: 0.7, flexShrink: 0,
            }} />
            {tech}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
