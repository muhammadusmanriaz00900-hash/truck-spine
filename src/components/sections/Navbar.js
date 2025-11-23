"use client";
import { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { Menu, X, Truck } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home', isRoute: true },
    { href: '/#services', label: 'Services', isRoute: true },

    { href: '/carrier-agreement', label: 'Carrier Agreement', isRoute: true },
    { href: '/privacy-policy', label: 'Privacy Policy', isRoute: true },
    { href: '/#contact', label: 'Contact', isRoute: true }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-4 font-extrabold text-foreground text-2xl md:text-3xl">
            <img
              src="/Truck spine logo.png"
              alt=""
              className="h-11 w-auto object-contain transform scale-125 origin-left"
              style={{ display: 'block' }}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <Link key={item.href} href={item.href} className="text-sm font-medium text-foreground hover:text-foreground">
                {item.label}
              </Link>
            ))}
          
          </nav>

          <button className="md:hidden p-2 rounded hover:bg-muted" onClick={() => setOpen(!open)} aria-label="Toggle Menu">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <Container>
            <div className="flex flex-col py-4 gap-3">
              {navItems.map(item => (
                <Link key={item.href} href={item.href} className="py-2 text-sm font-medium text-foreground hover:text-foreground" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}


