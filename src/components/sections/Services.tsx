"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Share2, ShoppingBag, TrendingUp } from "lucide-react";
import { SERVICES } from "@/data/services";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import type { ServiceItem } from "@/types";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  switch (name) {
    case "trending-up":
      return <TrendingUp className="h-4 w-4 text-brand-navy" />;
    case "share-2":
      return <Share2 className="h-4 w-4 text-brand-navy" />;
    case "shopping-bag":
      return <ShoppingBag className="h-4 w-4 text-brand-navy" />;
  }
}

export default function Services() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".services-header-anim", {
        y: 20,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });

      gsap.from(".service-tab-item", {
        x: -20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".services-split-grid",
          start: "top 82%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const spotlight = spotlightRef.current;
    if (!spotlight || prefersReducedMotion()) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spotlight,
        { opacity: 0.7, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "transform" }
      );
    }, spotlight);

    return () => ctx.revert();
  }, [activeId]);

  return (
    <section
      id="services"
      ref={sectionRef}
      aria-labelledby="services-heading"
      className="relative border-b border-brand-navy/10 bg-brand-white py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 border-b border-brand-navy/15 pb-8 lg:flex-row lg:items-end">
          <div className="services-header-anim">
            <span className="inline-flex items-center gap-2 rounded-sm bg-brand-yellow/25 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-brand-navy uppercase">
              Core Capabilities
            </span>
            <h2
              id="services-heading"
              className="mt-2.5 font-display text-xl font-medium tracking-tight text-brand-navy sm:text-2xl"
            >
              Three Disciplines. One Growth Engine.
            </h2>
          </div>
          <p className="services-header-anim max-w-md font-sans text-xs leading-relaxed font-normal text-brand-navy/75 sm:text-sm">
            Select a discipline to explore how we connect acquisition, brand
            storytelling, and conversion-ready commerce.
          </p>
        </div>

        {/* Interactive Split Editorial Layout */}
        <div className="services-split-grid mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Interactive Selector List */}
          <div className="flex flex-col divide-y divide-brand-navy/15 border-y border-brand-navy/15 lg:col-span-5">
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`service-tab-item group flex w-full items-start justify-between gap-4 py-6 text-left transition-all duration-300 focus:outline-none ${
                    isActive
                      ? "border-l-4 border-brand-yellow pl-4"
                      : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-medium text-brand-navy">
                        {service.index}
                      </span>
                      <span className="font-mono text-[10px] font-normal tracking-[0.16em] text-brand-navy/60 uppercase">
                        {service.accentLabel}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-medium tracking-tight text-brand-navy sm:text-lg">
                      {service.title}
                    </h3>
                    <p className="mt-1 line-clamp-1 font-sans text-[11px] font-normal text-brand-navy/60">
                      {service.tagline}
                    </p>
                  </div>

                  <span
                    className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border transition-all duration-300 ${
                      isActive
                        ? "border-brand-navy bg-brand-yellow text-brand-navy"
                        : "border-brand-navy/20 text-brand-navy/55 group-hover:border-brand-navy group-hover:text-brand-navy"
                    }`}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Active Service Spotlight */}
          <div className="lg:col-span-7">
            <div
              ref={spotlightRef}
              className="relative flex h-full flex-col justify-between rounded-sm border border-brand-navy bg-brand-navy p-6 text-brand-white shadow-[8px_8px_0px_0px_#FFC20E] sm:p-8 lg:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-brand-white/15 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-brand-yellow">
                      <ServiceIcon name={activeService.iconName} />
                    </div>
                    <div>
                      <span className="font-mono text-[10px] font-normal tracking-[0.18em] text-brand-yellow uppercase">
                        {activeService.accentLabel}
                      </span>
                      <h4 className="font-display text-base font-medium text-brand-white sm:text-lg">
                        {activeService.title}
                      </h4>
                    </div>
                  </div>
                  <span className="hidden rounded-sm border border-brand-white/20 px-2 py-0.5 font-mono text-[10px] font-normal text-brand-white/65 sm:inline">
                    {activeService.index}
                  </span>
                </div>

                <p className="mt-6 font-display text-sm font-medium leading-snug text-brand-yellow sm:text-base">
                  {activeService.tagline}
                </p>

                <p className="mt-3 font-sans text-xs leading-relaxed font-normal text-brand-white/80 sm:text-sm">
                  {activeService.description}
                </p>

                <div className="mt-7">
                  <span className="font-mono text-[10px] font-normal tracking-[0.18em] text-brand-white/60 uppercase">
                    Key Capabilities
                  </span>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeService.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-center gap-2.5 rounded-sm border border-brand-white/15 bg-brand-white/5 px-3.5 py-2.5 font-sans text-xs font-normal text-brand-white"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-brand-white/15 pt-5">
                <span className="font-mono text-[11px] font-normal text-brand-white/60">
                  Startups, D2C &amp; E-Commerce
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-brand-yellow transition-colors hover:text-brand-white"
                >
                  <span>Discuss {activeService.title}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
