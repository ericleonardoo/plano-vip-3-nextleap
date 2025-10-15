'use client';

import { Gem } from 'lucide-react';
import { useEffect } from 'react';

const Preloader = ({ onLoaded }: { onLoaded: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onLoaded, 2500);
    return () => clearTimeout(timer);
  }, [onLoaded]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background overflow-hidden">
      <style jsx>{`
        .particle {
          position: absolute;
          border-radius: 50%;
          background: hsl(var(--accent));
          opacity: 0;
          animation: shimmer 5s infinite;
        }
        @keyframes shimmer {
          0% {
            transform: scale(0.5) translate(0, 0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: scale(1.2) translate(10vw, -10vh);
            opacity: 0;
          }
        }
        .particle:nth-child(1) { animation-delay: 0s; left: 10%; top: 20%; width: 3px; height: 3px; }
        .particle:nth-child(2) { animation-delay: 0.2s; left: 80%; top: 30%; width: 5px; height: 5px; }
        .particle:nth-child(3) { animation-delay: 0.5s; left: 30%; top: 70%; width: 2px; height: 2px; }
        .particle:nth-child(4) { animation-delay: 1s; left: 90%; top: 90%; width: 4px; height: 4px; }
        .particle:nth-child(5) { animation-delay: 1.5s; left: 5%; top: 50%; width: 3px; height: 3px; }
        .particle:nth-child(6) { animation-delay: 2s; left: 50%; top: 10%; width: 2px; height: 2px; }
        .particle:nth-child(7) { animation-delay: 2.5s; left: 70%; top: 60%; width: 5px; height: 5px; }
        .particle:nth-child(8) { animation-delay: 3s; left: 25%; top: 85%; width: 3px; height: 3px; }
        .particle:nth-child(9) { animation-delay: 3.5s; left: 95%; top: 5%; width: 2px; height: 2px; }
        .particle:nth-child(10) { animation-delay: 4s; left: 40%; top: 40%; width: 4px; height: 4px; }
      `}</style>
      {[...Array(10)].map((_, i) => (
        <div key={i} className="particle"></div>
      ))}
      <div className="relative animate-pulse">
        <Gem className="text-accent h-24 w-24 animate-spin [animation-duration:3s]" />
      </div>
    </div>
  );
};

export default Preloader;
