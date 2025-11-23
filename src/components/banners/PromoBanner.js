"use client";
import { useState } from 'react';
import { X } from 'lucide-react';

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="w-full bg-accent/90 text-foreground">
      <div className="container-max py-2 text-sm flex items-center justify-between">
        <p className="font-medium">Special Offer: First Month Free! Sign up today and keep more of your earnings.</p>
        <button aria-label="Dismiss" className="p-1 rounded hover:bg-amber-400/60" onClick={() => setVisible(false)}>
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}


