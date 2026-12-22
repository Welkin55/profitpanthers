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
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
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
      className="bg-architectural-grid relative bg-brand-navy py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-brand-cream/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.22em] text-brand-yellow uppercase">
              06 // Selected Work
            </span>
            <h2
              id="selected-work-heading"
              className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-5xl"
            >
              Built For Brands Ready To Scale.
            </h2>
          </div>

          <p className="max-w-md font-sans text-sm leading-relaxed text-brand-cream/80 sm:text-base">
            A structured showcase of our 10+ brand engagements. Client case
            assets and verified visuals are being published as approvals
            finalize.
          </p>
        </div>

        {/* Filter Bar */}
        <div
          className="mt-8 flex flex-wrap gap-2"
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
                className={`rounded-sm border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-all duration-200 ${
                  active
                    ? "border-brand-yellow bg-brand-yellow font-semibold text-brand-black"
                    : "border-brand-cream/20 bg-brand-navy text-brand-cream/80 hover:border-brand-yellow/60 hover:text-brand-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="work-card group flex flex-col justify-between overflow-hidden rounded-sm border border-brand-cream/20 bg-brand-black transition-colors duration-300 hover:border-brand-yellow/60"
            >
              {/* Large Visual Area */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-brand-cream/15 bg-brand-navy/80">
                {project.imagePath ? (
                  <Image
                    src={project.imagePath}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="bg-architectural-grid flex h-full w-full flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.2em] text-brand-yellow">
                        ENGAGEMENT {project.index}
                      </span>
                      <span className="rounded-sm border border-brand-cream/25 px-2.5 py-1 font-mono text-[10px] tracking-widest text-brand-cream/80 uppercase">
                        {project.category}
                      </span>
                    </div>

                    <div className="my-auto flex items-center gap-4 py-6">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-brand-yellow/40 bg-brand-black">
                        <Layers className="h-6 w-6 text-brand-yellow" />
                      </div>
                      <div>
                        <p className="font-display text-lg font-bold text-brand-white sm:text-xl">
                          {project.clientName ?? `Client Engagement ${project.index}`}
                        </p>
                        <p className="mt-1 font-mono text-xs tracking-wider text-brand-cream/60 uppercase">
                          Case Study Assets Onboarding
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-brand-cream/10 pt-4 font-mono text-[11px] text-brand-cream/60">
                      <span>PROFIT PANTHERS ARCHIVE</span>
                      <span>READY FOR MEDIA</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Project Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap gap-2">
                    {project.scope.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-sm border border-brand-cream/15 bg-brand-navy/60 px-3 py-1 font-mono text-[11px] text-brand-cream/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-brand-white transition-colors group-hover:text-brand-yellow">
                    {project.title}
                  </h3>

                  <p className="mt-3 font-sans text-sm leading-relaxed text-brand-cream/80">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-brand-cream/10 pt-5">
                  <span className="font-mono text-xs text-brand-cream/60">
                    {project.clientName ?? "Confidential / Pending Release"}
                  </span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 font-sans text-xs font-bold tracking-wider text-brand-yellow uppercase transition-colors hover:text-brand-cream"
                  >
                    <span>Request Walkthrough</span>
                    <ArrowUpRight className="h-4 w-4" />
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
