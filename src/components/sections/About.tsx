import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-architectural-grid-dark relative bg-brand-cream py-20 text-brand-navy sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Selective Brand Mascot / Emblem Frame */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-square w-full overflow-hidden rounded-sm border-2 border-brand-navy bg-brand-cream p-6 shadow-[12px_12px_0px_0px_#071A2E]">
                <div className="relative h-full w-full">
                  <Image
                    src="/images/logo.png"
                    alt="Profit Panthers Brand Mascot"
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    className="object-contain"
                  />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between font-mono text-xs tracking-[0.16em] text-brand-navy/75 uppercase">
                <span>PROFIT PANTHERS // EST. GROWTH</span>
                <span>01 / IDENTITY</span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="font-mono text-xs font-medium tracking-[0.22em] text-brand-navy/70 uppercase">
                03 // Who We Are
              </span>
              <h2
                id="about-heading"
                className="mt-4 font-display text-3xl font-extrabold leading-[1.05] tracking-tight text-brand-navy sm:text-5xl"
              >
                Strategy, Creative Craft, and Commerce Engineering Under One Roof.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-7 font-sans text-base leading-relaxed text-brand-navy/85 sm:text-lg">
                Most agencies separate media buying from brand storytelling—and
                both from the storefront where revenue actually happens. Profit
                Panthers unites all three.
              </p>
              <p className="mt-5 font-sans text-base leading-relaxed text-brand-navy/85 sm:text-lg">
                Whether you are launching a category-defining startup, scaling a
                D2C brand, or modernizing an established e-commerce business, we
                build cohesive growth systems designed for commercial durability.
              </p>
            </Reveal>

            {/* Three Pillars */}
            <Reveal delay={0.18}>
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-brand-navy/20 pt-8 sm:grid-cols-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-navy/60">
                    PILLAR 01
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand-navy">
                    Commercial Clarity
                  </h3>
                  <p className="mt-1.5 font-sans text-sm text-brand-navy/75">
                    Positioning and unit-economics discipline before scaling spend.
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-navy/60">
                    PILLAR 02
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand-navy">
                    Creative Authority
                  </h3>
                  <p className="mt-1.5 font-sans text-sm text-brand-navy/75">
                    Distinctive visuals and narratives that earn high-intent attention.
                  </p>
                </div>
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-navy/60">
                    PILLAR 03
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-brand-navy">
                    Storefront Precision
                  </h3>
                  <p className="mt-1.5 font-sans text-sm text-brand-navy/75">
                    Shopify experiences engineered to convert traffic into loyalty.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
