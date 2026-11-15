'use client';
import { motion } from 'framer-motion';
import {
  Lock,
  GitCommit,
  Scale,
  DollarSign,
  AlertOctagon,
  CheckCircle2,
  XCircle,
  Zap,
  ShieldCheck,
  Server,
  FileCheck2,
  ScanBarcode,
  Users2
} from 'lucide-react';

const painPoints = [
  {
    problem: 'Double-Booking & Ghost Inventory',
    pain: 'Work orders get released, but operators find the required raw material was already used elsewhere, stalling production lines for days.',
    solution: 'Automated Atomic Stock Reservation',
    benefit:
      'MedTrack immediately changes material state from AVAILABLE to RESERVED the second a Work Order is released. Total - Reserved - Quarantined = Available.',
    icon: Lock,
  },
  {
    problem: 'BOM Version Confusion & Cost Drift',
    pain: 'Engineering updates component specs, but factory workers assemble parts using outdated drawings or spreadsheets, resulting in scrapped batches.',
    solution: 'Immutable Versioned BOM Engine',
    benefit:
      'Only one BOM version is active per variant. All changes create versioned history (v1, v2, v3) with component-level scrap % and standard costing.',
    icon: GitCommit,
  },
  {
    problem: 'Job-Work & Subcontractor Leakage',
    pain: 'Raw materials sent to external electroplaters, machinists, or job-work vendors disappear into a black hole with no clear accounting of yield.',
    solution: '3-Way Subcontracting Yield Audit',
    benefit:
      'Separately tracks Issued Quantity, Consumed Quantity, and Returned Unused Stock. Real-time Yield = Output / Issued Qty benchmarks vendor performance.',
    icon: Scale,
  },
  {
    problem: 'Procurement Overpaying & Rogue Invoicing',
    pain: 'Purchasers place POs at unapproved rates, and suppliers invoice higher amounts than quoted, eroding gross manufacturing margins.',
    solution: '6-Level Dynamic Pricing Engine',
    benefit:
      'Enforces an automated 6-tier pricing logic (Contract → Tier → Volume → Quotation → History → Base) with required manager sign-off for any price override.',
    icon: DollarSign,
  },
  {
    problem: 'Defects Reaching the Customer',
    pain: 'Damaged raw materials slip into assembly, and finished goods ship before inspections finish, triggering costly warranty claims.',
    solution: 'Mandatory QC Clearance Gates',
    benefit:
      'Non-inspected materials are kept in strict QUARANTINE status. Only passed lots are issued to production or dispatched with automated COA certificates.',
    icon: AlertOctagon,
  },
];

const technicalPillars = [
  {
    icon: Zap,
    title: 'FastAPI Async Performance',
    desc: 'Built on Python asyncpg and SQLAlchemy async for ultra-fast, non-blocking shop floor updates across hundreds of active operators.',
  },
  {
    icon: ShieldCheck,
    title: 'Multi-Tenant Data Isolation',
    desc: 'Row-level multi-tenancy enforced through middleware from cryptographically verified JWT tokens. Zero data leakage across customer tenants.',
  },
  {
    icon: FileCheck2,
    title: 'WeasyPrint PDF Document Engine',
    desc: 'Generate pixel-perfect Tax Invoices, Delivery Challans, Job Cards, and Inspection Reports with automated company branding.',
  },
  {
    icon: ScanBarcode,
    title: 'Integrated ZXing Barcode Scanning',
    desc: 'Scan raw material batch QR codes and Work Order numbers directly via mobile or tablet cameras without expensive external scanner hardware.',
  },
  {
    icon: Users2,
    title: '13 Fine-Grained RBAC Roles',
    desc: 'From Storekeeper to Managing Director, every user gets a bespoke interface showing only what they need with audit correlation IDs on all writes.',
  },
  {
    icon: Server,
    title: 'PostgreSQL',
    desc: 'Full Domain-Driven Design (DDD) with CQRS separation, strict foreign keys, soft-delete safety, and automated Alembic database migrations.',
  },
];

export default function MedTrackFeatures() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 mb-4 shadow-sm">
            The Manufacturer’s Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            How MedTrack Solves{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Shop Floor Chaos
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            Compare traditional spreadsheet-and-legacy ERP headaches with MedTrack’s automated manufacturing safeguards.
          </p>
        </div>

        {/* Problem vs Solution Comparison Cards */}
        <div className="space-y-6 mb-24">
          {painPoints.map((item, idx) => (
            <motion.div
              key={item.problem}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 overflow-hidden hover:shadow-xl hover:border-blue-400 transition-all shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

                {/* Left: The Traditional Way (Problem) */}
                <div className="lg:col-span-5 p-5 rounded-2xl bg-rose-50/70 border border-rose-200">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-xs uppercase tracking-wider mb-2">
                    <XCircle className="w-4 h-4 flex-shrink-0" />
                    <span>Without MedTrack (Legacy Chaos)</span>
                  </div>
                  <h4 className="text-base font-black text-slate-900 mb-1.5">{item.problem}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{item.pain}</p>
                </div>

                {/* Middle: Arrow Indicator */}
                <div className="lg:col-span-1 flex justify-center text-slate-300">
                  <span className="hidden lg:block text-2xl font-bold text-blue-600">→</span>
                  <span className="lg:hidden text-lg font-bold text-blue-600">↓</span>
                </div>

                {/* Right: The MedTrack Solution */}
                <div className="lg:col-span-6 p-5 rounded-2xl bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-cyan-50/70 border border-blue-200 shadow-sm">
                  <div className="flex items-center gap-2 text-blue-700 font-bold text-xs uppercase tracking-wider mb-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-blue-600" />
                    <span>With MedTrack ERP Solution</span>
                  </div>
                  <h4 className="text-base font-black text-slate-900 mb-1.5 flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-blue-600" />
                    {item.solution}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                    {item.benefit}
                  </p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Technical Architecture Stack */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              Enterprise Grade Under the Hood
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-3">
              Architecture Built for High-Stakes Operations
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalPillars.map((tp) => (
              <div
                key={tp.title}
                className="p-6 rounded-3xl bg-slate-50/70 border border-slate-200 hover:border-blue-300 hover:bg-white hover:shadow-lg transition-all group"
              >
                <div className="w-11 h-11 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                  <tp.icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900 mb-2">{tp.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">{tp.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
