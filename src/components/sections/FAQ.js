"use client";
import Container from '@/components/ui/Container';
import { useState } from 'react';

const faqs = [
  {
    q: 'What does a dispatch company actually do?',
    a: 'We find and negotiate loads, handle paperwork, check-calls, and provide 24/7 support so you can focus on driving.'
  },
  {
    q: 'Can I approve every load?',
    a: 'Yes. You always approve loads before we book. Full transparency on rates and broker details.'
  },
  {
    q: 'What happens if I don’t like a load?',
    a: 'We keep searching until we find a better fit for your preferences and schedule.'
  },
  {
    q: 'Which equipment do you service?',
    a: 'Dry vans, reefers, flatbeds/step-decks/hotshots, box trucks, power only, and specialized hauls.'
  },
  {
    q: 'How soon can I start?',
    a: 'As soon as your documents are verified. Most carriers start receiving loads within 24–48 hours.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);
  return (
    <section id="faq" className="bg-background py-16 sm:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground">Need help?</p>
              <h2 className="mt-3 text-3xl font-bold leading-tight text-foreground sm:text-4xl">
                Frequently
                <br />
                Asked Questions
              </h2>
              <p className="mt-4 max-w-md text-foreground">
                Find answers to common questions about our services, dispatch, and
                working with our team.
              </p>
            </div>

            <div className="mt-10 hidden max-w-xl lg:block">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border flex items-center justify-center">
                <img
                  src="/faq.jpg"
                  alt="Truck illustration"
                  className="object-contain p-6 w-full h-full"
                  loading="eager"
                  style={{ maxWidth: '100%', maxHeight: '100%' }}
                />
              </div>
              {/* If the image is still not showing, please check the public/faq.png path or replace with a valid URL. */}
            </div>
          </div>

          {/* Right accordion list */}
          <div className="flex flex-col gap-4">
            {faqs.map((item, i) => (
              <details
                key={item.q}
                open={openIndex === i}
                className="group rounded-2xl bg-card p-5 shadow-sm ring-1 ring-border open:ring-border"
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenIndex(openIndex === i ? null : i);
                  }}
                  className="flex cursor-pointer list-none items-center justify-between gap-4 text-left"
                >
                  <h3 className="text-base font-medium text-foreground">{item.q}</h3>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pt-3 text-sm leading-6 text-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}



