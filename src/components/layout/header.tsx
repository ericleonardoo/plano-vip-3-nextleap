'use client';
import React from 'react';
import { Gem } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between p-4 bg-background/50 backdrop-blur-sm">
      <div className="flex items-center gap-2">
        <Gem className="text-accent h-6 w-6" />
        <h1 className="font-headline text-xl font-bold text-foreground">
          VIP Digital Legacy
        </h1>
      </div>
    </header>
  );
};

export default Header;
