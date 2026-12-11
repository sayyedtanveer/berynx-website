'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Boxes,
  FileSpreadsheet,
  Cpu,
  ShoppingBag,
  ShieldAlert,
  GitBranch,
  Receipt,
  LineChart,
  Check,
  ChevronRight,
  Sparkles,
  ArrowRight,
  Layers,
  Factory
} from 'lucide-react';

const erpModules = [
  {
    id: 'inventory',
    title: 'Raw Material & Inventory Control',
    icon: Boxes,
    tag: 'Batch & Lot Tracked',
    badgeColor: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    summary:
      'Eliminate inventory blind spots with real-time multi-warehouse tracking, batch/lot genealogy, and automated reservation locks.',
    capabilities: [
      'Multi-warehouse & location bin hierarchy',
      'Batch/Lot tracking with full backward & forward genealogy',
      'Atomic material reservation formula: Available = Total - Reserved - Quarantined',
      'Storekeeper Queues: Material Issue, Shortage Queue & Return queues',
      'Bulk material onboarding via Excel/CSV with format validation',
      'Automated reorder point alerts and safety stock triggers',
    ],
    roles: ['STOREKEEPER', 'OPERATOR', 'MANAGER'],
    highlight: 'Zero stock double-booking guaranteed by automated DB reservation engine',
  },
  {
    id: 'bom',
    title: 'Bill of Materials (BOM) & Engineering',
    icon: FileSpreadsheet,
    tag: 'Immutable Versioning',
    badgeColor: 'text-blue-700 bg-blue-50 border-blue-200',
    summary:
      'Manage complex multi-level product assemblies with strict version controls, scrap allowances, and dynamic engineering revisions.',
    capabilities: [
      'Multi-level hierarchical BOMs with sub-assemblies',
      'Versioned revision history (v1, v2, v3...) with immutable audit trails',
      'Product templates & variant configurations',
      'Configurable scrap percentage per component line',
      'Standard costing calculation derived automatically from active BOM lines',
      'Seamless synchronization with Sales Orders and Work Orders',
    ],
    roles: ['PLANNER', 'ENGINEER', 'MANAGER'],
    highlight: 'Strict rule: Only one active BOM per variant, zero duplicate components',
  },
  {
    id: 'manufacturing',
    title: 'Work Orders & Shop Floor Execution',
    icon: Factory,
    tag: 'Linear State Engine',
    badgeColor: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    summary:
      'Drive factory throughput with a linear state machine that coordinates job cards, material reservations, and actual machine output.',
    capabilities: [
      'Strict state machine: DRAFT → RELEASED → STARTED → COMPLETED → CLOSED',
      'Instant material reservation upon Work Order release',
      'Atomic stock consumption & scrap accounting upon completion',
      'Real-time shop floor job card tracking and operator logging',
      'Partial issue and return handling without breaking order continuity',
      'Integrated barcode & QR code validation at workstation checkpoints',
    ],
    roles: ['OPERATOR', 'PLANNER', 'WORKER', 'MANAGER'],
    highlight: 'Eliminates skipped production steps and prevents phantom inventory usage',
  },
  {
    id: 'procurement',
    title: 'Smart Procurement & 6-Level Pricing',
    icon: ShoppingBag,
    tag: 'Automated Cost Guardrails',
    badgeColor: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    summary:
      'Optimize supplier purchasing with automated PO creation, strict GRN quantity gates, and an intelligent multi-tiered pricing engine.',
    capabilities: [
      'Purchase Orders (PO) with automated approval workflows',
      'Goods Receipt Notes (GRN) with strict constraint: GRN Qty ≤ PO Qty',
      'Proprietary 6-level pricing hierarchy (Contract, Tier, Volume, Quotation, History, Base)',
      'Price override management with mandatory multi-level approval triggers',
      'Supplier quotation comparison matrix and vendor scorecards',
      'Direct integration with QC for incoming quarantine before stock release',
    ],
    roles: ['STOREKEEPER', 'PURCHASER', 'MANAGER'],
    highlight: '6-tier pricing logic prevents purchasing leakage and cost discrepancies',
  },
  {
    id: 'quality',
    title: 'Quality Control (QC) & NCR System',
    icon: ShieldAlert,
    tag: 'Zero-Defect Gates',
    badgeColor: 'text-rose-700 bg-rose-50 border-rose-200',
    summary:
      'Protect brand reputation with mandatory inspection checkpoints for both incoming raw materials and finished goods before shipping.',
    capabilities: [
      'Incoming material QC inspection prior to warehouse binning',
      'In-process quality checkpoints and finished product verification',
      'Non-Conformance Reports (NCR) with root cause and corrective action (CAPA)',
      'Automated quarantine hold: Quarantined stock is locked from reservations',
      'Inspection checklist templates with parameter tolerance limits',
      'Digitally signed Certificate of Analysis (COA) generation',
    ],
    roles: ['QC_INSPECTOR', 'QC_MANAGER', 'AUDITOR'],
    highlight: 'Failed materials automatically quarantined — never released to production',
  },
  {
    id: 'subcontracting',
    title: 'Subcontracting & Yield Management',
    icon: GitBranch,
    tag: '3-Way Yield Tracking',
    badgeColor: 'text-amber-700 bg-amber-50 border-amber-200',
    summary:
      'Track external job-work vendors with exact accounting for raw material issued, semi-finished goods received, and scrap percentage.',
    capabilities: [
      'Independent tracking: Issued Qty, Consumed Qty, Returned Unused Qty',
      'Automated yield calculation formula: Yield = Finished Output / Issued Qty',
      'Subcontractor inventory tracking and reconciliation statements',
      'Delivery challan generation for outbound job-work dispatches',
      'Service cost calculation linked directly to finished item standard cost',
      'Vendor SLA and turnaround time benchmarking',
    ],
    roles: ['PLANNER', 'STOREKEEPER', 'MANAGER'],
    highlight: 'Full transparency into subcontractor material consumption and loss',
  },
  {
    id: 'finance',
    title: 'Costing, Invoicing & Document Engine',
    icon: Receipt,
    tag: 'WeasyPrint Powered',
    badgeColor: 'text-violet-700 bg-violet-50 border-violet-200',
    summary:
      'Bridge shop floor production with financial ledger accuracy, real-time job costing, tax-compliant invoicing, and automated PDF docs.',
    capabilities: [
      'Automated standard costing vs. actual variance analysis',
      'Customer invoicing linked directly to verified sales dispatch quantities',
      'Accounts Receivable (AR) & Accounts Payable (AP) tracking',
      'Enterprise PDF document generation with WeasyPrint (Tax Invoices, Delivery Challans)',
      'Multi-tenant financial audit logs with correlation IDs for every transaction',
      'Payment tracking, credit limit enforcement, and financial ledger exports',
    ],
    roles: ['FINANCE', 'ACCOUNTANT', 'MANAGER', 'ADMIN'],
    highlight: 'Automated pixel-perfect PDF work orders, delivery challans and tax invoices',
  },
  {
    id: 'mrp',
    title: 'MRP & Real-Time Executive Analytics',
    icon: LineChart,
    tag: 'Demand-Driven Planning',
    badgeColor: 'text-teal-700 bg-teal-50 border-teal-200',
    summary:
      'Empower decision makers with automated material requirements planning, capacity forecasting, and live KPI dashboards.',
    capabilities: [
      'Automated Material Requirements Planning (MRP) from open Sales Orders',
      'Shortage queue forecasting: tells you what to buy and when to produce',
      'Live shop floor production throughput and machine utilization metrics',
      'Order fulfillment tracking: On-Time In-Full (OTIF) analytics',
      '13 role-customized dashboard views (Storekeeper to Managing Director)',
      'Real-time WebSocket alerts for low stock, QC rejections, and delayed WOs',
    ],
    roles: ['PLANNER', 'DIRECTOR', 'MANAGER', 'TENANT_ADMIN'],
    highlight: 'Predicts material stockouts before they stall the assembly line',
  },
];

