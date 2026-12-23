"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { useCanRender3D } from "@/hooks/useReducedMotion";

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
      <div className="relative aspect-square w-56 sm:w-64">
        <Image
          src="/images/logo.png"
          alt="Profit Panthers Logo"
          fill
          sizes="(max-width: 640px) 224px, 256px"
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
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      introTl
        .from(".hero-bg-visual", {
          scale: 1.05,
          opacity: 0,
          duration: 1.15,
          clearProps: "transform",
        })
        .from(
          ".hero-reveal",
          {
            y: 20,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            clearProps: "transform",
          },
          "-=0.85"
        )
        .from(
          ".hero-visual-entrance",
          {
            scale: 0.96,
            opacity: 0,
            duration: 0.85,
            clearProps: "transform",
          },
          "-=0.55"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-[#05080D] pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Full-bleed Hero Background Image */}
      <div
        className="hero-bg-visual pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05080D]/80 via-[#05080D]/45 to-[#05080D]/30" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* LEFT SIDE: Restrained Editorial Copy */}
        <div className="lg:col-span-6">
          <div className="hero-reveal inline-flex items-center gap-2.5 border-b border-white/20 pb-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
            <span className="font-sans text-[11px] font-medium tracking-[0.22em] text-white/90 uppercase">
              Digital Growth Agency
            </span>
          </div>

          <h1 className="hero-reveal mt-6 max-w-lg font-sans text-3xl font-light leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
            Making brands move forward.
          </h1>

          <p className="hero-reveal mt-5 max-w-md font-sans text-sm leading-relaxed font-normal text-white/75 sm:text-[15px]">
            We combine performance marketing, social media and Shopify
            development to help businesses grow with purpose.
          </p>

          <div className="hero-reveal mt-9">
            <a
              href="mailto:Marketing@profitpanthers.com?subject=Project%20Inquiry%20%E2%80%94%20Profit%20Panthers"
              className="group inline-flex items-center gap-2.5 rounded-sm bg-brand-yellow px-6 py-3 font-sans text-xs font-medium tracking-[0.12em] text-brand-navy uppercase transition-all duration-200 hover:bg-white"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* RIGHT SIDE: Existing Interactive 3D Brand Logo */}
        <div className="hero-visual-entrance relative h-[280px] w-full sm:h-[340px] lg:col-span-6 lg:h-[410px]">
          {canRender3D ? <HeroLogo3D /> : <HeroLogoFallback />}
        </div>
      </div>
    </section>
  );
}
