"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { CLIENT_SHOWCASE_SLOTS } from "@/data/clients";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function BrandShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".brand-slot-card", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.05,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="brand-showcase-heading"
      className="border-y border-brand-cream/15 bg-brand-black py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-brand-yellow uppercase">
              02 // Partner Roster
            </span>
            <h2
              id="brand-showcase-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-brand-white sm:text-3xl"
            >
              Trusted Across 10 Brand Collaborations
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm text-brand-cream/75">
            From emerging D2C labels to established e-commerce operators. Official
            partner marks are currently being onboarded.
          </p>
        </div>

        {/* 10-slot architectural grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:gap-4">
          {CLIENT_SHOWCASE_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="brand-slot-card group relative flex min-h-[112px] flex-col justify-between rounded-sm border border-brand-cream/15 bg-brand-navy/45 p-4 transition-colors duration-300 hover:border-brand-yellow/60"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-brand-yellow">
                  {slot.slotNumber}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-cream/35 transition-colors group-hover:bg-brand-yellow" />
              </div>

              {slot.logoPath && slot.name ? (
                <div className="relative my-2 h-8 w-full">
                  <Image
                    src={slot.logoPath}
                    alt={slot.name}
                    fill
                    sizes="160px"
                    className="object-contain object-left"
                  />
                </div>
              ) : (
                <div className="my-2">
                  <p className="font-display text-sm font-bold tracking-wide text-brand-white/90">
                    Partner {slot.slotNumber}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-wider text-brand-cream/55 uppercase">
                    Asset Slot Ready
                  </p>
                </div>
              )}

              <span className="font-sans text-[11px] text-brand-cream/65">
                {slot.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
