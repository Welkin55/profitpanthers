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
    <footer className="border-t border-brand-navy bg-brand-navy pt-14 pb-8 text-brand-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-brand-white/15 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="relative h-9 w-9 overflow-hidden rounded-sm border border-brand-white/25 bg-brand-cream p-0.5">
                <Image
                  src="/images/logo.png"
                  alt="Profit Panthers Logo"
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-sans text-xs font-medium tracking-[0.14em] text-brand-white uppercase">
                  Profit <span className="text-brand-yellow">Panthers</span>
                </span>
                <span className="mt-0.5 font-mono text-[9px] font-normal tracking-[0.2em] text-brand-white/65 uppercase">
                  Digital Growth Agency
                </span>
              </div>
            </a>

            <p className="mt-4 max-w-sm font-sans text-xs leading-relaxed font-normal text-brand-white/75">
              A digital growth and creative agency combining performance
              marketing, social media strategy, and Shopify engineering to turn
              ambition into profitable growth.
            </p>

            <a
              href="mailto:Marketing@profitpanthers.com"
              className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs font-normal text-brand-yellow transition-colors hover:text-brand-white"
            >
              <span>Marketing@profitpanthers.com</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] font-medium tracking-[0.18em] text-brand-white/60 uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-sans text-xs font-normal text-brand-white/80 transition-colors hover:text-brand-yellow"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[10px] font-medium tracking-[0.18em] text-brand-white/60 uppercase">
              Core Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICES.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="font-sans text-xs font-normal text-brand-white/80 transition-colors hover:text-brand-yellow"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>

            {SOCIAL_LINKS.length > 0 && (
              <div className="mt-7">
                <h4 className="font-mono text-[10px] font-medium tracking-[0.18em] text-brand-white/60 uppercase">
                  Connect
                </h4>
                <div className="mt-3 flex flex-wrap gap-4">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-xs font-normal text-brand-white/80 transition-colors hover:text-brand-yellow"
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
        <div className="mt-7 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] font-normal text-brand-white/60">
            &copy; {currentYear} PROFIT PANTHERS. All rights reserved.
          </p>
          <p className="font-mono text-[11px] font-normal text-brand-white/50">
            profitpanthers.com
          </p>
        </div>
      </div>
    </footer>
  );
}
