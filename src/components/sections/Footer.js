import Link from 'next/link';
import Container from '@/components/ui/Container';
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container>
        <div className="grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/Truck spine logo.png"
                alt=""
                className="h-11 w-auto object-contain transform scale-125 origin-left"
                style={{ display: 'block' }}
              />
            </Link>
            <p className="mt-3 text-sm text-foreground">Professional truck dispatching for carriers and owner‑operators across the U.S.</p>
          </div>

          <div>
            <div className="font-semibold">Quick Links</div>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              <li><Link href="/" className="text-foreground hover:text-primary">Home</Link></li>
              <li><Link href="/#services" className="text-foreground hover:text-primary">Services</Link></li>
              <li><Link href="/carrier-agreement" className="text-foreground hover:text-primary">Carrier Agreement</Link></li>
              <li><Link href="/privacy-policy" className="text-foreground hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="/#contact" className="text-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-semibold">Contact</div>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+19543864005" className="text-white hover:text-primary">(954) 386-4005</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@truckspine.com" className="text-white hover:text-primary">info@truckspine.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span className="text-white">7901 4th St N # 30033,<br /> St. Petersburg, FL 33702</span>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-semibold">Follow</div>
            <div className="mt-3 flex gap-3 text-foreground">
              <a href="#" aria-label="Facebook" className="rounded border border-border p-2 text-foreground hover:text-primary hover:border-primary/50"><Facebook className="h-4 w-4" /></a>
              <a href="#" aria-label="Instagram" className="rounded border border-border p-2 text-foreground hover:text-primary hover:border-primary/50"><Instagram className="h-4 w-4" /></a>
              <a href="#" aria-label="LinkedIn" className="rounded border border-border p-2 text-foreground hover:text-primary hover:border-primary/50"><Linkedin className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-border py-6 text-sm text-foreground sm:flex-row">
          <p>© 2025 Truck Spine LLC. All Rights Reserved</p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="text-foreground hover:text-primary">Privacy</Link>
            <Link href="/terms" className="text-foreground hover:text-primary">Terms</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}


