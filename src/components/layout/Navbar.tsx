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
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" }
      );
      const validLinks = linksRef.current.filter(Boolean);
      gsap.fromTo(
        validLinks,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-navy/95 border-b border-brand-cream/15 py-3 backdrop-blur-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Profit Panthers Home"
        >
          <div className="relative h-10 w-10 overflow-hidden rounded-sm border border-brand-cream/30 bg-brand-cream p-0.5 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="Profit Panthers Logo"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-extrabold tracking-tight text-brand-white sm:text-lg">
              PROFIT <span className="text-brand-yellow">PANTHERS</span>
            </span>
            <span className="font-mono text-[10px] tracking-[0.22em] text-brand-cream/75 uppercase">
              Digital Growth
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative font-sans text-sm font-medium tracking-wide text-brand-white/80 transition-colors duration-200 hover:text-brand-yellow"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-brand-yellow transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-sm bg-brand-yellow px-5 py-2.5 font-sans text-sm font-bold tracking-wide text-brand-black transition-all duration-200 hover:bg-brand-cream sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-brand-cream/25 text-brand-white transition-colors hover:border-brand-yellow hover:text-brand-yellow lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-x-0 top-[65px] bottom-0 z-40 flex flex-col justify-between bg-brand-navy px-6 py-10 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                ref={(el) => {
                  linksRef.current[idx] = el;
                }}
                href={link.href}
                onClick={handleMobileLinkClick}
                className="flex items-baseline justify-between border-b border-brand-cream/10 pb-4 font-display text-3xl font-bold tracking-tight text-brand-white transition-colors hover:text-brand-yellow"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-brand-cream/50">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-4 border-t border-brand-cream/15 pt-6">
            <a
              href="#contact"
              onClick={handleMobileLinkClick}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-brand-yellow px-6 py-4 font-sans text-base font-bold text-brand-black transition-colors hover:bg-brand-cream"
            >
              <span>Let&apos;s Talk Growth</span>
              <ArrowUpRight className="h-5 w-5" />
            </a>
            <p className="text-center font-mono text-xs text-brand-cream/70">
              Marketing@profitpanthers.com
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
