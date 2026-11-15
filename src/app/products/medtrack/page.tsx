import type { Metadata } from 'next';
import MedTrackNavbar from '@/components/medtrack/MedTrackNavbar';
import MedTrackHero from '@/components/medtrack/MedTrackHero';
import MedTrackModules from '@/components/medtrack/MedTrackModules';
import MedTrackFeatures from '@/components/medtrack/MedTrackFeatures';
import MedTrackPricing from '@/components/medtrack/MedTrackPricing';
import MedTrackTestimonials from '@/components/medtrack/MedTrackTestimonials';
import MedTrackCTA from '@/components/medtrack/MedTrackCTA';
import MedTrackFooter from '@/components/medtrack/MedTrackFooter';

export const metadata: Metadata = {
  title: 'MedTrack ERP — Manufacturing & Supply Chain SaaS | BeryNx Technologies',
  description:
    'MedTrack is an enterprise-grade Manufacturing ERP for discrete and process manufacturing. Master Raw Materials, Versioned BOMs, Linear Work Orders, 6-Tier PO Pricing, Subcontracting Yield, and QC Gates.',
  keywords: [
    'Manufacturing ERP',
    'Discrete Manufacturing SaaS',
    'Bill of Materials Software',
    'Work Order Tracking',
    'Shop Floor Execution',
    'Raw Material Inventory Management',
    'Subcontracting Yield Management',
    'Quality Control NCR Software',
    'MedTrack',
    'BeryNx Technologies',
  ],
  openGraph: {
    title: 'MedTrack ERP — Manufacturing & Supply Chain SaaS | BeryNx Technologies',
    description:
      'Manage raw materials, semi-finished goods, and finished goods with automated material reservation, versioned BOMs, and shop floor tracking.',
    type: 'website',
    url: 'https://www.berynx.com/products/medtrack',
    siteName: 'BeryNx Technologies',
  },
};

export default function MedTrackProductPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900 selection:bg-blue-600 selection:text-white antialiased">
      <MedTrackNavbar />
      <MedTrackHero />
      <MedTrackModules />
      <MedTrackFeatures />
      <MedTrackPricing />
      <MedTrackTestimonials />
      <MedTrackCTA />
      <MedTrackFooter />
    </main>
  );
}
