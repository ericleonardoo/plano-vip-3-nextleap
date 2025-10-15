'use client';

import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const scrollToBenefits = () => {
    const benefitsSection = document.getElementById('benefits');
    if (benefitsSection) {
      benefitsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section id="hero" className="relative h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden bg-background px-4">
      <div className="absolute inset-0 z-0 opacity-30">
        <style jsx>{`
          .gradient-bg {
            width: 100%;
            height: 100%;
            position: absolute;
            overflow: hidden;
            background: linear-gradient(45deg, hsl(var(--primary)), hsl(var(--accent)), hsl(var(--background)));
            background-size: 400% 400%;
            animation: gradient-animation 15s ease infinite;
          }
          @keyframes gradient-animation {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .particle {
            position: absolute;
            border-radius: 50%;
            background: hsl(var(--accent));
            opacity: 0;
            animation: shimmer 7s infinite;
          }
          @keyframes shimmer {
            0% { transform: scale(0.5) translateY(0px); opacity: 0; }
            50% { opacity: 0.8; }
            100% { transform: scale(1.2) translateY(-100px); opacity: 0; }
          }
          .particle:nth-child(1) { animation-delay: 0s; left: 15%; top: 40%; width: 2px; height: 2px; }
          .particle:nth-child(2) { animation-delay: 0.4s; left: 85%; top: 60%; width: 4px; height: 4px; }
          .particle:nth-child(3) { animation-delay: 0.8s; left: 35%; top: 80%; width: 3px; height: 3px; }
          .particle:nth-child(4) { animation-delay: 1.2s; left: 50%; top: 20%; width: 2px; height: 2px; }
          .particle:nth-child(5) { animation-delay: 1.8s; left: 5%; top: 10%; width: 4px; height: 4px; }
        `}</style>
        <div className="gradient-bg"></div>
        {[...Array(5)].map((_, i) => <div key={i} className="particle"></div>)}
      </div>

      <div className="z-10 flex flex-col items-center">
        <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl text-foreground">
          Plano VIP
        </h1>
        <p className="mt-4 font-body text-xl md:text-2xl max-w-2xl text-muted-foreground">
          O auge da performance, elegância e exclusividade.
        </p>
        <Button 
          onClick={scrollToBenefits}
          className="mt-8 px-8 py-6 text-lg font-bold border-2 border-accent/50 bg-accent/10 hover:bg-accent/20 text-accent-foreground animate-continuous-shine"
          variant="outline"
          size="lg"
        >
          Explorar Plano
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
