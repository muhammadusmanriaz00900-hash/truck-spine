import Navbar from '@/components/sections/Navbar';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';

import HowItWorks from '@/components/sections/HowItWorks';
import Stats from '@/components/sections/Stats';
import CallToAction from '@/components/sections/CallToAction';
import Footer from '@/components/sections/Footer';
import Onboarding from '@/components/sections/Onboarding';
import FAQ from '@/components/sections/FAQ';
import dynamic from 'next/dynamic';

// Defer heavier, below-the-fold sections to reduce initial CSS/JS
const Values = dynamic(() => import('@/components/sections/Values'), { ssr: false, loading: () => null });
const Equipment = dynamic(() => import('@/components/sections/Equipment'), { ssr: false, loading: () => null });
const Testimonials = dynamic(() => import('@/components/sections/Testimonials'), { ssr: false, loading: () => null });

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* Alternating backgrounds: background → card → background → card ... */}
      <section className="bg-background"><Values /></section>
      <section className="bg-card"><Services /></section>
      <section className="bg-background"><Equipment /></section>
      <section className="bg-card"><Onboarding /></section>
      <section className="bg-card"><Testimonials /></section>
      <FAQ />
      <CallToAction />
      <Footer />
    </main>
  );
}


