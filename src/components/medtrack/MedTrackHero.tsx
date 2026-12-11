'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, Layers, Factory, CheckCircle2, TrendingUp,
  Activity, ArrowUpRight, Database
} from 'lucide-react';

const stats = [
  { value: '100%',   label: 'Traceability (RM to FG)',   detail: 'Batch & Lot Tracked'           },
  { value: '0%',     label: 'Material Double-Booking',    detail: 'Strict Lock on WO Release'     },
  { value: '13',     label: 'Granular User Roles',        detail: 'Storekeeper to MD'             },
  { value: '6-Tier', label: 'Dynamic Pricing Engine',     detail: 'Automated Cost Approvals'      },
];

export default function MedTrackHero() {
  const [activeTab, setActiveTab] = useState<'flow' | 'orders' | 'inventory'>('flow');

  return (
    <section
      id="overview"
      className="relative min-h-screen pt-28 pb-20 overflow-hidden flex flex-col justify-center bg-white"
    >
      {/* Background mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] rounded-full blur-[100px]"
             style={{ background: 'radial-gradient(ellipse, rgba(219,234,254,0.7) 0%, transparent 70%)' }} />
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full blur-[120px]"
             style={{ background: 'rgba(224,242,254,0.5)' }} />
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full blur-[120px]"
             style={{ background: 'rgba(219,234,254,0.4)' }} />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(15,23,42,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(15,23,42,0.035) 1px,transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Product badge */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold"
            style={{ background: '#eff6ff', border: '1px solid #bfdbfe', color: '#1d4ed8' }}
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600" />
            </span>
            Enterprise Multi-Tenant Manufacturing ERP
          </motion.div>
        </div>

        {/* Headline */}
        <div className="text-center max-w-4xl mx-auto mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight leading-[1.08]"
          >
            Master Your Manufacturing From{' '}
            <span style={{
              background: 'linear-gradient(135deg, #2563eb, #0891b2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Raw Materials
            </span>{' '}
            to Finished Goods.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto"
          >
            Say goodbye to spreadsheet blind spots, stockout delays, and BOM chaos.{' '}
            <strong className="text-slate-900 font-bold">MedTrack ERP</strong> unifies real-time shop floor
            visibility, automated material reservations, multi-level BOM versioning, and strict QC clearance
            in one high-performance SaaS suite.
          </motion.p>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#cta"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold text-white rounded-xl transition-all duration-200 hover:-translate-y-0.5"
            style={{
              background: 'linear-gradient(135deg, #2563eb, #0891b2)',
              boxShadow: '0 8px 24px rgba(37,99,235,0.3)',
            }}
          >
            Start Free 14-Day Pilot
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#modules"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold rounded-xl transition-all duration-200"
            style={{ color: '#374151', background: '#fff', border: '1px solid #d1d5db' }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = '#93c5fd')}
            onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = '#d1d5db')}
          >
            <Layers className="w-5 h-5 text-blue-600" />
            Explore All 8 Core Modules
          </a>
        </motion.div>

        {/* Mockup window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden"
          style={{ border: '1px solid #e2e8f0', boxShadow: '0 24px 64px rgba(15,23,42,0.12)' }}
        >
          {/* Window bar */}
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center gap-1 p-1 rounded-xl" style={{ background: 'rgba(15,23,42,0.07)' }}>
              {(['flow','orders','inventory'] as const).map((tab) => {
                const labels = { flow: 'Production Lifecycle', orders: 'Work Orders (WO)', inventory: 'Stock Reserves' };
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className="px-3 py-1 text-xs font-bold rounded-lg transition-all"
                    style={
                      activeTab === tab
                        ? { background: '#fff', color: '#1d4ed8', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }
                        : { color: '#475569' }
                    }
                  >
                    {labels[tab]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mockup body */}
          <div className="p-6 lg:p-8 bg-gradient-to-b from-white to-slate-50/50">
            {activeTab === 'flow' && (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                      <Factory className="w-5 h-5 text-blue-600" />
                      End-to-End Manufacturing State Engine
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Strict linear transitions and automated stock reservations in MedTrack ERP
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full"
                        style={{ background: '#f0fdf4', color: '#15803d', border: '1px solid #bbf7d0' }}>
                    <Activity className="w-3.5 h-3.5 animate-pulse text-emerald-600" />
                    Multi-Tenant Active
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                  {[
                    { step:'01. Raw Material',  title:'PO & GRN Receipt',       status:'Inspection Passed',   border:'#86efac', bg:'#f0fdf4', text:'#166534', badge:'Batch: RM-2026-89A',         action:'QC Clearance OK'          },
                    { step:'02. Engineering',   title:'Active BOM v2.4',        status:'Components Locked',   border:'#93c5fd', bg:'#eff6ff', text:'#1e40af', badge:'14 Components · 2% Scrap',   action:'Revision Synced'          },
                    { step:'03. Work Order',    title:'Release & Reserve',      status:'Stock Locked',        border:'#67e8f9', bg:'#ecfeff', text:'#0e7490', badge:'WO #9824 RELEASED',           action:'Atomic Stock Lock'        },
                    { step:'04. Shop Floor',    title:'WIP Production',         status:'Operator In-Progress',border:'#a5b4fc', bg:'#eef2ff', text:'#3730a3', badge:'Machine Bay #04',             action:'Barcode Scan Validated'   },
                    { step:'05. Finished Good', title:'FG & Invoicing',         status:'Dispatched',          border:'#c4b5fd', bg:'#f5f3ff', text:'#5b21b6', badge:'Delivered · Invoice Sent',   action:'WeasyPrint PDF Ready'     },
                  ].map((item) => (
                    <div key={item.step} className="p-4 rounded-xl bg-white hover:shadow-md transition-all"
                         style={{ border: `1px solid ${item.border}` }}>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold block mb-1">{item.step}</span>
                      <h4 className="text-sm font-black text-slate-900 mb-1">{item.title}</h4>
                      <span className="text-xs font-semibold text-slate-600 block mb-2">{item.status}</span>
                      <div className="pt-2 border-t border-slate-100 text-[11px] flex flex-col gap-1">
                        <span className="text-slate-500 font-mono font-medium">{item.badge}</span>
                        <span className="font-bold flex items-center gap-1" style={{ color: '#2563eb' }}>
                          <CheckCircle2 className="w-3 h-3" />{item.action}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-slate-900">Live Work Order Dispatch Matrix</h4>
                  <span className="text-xs text-slate-500 font-semibold">Strict Linear Progression</span>
                </div>
                <div className="space-y-2.5">
                  {[
                    { id:'WO-2026-1042', product:'Precision Sensor Housing (Rev 3)',    qty:'2,500 units', state:'RELEASED',  stateBg:'#eff6ff', stateColor:'#1d4ed8', stateBorder:'#bfdbfe', note:'Raw material stock 100% reserved' },
                    { id:'WO-2026-1041', product:'Rotameter Aluminum Flange Body',      qty:'1,200 units', state:'STARTED',   stateBg:'#fffbeb', stateColor:'#92400e', stateBorder:'#fde68a', note:'Operator Bay 2 · Yield 98.4%'    },
                    { id:'WO-2026-1040', product:'Stainless Steel Valve Spindle v1.8', qty:'5,000 units', state:'COMPLETED', stateBg:'#f0fdf4', stateColor:'#166534', stateBorder:'#bbf7d0', note:'Materials consumed, FG in QC bay' },
                  ].map((row) => (
                    <div key={row.id} className="p-3.5 rounded-xl bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                         style={{ border:'1px solid #e2e8f0', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center font-mono text-xs font-black"
                             style={{ background:'#eff6ff', border:'1px solid #bfdbfe', color:'#2563eb' }}>WO</div>
                        <div>
                          <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <span>{row.id}</span>
                            <span className="text-slate-500 font-normal">· {row.product}</span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5">{row.note}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-slate-700">{row.qty}</span>
                        <span className="px-2.5 py-1 text-xs font-bold rounded-lg border"
                              style={{ background: row.stateBg, color: row.stateColor, borderColor: row.stateBorder }}>
                          {row.state}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'inventory' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-slate-900">Multi-Warehouse Allocation Formula</h4>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg"
                        style={{ color:'#1d4ed8', background:'#eff6ff', border:'1px solid #bfdbfe' }}>
                    Available = Total - Reserved - Quarantined
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { label:'Raw Steel Coil Grade 316',         total:'45,000 kg',   reserved:'12,500 kg', avail:'32,500 kg', status:'Healthy'          },
                    { label:'Optical Meter Glass Tube 150mm',   total:'8,200 pcs',   reserved:'8,000 pcs', avail:'200 pcs',   status:'Reorder Triggered'},
                    { label:'PTFE O-Ring Seal Pack',            total:'14,000 sets', reserved:'3,200 sets',avail:'10,800 sets',status:'Healthy'          },
                  ].map((stock) => (
                    <div key={stock.label} className="p-4 rounded-xl bg-white"
                         style={{ border:'1px solid #e2e8f0', boxShadow:'0 1px 4px rgba(0,0,0,0.04)' }}>
                      <span className="text-xs font-bold text-slate-800 block mb-2 truncate">{stock.label}</span>
                      <div className="flex justify-between text-xs py-1 border-b border-slate-100 text-slate-500">
                        <span>Total on Hand:</span>
                        <span className="text-slate-900 font-mono font-bold">{stock.total}</span>
                      </div>
                      <div className="flex justify-between text-xs py-1 border-b border-slate-100 text-slate-500">
                        <span>Reserved for WOs:</span>
                        <span className="font-mono font-bold" style={{ color:'#d97706' }}>{stock.reserved}</span>
                      </div>
                      <div className="flex justify-between text-xs pt-1.5 font-bold text-slate-700">
                        <span>Available:</span>
                        <span className="font-mono font-black" style={{ color:'#2563eb' }}>{stock.avail}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1.5 text-slate-700 font-semibold">
                  <Database className="w-4 h-4 text-blue-600" />PostgreSQL
                </span>
              </div>
              <a href="#modules" className="font-bold inline-flex items-center gap-1 hover:underline" style={{ color:'#2563eb' }}>
                Inspect All Technical Modules <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16 max-w-5xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-2xl text-center transition-all hover:-translate-y-0.5"
              style={{
                background: '#fff',
                border: '1px solid #e2e8f0',
                boxShadow: '0 2px 12px rgba(15,23,42,0.06)',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = '#93c5fd')}
              onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.borderColor = '#e2e8f0')}
            >
              <div
                className="text-3xl lg:text-4xl font-black mb-1"
                style={{
                  background: 'linear-gradient(135deg, #2563eb, #0891b2)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {stat.value}
              </div>
              <div className="text-xs font-bold text-slate-800 mb-0.5">{stat.label}</div>
              <div className="text-[11px] text-slate-500 font-medium">{stat.detail}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
