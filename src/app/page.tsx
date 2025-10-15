'use client';

import { useState, useEffect } from 'react';
import Preloader from '@/components/ui/preloader';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero';
import BenefitsSection from '@/components/sections/benefits';
import GallerySection from '@/components/sections/gallery';
import TestimonialsSection from '@/components/sections/testimonials';
import ContactSection from '@/components/sections/contact';
import TrustSection from '@/components/sections/trust';
import ScrollProgressBar from '@/components/ui/scroll-progress-bar';
import BackToTopButton from '@/components/ui/back-to-top-button';

function ImpactPhrase() {
  return (
    <div className="py-20 text-center bg-background">
      <h2 className="font-headline text-3xl md:text-4xl text-accent/80">
        “Mais que um site — uma experiência digital de luxo.”
      </h2>
    </div>
  )
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      window.scrollTo(0, 0);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Preloader onLoaded={() => setIsLoading(false)} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <ScrollProgressBar />
      <main className="flex-1 w-full">
        <HeroSection />
        <BenefitsSection />
        <ImpactPhrase />
        <GallerySection />
        <TestimonialsSection />
        <TrustSection />
        <ContactSection />
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  );
}
