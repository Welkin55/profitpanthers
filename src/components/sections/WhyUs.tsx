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
      gsap.from(".why-header-anim", {
        y: 18,
        opacity: 0,
        duration: 0.75,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".principle-row", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".principles-list",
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
      aria-labelledby="why-us-heading"
      className="border-b border-brand-navy/10 bg-brand-white py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Header */}
          <div className="why-header-anim lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 rounded-sm bg-brand-yellow/25 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-brand-navy uppercase">
                Our Philosophy
              </span>
              <h2
                id="why-us-heading"
                className="mt-3 font-display text-xl font-medium leading-[1.25] tracking-tight text-brand-navy sm:text-2xl"
              >
                Why Profit Panthers
              </h2>
              <p className="mt-4 font-sans text-xs leading-relaxed font-normal text-brand-navy/75 sm:text-sm">
                We operate as an embedded growth partner—combining commercial
                rigor with creative edge so every initiative serves a clear
                business objective.
              </p>

              <div className="mt-6 rounded-sm border border-brand-navy/15 bg-brand-white p-4 shadow-[4px_4px_0px_0px_#FFC20E]">
                <p className="font-mono text-[10px] font-medium tracking-wider text-brand-navy uppercase">
                  Operating Standard
                </p>
                <p className="mt-1.5 font-sans text-[11px] leading-relaxed font-normal text-brand-navy/70">
                  Five core principles guiding every media buy, creative sprint,
                  and Shopify release.
                </p>
              </div>
            </div>
          </div>

          {/* Right Principles List */}
          <div className="principles-list divide-y divide-brand-navy/15 border-y border-brand-navy/15 lg:col-span-8">
            {PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="principle-row group grid grid-cols-1 gap-3 py-6 transition-colors duration-200 hover:bg-brand-navy/[0.025] sm:grid-cols-12 sm:items-baseline sm:px-4"
              >
                <div className="sm:col-span-2">
                  <span className="inline-block rounded-sm bg-brand-yellow px-2 py-0.5 font-mono text-[11px] font-medium text-brand-navy">
                    {item.number}
                  </span>
                </div>
                <div className="sm:col-span-4">
                  <h3 className="font-display text-sm font-medium text-brand-navy sm:text-base">
                    {item.title}
                  </h3>
                </div>
                <div className="sm:col-span-6">
                  <p className="font-sans text-xs leading-relaxed font-normal text-brand-navy/75 sm:text-[13px]">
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
