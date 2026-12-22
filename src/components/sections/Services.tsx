"use client";

import { useState } from "react";
import { ArrowUpRight, Share2, ShoppingBag, TrendingUp } from "lucide-react";
import { SERVICES } from "@/data/services";
import Reveal from "@/components/animations/Reveal";
import type { ServiceItem } from "@/types";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  switch (name) {
    case "trending-up":
      return <TrendingUp className="h-6 w-6 text-brand-yellow" />;
    case "share-2":
      return <Share2 className="h-6 w-6 text-brand-yellow" />;
    case "shopping-bag":
      return <ShoppingBag className="h-6 w-6 text-brand-yellow" />;
  }
}

export default function Services() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative bg-brand-navy py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-brand-cream/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.22em] text-brand-yellow uppercase">
                04 // Core Capabilities
              </span>
              <h2
                id="services-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-5xl"
              >
                Three Disciplines. One Growth Engine.
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-brand-cream/80 sm:text-base">
              Select a discipline to explore how we connect acquisition, brand
              storytelling, and conversion-ready commerce.
            </p>
          </div>
        </Reveal>

        {/* Interactive Split Editorial Layout */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Interactive Selector List */}
          <div className="flex flex-col divide-y divide-brand-cream/15 border-y border-brand-cream/15 lg:col-span-5">
            {SERVICES.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  onMouseEnter={() => setActiveId(service.id)}
                  className={`group flex w-full items-start justify-between gap-4 py-7 text-left transition-all duration-300 focus:outline-none ${
                    isActive ? "pl-3" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-brand-yellow">
                        {service.index}
                      </span>
                      <span className="font-mono text-[11px] tracking-[0.18em] text-brand-cream/70 uppercase">
                        {service.accentLabel}
                      </span>
                    </div>
                    <h3
                      className={`mt-2 font-display text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                        isActive ? "text-brand-yellow" : "text-brand-white"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <span
                    className={`mt-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border transition-all duration-300 ${
                      isActive
                        ? "border-brand-yellow bg-brand-yellow text-brand-black"
                        : "border-brand-cream/25 text-brand-cream/60 group-hover:border-brand-yellow group-hover:text-brand-yellow"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Active Service Spotlight */}
          <div className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between rounded-sm border border-brand-cream/20 bg-brand-black p-7 sm:p-10 lg:p-12">
              <div>
                <div className="flex items-center justify-between border-b border-brand-cream/15 pb-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-brand-yellow/40 bg-brand-navy">
                      <ServiceIcon name={activeService.iconName} />
                    </div>
                    <div>
                      <span className="font-mono text-xs tracking-[0.2em] text-brand-yellow uppercase">
                        DISCIPLINE {activeService.index}
                      </span>
                      <h4 className="font-display text-xl font-bold text-brand-white sm:text-2xl">
                        {activeService.title}
                      </h4>
                    </div>
                  </div>
                  <span className="hidden font-mono text-xs text-brand-cream/50 sm:inline">
                    {activeService.accentLabel}
                  </span>
                </div>

                <p className="mt-7 font-display text-xl font-semibold leading-snug text-brand-cream sm:text-2xl">
                  {activeService.tagline}
                </p>

                <p className="mt-4 font-sans text-base leading-relaxed text-brand-white/80">
                  {activeService.description}
                </p>

                <div className="mt-8">
                  <span className="font-mono text-xs tracking-[0.18em] text-brand-cream/60 uppercase">
                    Key Capabilities
                  </span>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeService.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-center gap-3 rounded-sm border border-brand-cream/10 bg-brand-navy/60 px-4 py-3 font-sans text-sm text-brand-white"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                        <span>{capability}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-brand-cream/15 pt-6">
                <span className="font-mono text-xs text-brand-cream/60">
                  Built for startups, D2C &amp; e-commerce
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-sans text-sm font-bold text-brand-yellow transition-colors hover:text-brand-cream"
                >
                  <span>Discuss {activeService.title}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
