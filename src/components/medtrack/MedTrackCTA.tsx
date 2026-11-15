'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Factory, Clock, PhoneCall } from 'lucide-react';

export default function MedTrackCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    industry: 'Discrete Manufacturing',
    plan: 'advanced',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="cta" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden border-t border-slate-200">
      {/* Background radiant mesh */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white to-slate-50 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 lg:p-16 shadow-2xl shadow-slate-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Column: Compelling Sales Proposition */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/80 border border-blue-200 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Zero Risk · Deploy in 48 Hours
              </span>

              <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                Modernize Your Shop Floor With{' '}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
                  MedTrack ERP
                </span>
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Join forward-thinking manufacturers who have eliminated stockouts, automated BOM versioning, and unified sales with production. Start free or book a live customized demo for your plant.
              </p>

              {/* Checklist */}
              <div className="space-y-3 pt-2">
                {[
                  'Full access to all 8 core modules during 14-day trial',
                  'Pre-built Excel/CSV import templates for rapid onboarding',
                  'Dedicated solutions engineer assigned for your plant workflow',
                  'Zero infrastructure hassle — 100% managed cloud SaaS',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-slate-200 flex items-center gap-6 text-xs text-slate-500 font-semibold">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Encrypted Multi-Tenant
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  99.9% Uptime SLA
                </span>
                <span className="flex items-center gap-1.5">
                  <Factory className="w-4 h-4 text-indigo-600" />
                  ISO Compliant Traceability
                </span>
              </div>
            </div>

            {/* Right Column: Demo / Trial Form */}
            <div className="lg:col-span-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-50/80 border border-slate-200 shadow-inner">
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-black text-slate-900">Pilot Request Received!</h3>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                      Thank you, <strong className="text-slate-900">{formData.name}</strong>. A MedTrack manufacturing implementation engineer will contact you at <strong className="text-blue-600">{formData.email}</strong> within 4 hours to configure your pilot workspace.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-blue-600 hover:text-blue-800 underline pt-4 font-bold"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="mb-2">
                      <h3 className="text-lg font-black text-slate-900">Request a Live Plant Walkthrough</h3>
                      <p className="text-xs text-slate-500">
                        See how MedTrack models your exact BOM and shop floor flow.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Anand Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="anand@factory.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                          Company / Plant Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Apex Precision Tools"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                          Manufacturing Industry
                        </label>
                        <select
                          value={formData.industry}
                          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                        >
                          <option>Discrete Manufacturing</option>
                          <option>Precision Machining / CNC</option>
                          <option>Automotive Components</option>
                          <option>Pumps, Valves &amp; Flowmeters</option>
                          <option>Electrical &amp; Electronics</option>
                          <option>Plastics &amp; Polymers</option>
                          <option>Medical Device Manufacturing</option>
                          <option>Subcontracting / Job-Work</option>
                        </select>
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block mb-1">
                          Target Plan
                        </label>
                        <select
                          value={formData.plan}
                          onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all font-medium"
                        >
                          <option value="free">Free Starter Plan (₹0)</option>
                          <option value="basic">Basic Manufacturing (₹4,999/mo)</option>
                          <option value="advanced">Advanced Factory (₹12,999/mo)</option>
                          <option value="enterprise">Enterprise Custom Multi-Plant</option>
                        </select>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-2 py-3.5 px-6 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2"
                    >
                      <span>Schedule Live Guided Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <p className="text-[10px] text-center text-slate-500 pt-1 font-medium">
                      By submitting, you agree to BeryNx Technologies Terms of Service and Privacy Policy.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
