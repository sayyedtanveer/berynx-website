'use client';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import ParticleBackground from './ParticleBackground';
import TypewriterText from './TypewriterText';

const stats = [
  { value: 150, label: 'Projects Delivered', suffix: '+' },
  { value: 50,  label: 'Enterprise Clients',  suffix: '+' },
  { value: 98,  label: 'Client Satisfaction', suffix: '%' },
  { value: 12,  label: 'Years of Excellence', suffix: '+' },
];

const typewriterWords = [
  'Artificial Intelligence',
  'Intelligent Automation',
  'Cloud Solutions',
  'Digital Transformation',
  'Enterprise Applications',
  'Data & Analytics',
];

const floatingBadges = [
  { label: 'GPT-4o',        top: '22%', left: '7%',   delay: 0    },
  { label: 'Azure AI',      top: '40%', left: '4%',   delay: 1.2  },
  { label: 'Kubernetes',    top: '62%', left: '6%',   delay: 0.6  },
  { label: 'Power BI',      top: '22%', right: '7%',  delay: 0.9  },
  { label: 'LangChain',     top: '42%', right: '4%',  delay: 1.5  },
  { label: 'Dynamics 365',  top: '63%', right: '5%',  delay: 0.3  },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#080808]">
      <ParticleBackground />

      {/* Gold orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-48 -left-48 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-[450px] h-[450px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(245,200,66,0.10) 0%, transparent 70%)' }}
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 11, repeat: Infinity, delay: 2 }}
        />
        <motion.div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[300px] h-[300px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139,105,20,0.08) 0%, transparent 70%)' }}
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 14, repeat: Infinity, delay: 5 }}
        />
      </div>

      {/* Grid */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />

      {/* Floating tech badges */}
      {floatingBadges.map((badge) => (
        <motion.div
          key={badge.label}
          className="absolute hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm"
          style={{
            top: badge.top,
            left: (badge as { left?: string }).left,
            right: (badge as { right?: string }).right,
            background: 'rgba(201,168,76,0.06)',
            border: '1px solid rgba(201,168,76,0.15)',
            color: '#c9a84c',
          }}
          animate={{ y: [0, -14, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 5 + badge.delay, repeat: Infinity, delay: badge.delay }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#f5c842]" />
          {badge.label}
        </motion.div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
          style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', color: '#c9a84c' }}
        >
          <span className="w-2 h-2 bg-[#f5c842] rounded-full animate-pulse" />
          Enterprise Digital Transformation Partner
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-4 tracking-tight"
        >
          Transforming Businesses
          <br />
          <span className="gradient-text">Through Intelligence,</span>
          <br />
          Innovation &amp; Technology
        </motion.h1>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-xl sm:text-2xl text-[#6b5c40] mb-6 h-9 flex items-center justify-center gap-2"
        >
          Experts in{' '}
          <TypewriterText words={typewriterWords} className="text-[#c9a84c] font-semibold" />
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-2xl mx-auto text-base text-[#6b5c40] mb-10"
        >
          Helping organizations accelerate digital transformation through AI, Automation,
          Cloud Technologies, Enterprise Applications, Data &amp; Analytics, and Managed Services.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <motion.a
            href="#services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-xl transition-all duration-300 text-black shadow-xl"
            style={{ background: 'linear-gradient(135deg, #c9a84c, #f5c842)', boxShadow: '0 8px 32px rgba(201,168,76,0.3)' }}
          >
            Explore Services
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 font-semibold rounded-xl transition-all duration-300 text-[#c9a84c]"
            style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.25)' }}
          >
            Contact Us
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="rounded-2xl p-6 text-center cursor-default"
              style={{ background: 'rgba(201,168,76,0.05)', border: '1px solid rgba(201,168,76,0.12)' }}
            >
              <div className="text-3xl lg:text-4xl font-extrabold gradient-text mb-1">
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-[#6b5c40]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#4a3d28] hover:text-[#c9a84c] transition-colors"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.a>
    </section>
  );
}
