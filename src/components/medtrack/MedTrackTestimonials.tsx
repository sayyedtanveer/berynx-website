'use client';
import { motion } from 'framer-motion';
import {
  Factory,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Database,
  Lock,
  Clock,
  FileCheck2,
  Award
} from 'lucide-react';

export default function MedTrackTestimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 mb-4 shadow-sm">
            <Factory className="w-3.5 h-3.5 text-blue-600" />
            Live Deployment Case Study
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Proven on the{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Factory Floor
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            Real software solving real problems. See how our anchor manufacturing partner transitioned from Excel chaos to automated ERP precision.
          </p>
        </div>

        {/* Featured Case Study: The Flowmeter & Industrial Instrumentation Manufacturer */}
        <div className="rounded-3xl bg-slate-50/80 border border-slate-200 p-8 sm:p-12 mb-16 shadow-xl shadow-slate-200/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left: Client Summary & Problem Context */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                  Active Production Deployment
                </span>
                <span className="text-xs text-slate-500 font-medium">· Precision Instrumentation Plant</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                How a Rotameter &amp; Industrial Flowmeter Manufacturer Digitized 140+ Raw Materials &amp; Sub-Assemblies
              </h3>

              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-1 flex items-center gap-1.5">
                    <span>The Challenge Before MedTrack</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    The factory produced rotameters, flow transmitters, and gear meters with over 140 individual components (borosilicate glass tubes, stainless steel flanges, floats, and PTFE seals). Operators frequently started assembly only to find critical components were already consumed by another job order. Subcontractor turning and electroplating losses were untracked.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-blue-200 shadow-xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    <span>The MedTrack Implementation</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    Within 48 hours, the plant bulk-imported their full raw material registry, established versioned multi-level BOMs, and activated atomic reservation on Work Order release. Now, every single glass tube and machined flange is batch-tracked, quarantined until QC signoff, and automatically invoiced with WeasyPrint delivery challans.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Key Verified Operational Results */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Verified Operational Results
                </h4>

                <div className="space-y-3">
                  {[
                    { label: 'Stock Double-Booking', val: '0%', note: 'Eliminated through atomic reservation locks' },
                    { label: 'Plant Onboarding Time', val: '48 Hours', note: 'From CSV raw material upload to live work orders' },
                    { label: 'Batch Traceability', val: '100%', note: 'Full raw steel coil to finished flowmeter genealogy' },
                    { label: 'Subcontractor Yield Audit', val: '3-Way', note: 'Issued vs. Consumed vs. Returned scrap tracking' },
                  ].map((res) => (
                    <div key={res.label} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-slate-900">{res.label}</div>
                        <div className="text-[11px] text-slate-500">{res.note}</div>
                      </div>
                      <div className="text-lg font-black text-blue-600 font-mono">{res.val}</div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="font-semibold text-slate-700">Audit Status: ISO 9001 Compliant</span>
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Live in Production
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 2026 Pioneer / Early Adopter Cohort Offer */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-2xl shadow-blue-500/25 mb-20 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-white/20 backdrop-blur-md text-white border border-white/30">
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                Limited Availability Cohort
              </span>

              <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                Join Our 2026 Manufacturing Pioneer Program
              </h3>

              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed font-normal max-w-2xl">
                We are onboarding <strong className="text-white">just 5 manufacturing plants</strong> for our exclusive 2026 Co-Innovation Cohort. Instead of dealing with generic helpdesks, your factory works directly with our core software engineering architects.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {[
                  'Direct 1-on-1 setup with our senior software architects',
                  'Custom Excel import mapping for your exact BOM & part codes',
                  'Free custom branded WeasyPrint Delivery Challans & Invoices',
                  'Guaranteed 40% lifetime subscription discount locked in',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-white font-medium">
                    <CheckCircle2 className="w-4 h-4 text-cyan-300 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-center">
              <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-center w-full max-w-xs space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-200 block">
                  Cohort Status
                </span>
                <div className="text-2xl font-black text-white">
                  3 of 5 Spots Remaining
                </div>
                <a
                  href="#cta"
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-blue-50 transition-all shadow-md block text-center"
                >
                  Apply for Pioneer Cohort
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Verifiable Engineering & Architecture Standards (Replacing vanity numbers) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Technical Integrity
            </span>
            <h3 className="text-2xl font-black text-slate-900 mt-3">
              Verifiable Architecture Standards
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Engineered with Domain-Driven Design (DDD) and CQRS separation for zero data loss.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { val: 'PostgreSQL', title: 'Enterprise Database', desc: 'Normalized relational schema with strict foreign keys & soft-delete safety' },
              { val: '13 RBAC Roles', title: 'Granular Permissions', desc: 'Storekeeper, Operator, QC, Planner, Sales, and Admin scoped' },
              { val: '100% Isolated', title: 'Multi-Tenant Security', desc: 'Cryptographic JWT tenant extraction on every query execution' },
              { val: '<100ms', title: 'FastAPI Async Latency', desc: 'Non-blocking asyncpg connection pooling under peak shop floor loads' },
            ].map((arch) => (
              <div key={arch.title} className="p-5 rounded-2xl bg-slate-50/80 border border-slate-200 text-center shadow-xs">
                <div className="text-2xl font-black text-blue-600 font-mono mb-1">{arch.val}</div>
                <div className="text-xs font-bold text-slate-800 mb-0.5">{arch.title}</div>
                <div className="text-[11px] text-slate-500 font-normal">{arch.desc}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
