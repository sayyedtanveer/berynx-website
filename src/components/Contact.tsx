'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Globe, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    background: 'rgba(201,168,76,0.04)',
    border: '1px solid rgba(201,168,76,0.12)',
    color: '#f5f0e8',
  };

  return (
    <SectionWrapper id="contact" className="py-24 px-4 sm:px-6 lg:px-8" style={{ background: '#080808' }}>
      <div className="max-w-7xl mx-auto">
        <SectionHeader tag="Contact Us" title="Let's Start Your " highlight="Transformation" subtitle="Ready to accelerate your digital transformation? Get in touch with our team of experts." />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Info */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h3 className="text-2xl font-bold text-white mb-4">Get in Touch</h3>
            <p className="text-[#6b5c40] leading-relaxed mb-10">
              Whether you&apos;re looking to explore a specific technology, kickstart a transformation initiative, or simply understand how we can help — we&apos;d love to hear from you.
            </p>

            <div className="space-y-4">
              {[
                { icon: Mail,         label: 'Email',   value: 'info@berynx.com',          href: 'mailto:info@berynx.com' },
                { icon: Globe,        label: 'Website', value: 'www.berynx.com',            href: 'https://www.berynx.com' },
                { icon: ExternalLink, label: 'LinkedIn',value: 'BeryNx Technologies',      href: 'https://linkedin.com/company/berynx' },
              ].map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl transition-all group"
                  style={{ background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.1)' }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(201,168,76,0.25)'; (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,168,76,0.07)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(201,168,76,0.1)'; (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,168,76,0.04)'; }}
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(135deg, #c9a84c, #8b6914)' }}>
                    <item.icon className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: '#4a3d28' }}>{item.label}</p>
                    <p className="text-sm font-medium text-white">{item.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {['ISO Certified', 'Microsoft Partner', 'Enterprise Ready', '24/7 Support'].map((badge) => (
                <span key={badge} className="px-3 py-1.5 rounded-lg text-xs" style={{ background: 'rgba(201,168,76,0.06)', border: '1px solid rgba(201,168,76,0.12)', color: '#6b5c40' }}>
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl p-8"
            style={{ background: 'rgba(201,168,76,0.03)', border: '1px solid rgba(201,168,76,0.1)' }}
          >
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 mx-auto mb-4" style={{ color: '#c9a84c' }} />
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-[#6b5c40]">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[{ name: 'name', label: 'Full Name', placeholder: 'John Smith', type: 'text' }, { name: 'company', label: 'Company', placeholder: 'Acme Corp', type: 'text' }].map((field) => (
                    <div key={field.name}>
                      <label className="block text-sm mb-1.5" style={{ color: '#6b5c40' }}>{field.label}</label>
                      <input type={field.type} name={field.name} required placeholder={field.placeholder}
                        value={form[field.name as keyof typeof form]} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl text-sm placeholder-[#3a3020] focus:outline-none transition-all"
                        style={{ ...inputStyle, '--tw-ring-color': 'rgba(201,168,76,0.3)' } as React.CSSProperties}
                        onFocus={(e) => { e.target.style.borderColor = 'rgba(201,168,76,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.1)'; }}
                        onBlur={(e) => { e.target.style.borderColor = 'rgba(201,168,76,0.12)'; e.target.style.boxShadow = 'none'; }}
                      />
                    </div>
                  ))}
                </div>
                {[{ name: 'email', label: 'Business Email', placeholder: 'john@company.com', type: 'email' }, { name: 'phone', label: 'Phone Number', placeholder: '+1 (555) 000-0000', type: 'tel' }].map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm mb-1.5" style={{ color: '#6b5c40' }}>{field.label}</label>
                    <input type={field.type} name={field.name} required={field.name === 'email'} placeholder={field.placeholder}
                      value={form[field.name as keyof typeof form]} onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm placeholder-[#3a3020] focus:outline-none transition-all"
                      style={inputStyle}
                      onFocus={(e) => { e.target.style.borderColor = 'rgba(201,168,76,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.1)'; }}
                      onBlur={(e) => { e.target.style.borderColor = 'rgba(201,168,76,0.12)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm mb-1.5" style={{ color: '#6b5c40' }}>Message</label>
                  <textarea name="message" required rows={4} placeholder="Tell us about your project..."
                    value={form.message} onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm placeholder-[#3a3020] focus:outline-none transition-all resize-none"
                    style={inputStyle}
                    onFocus={(e) => { e.target.style.borderColor = 'rgba(201,168,76,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(201,168,76,0.1)'; }}
                    onBlur={(e) => { e.target.style.borderColor = 'rgba(201,168,76,0.12)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>
                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 text-black font-semibold rounded-xl transition-all duration-200"
                  style={{ background: 'linear-gradient(135deg, #c9a84c, #f5c842)', boxShadow: '0 4px 20px rgba(201,168,76,0.25)' }}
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
  );
}
