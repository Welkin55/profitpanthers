import type { ServiceItem } from "@/types";

export const SERVICES: ServiceItem[] = [
  {
    id: "performance-marketing",
    index: "01",
    title: "Performance Marketing",
    tagline: "Precision acquisition engineered for measurable commercial return.",
    description:
      "We structure full-funnel paid media systems across Meta, Google, and emerging acquisition channels—aligning creative testing, audience architecture, and unit economics before scaling spend.",
    capabilities: [
      "Paid Social & Search Architecture",
      "Creative Testing Frameworks",
      "Funnel & Landing Page Alignment",
      "Attribution & Unit-Economics Discipline",
    ],
    accentLabel: "ACQUISITION",
    iconName: "trending-up",
  },
  {
    id: "social-media-marketing",
    index: "02",
    title: "Social Media Marketing",
    tagline: "Cultural relevance and visual authority that compound brand demand.",
    description:
      "Attention is earned through distinctive storytelling, not generic templates. We craft editorial content systems, short-form narratives, and community momentum that make brands unmistakable.",
    capabilities: [
      "Brand Voice & Visual Direction",
      "Short-Form Video & Editorial Production",
      "Content Calendars & Campaign Launches",
      "Community & Organic Growth Systems",
    ],
    accentLabel: "BRAND EQUITY",
    iconName: "share-2",
  },
  {
    id: "shopify-development",
    index: "03",
    title: "Shopify Development",
    tagline: "High-converting digital flagships built for speed, craft, and scale.",
    description:
      "Traffic only matters when your storefront converts. We design and engineer bespoke Shopify experiences with refined UX, fast performance, and intentional merchandising architecture.",
    capabilities: [
      "Custom Theme & Storefront Architecture",
      "Conversion-Focused UX/UI Design",
      "Speed & Core Web Vitals Optimization",
      "App Integrations & Checkout Flows",
    ],
    accentLabel: "COMMERCE",
    iconName: "shopping-bag",
  },
];
