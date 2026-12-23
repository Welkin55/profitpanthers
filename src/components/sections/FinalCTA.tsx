"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".cta-card-anim", {
        y: 26,
        scale: 0.985,
        opacity: 0,
        duration: 0.85,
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
      id="contact"
      ref={sectionRef}
      aria-labelledby="final-cta-heading"
      className="bg-architectural-grid relative overflow-hidden bg-brand-white py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="cta-card-anim relative rounded-sm border border-brand-navy bg-brand-navy p-7 text-brand-white shadow-[10px_10px_0px_0px_#FFC20E] sm:p-12 lg:p-14">
          <div
            className="pointer-events-none absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 border-brand-yellow"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 border-brand-yellow"
            aria-hidden="true"
          />

          <span className="inline-flex items-center gap-2 rounded-sm bg-brand-yellow/15 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-brand-yellow uppercase">
            Start A Conversation
          </span>

          <h2
            id="final-cta-heading"
            className="mt-4 max-w-2xl font-display text-xl font-medium leading-[1.2] tracking-tight text-brand-white sm:text-2xl lg:text-[2rem]"
          >
            READY TO MAKE YOUR{" "}
            <span className="text-brand-yellow">NEXT MOVE?</span>
          </h2>

          <p className="mt-4 max-w-xl font-sans text-xs leading-relaxed font-normal text-brand-white/80 sm:text-sm">
            Tell us where your brand is today and where you want to take it.
            Whether you need sharper paid acquisition, stronger social
            presence, or a high-converting Shopify storefront, let&apos;s map
            your next stage of growth.
          </p>

          <div className="mt-8 flex flex-col items-start gap-3.5 sm:flex-row sm:items-center">
            <a
              href="mailto:Marketing@profitpanthers.com?subject=Growth%20Inquiry%20%E2%80%94%20Profit%20Panthers"
              className="group inline-flex items-center gap-2.5 rounded-sm bg-brand-yellow px-6 py-3 font-sans text-xs font-medium tracking-wide text-brand-navy transition-all duration-200 hover:bg-brand-white"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="mailto:Marketing@profitpanthers.com"
              className="inline-flex items-center gap-2.5 rounded-sm border border-brand-white/25 px-5 py-3 font-mono text-xs font-normal text-brand-white transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <Mail className="h-3.5 w-3.5 text-brand-yellow" />
              <span>Marketing@profitpanthers.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
