'use client';

import { useState } from 'react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { SEGMENTS } from '@/data/products';
import { upcomingProducts } from '@/data/upcoming';
import { cn } from '@/lib/utils';

/** "Coming soon" product cards with segment filter. Data lives in src/data/upcoming.js */
export default function UpcomingProducts() {
  const [segment, setSegment] = useState('all');
  if (!upcomingProducts.length) return null;

  const chips = [['all', 'All Products'], ...Object.entries(SEGMENTS)];
  const list = segment === 'all' ? upcomingProducts : upcomingProducts.filter((p) => p.segments.includes(segment));

  return (
    <section id="upcoming" className="wrap section-y scroll-mt-24" aria-labelledby="upcoming-title">
      <SectionHeading
        title="Upcoming Products"
        titleClassName="!text-brand-deep"
        intro="A first look at the new brands and packs we are preparing to launch."
      />

      {/* Phones: "All Products" full width, then 2 even columns. sm and up: centred row of pills. */}
      <div role="group" aria-label="Filter upcoming products by segment" className="mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center">
        {chips.map(([value, label]) => {
          const active = segment === value;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={active}
              onClick={() => setSegment(value)}
              className={cn(
                'flex min-h-11 items-center justify-center rounded-full border-2 px-3 text-center text-[13px] font-bold transition-colors duration-300 sm:px-5 sm:text-[14px]',
                value === 'all' && 'col-span-2 sm:col-auto',
                active ? 'border-brand-deep bg-brand-deep text-white' : 'border-ink/15 text-ink hover:border-brand hover:text-brand-deep',
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      {list.length === 0 && (
        <p role="status" className="mt-10 text-center text-ink-soft">
          No upcoming products in this segment yet. Please check back soon.
        </p>
      )}

      {/* Phones: 2 columns. Tablet: 2. Laptop and up: 3. */}
      <ul key={segment} className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {list.map((p, i) => (
          <li key={p.name}>
            <Reveal delay={(i % 3) * 0.08} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-26px_rgba(11,29,69,0.5)] ring-1 ring-ink/5">
                <div className="relative aspect-[4/3] bg-brand-mist">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width:1024px) 33vw, 50vw"
                    className="object-contain p-3"
                  />
                  <span className="absolute left-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-night sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[11px]">
                    Coming soon
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-3 sm:p-5">
                  <h3 className="text-[15px] font-extrabold leading-tight text-brand-deep sm:text-lg">{p.name}</h3>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-ink-soft sm:text-xs">
                    {p.form} &middot; {p.pack}
                  </p>
                  <p className="mt-2 line-clamp-3 text-[12px] leading-snug text-ink-soft sm:mt-3 sm:line-clamp-none sm:text-[14px]">{p.composition}</p>
                  <ul className="mt-auto flex flex-wrap gap-1 pt-3 sm:gap-1.5 sm:pt-4">
                    {p.segments.map((s) => (
                      <li key={s} className="rounded-full bg-brand-mist px-2 py-0.5 text-[10px] font-bold text-brand-deep sm:px-2.5 sm:py-1 sm:text-[11px]">
                        {SEGMENTS[s]}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
