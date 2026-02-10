"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';

function Dropdown({ label, value, onSelect, options }) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="w-full flex items-center justify-between rounded-md border border-border bg-card px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted focus:outline-none focus:ring-2 focus:ring-ring"
        onClick={() => setIsOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span>{value || label}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="8" viewBox="0 0 14 8" fill="none">
          <path d="M13.0019 1.67742L7.84528 6.93515C7.48929 7.29691 7.00747 7.5 6.5052 7.5C6.00293 7.5 5.52111 7.29691 5.16512 6.93515L0.00195312 1.67133L1.15083 0.5L6.31345 5.76381C6.36424 5.81565 6.43311 5.84477 6.50493 5.84477C6.57674 5.84477 6.64562 5.81565 6.69641 5.76381L11.8531 0.506636L13.0019 1.67742Z" fill="currentColor" />
        </svg>
      </button>
      {isOpen && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-md border border-border bg-card shadow-card">
          {options.map((opt) => (
            <li
              key={opt}
              className="cursor-pointer px-4 py-2 text-sm text-foreground hover:bg-muted"
              onClick={() => {
                onSelect(opt);
                setIsOpen(false);
              }}
            >
              {opt}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Hero() {
  const [equipment, setEquipment] = useState('');
  const [fleetSize, setFleetSize] = useState('');
  const [businessAge, setBusinessAge] = useState('');

  const completionPercent = useMemo(() => {
    const fields = [equipment, fleetSize, businessAge];
    const filled = fields.filter(Boolean).length;
    return Math.round((filled / 3) * 100);
  }, [equipment, fleetSize, businessAge]);

  const isReady = completionPercent === 100;

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/flatbed-truck.jpg"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <Container>
        <div className="relative z-10 grid items-center gap-10 py-16 md:grid-cols-2 lg:py-24">
          <div className="text-foreground drop-shadow-sm">
            <p className="text-xl sm:text-2xl font-semibold mb-4">More Miles. Better Rates. Less Stress.</p>
            <h1 className="text-4xl font-extrabold sm:text-5xl">Affordable dispatch services, with high-paying loads</h1>
            <p className="mt-4 max-w-xl text-base sm:text-lg text-foreground">
              We are looking for long term partners because we know that your success is our success. Maximize your earning potential with our{' '}
              <Link
                href="/services/"
                className="text-white font-bold underline underline-offset-4 decoration-white hover:text-primary"
              >
                services
              </Link>.
            </p>
            <div className="mt-6">
              <Button as="a" href="tel:+19543864005" size="lg" className="text-base font-semibold">
                Schedule a Call
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}


