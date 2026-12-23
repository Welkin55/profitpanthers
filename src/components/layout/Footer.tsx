"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const FOOTER_LINKS = [
  { label: "Home", href: "#home", ready: true },
  { label: "About", href: "#about", ready: false },
  { label: "Services", href: "#services", ready: false },
  { label: "Work", href: "#work", ready: false },
  { label: "Contact", href: "#footer", ready: true },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: footer,
          start: "top 88%",
          once: true,
        },
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="w-full bg-brand-navy pt-16 pb-10 text-brand-white sm:pt-20 sm:pb-12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-brand-white/15 pb-14 md:grid-cols-12">
          {/* Brand Identity & Short Description */}
          <div className="footer-reveal md:col-span-5">
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-brand-white/20 bg-[#E6D5B8] p-0.5">
                <Image
                  src="/images/logo.png"
                  alt="Profit Panthers Logo"
                  fill
                  sizes="40px"
                  className="object-contain"
                />
              </div>
              <span className="font-sans text-xs font-medium tracking-[0.18em] text-brand-white uppercase">
                Profit Panthers
              </span>
            </a>

            <p className="mt-5 max-w-sm font-sans text-xs leading-relaxed font-normal text-brand-white/70 sm:text-[13px]">
              A digital growth agency combining performance marketing, social
              media and Shopify development to help ambitious brands grow with
              purpose.
            </p>
          </div>

          {/* Navigation */}
          <div className="footer-reveal md:col-span-3">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] text-brand-yellow uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (!link.ready) e.preventDefault();
                    }}
                    className="font-sans text-xs font-normal text-brand-white/80 transition-colors duration-200 hover:text-brand-yellow sm:text-[13px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="footer-reveal md:col-span-4">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] text-brand-yellow uppercase">
              Inquiries
            </h3>
            <p className="mt-5 font-sans text-xs leading-relaxed font-normal text-brand-white/70 sm:text-[13px]">
              Ready to discuss your next growth initiative? Reach our team
              directly.
            </p>
            <a
              href="mailto:Marketing@profitpanthers.com"
              className="group mt-4 inline-flex items-center gap-2 border-b border-brand-yellow/40 pb-1 font-sans text-xs font-normal text-brand-white transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow sm:text-[13px]"
            >
              <Mail className="h-3.5 w-3.5 text-brand-yellow" />
              <span>Marketing@profitpanthers.com</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-brand-yellow transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="footer-reveal mt-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="font-sans text-[11px] font-normal text-brand-white/55">
            &copy; {currentYear} PROFIT PANTHERS. All rights reserved.
          </p>
          <span className="font-sans text-[11px] font-normal text-brand-white/45">
            Digital Growth Agency
          </span>
        </div>
      </div>
    </footer>
  );
}
