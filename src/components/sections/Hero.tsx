"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { useCanRender3D } from "@/hooks/useReducedMotion";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <HeroSceneFallback />,
});

function HeroSceneFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-brand-yellow/35 sm:h-72 sm:w-72">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border border-brand-cream/30 bg-brand-navy sm:h-52 sm:w-52">
          <div className="flex items-end gap-2">
            <span className="h-8 w-3 bg-brand-yellow/70" />
            <span className="h-14 w-3 bg-brand-yellow" />
            <span className="h-20 w-3 bg-brand-cream" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canRender3D = useCanRender3D();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 34,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="bg-architectural-grid relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Subtle architectural corner accent */}
      <div
        className="pointer-events-none absolute top-0 right-0 h-px w-1/2 bg-brand-cream/15"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left Editorial Column */}
        <div className="relative z-10 lg:col-span-7">
          <div className="hero-stagger mb-6 inline-flex items-center gap-3 border border-brand-cream/20 bg-brand-navy/80 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-brand-yellow" />
            <span className="font-mono text-xs tracking-[0.2em] text-brand-cream uppercase">
              Digital Growth &amp; Creative Agency
            </span>
          </div>

          <h1 className="hero-stagger font-display text-[clamp(2.65rem,6vw,5.25rem)] font-extrabold leading-[0.98] tracking-tight text-brand-white">
            WE TURN AMBITION INTO{" "}
            <span className="text-brand-yellow">PROFITABLE</span> GROWTH.
          </h1>

          <p className="hero-stagger mt-7 max-w-xl font-sans text-base leading-relaxed text-brand-cream/85 sm:text-lg">
            From performance marketing to social media and Shopify experiences,
            we help businesses build stronger brands and grow smarter.
          </p>

          <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-sm bg-brand-yellow px-7 py-4 font-sans text-sm font-bold tracking-wide text-brand-black transition-all duration-200 hover:bg-brand-cream"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-sm border border-brand-cream/30 px-7 py-4 font-sans text-sm font-semibold tracking-wide text-brand-white transition-all duration-200 hover:border-brand-yellow hover:text-brand-yellow"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Core Discipline Strip */}
          <div className="hero-stagger mt-14 grid grid-cols-3 gap-4 border-t border-brand-cream/15 pt-7 sm:max-w-lg">
            <div>
              <span className="block font-mono text-[11px] tracking-widest text-brand-yellow">
                01
              </span>
              <span className="mt-1 block font-sans text-xs font-semibold text-brand-white sm:text-sm">
                Performance Marketing
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] tracking-widest text-brand-yellow">
                02
              </span>
              <span className="mt-1 block font-sans text-xs font-semibold text-brand-white sm:text-sm">
                Social Media Strategy
              </span>
            </div>
            <div>
              <span className="block font-mono text-[11px] tracking-widest text-brand-yellow">
                03
              </span>
              <span className="mt-1 block font-sans text-xs font-semibold text-brand-white sm:text-sm">
                Shopify Development
              </span>
            </div>
          </div>
        </div>

        {/* Right 3D Coin / Growth Visual Column */}
        <div className="hero-stagger relative h-[320px] w-full sm:h-[400px] lg:col-span-5 lg:h-[520px]">
          <div className="absolute inset-0 rounded-sm border border-brand-cream/10 bg-brand-navy/40">
            {canRender3D ? <HeroScene /> : <HeroSceneFallback />}
          </div>

          {/* Editorial Frame Metadata */}
          <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-brand-cream/60 uppercase">
            <span>PP // GROWTH EMBLEM</span>
            <span>INTERACTIVE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
