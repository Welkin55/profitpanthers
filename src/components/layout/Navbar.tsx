"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Menu,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";

const SERVICES_ITEMS = [
  { label: "Performance Marketing", href: "#services-performance" },
  { label: "Social Media Marketing", href: "#services-social" },
  { label: "Influencer Marketing", href: "#services-influencer" },
  { label: "Shopify Development", href: "#services-shopify" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home", ready: true },
  { label: "About", href: "#about", ready: false },
  { label: "Services", href: "#services", ready: false, hasDropdown: true },
  { label: "Graphic Portfolio", href: "#graphic-portfolio", ready: false },
  { label: "Contact Us", href: "#footer", ready: true },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownMenuRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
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
        y: -12,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, header);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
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
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" }
      );
    }, drawerRef);

    return () => ctx.revert();
  }, [mobileOpen]);

  // GSAP dropdown entrance
  useEffect(() => {
    const menu = dropdownMenuRef.current;
    if (!menu || !servicesOpen || prefersReducedMotion()) return;

    ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        menu,
        { opacity: 0, y: -6, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.24,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, menu);

    return () => ctx.revert();
  }, [servicesOpen]);

  useEffect(() => {
    if (!servicesOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [servicesOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const openDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setServicesOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    ready: boolean
  ) => {
    if (!ready) {
      event.preventDefault();
    }
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-transparent py-3"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* LEFT: Transparent Navbar Logo using /images/logot.png */}
        <a
          href="#home"
          className="group inline-flex items-center focus:outline-none"
          aria-label="Profit Panthers Home"
        >
          <Image
            src="/images/logot.png"
            alt="Profit Panthers"
            width={64}
            height={64}
            className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
            priority
          />
        </a>

        {/* CENTER: Floating Curved Glassmorphic Pill (ONLY this container has glass effect) */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden items-center gap-0.5 rounded-full border px-3 py-1.5 transition-all duration-300 lg:flex ${
            scrolled
              ? "border-white/80 bg-brand-white/85 shadow-[0_8px_30px_-10px_rgba(11,40,69,0.18)] backdrop-blur-xl"
              : "border-white/20 bg-white/10 backdrop-blur-md"
          }`}
        >
          {NAV_LINKS.map((link) => {
            if (link.hasDropdown) {
              return (
                <div
                  key={link.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 font-sans text-xs font-normal tracking-wide transition-colors duration-200 focus:outline-none ${
                      scrolled
                        ? servicesOpen
                          ? "bg-brand-navy/5 text-brand-navy"
                          : "text-brand-navy/85 hover:bg-brand-navy/[0.04] hover:text-brand-navy"
                        : servicesOpen
                          ? "bg-white/15 text-white"
                          : "text-white/90 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-200 ${
                        servicesOpen
                          ? "rotate-180 text-brand-yellow"
                          : scrolled
                            ? "text-brand-navy/55"
                            : "text-white/70"
                      }`}
                    />
                  </button>

                  {servicesOpen && (
                    <div
                      className="absolute top-full left-0 right-0 h-3"
                      aria-hidden="true"
                    />
                  )}

                  {/* Floating Services Dropdown */}
                  <div
                    ref={dropdownMenuRef}
                    role="menu"
                    aria-label="What We Do"
                    className={`absolute top-[calc(100%+10px)] left-1/2 w-64 -translate-x-1/2 rounded-xl border border-brand-navy/10 bg-brand-white p-2.5 shadow-[0_18px_40px_-14px_rgba(11,40,69,0.16)] ${
                      servicesOpen
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0"
                    }`}
                  >
                    <p className="px-3 pt-1 pb-2 font-sans text-[10px] font-medium tracking-[0.18em] text-brand-navy/55 uppercase">
                      WHAT WE DO
                    </p>
                    <ul className="space-y-0.5">
                      {SERVICES_ITEMS.map((service) => (
                        <li key={service.label} role="none">
                          <a
                            href={service.href}
                            role="menuitem"
                            tabIndex={servicesOpen ? 0 : -1}
                            onClick={(e) => {
                              e.preventDefault();
                              setServicesOpen(false);
                            }}
                            className="group flex items-center justify-between rounded-lg px-3 py-2.5 font-sans text-xs font-normal text-brand-navy transition-colors duration-150 hover:bg-brand-grey"
                          >
                            <span className="transition-colors duration-150 group-hover:text-brand-navy">
                              {service.label}
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }

            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.ready)}
                className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-normal tracking-wide transition-colors duration-200 ${
                  scrolled
                    ? "text-brand-navy/85 hover:bg-brand-navy/[0.04] hover:text-brand-navy"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* RIGHT: Refined Account & Cart Icons (transparent surrounding area) */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Account"
            title="Account"
            className={`inline-flex items-center justify-center p-2 transition-colors duration-200 hover:text-brand-yellow focus:outline-none ${
              scrolled ? "text-brand-navy" : "text-white"
            }`}
          >
            <UserRound className="h-[18px] w-[18px]" strokeWidth={1.65} />
          </button>

          <button
            type="button"
            aria-label="Cart"
            title="Cart"
            className={`inline-flex items-center justify-center p-2 transition-colors duration-200 hover:text-brand-yellow focus:outline-none ${
              scrolled ? "text-brand-navy" : "text-white"
            }`}
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.65} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex items-center justify-center p-2 transition-colors duration-200 hover:text-brand-yellow focus:outline-none lg:hidden ${
              scrolled ? "text-brand-navy" : "text-white"
            }`}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.65} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.65} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          ref={drawerRef}
          className="fixed inset-x-0 top-[72px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto border-t border-brand-navy/10 bg-brand-white px-6 py-7 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              if (link.hasDropdown) {
                return (
                  <div
                    key={link.label}
                    className="border-b border-brand-navy/10 py-2"
                  >
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex w-full items-center justify-between py-2 font-sans text-sm font-normal text-brand-navy"
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-brand-navy/60 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180 text-brand-yellow" : ""
                        }`}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mt-1 pb-2 pl-3">
                        <p className="pb-1.5 font-sans text-[10px] font-medium tracking-[0.18em] text-brand-navy/50 uppercase">
                          WHAT WE DO
                        </p>
                        <ul className="space-y-1">
                          {SERVICES_ITEMS.map((service) => (
                            <li key={service.label}>
                              <a
                                href={service.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setMobileOpen(false);
                                }}
                                className="flex items-center gap-2.5 py-2 font-sans text-xs font-normal text-brand-body transition-colors hover:text-brand-navy"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
                                <span>{service.label}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.ready)}
                  className="border-b border-brand-navy/10 py-4 font-sans text-sm font-normal text-brand-navy transition-colors hover:text-brand-navy/70"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="border-t border-brand-navy/10 pt-5">
            <p className="font-sans text-xs font-normal text-brand-body">
              Marketing@profitpanthers.com
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
