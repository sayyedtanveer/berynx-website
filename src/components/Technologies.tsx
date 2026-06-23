'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const categories = [
  { label: 'AI Technologies',      techs: ['OpenAI','Azure OpenAI','Claude','Gemini','Llama','Mistral','LangChain','Semantic Kernel','CrewAI','AutoGen','LangGraph','Hugging Face'] },
  { label: 'Microsoft',            techs: ['Azure','Dynamics 365','Power Platform','Power BI','SharePoint','Microsoft 365','Entra ID','Copilot Studio'] },
  { label: 'Software Engineering', techs: ['.NET','ASP.NET Core','C#','Java','Spring Boot','Python','Node.js','React','Angular','Vue.js','TypeScript'] },
  { label: 'Databases',            techs: ['SQL Server','PostgreSQL','MySQL','MongoDB','Cosmos DB','Redis','Elasticsearch','Oracle'] },
  { label: 'DevOps & Cloud',       techs: ['GitHub','GitHub Actions','Docker','Kubernetes','Terraform','Jenkins','Azure DevOps'] },
];

export default function Technologies() {
  const [active, setActive] = useState(0);
  const cat = categories[active];

  return (
    <SectionWrapper id="technologies" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#0a0a08' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Technology Stack" title="Deep Technical " highlight="Expertise" subtitle="We work with best-in-class technologies across every layer of the modern enterprise stack." />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c, i) => (
            <button
              key={c.label}
              onClick={() => setActive(i)}
              className="px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={
                active === i
                  ? { background: 'linear-gradient(135deg, #c9a84c, #8b6914)', color: '#000', boxShadow: '0 4px 16px rgba(201,168,76,0.25)' }
                  : { background: 'rgba(201,168,76,0.04)', color: '#6b5c40', border: '1px solid rgba(201,168,76,0.1)' }
              }
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3"
        >
          {cat.techs.map((tech, i) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              whileHover={{ scale: 1.08, y: -4 }}
              className="rounded-xl p-4 text-center cursor-default transition-colors duration-200"
              style={{ background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.1)', color: '#a89070' }}
            >
              <span className="text-sm font-medium">{tech}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
