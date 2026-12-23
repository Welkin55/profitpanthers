"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header || prefersReducedMotion()) return;
    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(header, {
        y: -18,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, header);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen || !drawerRef.current || prefersReducedMotion()) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawerRef.current,
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
      );
      const validLinks = linksRef.current.filter(Boolean);
      gsap.fromTo(
        validLinks,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          delay: 0.08,
          ease: "power3.out",
        }
      );
    }, drawerRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  const handleMobileLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-brand-navy/10 bg-brand-white/95 py-2.5 backdrop-blur-md"
          : "border-b border-brand-navy/5 bg-brand-white/85 py-3.5 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 focus:outline-none"
          aria-label="Profit Panthers Home"
        >
          <div className="relative h-8 w-8 overflow-hidden rounded-sm border border-brand-navy/20 bg-brand-cream p-0.5 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="Profit Panthers Logo"
              fill
              sizes="32px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-sans text-xs font-medium tracking-[0.14em] text-brand-navy uppercase">
              Profit <span className="text-brand-yellow">Panthers</span>
            </span>
            <span className="mt-0.5 font-mono text-[9px] font-normal tracking-[0.2em] text-brand-navy/55 uppercase">
              Digital Growth
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-sans text-xs font-medium tracking-[0.06em] text-brand-navy/75 transition-colors duration-200 hover:text-brand-navy"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-yellow transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-sm border border-brand-navy bg-brand-yellow px-4 py-2 font-sans text-xs font-medium tracking-wide text-brand-navy transition-all duration-200 hover:bg-brand-navy hover:text-brand-white sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-brand-navy/20 text-brand-navy transition-colors hover:border-brand-yellow hover:bg-brand-yellow lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-x-0 top-[57px] bottom-0 z-40 flex flex-col justify-between bg-brand-white px-6 py-8 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                ref={(el) => {
                  linksRef.current[idx] = el;
                }}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="flex items-baseline justify-between border-b border-brand-navy/10 pb-3 font-sans text-lg font-medium tracking-tight text-brand-navy transition-colors hover:text-brand-yellow"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-4 w-4 text-brand-navy/40" />
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-brand-navy/15 pt-5">
            <a
              href="#contact"
              onClick={handleMobileLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-brand-yellow px-5 py-3 font-sans text-xs font-medium text-brand-navy transition-colors hover:bg-brand-navy hover:text-brand-white"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-center font-mono text-[11px] text-brand-navy/65">
              Marketing@profitpanthers.com
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
