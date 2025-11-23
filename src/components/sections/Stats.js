"use client";

import Container from '@/components/ui/Container';
import { useEffect, useRef, useState } from 'react';

function parseValueText(text) {
  const match = text.match(/\d+(?:\.\d+)?/);
  if (!match) {
    return { prefix: text, number: 0, decimals: 0, suffix: '' };
  }
  const numberStr = match[0];
  const prefix = text.slice(0, match.index);
  const suffix = text.slice(match.index + numberStr.length);
  const decimals = numberStr.includes('.') ? numberStr.split('.')[1].length : 0;
  const number = parseFloat(numberStr.replace(/,/g, ''));
  return { prefix, number, decimals, suffix };
}

function formatNumber(value, decimals) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function AnimatedStatValue({ text, duration = 1400 }) {
  const { prefix, number: targetNumber, decimals, suffix } = parseValueText(text);
  const [display, setDisplay] = useState(() => `${prefix}${formatNumber(0, decimals)}${suffix}`);
  const ref = useRef(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!ref.current || hasAnimatedRef.current) return;

    const node = ref.current;
    let frameId;
    let startTime;

    const onFrame = (now) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);
      const current = targetNumber * eased;
      const rounded = decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.round(current);
      setDisplay(`${prefix}${formatNumber(rounded, decimals)}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(onFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            frameId = requestAnimationFrame(onFrame);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [targetNumber, decimals, prefix, suffix, duration]);

  return (
    <div ref={ref} className="text-3xl font-extrabold">{display}</div>
  );
}

const stats = [
  { value: '5,000+', label: 'Loads Booked' },
  { value: '$2.45+', label: 'Avg Rate Per Mile' },
  { value: '500+', label: 'Trucks Served' },
  { value: '24/7', label: 'Support' }
];

export default function Stats() {
  return (
    <section className="text-foreground py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-2 gap-6 text-center sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-lg bg-card/60 p-6 ring-1 ring-border">
              <AnimatedStatValue text={s.value} />
              <div className="mt-1 text-sm text-foreground/80">{s.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}


