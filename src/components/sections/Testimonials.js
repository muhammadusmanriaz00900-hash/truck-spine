"use client";

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import Card from '@/components/ui/Card';

const testimonials = [
  {
    name: 'Marcus H.',
    company: 'MH Logistics',
    quote: 'Best dispatchers I have worked with. My revenue per mile is up 18% and I spend zero time on paperwork.',
    image: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'Aisha R.',
    company: 'Rizvi Transport',
    quote: 'They always find strong loads on my preferred lanes. Support is instant and professional.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop'
  },
  {
    name: 'Daniel K.',
    company: 'Kline Freight',
    quote: 'Transparent, reliable, and they negotiate hard. Exactly what an owner-operator needs.',
    image: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  // Continuous autoplay using requestAnimationFrame
  const [paused, setPaused] = useState(false);
  const [offsetPct, setOffsetPct] = useState(0); // 0..(100*total)
  const total = testimonials.length;
  const duplicated = [...testimonials, ...testimonials];
  const SECONDS_PER_SLIDE = 6; // speed: one full card every 6s (slower)
  const SPEED_PCT_PER_SEC = 100 / SECONDS_PER_SLIDE; // percent of track per second

  const mod = (n, m) => ((n % m) + m) % m;
  const to = (idx) => setOffsetPct(mod(idx * 100, 100 * total));
  const next = () => setOffsetPct((v) => mod(v + 100, 100 * total));
  const prev = () => setOffsetPct((v) => mod(v - 100, 100 * total));

  useEffect(() => {
    let rafId;
    let lastTs;
    const step = (ts) => {
      if (lastTs == null) lastTs = ts;
      const dt = (ts - lastTs) / 1000; // seconds
      lastTs = ts;
      if (!paused) {
        setOffsetPct((v) => {
          const cycle = 100 * total;
          let nextVal = v + SPEED_PCT_PER_SEC * dt;
          if (nextVal >= cycle) nextVal -= cycle; // seamless wrap into duplicated content
          return nextVal;
        });
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [paused, total]);

  const current = Math.floor(mod(offsetPct, 100 * total) / 100);
  const slideProgress = mod(offsetPct, 100) / 100; // 0..1

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">What Drivers Say</h2>
          <p className="mt-3 text-foreground">Real feedback from carriers and owner-operators.</p>
        </div>

        <div
          className="relative mt-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Counter + animated progress */}
          <div className="absolute right-3 top-3 z-10 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white">
            <span>{current + 1} / {total}</span>
            <span className="block h-1 w-16 overflow-hidden rounded-full bg-white/20">
              <span
                className="block h-full bg-white/90 transition-[width] duration-100 linear"
                style={{ width: `${slideProgress * 100}%` }}
              />
            </span>
          </div>

          <div className="overflow-hidden">
            <div
              className="flex"
              style={{ transform: `translateX(-${offsetPct}%)`, transition: 'transform 0s linear' }}
            >
              {duplicated.map((t, i) => (
                <div key={`${t.name}-${i}`} className="w-full flex-shrink-0">
                  <div className="px-0">
                    <Card className="rounded-none w-[90%] sm:w-[70%] md:w-[55%] lg:w-[50%] mx-auto min-h-72 p-8">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-12 overflow-hidden rounded-full">
                          <Image src={t.image} alt={t.name} fill className="object-cover" />
                        </div>
                        <div>
                          <div className="font-semibold">{t.name}</div>
                          <div className="text-xs text-foreground">{t.company}</div>
                        </div>
                      </div>
                      <p className="mt-4 text-foreground">“{t.quote}”</p>
                    </Card>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-between p-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-card/80 text-foreground shadow hover:bg-card focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M12.707 15.707a1 1 0 01-1.414 0l-5-5a1 1 0 010-1.414l5-5a1 1 0 111.414 1.414L8.414 10l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full bg-card/80 text-foreground shadow hover:bg-card focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M7.293 4.293a1 1 0 011.414 0l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414-1.414L11.586 10 7.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          <div className="mt-4 flex justify-center gap-2">
            {Array.from({ length: total }).map((_, i) => (
              <button
                key={i}
                onClick={() => to(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  i === current ? 'bg-primary' : 'bg-muted hover:opacity-80'
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

