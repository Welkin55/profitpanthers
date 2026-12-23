"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers } from "lucide-react";
import { SELECTED_PROJECTS } from "@/data/projects";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const CATEGORIES = [
  "All",
  "Full-Funnel Growth",
  "Performance Marketing",
  "Social Media Marketing",
  "Shopify Development",
] as const;

export default function SelectedWork() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const sectionRef = useRef<HTMLElement>(null);

  const visibleProjects =
    selectedCategory === "All"
      ? SELECTED_PROJECTS
      : SELECTED_PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".work-card", {
        y: 24,
        scale: 0.98,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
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
  }, [selectedCategory]);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="selected-work-heading"
      className="bg-architectural-grid relative border-b border-brand-navy/10 bg-brand-white py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-5 border-b border-brand-navy/15 pb-8 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-sm bg-brand-yellow/25 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.16em] text-brand-navy uppercase">
              Selected Work
            </span>
            <h2
              id="selected-work-heading"
              className="mt-2.5 font-display text-xl font-medium tracking-tight text-brand-navy sm:text-2xl"
            >
              Built For Brands Ready To Scale.
            </h2>
          </div>

          <p className="max-w-md font-sans text-xs leading-relaxed font-normal text-brand-navy/75 sm:text-sm">
            A structured showcase of our 10+ brand engagements. Client case
            assets and verified visuals are being published as approvals
            finalize.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          className="mt-7 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by discipline"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-sm border px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider uppercase transition-all duration-200 ${
                  active
                    ? "border-brand-navy bg-brand-yellow text-brand-navy shadow-[3px_3px_0px_0px_#071A2E]"
                    : "border-brand-navy/20 bg-brand-white text-brand-navy/75 hover:border-brand-navy hover:text-brand-navy"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Portfolio Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="work-card group flex flex-col justify-between overflow-hidden rounded-sm border border-brand-navy/20 bg-brand-white transition-all duration-300 hover:border-brand-navy hover:shadow-[7px_7px_0px_0px_#FFC20E]"
            >
              {/* Large Visual Area */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-brand-navy/15 bg-brand-navy">
                {project.imagePath ? (
                  <Image
                    src={project.imagePath}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="bg-architectural-grid-dark flex h-full w-full flex-col justify-between p-5 sm:p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-normal tracking-[0.18em] text-brand-yellow uppercase">
                        Engagement {project.index}
                      </span>
                      <span className="rounded-sm border border-brand-white/25 px-2 py-0.5 font-mono text-[10px] font-normal tracking-wider text-brand-white/85 uppercase">
                        {project.category}
                      </span>
                    </div>

                    <div className="my-auto flex items-center gap-3.5 py-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-brand-yellow">
                        <Layers className="h-5 w-5 text-brand-navy" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-medium text-brand-white sm:text-base">
                          {project.clientName ?? `Client Engagement ${project.index}`}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] font-normal tracking-wider text-brand-white/60 uppercase">
                          Case Study Assets Onboarding
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-brand-white/15 pt-3 font-mono text-[10px] font-normal text-brand-white/60">
                      <span>Profit Panthers Archive</span>
                      <span>Ready For Media</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.scope.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-brand-navy/15 bg-brand-white px-2.5 py-0.5 font-mono text-[10px] font-normal text-brand-navy"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-4 font-display text-base font-medium tracking-tight text-brand-navy sm:text-lg">
                    {project.title}
                  </h3>

                  <p className="mt-2 font-sans text-xs leading-relaxed font-normal text-brand-navy/75">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-brand-navy/10 pt-4">
                  <span className="font-mono text-[11px] font-normal text-brand-navy/55">
                    {project.clientName ?? "Confidential / Pending Release"}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium tracking-wider text-brand-navy uppercase transition-colors hover:text-brand-yellow"
                  >
                    <span>Request Walkthrough</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
