"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { CLIENT_SHOWCASE_SLOTS } from "@/data/clients";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function BrandShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".brand-header-anim", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".brand-slot-card", {
        y: 22,
        scale: 0.97,
        opacity: 0,
        duration: 0.65,
        stagger: { amount: 0.45, from: "start" },
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".brand-grid",
          start: "top 84%",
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
      className="border-y border-brand-navy/10 bg-brand-white py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="brand-header-anim">
            <span className="inline-flex items-center gap-2 rounded-sm bg-brand-yellow/25 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-brand-navy uppercase">
              Partner Roster
            </span>
            <h2
              id="brand-showcase-heading"
              className="mt-2.5 font-display text-xl font-medium tracking-tight text-brand-navy sm:text-2xl"
            >
              Trusted Across 10 Brand Collaborations
            </h2>
          </div>
          <p className="brand-header-anim max-w-md font-sans text-xs leading-relaxed font-normal text-brand-navy/70">
            From emerging D2C labels to established e-commerce operators. Official
            partner marks are currently being onboarded.
          </p>
        </div>

        {/* 10-slot architectural grid */}
        <div className="brand-grid grid grid-cols-2 gap-3 sm:grid-cols-5 lg:gap-3.5">
          {CLIENT_SHOWCASE_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="brand-slot-card group relative flex min-h-[108px] flex-col justify-between rounded-sm border border-brand-navy/15 bg-brand-white p-3.5 transition-all duration-300 hover:border-brand-navy hover:shadow-[4px_4px_0px_0px_#FFC20E]"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-brand-navy px-1.5 py-0.5 font-mono text-[10px] font-normal text-brand-yellow">
                  <Building2 className="h-2.5 w-2.5" />
                  <span>{slot.slotNumber}</span>
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-navy/25 transition-colors group-hover:bg-brand-yellow" />
              </div>

              {slot.logoPath && slot.name ? (
                <div className="relative my-2 h-7 w-full">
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
                  <p className="font-sans text-xs font-medium tracking-wide text-brand-navy">
                    Partner {slot.slotNumber}
                  </p>
                  <p className="mt-0.5 font-mono text-[9px] font-normal tracking-wider text-brand-navy/50 uppercase">
                    Asset Slot Ready
                  </p>
                </div>
              )}

              <span className="border-t border-brand-navy/10 pt-2 font-sans text-[10px] font-normal text-brand-navy/65">
                {slot.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
