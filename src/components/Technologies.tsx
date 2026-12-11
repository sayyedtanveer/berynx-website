'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const categories = [
  {
    label: 'AI Technologies',
    techs: ['OpenAI','Azure OpenAI','Claude','Gemini','Llama','Mistral','LangChain','Semantic Kernel','CrewAI','AutoGen','LangGraph','Hugging Face'],
  },
  {
    label: 'Microsoft',
    techs: ['Azure','Dynamics 365','Power Platform','Power BI','SharePoint','Microsoft 365','Entra ID','Copilot Studio'],
  },
  {
    label: 'Software Engineering',
    techs: ['.NET','ASP.NET Core','C#','Java','Spring Boot','Python','Node.js','React','Angular','Vue.js','TypeScript'],
  },
  {
    label: 'Databases',
    techs: ['SQL Server','PostgreSQL','MySQL','MongoDB','Cosmos DB','Redis','Elasticsearch','Oracle'],
  },
  {
    label: 'DevOps & Cloud',
    techs: ['GitHub','GitHub Actions','Docker','Kubernetes','Terraform','Jenkins','Azure DevOps'],
  },
];

export default function Technologies() {
  const [active, setActive]       = useState(0);
  const [tapped, setTapped]       = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);

  const handleSelect = (i: number) => {
    setDirection(i > active ? 1 : -1);
    setActive(i);
    setTapped(i);
    setTimeout(() => setTapped(null), 320);
  };

  return (
    <SectionWrapper
      id="technologies"
      className="py-24 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--surface-01)' }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="Technology Stack"
          title="Deep Technical "
          highlight="Expertise"
          subtitle="We work with best-in-class technologies across every layer of the modern enterprise stack."
        />

        {/* ── Category tabs ───────────────────────────────────────── */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {categories.map((c, i) => {
            const isActive = active === i;
            const isTapped = tapped === i;

            return (
              <motion.button
                key={c.label}
                onClick={() => handleSelect(i)}
                /* Pop on tap */
                animate={isTapped ? { scale: [1, 1.11, 0.95, 1.02, 1] } : { scale: 1 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative px-5 py-2.5 rounded-2xl text-sm font-semibold overflow-hidden select-none"
                style={{
                  /* Glass base */
                  background: isActive
                    ? 'linear-gradient(135deg, rgba(23,107,82,0.18) 0%, rgba(56,152,121,0.12) 100%)'
                    : 'rgba(255,255,255,0.68)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: isActive
                    ? '1px solid rgba(23,107,82,0.42)'
                    : '1px solid rgba(23,107,82,0.13)',
                  color: isActive ? '#176B52' : 'var(--text-muted)',
                  boxShadow: isActive
                    ? '0 0 0 3px rgba(23,107,82,0.08), 0 4px 20px rgba(23,107,82,0.14), inset 0 1px 0 rgba(255,255,255,0.75)'
                    : '0 1px 4px rgba(23,107,82,0.06), inset 0 1px 0 rgba(255,255,255,0.80)',
                  transition: 'background 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease, color 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(23,107,82,0.26)';
                    (e.currentTarget as HTMLButtonElement).style.color = '#176B52';
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.88)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(23,107,82,0.13)';
                    (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-muted)';
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.68)';
                  }
                }}
              >
                {/* Animated emerald fill that slides in behind the label */}
                {isActive && (
                  <motion.span
                    layoutId="tab-active-fill"
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(135deg, rgba(23,107,82,0.13) 0%, rgba(56,152,121,0.07) 60%, transparent 100%)',
                    }}
                    transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                  />
                )}

                {/* Top-edge crystal highlight */}
                <span
                  className="absolute inset-x-0 top-0 h-px pointer-events-none"
                  style={{
                    background: isActive
                      ? 'linear-gradient(90deg, transparent, rgba(255,255,255,0.90), transparent)'
                      : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.60), transparent)',
                  }}
                />

                {/* Dot indicator left of label when active */}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: '#176B52', boxShadow: '0 0 6px rgba(23,107,82,0.7)' }}
                    />
                  )}
                  {c.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* ── Tech grid ───────────────────────────────────────────── */}
        <div className="relative overflow-hidden min-h-[180px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, x: direction * 32, y: 6 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, x: direction * -24, y: -4 }}
              transition={{ duration: 0.30, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
            >
              {categories[active].techs.map((tech, i) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0.84, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.26,
                    delay: i * 0.030,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ scale: 1.06, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative rounded-2xl px-3 py-4 text-center cursor-default overflow-hidden"
                  style={{
                    /* Pearl-glass surface */
                    background:
                      'linear-gradient(160deg, rgba(255,255,255,0.90) 0%, rgba(238,246,241,0.70) 100%)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(23,107,82,0.12)',
                    boxShadow:
                      '0 1px 3px rgba(23,107,82,0.06), 0 2px 8px rgba(23,107,82,0.04), inset 0 1px 0 rgba(255,255,255,0.95)',
                    transition: 'border-color 0.20s, box-shadow 0.20s, transform 0.18s',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = 'rgba(23,107,82,0.30)';
                    el.style.boxShadow =
                      '0 6px 20px rgba(23,107,82,0.11), 0 2px 6px rgba(23,107,82,0.07), inset 0 1px 0 rgba(255,255,255,0.95)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = 'rgba(23,107,82,0.12)';
                    el.style.boxShadow =
                      '0 1px 3px rgba(23,107,82,0.06), 0 2px 8px rgba(23,107,82,0.04), inset 0 1px 0 rgba(255,255,255,0.95)';
                  }}
                >
                  {/* Crystal top-edge reflection */}
                  <span
                    className="absolute inset-x-0 top-0 h-px pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 10%, rgba(255,255,255,0.95) 50%, transparent 90%)',
                    }}
                  />

                  {/* Subtle mint bottom corner bloom */}
                  <span
                    className="absolute bottom-0 right-0 w-10 h-10 pointer-events-none rounded-2xl"
                    style={{
                      background:
                        'radial-gradient(circle at bottom right, rgba(23,107,82,0.07) 0%, transparent 70%)',
                    }}
                  />

                  {/* Tech name with restrained emerald gradient */}
                  <span
                    className="relative z-10 text-xs font-semibold leading-snug"
                    style={{
                      background: 'linear-gradient(135deg, #176B52 0%, #389879 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {tech}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionWrapper>
  );
}
