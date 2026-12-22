import type { PrincipleItem, ProcessStep, SocialLink } from "@/types";

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: "01",
    title: "Strategy Before Spending",
    description:
      "We audit positioning, offer clarity, and funnel readiness before deploying a single dollar into paid media.",
  },
  {
    number: "02",
    title: "Creativity With Purpose",
    description:
      "Every visual, headline, and motion cue is engineered to earn attention and guide buying intent—never decoration for its own sake.",
  },
  {
    number: "03",
    title: "Data-Backed Decisions",
    description:
      "We read customer behavior, creative fatigue, and cohort signals objectively so momentum is built on evidence, not guesswork.",
  },
  {
    number: "04",
    title: "Conversion-Focused Development",
    description:
      "Your Shopify storefront is your highest-leverage sales asset. We craft fast, intuitive digital flagships built to turn clicks into customers.",
  },
  {
    number: "05",
    title: "Long-Term Brand Growth",
    description:
      "Short-term spikes fade. We pair immediate acquisition discipline with brand equity that compounds over time.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discover",
    number: "01",
    title: "Discover",
    subtitle: "Deep Audit & Market Mapping",
    description:
      "We dissect your brand, unit economics, customer psychology, storefront friction, and competitive landscape to uncover the highest-leverage growth gaps.",
    deliverables: ["Brand & Funnel Audit", "Storefront UX Diagnostic", "Audience & Offer Mapping"],
  },
  {
    id: "strategize",
    number: "02",
    title: "Strategize",
    subtitle: "Architecture Before Execution",
    description:
      "We build a unified roadmap connecting channel mix, creative angles, and Shopify conversion priorities into one coherent growth system.",
    deliverables: ["Channel & Budget Blueprint", "Creative Testing Matrix", "CRO & Dev Roadmap"],
  },
  {
    id: "create",
    number: "03",
    title: "Create",
    subtitle: "Design, Content & Engineering",
    description:
      "Our creative and development teams produce scroll-stopping campaign assets, editorial social narratives, and custom Shopify experiences.",
    deliverables: ["Campaign Creative Suite", "Social Content Systems", "Custom Shopify Build"],
  },
  {
    id: "launch",
    number: "04",
    title: "Launch",
    subtitle: "Controlled Deployment",
    description:
      "We roll out campaigns and storefront releases with clean tracking, structured A/B hypotheses, and real-time QA across every touchpoint.",
    deliverables: ["Tracking & Pixel Verification", "Phased Campaign Rollout", "Storefront QA & Go-Live"],
  },
  {
    id: "optimize",
    number: "05",
    title: "Optimize",
    subtitle: "Compound & Scale",
    description:
      "We analyze performance signals weekly, retire underperforming angles, iterate winning creatives, and refine storefront conversion paths.",
    deliverables: ["Weekly Signal Reviews", "Creative Iteration Sprints", "Ongoing Funnel Refinement"],
  },
];

/**
 * Add verified social profile URLs here when available.
 * Empty array ensures no placeholder or fabricated social links are rendered.
 */
export const SOCIAL_LINKS: SocialLink[] = [];
