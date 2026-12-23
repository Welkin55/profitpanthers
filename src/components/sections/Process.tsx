"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/data/process";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".process-header-anim", {
        y: 18,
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

      gsap.from(".process-tab", {
        y: 18,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".process-tabs-grid",
          start: "top 85%",
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || prefersReducedMotion()) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { opacity: 0.75, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" }
      );
    }, panel);

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="border-b border-brand-navy/10 bg-brand-white py-18 text-brand-navy sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 border-b border-brand-navy/15 pb-8 lg:flex-row lg:items-end">
          <div className="process-header-anim">
            <span className="inline-flex items-center gap-2 rounded-sm bg-brand-yellow/25 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-brand-navy uppercase">
              How We Work
            </span>
            <h2
              id="process-heading"
              className="mt-2.5 font-display text-xl font-medium tracking-tight text-brand-navy sm:text-2xl"
            >
              A Disciplined 5-Stage Growth Loop.
            </h2>
          </div>
          <p className="process-header-anim max-w-md font-sans text-xs leading-relaxed font-normal text-brand-navy/75 sm:text-sm">
            Every engagement follows a structured rhythm—moving from deep
            diagnosis to compounding execution.
          </p>
        </div>

        {/* Interactive Step Tabs */}
        <div
          className="process-tabs-grid mt-8 grid grid-cols-2 gap-3 sm:grid-cols-5"
          role="tablist"
          aria-label="Agency working process stages"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`process-tab flex flex-col items-start rounded-sm border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? "border-brand-navy bg-brand-navy text-brand-white shadow-[5px_5px_0px_0px_#FFC20E]"
                    : "border-brand-navy/20 bg-brand-white text-brand-navy hover:border-brand-navy"
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-medium ${
                    isActive ? "text-brand-yellow" : "text-brand-navy/55"
                  }`}
                >
                  {step.number}
                </span>
                <span className="mt-1.5 font-display text-sm font-medium tracking-tight sm:text-base">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div
          ref={panelRef}
          className="mt-7 rounded-sm border border-brand-navy bg-brand-navy p-6 text-brand-white sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="rounded-sm bg-brand-yellow px-2 py-0.5 font-mono text-[10px] font-medium text-brand-navy">
                  Stage {currentStep.number}
                </span>
                <span className="font-mono text-[10px] font-normal tracking-[0.16em] text-brand-white/75 uppercase">
                  {currentStep.subtitle}
                </span>
              </div>

              <h3 className="mt-3 font-display text-lg font-medium tracking-tight text-brand-white sm:text-xl">
                {currentStep.title}
              </h3>

              <p className="mt-3 max-w-2xl font-sans text-xs leading-relaxed font-normal text-brand-white/85 sm:text-sm">
                {currentStep.description}
              </p>
            </div>

            <div className="border-t border-brand-white/15 pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <span className="font-mono text-[10px] font-normal tracking-[0.16em] text-brand-yellow uppercase">
                Stage Deliverables
              </span>
              <ul className="mt-3 space-y-2.5">
                {currentStep.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-center gap-2.5 font-sans text-xs font-normal text-brand-white sm:text-[13px]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-brand-yellow" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-8 h-1 w-full bg-brand-white/15">
            <div
              className="h-full bg-brand-yellow transition-all duration-300"
              style={{
                width: `${((activeIndex + 1) / PROCESS_STEPS.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
