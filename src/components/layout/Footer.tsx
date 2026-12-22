import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/process";

const FOOTER_NAV = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const FOOTER_SERVICES = [
  "Performance Marketing",
  "Social Media Marketing",
  "Shopify Development",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-brand-cream/15 bg-brand-black pt-16 pb-10 text-brand-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-brand-cream/15 pb-14 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="relative h-11 w-11 overflow-hidden rounded-sm border border-brand-cream/30 bg-brand-cream p-0.5">
                <Image
                  src="/images/logo.png"
                  alt="Profit Panthers Logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-extrabold tracking-tight text-brand-white">
                  PROFIT <span className="text-brand-yellow">PANTHERS</span>
                </span>
                <span className="font-mono text-[10px] tracking-[0.22em] text-brand-cream/70 uppercase">
                  Digital Growth Agency
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-sm font-sans text-sm leading-relaxed text-brand-cream/75">
              A digital growth and creative agency combining performance
              marketing, social media strategy, and Shopify engineering to turn
              ambition into profitable growth.
            </p>

            <a
              href="mailto:Marketing@profitpanthers.com"
              className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-brand-yellow transition-colors hover:text-brand-cream"
            >
              <span>Marketing@profitpanthers.com</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs tracking-[0.2em] text-brand-cream/60 uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-sans text-sm text-brand-white/80 transition-colors hover:text-brand-yellow"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs tracking-[0.2em] text-brand-cream/60 uppercase">
              Core Services
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="font-sans text-sm text-brand-white/80 transition-colors hover:text-brand-yellow"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>

            {SOCIAL_LINKS.length > 0 && (
              <div className="mt-8">
                <h4 className="font-mono text-xs tracking-[0.2em] text-brand-cream/60 uppercase">
                  Connect
                </h4>
                <div className="mt-3 flex flex-wrap gap-4">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-sm text-brand-white/80 transition-colors hover:text-brand-yellow"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-brand-cream/60">
            &copy; {currentYear} PROFIT PANTHERS. All rights reserved.
          </p>
          <p className="font-mono text-xs text-brand-cream/50">
            profitpanthers.com
          </p>
        </div>
      </div>
    </footer>
  );
}
