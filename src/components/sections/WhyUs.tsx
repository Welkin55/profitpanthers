"use client";

import { useEffect, useRef } from "react";
import { PRINCIPLES } from "@/data/process";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function WhyUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".principle-row", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-us-heading"
      className="border-t border-brand-cream/15 bg-brand-black py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="font-mono text-xs tracking-[0.22em] text-brand-yellow uppercase">
                05 // Our Philosophy
              </span>
              <h2
                id="why-us-heading"
                className="mt-3 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-brand-white sm:text-4xl"
              >
                Why Profit Panthers
              </h2>
              <p className="mt-5 font-sans text-base leading-relaxed text-brand-cream/80">
                We operate as an embedded growth partner—combining commercial
                rigor with creative edge so every initiative serves a clear
                business objective.
              </p>
            </div>
          </div>

          {/* Right Principles List */}
          <div className="divide-y divide-brand-cream/15 border-y border-brand-cream/15 lg:col-span-8">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="principle-row group grid grid-cols-1 gap-4 py-8 transition-colors duration-200 hover:bg-brand-navy/35 sm:grid-cols-12 sm:items-baseline sm:px-4"
              >
                <div className="sm:col-span-2">
                  <span className="font-mono text-sm font-semibold text-brand-yellow">
                    {item.number}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-xl font-bold text-brand-white transition-colors group-hover:text-brand-yellow">
                    {item.title}
                  </h3>
                </div>
                <div className="sm:col-span-6">
                  <p className="font-sans text-sm leading-relaxed text-brand-cream/80 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
