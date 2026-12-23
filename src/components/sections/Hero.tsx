"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { useCanRender3D } from "@/hooks/useReducedMotion";

const CAPABILITY_STATEMENTS = [
  "Strategy that drives growth.",
  "Marketing built around performance.",
  "Social experiences that build brands.",
  "Shopify experiences designed to convert.",
];

const HeroLogo3D = dynamic(() => import("@/components/three/HeroLogo3D"), {
  ssr: false,
  loading: () => <HeroLogoFallback />,
});

function HeroLogoFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center p-8"
      aria-label="Profit Panthers Emblem"
    >
      <div className="relative aspect-square w-60 sm:w-72">
        <Image
          src="/images/logo.png"
          alt="Profit Panthers Logo"
          fill
          sizes="(max-width: 640px) 240px, 288px"
          className="object-contain"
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
      // Initial staggered hero text & visual entrance
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      introTl
        .from(".hero-reveal", {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          clearProps: "transform",
        })
        .from(
          ".hero-visual-entrance",
          {
            scale: 0.95,
            opacity: 0,
            duration: 0.9,
            clearProps: "transform",
          },
          "-=0.5"
        );

      // Sequential capability statements cycle
      const statements = gsap.utils.toArray<HTMLElement>(".hero-statement");
      if (statements.length > 0) {
        gsap.set(statements, { opacity: 0, y: 12 });
        const cycleTl = gsap.timeline({ repeat: -1, delay: 0.6 });

        statements.forEach((el) => {
          cycleTl
            .to(el, {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
            })
            .to(el, {
              opacity: 0,
              y: -10,
              duration: 0.45,
              delay: 2.2,
              ease: "power2.in",
            });
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center bg-brand-white pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* LEFT SIDE: Restrained Editorial Copy */}
        <div className="lg:col-span-6">
          <div className="hero-reveal inline-flex items-center gap-2.5 border-b border-brand-navy/15 pb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
            <span className="font-sans text-[11px] font-medium tracking-[0.22em] text-brand-navy uppercase">
              Digital Growth Agency
            </span>
          </div>

          <h1 className="hero-reveal mt-6 max-w-lg font-sans text-3xl font-light leading-[1.2] tracking-tight text-brand-navy sm:text-4xl lg:text-[2.65rem]">
            Making brands move forward.
          </h1>

          <p className="hero-reveal mt-5 max-w-md font-sans text-sm leading-relaxed font-normal text-brand-body sm:text-[15px]">
            We combine performance marketing, social media and Shopify
            development to help businesses grow with purpose.
          </p>

          {/* Animated Capability Statements */}
          <div
            className="hero-reveal relative mt-7 h-8 overflow-hidden border-l-2 border-brand-yellow pl-4"
            aria-live="polite"
          >
            {CAPABILITY_STATEMENTS.map((statement, index) => (
              <p
                key={statement}
                className={`hero-statement absolute inset-y-0 left-4 flex items-center font-sans text-xs font-medium tracking-wide text-brand-navy sm:text-[13px] ${
                  index === 0 ? "opacity-100" : "opacity-0"
                }`}
              >
                {statement}
              </p>
            ))}
          </div>

          {/* Primary & Secondary Actions */}
          <div className="hero-reveal mt-10 flex flex-wrap items-center gap-4">
            <a
              href="mailto:Marketing@profitpanthers.com?subject=Project%20Inquiry%20%E2%80%94%20Profit%20Panthers"
              className="group inline-flex items-center gap-2.5 rounded-sm bg-brand-navy px-6 py-3 font-sans text-xs font-normal tracking-wide text-brand-white transition-all duration-200 hover:bg-brand-yellow hover:text-brand-navy"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#footer"
              className="group inline-flex items-center gap-2 border border-brand-navy/20 bg-brand-white px-5 py-3 font-sans text-xs font-normal tracking-wide text-brand-navy transition-all duration-200 hover:border-brand-navy"
            >
              <span>Explore</span>
              <ArrowDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: Interactive Cutout 3D Brand Logo */}
        <div className="hero-visual-entrance relative h-[340px] w-full sm:h-[430px] lg:col-span-6 lg:h-[520px]">
          {canRender3D ? <HeroLogo3D /> : <HeroLogoFallback />}
          <p className="pointer-events-none mt-1 text-center font-sans text-[11px] font-normal tracking-wide text-brand-body/65">
            Drag to rotate
          </p>
        </div>
      </div>
    </section>
  );
}
