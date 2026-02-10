"use client";

import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';
import { Headphones, FileText, Route, Search } from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Our Services</h2>
          <p className="mt-3 text-foreground">Clear offerings tailored to how you want to run.</p>
        </div>

        {/* Adjust to 3 cards per row on desktop */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <Card imageSrc="/dryvan.webp" imageAlt="Full Dispatch Service" title="Full Dispatch Service" icon={Search} spotlight spotlightColor="rgba(59, 130, 246, 0.15)" className="h-full">
            <ul className="mt-2 list-disc list-inside space-y-2 text-sm text-foreground">
              <li>Dedicated Dispatcher</li>
              <li>Load Booking & Rate Negotiation</li>
              <li>Carrier Packets & Paperwork Handling</li>
              <li>Detention & Lumper Follow-Up</li>
              <li>Route Planning & Check-Calls</li>
            </ul>
          </Card>

          <Card imageSrc="/reefers.png" imageAlt="Back‑Office & Compliance Support" title="Back‑Office & Compliance Support" icon={FileText} spotlight spotlightColor="rgba(59, 130, 246, 0.15)" className="h-full">
            <ul className="mt-2 list-disc list-inside space-y-2 text-sm text-foreground">
              <li>Invoices, factoring coordination, COIs, MC authority help</li>
              <li>Especially good for new authorities</li>
            </ul>
          </Card>

          <Card imageSrc="/hotshots.jpeg" imageAlt="24/7 Emergency Support" title="24/7 Emergency Support" icon={Headphones} spotlight spotlightColor="rgba(59, 130, 246, 0.15)" className="h-full">
            <ul className="mt-2 list-disc list-inside space-y-2 text-sm text-foreground">
              <li>After‑hours dispatching</li>
              <li>Real‑time updates</li>
              <li>Load issues handled while you keep driving</li>
            </ul>
          </Card>
        </div>
      </Container>
    </section>
  );
}


