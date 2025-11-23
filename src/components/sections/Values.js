"use client";
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import { Eye, ShieldCheck, Users, Gauge, LifeBuoy, Lightbulb } from 'lucide-react';

const values = [
  {
    title: 'Transparency',
    description: 'See the rate, broker info, and load details—no surprises.',
    icon: Eye
  },
  {
    title: 'Reliability',
    description: 'Consistent loads and support you can count on.',
    icon: ShieldCheck
  },
  {
    title: 'Driver‑first',
    description: 'Partnership mindset—your success is our success.',
    icon: Users
  },
  {
    title: 'Efficiency',
    description: 'Less waiting, more driving, more earning.',
    icon: Gauge
  },
  {
    title: 'Support',
    description: 'Responsive help when and where you need it.',
    icon: LifeBuoy
  },
  {
    title: 'Innovation',
    description: 'Smarter tools to keep you moving forward.',
    icon: Lightbulb
  }
];

export default function Values() {
  return (
    <section id="values" className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Our Values</h2>
          <p className="mt-3 text-foreground">Clear pricing, dependable support, and a driver‑first mindset. These principles guide every load we book and every partner we serve.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <Card
                key={v.title}
                title={v.title}
                description={v.description}
                icon={Icon}
                className="h-full"
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}



