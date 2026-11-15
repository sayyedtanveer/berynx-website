'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, HelpCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const plans = [
  {
    id: 'free',
    name: 'Starter / Free',
    badge: '100% Free Forever',
    badgeColor: 'bg-slate-100 text-slate-700 border-slate-200',
    description: 'Perfect for small fabrication shops and job-workers testing digital ERP workflows.',
    monthlyPrice: 0,
    annualPrice: 0,
    priceNote: 'No credit card required',
    popular: false,
    cardBg: 'bg-white',
    highlightColor: 'border-slate-200 shadow-sm',
    ctaText: 'Get Started Free',
    ctaStyle: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300',
    features: [
      '1 Workshop / Single-Facility Setup',
      'Up to 3 Active User Accounts',
      'Basic Raw Material & FG Stock Tracking',
      'Single-Level Bill of Materials (BOM)',
      'Up to 50 Work Orders per month',
      'Manual CSV Data Import / Export',
      'Standard Audit Logging',
      'Community & Knowledgebase Support',
    ],
    missing: [
      'Multi-Level Versioned BOMs',
      'Atomic Material Reservation Engine',
      '6-Level PO Dynamic Pricing',
      'Subcontracting & Yield Tracking',
      'In-Line QC Quarantine Holds',
      'WeasyPrint Automated PDF Invoicing',
    ],
  },
  {
    id: 'basic',
    name: 'Basic Manufacturing',
    badge: 'Growing Units',
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    description: 'Designed for single-plant factories needing structured work orders and inventory controls.',
    monthlyPrice: 5999,
    annualPrice: 4999,
    priceNote: 'per month, billed annually',
    popular: false,
    cardBg: 'bg-white',
    highlightColor: 'border-slate-200 hover:border-blue-300 shadow-sm',
    ctaText: 'Start 14-Day Free Trial',
    ctaStyle: 'bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-500/25',
    features: [
      '1 Manufacturing Plant + On-Site Storage Bays',
      'Up to 10 Active User Accounts',
      'Multi-Level Versioned BOMs (v1, v2...)',
      'Full Linear Work Order State Machine',
      'Atomic Material Reservation upon WO Release',
      'Purchase Orders (PO) & GRN Receipt Validation',
      'Storekeeper Issue & Shortage Queues',
      'WeasyPrint PDF Invoices & Delivery Challans',
      'Email Support (12-hour response SLA)',
    ],
    missing: [
      'Automated MRP Forecasting',
      'Subcontractor 3-Way Yield Tracking',
      '6-Level Pricing Approval Safeguards',
      'Dedicated Database Instance',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced Factory',
    badge: '★ Most Popular',
    badgeColor: 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent',
    description: 'Comprehensive ERP for precision manufacturers needing MRP, Subcontracting, and Quality Gates.',
    monthlyPrice: 15499,
    annualPrice: 12999,
    priceNote: 'per month, billed annually',
    popular: true,
    cardBg: 'bg-gradient-to-b from-blue-50/50 via-white to-white',
    highlightColor: 'border-blue-500 shadow-xl shadow-blue-500/15 ring-2 ring-blue-500/20',
    ctaText: 'Deploy Advanced Plan',
    ctaStyle:
      'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white shadow-lg shadow-blue-500/30 font-bold',
    features: [
      'Up to 3 Manufacturing Plants (with Inter-Plant Stock Transfers)',
      'Up to 50 Active Users across all 13 Roles',
      'Automated Material Requirements Planning (MRP)',
      'Subcontracting & 3-Way Yield Accounting',
      '6-Level Dynamic PO Pricing Hierarchy',
      'Mandatory QC Inspection Gates & Quarantine System',
      'Non-Conformance Reports (NCR) & Root-Cause CAPA',
      'Live Shop Floor Operator Stations & Barcode Scanner',
      'Standard Costing vs. Actual Variance Analysis',
      'Priority Phone & Slack Support (4-hour SLA)',
    ],
    missing: [
      'Unlimited Plants & Enterprise Custom Integrations',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Multi-Plant',
    badge: 'Bespoke Scale',
    badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
    description: 'Tailored for multi-plant manufacturing networks, conglomerates, and high-volume OEMs.',
    monthlyPrice: null,
    annualPrice: null,
    priceNote: 'Custom quote based on scale',
    popular: false,
    cardBg: 'bg-white',
    highlightColor: 'border-slate-200 hover:border-purple-300 shadow-sm',
    ctaText: 'Speak to Enterprise Sales',
    ctaStyle: 'bg-slate-900 hover:bg-black text-white shadow-md',
    features: [
      'Unlimited Plants, Warehouses & Multi-State GST Entities',
      'Unlimited Users across all 13 RBAC Roles',
      'Custom ERP/SAP/Tally/PLC Machine Integrations',
      'Dedicated Cloud Database or On-Premise VPC Option',
      'Custom PDF Templates & Multi-Currency Billing',
      'Custom Approval Hierarchy Matrices',
      'Dedicated Solutions Architect & On-Site Onboarding',
      '24/7/365 Dedicated Phone SLA (1-hour response)',
      '99.99% Uptime Guarantee with Custom Legal SLA',
    ],
    missing: [],
  },
];

const faqs = [
  {
    q: 'How does the Free Plan work? Are there hidden costs?',
    a: 'The Free Plan is 100% free with no credit card required. You get 1 plant and up to 3 users with basic inventory and work orders. You only pay when you scale to multi-level BOMs, MRP, or require more users.',
  },
  {
    q: 'Can we import our existing raw materials, inventory, and BOMs from Excel?',
    a: 'Yes. MedTrack has pre-built Excel and CSV import templates for raw materials, supplier price lists, and BOM component hierarchies. Our system validates formatting and catches errors automatically before importing.',
  },
  {
    q: 'How is our data kept secure and separated from other companies?',
    a: 'MedTrack employs strict multi-tenant isolation. Every database query enforces tenant_id scoping extracted cryptographically from authenticated JWT tokens. Data is encrypted in transit (TLS 1.3) and at rest (AES-256).',
  },
  {
    q: 'Can we transition from monthly to annual billing anytime?',
    a: 'Yes, you can switch between billing cadences or upgrade your plan directly from the Tenant Admin settings with prorated invoicing.',
  },
];

export default function MedTrackPricing() {
  const [annualBilling, setAnnualBilling] = useState(true);

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/70 relative overflow-hidden border-t border-slate-200">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-blue-100/50 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/80 border border-blue-200 mb-4 shadow-sm">
            Transparent SaaS Investment
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Plans Sized for Every{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Factory Floor
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            From single-machine workshops to multi-state industrial manufacturing plants. No hidden fees.
          </p>

          {/* Billing Switcher Toggle */}
          <div className="mt-8 inline-flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-5 py-2 text-xs font-bold rounded-xl transition-all ${
                !annualBilling ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnualBilling(true)}
              className={`inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold rounded-xl transition-all ${
                annualBilling
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Annual Billing</span>
              <span className="text-[10px] bg-emerald-400 text-slate-950 px-2 py-0.5 rounded-full font-black uppercase">
                Save ~20%
              </span>
            </button>
          </div>
        </div>

        {/* 4 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch mb-20">
          {plans.map((p) => {
            const price = annualBilling ? p.annualPrice : p.monthlyPrice;
            return (
              <div
                key={p.id}
                className={`rounded-3xl ${p.cardBg} p-7 flex flex-col justify-between border relative transition-all duration-300 hover:translate-y-[-4px] ${
                  p.highlightColor
                }`}
              >
                {/* Popular Ribbon */}
                {p.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md">
                      Recommended
                    </span>
                  </div>
                )}

                <div>
                  {/* Title & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-lg font-black text-slate-900">{p.name}</h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${p.badgeColor}`}>
                      {p.badge}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 min-h-[36px] mb-5 leading-relaxed font-normal">
                    {p.description}
                  </p>

                  {/* Pricing Number Display */}
                  <div className="pb-5 mb-5 border-b border-slate-100">
                    {price !== null ? (
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span className="text-2xl font-bold text-slate-400">₹</span>
                          <span className="text-4xl font-black text-slate-900 tracking-tight">
                            {price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-slate-500 font-semibold">/mo</span>
                        </div>
                        <span className="text-[11px] text-blue-600 block mt-1 font-semibold">
                          {p.priceNote}
                        </span>
                      </div>
                    ) : (
                      <div>
                        <div className="text-3xl font-black text-slate-900">Custom Quote</div>
                        <span className="text-[11px] text-slate-500 block mt-1 font-medium">
                          {p.priceNote}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* CTA Button */}
                  <a
                    href="#cta"
                    className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-center block transition-all duration-200 mb-6 ${p.ctaStyle}`}
                  >
                    {p.ctaText}
                  </a>

                  {/* Included Feature List */}
                  <div className="space-y-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
                      What’s Included:
                    </span>
                    {p.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5 font-bold" />
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Missing features note for lower tiers */}
                {p.missing.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1.5">
                      Not Included in this tier:
                    </span>
                    <ul className="text-[11px] text-slate-400 space-y-1">
                      {p.missing.slice(0, 2).map((m) => (
                        <li key={m} className="line-through decoration-slate-300">
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Enterprise Callout Banner */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white shadow-xl shadow-blue-500/20 mb-20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white flex-shrink-0 shadow-inner">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl font-black text-white">Need On-Premise or Custom PLC Machine Telemetry?</h4>
              <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl font-normal">
                We deploy dedicated instances for defense, medical device, and regulated manufacturers with private VPC data hosting and custom ERP bridges.
              </p>
            </div>
          </div>
          <a
            href="#cta"
            className="whitespace-nowrap px-6 py-3.5 rounded-xl text-xs font-bold text-slate-900 bg-white hover:bg-blue-50 transition-all shadow-md"
          >
            Request Security Architecture
          </a>
        </div>

        {/* Pricing FAQs Accordion */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 text-center mb-8 flex items-center justify-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            Frequently Asked Pricing Questions
          </h3>
          <div className="space-y-3.5">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 mb-2">{faq.q}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
