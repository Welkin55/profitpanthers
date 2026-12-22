import type { ProjectSlot } from "@/types";

/**
 * Editable portfolio showcase data for Profit Panthers' brand engagements.
 * Add verified client names, summaries, and imagery under /public/images/projects/ as assets are finalized.
 */
export const SELECTED_PROJECTS: ProjectSlot[] = [
  {
    id: "engagement-01",
    index: "01",
    clientName: null,
    title: "D2C Flagship & Full-Funnel Scale",
    category: "Full-Funnel Growth",
    scope: ["Shopify Development", "Performance Marketing", "Creative Direction"],
    summary:
      "End-to-end storefront architecture paired with structured paid acquisition creative testing. Brand assets and verified case documentation are currently being prepared.",
    imagePath: null,
    featured: true,
    status: "awaiting-assets",
  },
  {
    id: "engagement-02",
    index: "02",
    clientName: null,
    title: "High-Velocity Paid Media Engine",
    category: "Performance Marketing",
    scope: ["Paid Social", "Search Strategy", "Landing Experience"],
    summary:
      "Audience segmentation and iterative ad-creative sprints built around sustainable acquisition efficiency. Official brand visuals pending client release.",
    imagePath: null,
    featured: false,
    status: "awaiting-assets",
  },
  {
    id: "engagement-03",
    index: "03",
    clientName: null,
    title: "Editorial Social Identity & Launch",
    category: "Social Media Marketing",
    scope: ["Content System", "Art Direction", "Campaign Rollout"],
    summary:
      "Distinctive visual language and organic social cadence designed to elevate brand perception and launch readiness.",
    imagePath: null,
    featured: false,
    status: "awaiting-assets",
  },
  {
    id: "engagement-04",
    index: "04",
    clientName: null,
    title: "Custom Shopify Commerce Experience",
    category: "Shopify Development",
    scope: ["Custom UI/UX", "Theme Engineering", "CRO Architecture"],
    summary:
      "Bespoke Shopify storefront engineered for mobile-first merchandising, rapid page loads, and frictionless checkout journeys.",
    imagePath: null,
    featured: true,
    status: "awaiting-assets",
  },
];
