"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { ensureGsapRegistered, gsap, prefersReducedMotion } from "@/lib/gsap";
import { useCanRender3D, useReducedMotion } from "@/hooks/useReducedMotion";

const HeroLogo3D = dynamic(() => import("@/components/three/HeroLogo3D"), {
  ssr: false,
  loading: () => <FooterLogoFallback />,
});

function FooterLogoFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-32 w-32">
        <Image
          src="/images/logo.png"
          alt="Profit Panthers"
          fill
          sizes="128px"
          className="object-contain"
        />
      </div>
    </div>
  );
}

const QUICK_LINKS = [
  { label: "Home", href: "#home", ready: true },
  { label: "About", href: "#about", ready: false },
  { label: "Services", href: "#services", ready: false },
  { label: "Graphic Portfolio", href: "#graphic-portfolio", ready: false },
  { label: "Contact Us", href: "#footer", ready: true },
];

const SERVICES_LINKS = [
  { label: "Performance Marketing", href: "#services-performance" },
  { label: "Social Media Marketing", href: "#services-social" },
  { label: "Influencer Marketing", href: "#services-influencer" },
  { label: "Shopify Development", href: "#services-shopify" },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const canRender3D = useCanRender3D();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(".footer-reveal", {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: footer,
          start: "top bottom",
          once: true,
        },
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  const updateSpotlight = (clientX: number, clientY: number) => {
    const footer = footerRef.current;
    if (!footer || reducedMotion) return;
    const rect = footer.getBoundingClientRect();
    footer.style.setProperty("--spot-x", `${clientX - rect.left}px`);
    footer.style.setProperty("--spot-y", `${clientY - rect.top}px`);
    footer.style.setProperty("--spot-opacity", "1");
  };

  const hideSpotlight = () => {
    const footer = footerRef.current;
    if (!footer) return;
    footer.style.setProperty("--spot-opacity", "0");
  };

  return (
    <footer
      id="footer"
      ref={footerRef}
      onMouseMove={(e) => updateSpotlight(e.clientX, e.clientY)}
      onMouseLeave={hideSpotlight}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) updateSpotlight(touch.clientX, touch.clientY);
      }}
      onTouchEnd={hideSpotlight}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#05080D] to-[#0B2845] pt-8 pb-5 text-brand-white sm:pt-10 sm:pb-6"
      style={
        {
          "--spot-x": "50%",
          "--spot-y": "50%",
          "--spot-opacity": "0",
        } as React.CSSProperties
      }
    >
      {/* Subtle Interactive Radial Flashlight Effect */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: "var(--spot-opacity)",
            background:
              "radial-gradient(420px circle at var(--spot-x) var(--spot-y), rgba(255, 194, 14, 0.09), rgba(255, 255, 255, 0.04) 40%, transparent 72%)",
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 border-b border-brand-white/15 pb-7 sm:grid-cols-2 lg:grid-cols-12">
          {/* LEFT COLUMN — BRAND IDENTITY */}
          <div className="footer-reveal flex flex-col items-center text-center sm:items-start sm:text-left lg:col-span-4">
            <div className="flex h-36 w-36 items-center justify-center sm:h-40 sm:w-40">
              {canRender3D ? (
                <HeroLogo3D
                  scale={0.9}
                  extrudeDepth={0.12}
                  rotationSpeed={0.32}
                  interactive={false}
                  showShadow={false}
                />
              ) : (
                <FooterLogoFallback />
              )}
            </div>
            <p className="mt-2 max-w-xs font-sans text-xs leading-relaxed font-normal text-brand-white/75 sm:text-[13px]">
              Turning ambition into meaningful business growth.
            </p>
          </div>

          {/* SECOND COLUMN — QUICK LINKS */}
          <div className="footer-reveal lg:col-span-2">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] text-brand-yellow uppercase">
              QUICK LINKS
            </h3>
            <ul className="mt-3.5 space-y-2">
              {QUICK_LINKS.map((link) => (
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

          {/* THIRD COLUMN — SERVICES */}
          <div className="footer-reveal lg:col-span-3">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] text-brand-yellow uppercase">
              SERVICES
            </h3>
            <ul className="mt-3.5 space-y-2">
              {SERVICES_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => e.preventDefault()}
                    className="font-sans text-xs font-normal text-brand-white/80 transition-colors duration-200 hover:text-brand-yellow sm:text-[13px]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* FOURTH COLUMN — CONNECT WITH US */}
          <div className="footer-reveal lg:col-span-3">
            <h3 className="font-sans text-[11px] font-medium tracking-[0.18em] text-brand-yellow uppercase">
              CONNECT WITH US
            </h3>

            <div className="mt-3.5 flex items-center gap-3">
              <span
                aria-label="Instagram"
                title="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-white/15 text-brand-white/75 transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </span>
              <span
                aria-label="Facebook"
                title="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-white/15 text-brand-white/75 transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </span>
              <span
                aria-label="LinkedIn"
                title="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-white/15 text-brand-white/75 transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </span>
              <a
                href="mailto:Marketing@profitpanthers.com"
                aria-label="Email Profit Panthers"
                title="Email Profit Panthers"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-white/15 text-brand-white/75 transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.65} />
              </a>
            </div>

            <a
              href="mailto:Marketing@profitpanthers.com"
              className="group mt-4 inline-flex items-center gap-2 border-b border-brand-yellow/40 pb-1 font-sans text-xs font-normal text-brand-white transition-colors duration-200 hover:border-brand-yellow hover:text-brand-yellow sm:text-[13px]"
            >
              <span>Marketing@profitpanthers.com</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-brand-yellow transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="footer-reveal mt-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p className="font-sans text-[11px] font-normal text-brand-white/55">
            Copyright &copy; 2026 Profit Panthers.
          </p>
          <a
            href="#home"
            className="font-sans text-[11px] font-normal text-brand-white/65 transition-colors duration-200 hover:text-brand-yellow"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
