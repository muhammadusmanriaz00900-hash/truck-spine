"use client";

import { useState } from 'react';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import { ChevronDown } from 'lucide-react';

const items = [
  {
    id: 'dry-vans',
    label: 'Dry Van',
    iconSrc: '/dry van black.png',
    summary: 'Reliable dry freight across major lanes with steady demand, simple loading, and strong week-to-week consistency.',
    points: ['53\' trailers available', 'High-cube options', 'Nationwide OTR + regional'],
    image: {
      src: '/dryvan.webp',
      alt: 'Dry van semi-truck on highway'
    }
  },
  {
    id: 'reefers',
    label: 'Reefer',
    iconSrc: '/reefers black.png',
    summary: 'Temperature-controlled loads, smoother appointment coordination, and higher seasonal earning potential.',
    points: ['Continuous temp monitoring', 'Multi-stop friendly', 'Expedited lanes available'],
    image: {
      src: '/reefers.png',
      alt: 'Reefer trailer in transit'
    }
  },
  {
    id: 'flatbeds',
    label: 'Flatbed / Step-deck / Hotshot',
    iconSrc: '/flat bed black.png',
    summary: 'Specialized loads matched to weight, dimensions, and securement needs, planned for safer, faster turnarounds.',
    points: ['Tarps, straps & chains', 'OD permits support', 'Ramps upon request'],
    image: {
      src: '/flatbed-truck.jpg',
      alt: 'Flatbed trailer hauling freight'
    }
  },
  {
    id: 'box-trucks',
    label: 'Box Truck',
    iconSrc: '/box truck symbol.png',
    summary: 'Local and regional partials, dock-friendly deliveries, and city-optimized routes that keep your truck moving daily.',
    points: ['24–26\' box trucks', 'Liftgate options', 'Local + regional coverage'],
    image: {
      src: '/box truck.jpeg',
      alt: 'Hotshot or box truck'
      
    }
  },
  {
    id: 'power-only',
    label: 'Power Only',
    iconSrc: '/power only black.png',
    summary: 'Load-outs and Hook & Drop opportunities offering flexibility and faster load turnovers.',
    points: ['Drop & hook', 'Multi-stop projects', 'Specialized escorts on demand'],
    image: {
      src: '/power-only.webp',
      alt: 'Power-only tractor ready to hook'
    }
  }
];

// Removed overview content

export default function Equipment() {
  const [activeId, setActiveId] = useState(items[0].id);
  const [mobileOpenId, setMobileOpenId] = useState(null);
  const activeItem = items.find(i => i.id === activeId);
  const activeIconSrc = activeItem?.iconSrc;

  return (
    <section id="equipment" className="bg-background py-16 sm:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold sm:text-4xl">Equipment Types & Coverage</h2>
          <p className="mt-3 text-foreground">We dispatch across all 48 contiguous states in the USA.</p>
        </div>

        {/* Mobile accordion */}
        <div className="mt-10 lg:hidden space-y-2">
          {/* Equipment items */}
          {items.map(item => {
            const open = mobileOpenId === item.id;
            return (
              <div key={item.id} className="bg-card rounded-xl ring-1 ring-border shadow-sm relative">
                <button
                  className="w-full flex items-center gap-3 px-4 py-4 text-left font-medium"
                  onClick={() => setMobileOpenId(open ? null : item.id)}
                  aria-expanded={open}
                  aria-controls={`equipment-mobile-${item.id}`}
                >
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-md bg-muted text-foreground flex-shrink-0">
                    <Image src={item.iconSrc} width={32} height={32} alt="" className={item.id === 'box-trucks' ? '' : 'invert'} />
                  </span>
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`ml-auto transition-transform ${open ? 'rotate-180' : ''}`}
                    size={18}
                  />
                </button>
                <div
                  id={`equipment-mobile-${item.id}`}
                  className={`px-4 pb-4 ${open ? 'block' : 'hidden'}`}
                >
                  <div className="border-t border-border pt-4 space-y-4">
                    {item.image && (
                      <div className="relative overflow-hidden rounded-xl ring-1 ring-border bg-muted aspect-[16/9]">
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          sizes="100vw"
                          className="object-cover"
                        />
                      </div>
                    )}

                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-14 w-14 items-center justify-center rounded-md bg-muted text-foreground flex-shrink-0">
                        <Image src={item.iconSrc} width={32} height={32} alt="" className={item.id === 'box-trucks' ? '' : 'invert'} />
                      </span>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{item.label}</h3>
                        <p className="mt-16 text-lg text-foreground">{item.summary}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop/two-panel layout */}
        <div className="mt-10 hidden lg:grid gap-6 lg:grid-cols-[300px,1fr]">
          {/* Left accordion/list */}
          <nav role="tablist" aria-label="Equipment" className="bg-card rounded-xl ring-1 ring-border p-2 shadow-sm">
            <div className="mt-1 space-y-1">
              {items.map(item => {
                const selected = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveId(item.id)}
                    className={`w-full flex items-center gap-3 rounded-lg px-3 py-3 text-left font-medium transition
                      ${selected ? 'bg-muted ring-1 ring-border text-foreground' : 'text-foreground hover:bg-muted'}`}
                  >
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-muted text-foreground">
                      <Image src={item.iconSrc} width={32} height={32} alt="" className={item.id === 'box-trucks' ? '' : 'invert'} />
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Right detail panel */}
          <div
            role="tabpanel"
            className="bg-card rounded-xl ring-1 ring-border p-6 sm:p-8 shadow-sm relative"
          >
            <div className="grid gap-6 lg:grid-cols-2 items-stretch">
              <div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-md bg-muted text-foreground flex-shrink-0">
                    {activeIconSrc && <Image src={activeIconSrc} width={32} height={32} alt="" className={activeId === 'box-trucks' ? '' : 'invert'} />}
                  </span>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold">{activeItem?.label}</h3>
                    <p className="mt-16 text-lg text-foreground">{activeItem?.summary}</p>
                  </div>
                </div>
              </div>

              <div className="h-full">
                {activeItem?.image && (
                  <div className="relative h-full min-h-[280px] sm:min-h-[320px] lg:min-h-[380px] overflow-hidden rounded-xl ring-1 ring-border bg-muted">
                    <Image
                      src={activeItem.image.src}
                      alt={activeItem.image.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-center"
                      priority
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}