export default function MedTrackModules() {
  const [selectedModule, setSelectedModule] = useState(erpModules[0].id);
  const active = erpModules.find((m) => m.id === selectedModule) || erpModules[0];

  return (
    <section id="modules" className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50/80 relative overflow-hidden border-y border-slate-200">
      {/* Background radial gradients */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[400px] bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 shadow-sm"
                style={{ color:'#1d4ed8', background:'rgba(219,234,254,0.8)', border:'1px solid #bfdbfe' }}>
            <Layers className="w-3.5 h-3.5" />
            Complete ERP Functional Scope
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Built Specifically for Discrete &amp; Process{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Manufacturers
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-normal">
            MedTrack covers every department on your shop floor and in your front office — with tight multi-tenant isolation and domain-driven design.
          </p>
        </div>

        {/* Interactive Module Navigation & Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Module Selector List (Left Column) */}
          <div className="lg:col-span-5 space-y-2.5">
            {erpModules.map((mod) => {
              const isSelected = mod.id === selectedModule;
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModule(mod.id)}
                  className={`w-full text-left p-4 rounded-2xl transition-all duration-200 border flex items-center justify-between ${
                    isSelected
                      ? 'bg-white border-blue-500 shadow-md shadow-blue-500/10 ring-2 ring-blue-500/20'
                      : 'bg-white/80 hover:bg-white border-slate-200/90 hover:border-slate-300 text-slate-700 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/30'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h4
                        className={`text-sm font-bold truncate ${
                          isSelected ? 'text-blue-950 font-black' : 'text-slate-800'
                        }`}
                      >
                        {mod.title}
                      </h4>
                      <span className="text-xs text-slate-500 font-medium block truncate">
                        {mod.tag}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 flex-shrink-0 transition-transform ${
                      isSelected ? 'text-blue-600 translate-x-1' : 'text-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Module Deep-Dive Details (Right Column) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/60"
              >
                {/* Header of Active Module */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shadow-sm">
                      <active.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span
                        className={`text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border ${active.badgeColor}`}
                      >
                        {active.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 mt-1">
                        {active.title}
                      </h3>
                    </div>
                  </div>

                  {/* Accessible Roles Badges */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] text-slate-500 mr-1 font-bold">Roles:</span>
                    {active.roles.map((r) => (
                      <span
                        key={r}
                        className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {active.summary}
                </p>

                {/* Core Capabilities Checklist */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3.5">
                    Engineered Capabilities Included:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {active.capabilities.map((cap) => (
                      <div
                        key={cap}
                        className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 flex items-start gap-2.5"
                      >
                        <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                          <Check className="w-3 h-3" />
                        </div>
                        <span className="text-xs text-slate-700 font-medium leading-tight">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Architectural Highlight Box */}
                <div className="mt-6 p-4 rounded-xl bg-blue-50/90 border border-blue-200 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <div className="text-xs text-blue-900 font-medium">
                    <strong className="text-blue-950 font-bold">Business Rule Guarantee:</strong> {active.highlight}
                  </div>
                </div>

                {/* Bottom CTA to see plan */}
                <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    Available in <span className="text-slate-900 font-bold">Basic, Advanced &amp; Enterprise</span> plans
                  </span>
                  <a
                    href="#pricing"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <span>Check Plan Inclusions</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
