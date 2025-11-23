import Image from 'next/image';
import Container from '@/components/ui/Container';
import { CheckCircle2 } from 'lucide-react';

const featureList = [
  'Real-time GPS tracking',
  'Dedicated dispatcher',
  'Best load rates',
  'No setup fees',
  'Quick payments',
  'Industry experience'
];

export default function Features() {
  return (
    <section id="features" className="bg-background py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">Why Choose Us</h2>
            <p className="mt-3 text-foreground">Our technology and experienced team secure the best loads, streamline paperwork, and keep your trucks moving profitably.</p>
            <ul className="mt-6 grid gap-3">
              {featureList.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-accent" />
                  <span className="text-foreground">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="relative mx-auto h-72 w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-lg sm:h-96">
              <Image
                src="https://images.unsplash.com/photo-1507413245164-6160d8298b31?q=80&w=1600&auto=format&fit=crop"
                alt="Dispatch dashboard"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}


