'use client';

import { Button } from '@/components/ui/button';
import { Phone, Mail } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-20 sm:py-32 bg-background overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 blur-3xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/20 rounded-full"></div>
        </div>
      <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-headline text-4xl md:text-5xl font-bold text-foreground">
          Entre em contato com o atendimento VIP
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Estamos prontos para transformar sua visão em realidade.
        </p>
        <div className="mt-12 space-y-6">
            <Button
              asChild
              size="lg"
              className="px-8 py-6 text-lg font-bold border-2 border-accent/50 bg-accent/10 hover:bg-accent/20 text-accent-foreground animate-continuous-shine w-full sm:w-auto"
              variant="outline"
            >
              <a href="mailto:contato@vipdigitallegacy.com">
                <Mail className="mr-2 h-5 w-5" />
                contato@vipdigitallegacy.com
              </a>
            </Button>
        </div>
      </div>
      <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="fixed bottom-20 right-5 z-50 rounded-full h-16 w-16 bg-green-500 text-white flex items-center justify-center animate-pulse-glow shadow-lg">
        <Phone className="h-8 w-8" />
        <span className="sr-only">Contact on WhatsApp</span>
      </a>
    </section>
  );
};

export default ContactSection;
