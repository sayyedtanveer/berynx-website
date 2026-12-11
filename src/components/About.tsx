'use client';
import { motion } from 'framer-motion';
import { Lightbulb, Target, Eye, Shield, Users, BookOpen, Star, TrendingUp } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const values = [
  { icon: Lightbulb,  title: 'Innovation',         desc: 'Pioneering new approaches to solve complex business challenges with cutting-edge technology.' },
  { icon: Star,       title: 'Excellence',          desc: 'Delivering premium quality solutions with uncompromising standards in every engagement.'     },
  { icon: Shield,     title: 'Integrity',           desc: 'Building trust through transparency, honesty, and ethical practices in everything we do.'    },
  { icon: Users,      title: 'Customer Success',    desc: 'Measuring our success by the tangible business outcomes and value we create for clients.'    },
  { icon: BookOpen,   title: 'Continuous Learning', desc: 'Staying at the forefront of technology through relentless upskilling and knowledge sharing.' },
  { icon: TrendingUp, title: 'Growth Mindset',      desc: 'Embracing challenges as opportunities and continuously evolving to exceed expectations.'     },
];

const pillars = [
  { icon: Eye,    title: 'Our Vision',  desc: 'To be the most trusted digital transformation partner for enterprises globally, empowering organizations to achieve sustainable competitive advantage through technology.' },
  { icon: Target, title: 'Our Mission', desc: 'We partner with enterprises to design, build, and scale intelligent digital solutions that drive operational excellence, accelerate growth, and create exceptional customer experiences.' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});

export default function About() {
  return (
    <SectionWrapper
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8"
      style={{ background: 'var(--surface-01)' }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          tag="About Us"
          title="Who We "
          highlight="Are"
          subtitle="BeryNx Technologies is a premier technology consulting firm dedicated to helping enterprises navigate and succeed in the digital era."
        />

        {/* Executive Summary */}
        <motion.div
          {...fadeUp()}
          className="rounded-2xl p-8 lg:p-12 mb-16 glass-card"
          style={{
            background: 'rgba(255,255,255,0.72)',
            border: '1px solid rgba(23,107,82,0.12)',
            boxShadow: '0 4px 24px rgba(23,107,82,0.07), inset 0 1px 0 rgba(255,255,255,0.9)',
          }}
        >
          <div className="max-w-3xl">
            <h3 className="text-2xl font-bold mb-5" style={{ color: 'var(--deep-forest)' }}>Executive Summary</h3>
            <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)', fontSize: '1.0625rem' }}>
              BeryNx Technologies is an enterprise technology consulting company specializing in Artificial Intelligence,
              Intelligent Automation, Cloud Solutions, Enterprise Applications, Data &amp; Analytics, and Managed Services.
            </p>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)', fontSize: '1.0625rem' }}>
              We partner with forward-thinking organizations to design and deliver transformative digital solutions that
              drive measurable business outcomes, improve operational efficiency, and create sustainable competitive advantage.
            </p>
          </div>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8 glass-card glass-card-hover"
              style={{
                background: 'rgba(255,255,255,0.68)',
                border: '1px solid rgba(23,107,82,0.12)',
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{
                  background: 'rgba(23,107,82,0.10)',
                  border: '1px solid rgba(23,107,82,0.22)',
                }}
              >
                <pillar.icon className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--deep-forest)' }}>{pillar.title}</h3>
              <p className="leading-relaxed text-sm" style={{ color: 'var(--text-secondary)' }}>{pillar.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Core Values heading */}
        <div className="mb-10">
          <h3 className="text-2xl font-bold" style={{ color: 'var(--deep-forest)' }}>
            Core{' '}
            <span style={{
              background: 'linear-gradient(135deg, #176B52 0%, #1e8a68 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Values</span>
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              {...fadeUp(i * 0.06)}
              className="rounded-2xl p-6 glass-card glass-card-hover group"
              style={{
                background: 'rgba(255,255,255,0.65)',
                border: '1px solid rgba(23,107,82,0.10)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: 'rgba(23,107,82,0.08)',
                  border: '1px solid rgba(23,107,82,0.18)',
                }}
              >
                <value.icon className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
              </div>
              <h4 className="text-sm font-semibold mb-2" style={{ color: 'var(--deep-forest)' }}>{value.title}</h4>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
