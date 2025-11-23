"use client";
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function FloatingServicesButton() {
  const buttonRef = useRef(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (button) {
      // Initial animation
      button.style.animation = 'float 3s ease-in-out infinite, slide-in-right 0.6s ease-out, pulse-glow 2s ease-in-out infinite';
    }
  }, []);

  const handleMouseEnter = () => {
    if (buttonRef.current) {
      buttonRef.current.style.animation = 'float 1.5s ease-in-out infinite, pulse-glow 1s ease-in-out infinite';
    }
  };

  const handleMouseLeave = () => {
    if (buttonRef.current) {
      buttonRef.current.style.animation = 'float 3s ease-in-out infinite, pulse-glow 2s ease-in-out infinite';
    }
  };

  return (
    <div
      ref={buttonRef}
      className="fixed bottom-6 right-6 z-50"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link 
        href="/carrier-agreement"
        className="bg-primary text-primary-foreground px-6 py-4 rounded-full shadow-2xl hover:bg-secondary transition-all duration-300 flex items-center gap-3 font-semibold hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-ring focus:ring-offset-2 group"
        aria-label="Go to Services - Carrier Agreement"
      >
        <span className="relative">
         Get Started
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
        </span>
        <svg 
          className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}

