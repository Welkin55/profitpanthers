import { ArrowUpRight, Mail } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

export default function FinalCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="bg-architectural-grid relative overflow-hidden border-t border-brand-cream/15 bg-brand-navy py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="relative rounded-sm border border-brand-yellow/35 bg-brand-black p-8 sm:p-14 lg:p-20">
          {/* Corner accents */}
          <div
            className="pointer-events-none absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-brand-yellow"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-brand-yellow"
            aria-hidden="true"
          />

          <Reveal>
            <span className="font-mono text-xs tracking-[0.22em] text-brand-yellow uppercase">
              08 // Start A Conversation
            </span>

            <h2
              id="final-cta-heading"
              className="mt-5 max-w-4xl font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-extrabold leading-[1.02] tracking-tight text-brand-white"
            >
              READY TO MAKE YOUR{" "}
              <span className="text-brand-yellow">NEXT MOVE?</span>
            </h2>

            <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-brand-cream/85 sm:text-lg">
              Tell us where your brand is today and where you want to take it.
              Whether you need sharper paid acquisition, stronger social
              presence, or a high-converting Shopify storefront, let&apos;s map
              your next stage of growth.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <a
                href="mailto:Marketing@profitpanthers.com?subject=Growth%20Inquiry%20%E2%80%94%20Profit%20Panthers"
                className="group inline-flex items-center gap-3 rounded-sm bg-brand-yellow px-8 py-4 font-sans text-base font-bold tracking-wide text-brand-black transition-all duration-200 hover:bg-brand-cream"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="mailto:Marketing@profitpanthers.com"
                className="inline-flex items-center gap-3 rounded-sm border border-brand-cream/25 px-6 py-4 font-mono text-sm text-brand-cream transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow"
              >
                <Mail className="h-4 w-4 text-brand-yellow" />
                <span>Marketing@profitpanthers.com</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
