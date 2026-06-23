'use client';
import { motion } from 'framer-motion';
import { Lightbulb, Target, Eye, Shield, Users, BookOpen, Star, TrendingUp } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

const values = [
  { icon: Lightbulb, title: 'Innovation',          desc: 'Pioneering new approaches to solve complex business challenges with cutting-edge technology.',          color: '#c9a84c' },
  { icon: Star,      title: 'Excellence',           desc: 'Delivering premium quality solutions with uncompromising standards in every engagement.',                color: '#d4b55a' },
  { icon: Shield,    title: 'Integrity',            desc: 'Building trust through transparency, honesty, and ethical practices in everything we do.',               color: '#b8963e' },
  { icon: Users,     title: 'Customer Success',     desc: 'Measuring our success by the tangible business outcomes and value we create for clients.',               color: '#c9a84c' },
  { icon: BookOpen,  title: 'Continuous Learning',  desc: 'Staying at the forefront of technology through relentless upskilling and knowledge sharing.',            color: '#e0bb56' },
  { icon: TrendingUp,title: 'Growth Mindset',       desc: 'Embracing challenges as opportunities and continuously evolving to exceed expectations.',                color: '#c9a84c' },
];

const pillars = [
  { icon: Eye,    title: 'Our Vision', desc: 'To be the most trusted digital transformation partner for enterprises globally, empowering organizations to achieve sustainable competitive advantage through technology.' },
  { icon: Target, title: 'Our Mission', desc: 'We partner with enterprises to design, build, and scale intelligent digital solutions that drive operational excellence, accelerate growth, and create exceptional customer experiences.' },
];

export default function About() {
  return (
    <SectionWrapper id="about" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#0a0a08' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="About Us" title="Who We " highlight="Are" subtitle="BeryNx Technologies is a premier technology consulting firm dedicated to helping enterprises navigate and succeed in the digital era." />

        {/* Executive Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl p-8 lg:p-12 mb-16 transition-all duration-500"
          style={{ background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.12)' }}
        >
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Executive Summary</h3>
              <p className="text-[#6b5c40] leading-relaxed mb-4">
                BeryNx Technologies is an enterprise technology consulting company specializing in Artificial Intelligence, Intelligent Automation, Cloud Solutions, Enterprise Applications, Data &amp; Analytics, and Managed Services.
              </p>
              <p className="text-[#6b5c40] leading-relaxed">
                We partner with forward-thinking organizations to design and deliver transformative digital solutions that drive measurable business outcomes, improve operational efficiency, and create sustainable competitive advantage.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Founded',            value: '2012'  },
                { label: 'Global Clients',     value: '50+'   },
                { label: 'Tech Partners',      value: '15+'   },
                { label: 'Certified Experts',  value: '200+'  },
              ].map((item) => (
                <div key={item.label} className="rounded-xl p-4 text-center" style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.1)' }}>
                  <div className="text-2xl font-bold gradient-text mb-1">{item.value}</div>
                  <div className="text-xs text-[#6b5c40]">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, x: i === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="rounded-2xl p-8 transition-all group"
              style={{ background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.1)' }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-lg" style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)', boxShadow: '0 4px 20px rgba(201,168,76,0.2)' }}>
                <pillar.icon className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{pillar.title}</h3>
              <p className="text-[#6b5c40] leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Core Values */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-white">Core <span className="gradient-text">Values</span></h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl p-6 transition-all group hover:-translate-y-1 duration-300"
              style={{ background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.08)' }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: `rgba(201,168,76,0.1)`, border: `1px solid rgba(201,168,76,0.2)` }}>
                <value.icon className="w-5 h-5" style={{ color: value.color }} />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">{value.title}</h4>
              <p className="text-sm text-[#6b5c40] leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
