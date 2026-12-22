"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PROCESS_STEPS } from "@/data/process";
import Reveal from "@/components/animations/Reveal";

export default function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-brand-cream py-20 text-brand-navy sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-brand-navy/20 pb-10 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-brand-navy/70 uppercase">
                07 // How We Work
              </span>
              <h2
                id="process-heading"
                className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-5xl"
              >
                A Disciplined 5-Stage Growth Loop.
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-brand-navy/80 sm:text-base">
              Every engagement follows a structured rhythm—moving from deep
              diagnosis to compounding execution.
            </p>
          </div>
        </Reveal>

        {/* Interactive Step Tabs */}
        <div
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5"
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
                className={`flex flex-col items-start rounded-sm border p-4 text-left transition-all duration-200 sm:p-5 ${
                  isActive
                    ? "border-brand-navy bg-brand-navy text-brand-white shadow-[6px_6px_0px_0px_#FFC20E]"
                    : "border-brand-navy/20 bg-brand-cream text-brand-navy hover:border-brand-navy"
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold ${
                    isActive ? "text-brand-yellow" : "text-brand-navy/60"
                  }`}
                >
                  {step.number}
                </span>
                <span className="mt-2 font-display text-lg font-bold tracking-tight sm:text-xl">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div className="mt-8 rounded-sm border-2 border-brand-navy bg-brand-navy p-7 text-brand-white sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="rounded-sm bg-brand-yellow px-2.5 py-1 font-mono text-xs font-bold text-brand-black">
                  STAGE {currentStep.number}
                </span>
                <span className="font-mono text-xs tracking-[0.18em] text-brand-cream/75 uppercase">
                  {currentStep.subtitle}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl">
                {currentStep.title}
              </h3>

              <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-brand-cream/85 sm:text-lg">
                {currentStep.description}
              </p>
            </div>

            <div className="border-t border-brand-cream/15 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <span className="font-mono text-xs tracking-[0.18em] text-brand-yellow uppercase">
                Stage Deliverables
              </span>
              <ul className="mt-4 space-y-3">
                {currentStep.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-center gap-3 font-sans text-sm text-brand-white sm:text-base"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-yellow" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-10 h-1 w-full bg-brand-cream/15">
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
