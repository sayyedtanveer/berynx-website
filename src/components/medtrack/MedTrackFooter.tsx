'use client';
import { Layers, ArrowLeft, ArrowUpRight, ShieldCheck, Mail, Globe, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function MedTrackFooter() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">

          {/* Column 1: Brand & Parent firm */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Layers className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-slate-900 tracking-tight">
                Med<span className="text-blue-600">Track</span> <span className="text-xs text-blue-600 font-mono font-bold bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">ERP</span>
              </span>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm font-normal">
              MedTrack is an enterprise-grade, multi-tenant Manufacturing ERP platform engineered by <strong className="text-slate-800">BeryNx Technologies</strong> to bridge raw material inventory with shop floor execution and financial ledgers.
            </p>

            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-xs transition-all font-bold"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-blue-600" />
                <span>Return to BeryNx Technologies Home</span>
              </Link>
            </div>
          </div>

          {/* Column 2: ERP Modules */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-4">
              Core Modules
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Raw Material Inventory', href: '#modules' },
                { label: 'Multi-Level BOM Engine', href: '#modules' },
                { label: 'Work Orders (WIP)', href: '#modules' },
                { label: '6-Tier Procurement Engine', href: '#modules' },
                { label: 'Quality Control (QC & NCR)', href: '#modules' },
                { label: 'Subcontracting & Yield', href: '#modules' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Plans & Pricing */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-4">
              Pricing &amp; Scale
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'Starter Free Plan (₹0)', href: '#pricing' },
                { label: 'Basic Manufacturing (₹4,999)', href: '#pricing' },
                { label: 'Advanced Factory (₹12,999)', href: '#pricing' },
                { label: 'Enterprise Multi-Plant', href: '#pricing' },
                { label: 'Feature Matrix', href: '#pricing' },
                { label: 'Plant Deployment Case Study', href: '#testimonials' },
                { label: 'Schedule Plant Demo', href: '#cta' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: BeryNx Solutions */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-4">
              BeryNx Ecosystem
            </h4>
            <ul className="space-y-2">
              {[
                { label: 'BeryNx Consulting Home', href: '/' },
                { label: 'Enterprise AI & Copilots', href: '/#services' },
                { label: 'Intelligent Automation', href: '/#services' },
                { label: 'Cloud Architecture & DevOps', href: '/#services' },
                { label: 'Manufacturing Digital Twin', href: '/#industries' },
                { label: 'Talk to Enterprise Solutions', href: '/#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-slate-600 hover:text-blue-600 transition-colors font-medium">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <p>© {new Date().getFullYear()} BeryNx Technologies Pvt. Ltd. All rights reserved. MedTrack is a registered SaaS product of BeryNx.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-600 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              Multi-Tenant ISO 27001 Data Security
            </span>
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
