"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Layers, Sparkles, TrendingUp } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { useCanRender3D } from "@/hooks/useReducedMotion";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => <HeroSceneFallback />,
});

function HeroSceneFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center p-8" aria-hidden="true">
      <div className="relative aspect-square w-52 overflow-hidden rounded-sm border border-brand-navy bg-brand-cream p-3 shadow-[8px_8px_0px_0px_#FFC20E] sm:w-60">
        <Image
          src="/images/logo.png"
          alt="Profit Panthers 3D Logo"
          fill
          sizes="240px"
          className="object-contain p-2"
          priority
        />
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
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.09,
        clearProps: "transform",
      })
        .from(
          ".hero-frame",
          {
            scale: 0.96,
            opacity: 0,
            duration: 0.9,
            clearProps: "transform",
          },
          "-=0.55"
        )
        .from(
          ".hero-pill",
          {
            y: 16,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            clearProps: "transform",
          },
          "-=0.45"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="bg-architectural-grid relative flex min-h-screen items-center overflow-hidden bg-brand-white pt-24 pb-16 lg:pt-24 lg:pb-20"
    >
      <div
        className="pointer-events-none absolute top-0 right-0 h-1 w-1/3 bg-brand-yellow"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Editorial Column */}
        <div className="relative z-10 lg:col-span-7">
          <div className="hero-stagger mb-5 inline-flex items-center gap-2.5 rounded-sm border border-brand-navy/15 bg-brand-white px-3.5 py-1.5 shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
            <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-brand-navy uppercase">
              Digital Growth &amp; Creative Agency
            </span>
          </div>

          <h1 className="hero-stagger max-w-2xl font-display text-2xl font-medium leading-[1.2] tracking-tight text-brand-navy sm:text-3xl lg:text-[2.35rem]">
            WE TURN AMBITION INTO{" "}
            <span className="bg-brand-yellow px-2 py-0.5 text-brand-navy">
              PROFITABLE
            </span>{" "}
            GROWTH.
          </h1>

          <p className="hero-stagger mt-5 max-w-lg font-sans text-xs leading-relaxed font-normal text-brand-navy/75 sm:text-sm">
            From performance marketing to social media and Shopify experiences,
            we help businesses build stronger brands and grow smarter.
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 rounded-sm border border-brand-navy bg-brand-yellow px-5 py-3 font-sans text-xs font-medium tracking-wide text-brand-navy transition-all duration-200 hover:bg-brand-navy hover:text-brand-white"
            >
              <span>Explore Our Work</span>
              <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-sm border border-brand-navy/25 bg-brand-white px-5 py-3 font-sans text-xs font-medium tracking-wide text-brand-navy transition-all duration-200 hover:border-brand-navy hover:bg-brand-navy hover:text-brand-white"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Rich Multi-Card Discipline Strip */}
          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-brand-navy/15 pt-6 sm:grid-cols-3">
            <div className="hero-pill rounded-sm border border-brand-navy/15 bg-brand-white p-3.5 shadow-[3px_3px_0px_0px_#FFC20E]">
              <div className="flex items-center justify-between">
                <TrendingUp className="h-3.5 w-3.5 text-brand-navy" />
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              </div>
              <p className="mt-2 font-sans text-xs font-medium text-brand-navy">
                Performance Marketing
              </p>
              <p className="mt-1 font-sans text-[11px] font-normal text-brand-navy/65">
                Full-funnel acquisition &amp; creative testing
              </p>
            </div>

            <div className="hero-pill rounded-sm border border-brand-navy/15 bg-brand-white p-3.5 shadow-[3px_3px_0px_0px_#FFC20E]">
              <div className="flex items-center justify-between">
                <Sparkles className="h-3.5 w-3.5 text-brand-navy" />
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              </div>
              <p className="mt-2 font-sans text-xs font-medium text-brand-navy">
                Social Media Strategy
              </p>
              <p className="mt-1 font-sans text-[11px] font-normal text-brand-navy/65">
                Editorial storytelling &amp; brand demand
              </p>
            </div>

            <div className="hero-pill rounded-sm border border-brand-navy/15 bg-brand-white p-3.5 shadow-[3px_3px_0px_0px_#FFC20E]">
              <div className="flex items-center justify-between">
                <Layers className="h-3.5 w-3.5 text-brand-navy" />
                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
              </div>
              <p className="mt-2 font-sans text-xs font-medium text-brand-navy">
                Shopify Development
              </p>
              <p className="mt-1 font-sans text-[11px] font-normal text-brand-navy/65">
                High-converting digital flagships
              </p>
            </div>
          </div>
        </div>

        {/* Right 3D Logo Visual Column (pure cut-to-cut 3D logo, no box/circle) */}
        <div className="hero-frame relative h-[340px] w-full sm:h-[420px] lg:col-span-5 lg:h-[500px]">
          <div className="h-full w-full">
            {canRender3D ? <HeroScene /> : <HeroSceneFallback />}
          </div>
        </div>
      </div>
    </section>
  );
}
