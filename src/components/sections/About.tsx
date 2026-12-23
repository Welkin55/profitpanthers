"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Compass, Layers, Target } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".about-visual", {
        x: -24,
        opacity: 0,
        duration: 0.85,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".about-text-stagger", {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".about-pillar", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".about-pillars-grid",
          start: "top 88%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="relative border-b border-brand-navy/10 bg-brand-white py-18 text-brand-navy sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Selective Brand Mascot / Emblem Frame */}
          <div className="about-visual lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="relative aspect-square w-full overflow-hidden rounded-sm border border-brand-navy bg-brand-cream p-6 shadow-[10px_10px_0px_0px_#FFC20E]">
                <div className="relative h-full w-full">
                  <Image
                    src="/images/logo.png"
                    alt="Profit Panthers Brand Mascot"
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="mt-3.5 flex items-center justify-between font-mono text-[10px] font-normal tracking-[0.16em] text-brand-navy/60 uppercase">
                <span>Profit Panthers</span>
                <span>Brand Identity</span>
              </div>
            </div>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <div className="about-text-stagger">
              <span className="inline-flex items-center gap-2 rounded-sm bg-brand-yellow/25 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-brand-navy uppercase">
                Who We Are
              </span>
              <h2
                id="about-heading"
                className="mt-3 max-w-xl font-display text-xl font-medium leading-[1.3] tracking-tight text-brand-navy sm:text-2xl"
              >
                Strategy, Creative Craft, and Commerce Engineering Under One Roof.
              </h2>
            </div>

            <div className="about-text-stagger">
              <p className="mt-5 font-sans text-xs leading-relaxed font-normal text-brand-navy/80 sm:text-sm">
                Most agencies separate media buying from brand storytelling—and
                both from the storefront where revenue actually happens. Profit
                Panthers unites all three into one accountable growth system.
              </p>
              <p className="mt-3.5 font-sans text-xs leading-relaxed font-normal text-brand-navy/80 sm:text-sm">
                Whether you are launching a category-defining startup, scaling a
                D2C brand, or modernizing an established e-commerce business, we
                build cohesive digital experiences designed for commercial durability.
              </p>
            </div>

            {/* Three Rich Pillar Cards */}
            <div className="about-pillars-grid mt-8 grid grid-cols-1 gap-3.5 border-t border-brand-navy/15 pt-7 sm:grid-cols-3">
              <div className="about-pillar rounded-sm border border-brand-navy/15 bg-brand-white p-4 shadow-[3px_3px_0px_0px_#071A2E]">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-sm bg-brand-yellow px-2 py-0.5 font-mono text-[10px] font-medium text-brand-navy">
                    Strategy
                  </span>
                  <Compass className="h-3.5 w-3.5 text-brand-navy/70" />
                </div>
                <h3 className="mt-3 font-sans text-xs font-medium text-brand-navy">
                  Commercial Clarity
                </h3>
                <p className="mt-1.5 font-sans text-[11px] leading-relaxed font-normal text-brand-navy/70">
                  Positioning and unit-economics discipline before scaling spend.
                </p>
              </div>

              <div className="about-pillar rounded-sm border border-brand-navy/15 bg-brand-white p-4 shadow-[3px_3px_0px_0px_#071A2E]">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-sm bg-brand-yellow px-2 py-0.5 font-mono text-[10px] font-medium text-brand-navy">
                    Creative
                  </span>
                  <Target className="h-3.5 w-3.5 text-brand-navy/70" />
                </div>
                <h3 className="mt-3 font-sans text-xs font-medium text-brand-navy">
                  Creative Authority
                </h3>
                <p className="mt-1.5 font-sans text-[11px] leading-relaxed font-normal text-brand-navy/70">
                  Distinctive visuals and narratives that earn high-intent attention.
                </p>
              </div>

              <div className="about-pillar rounded-sm border border-brand-navy/15 bg-brand-white p-4 shadow-[3px_3px_0px_0px_#071A2E]">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-sm bg-brand-yellow px-2 py-0.5 font-mono text-[10px] font-medium text-brand-navy">
                    Commerce
                  </span>
                  <Layers className="h-3.5 w-3.5 text-brand-navy/70" />
                </div>
                <h3 className="mt-3 font-sans text-xs font-medium text-brand-navy">
                  Storefront Precision
                </h3>
                <p className="mt-1.5 font-sans text-[11px] leading-relaxed font-normal text-brand-navy/70">
                  Shopify experiences engineered to convert traffic into loyalty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
