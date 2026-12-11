'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';
import { ParticleNetworkCanvas } from './Hero';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  const inputBase: React.CSSProperties = {
    background: 'rgba(255,255,255,0.75)',
    border: '1px solid rgba(23,107,82,0.16)',
    color: 'var(--deep-forest)',
    borderRadius: 'var(--radius-md)',
    outline: 'none',
    transition: 'border-color 0.18s ease, box-shadow 0.18s ease',
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = 'rgba(23,107,82,0.42)';
    e.target.style.boxShadow   = '0 0 0 3px rgba(23,107,82,0.08)';
  };
  const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = 'rgba(23,107,82,0.16)';
    e.target.style.boxShadow   = 'none';
  };

  return (
    <div
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #EEF6F1 0%, #E4F0EA 50%, #F8FAF8 100%)' }}
    >
      {/* Light crystal particle network */}
      <ParticleNetworkCanvas
        nodeCount={50}
        accentNodes={3}
        connectionDist={130}
        speed={0.28}
        lineAlpha={0.14}
        dotAlpha={0.50}
        style={{ opacity: 0.7 }}
      />

      {/* Soft centre glow to keep content readable */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(248,250,248,0.65) 0%, transparent 100%)',
        }}
      />

      <SectionWrapper
        id="contact"
        className="relative z-10 py-24 px-4 sm:px-6 lg:px-8"
        style={{ background: 'transparent' }}
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Contact Us"
            title="Let's Start Your "
            highlight="Transformation"
            subtitle="Ready to accelerate your digital transformation? Get in touch with our team of experts."
          />

          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Info panel */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-xl font-bold mb-4" style={{ color: 'var(--deep-forest)' }}>Get in Touch</h3>
              <p className="leading-relaxed mb-10 text-sm" style={{ color: 'var(--text-secondary)' }}>
                Whether you&apos;re looking to explore a specific technology, kickstart a transformation initiative,
                or simply understand how we can help — we&apos;d love to hear from you.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Mail,         label: 'Email',    value: 'info@berynx.com',     href: 'mailto:info@berynx.com'                  },
                  { icon: Globe,        label: 'Website',  value: 'www.berynx.com',       href: 'https://www.berynx.com'                  },
                  { icon: ExternalLink, label: 'LinkedIn', value: 'BeryNx Technologies', href: 'https://linkedin.com/company/berynx'      },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl transition-all glass-card glass-card-hover"
                    style={{
                      background: 'rgba(255,255,255,0.72)',
                      border: '1px solid rgba(23,107,82,0.12)',
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'rgba(23,107,82,0.10)',
                        border: '1px solid rgba(23,107,82,0.22)',
                      }}
                    >
                      <item.icon className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
                    </div>
                    <div>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{item.label}</p>
                      <p className="text-sm font-medium" style={{ color: 'var(--deep-forest)' }}>{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {['ISO Certified', 'Microsoft Partner', 'Enterprise Ready', '24/7 Support'].map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1.5 rounded-lg text-xs"
                    style={{
                      background: 'rgba(255,255,255,0.72)',
                      border: '1px solid rgba(23,107,82,0.14)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl p-8"
              style={{
                background: 'rgba(255,255,255,0.80)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(23,107,82,0.12)',
                boxShadow: '0 4px 32px rgba(23,107,82,0.08), inset 0 1px 0 rgba(255,255,255,0.95)',
              }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 className="w-14 h-14 mx-auto mb-4" style={{ color: 'var(--emerald)' }} />
                  <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--deep-forest)' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { name: 'name',    label: 'Full Name', placeholder: 'John Smith', type: 'text' },
                      { name: 'company', label: 'Company',   placeholder: 'Acme Corp',  type: 'text' },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-xs mb-1.5" style={{ color: 'var(--text-secondary)' }}>{field.label}</label>
                        <input
                          type={field.type} name={field.name} required placeholder={field.placeholder}
                          value={form[field.name as keyof typeof form]} onChange={handleChange}
                          className="w-full px-4 py-3 text-sm"
                          style={{ ...inputBase, '::placeholder': { opacity: 0.4 } } as React.CSSProperties}
                          onFocus={onFocus} onBlur={onBlur}
                        />
                      </div>
                    ))}
                  </div>

                  {[
                    { name: 'email', label: 'Business Email', placeholder: 'john@company.com',  type: 'email' },
                    { name: 'phone', label: 'Phone Number',   placeholder: '+1 (555) 000-0000', type: 'tel'   },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-xs mb-1.5" style={{ color: 'var(--text-secondary)' }}>{field.label}</label>
                      <input
                        type={field.type} name={field.name} required={field.name === 'email'} placeholder={field.placeholder}
                        value={form[field.name as keyof typeof form]} onChange={handleChange}
                        className="w-full px-4 py-3 text-sm"
                        style={inputBase} onFocus={onFocus} onBlur={onBlur}
                      />
                    </div>
                  ))}

                  <div>
                    <label className="block text-xs mb-1.5" style={{ color: 'var(--text-secondary)' }}>Message</label>
                    <textarea
                      name="message" required rows={4} placeholder="Tell us about your project..."
                      value={form.message} onChange={handleChange}
                      className="w-full px-4 py-3 text-sm resize-none"
                      style={inputBase} onFocus={onFocus} onBlur={onBlur}
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
