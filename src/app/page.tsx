import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Technologies from '@/components/Technologies';
import Industries from '@/components/Industries';
import CaseStudies from '@/components/CaseStudies';
import WhyBeryNx from '@/components/WhyBeryNx';
import EngagementModels from '@/components/EngagementModels';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen" style={{ background: 'var(--surface-base)' }}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Technologies />
      <Industries />
      <CaseStudies />
      <WhyBeryNx />
      <EngagementModels />
      <Contact />
      <Footer />
    </main>
  );
}
