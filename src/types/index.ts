export interface ClientSlot {
  id: string;
  slotNumber: string;
  /** Populate with actual brand name when assets are provided */
  name: string | null;
  /** Populate with path under /public/images/clients/ when provided */
  logoPath: string | null;
  category: string;
  status: "onboarding" | "active";
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  accentLabel: string;
  iconName: "trending-up" | "share-2" | "shopping-bag";
}

export interface ProjectSlot {
  id: string;
  index: string;
  /** Populate with actual brand name when provided */
  clientName: string | null;
  title: string;
  category: "Performance Marketing" | "Social Media Marketing" | "Shopify Development" | "Full-Funnel Growth";
  scope: string[];
  summary: string;
  /** Optional path under /public/images/projects/ */
  imagePath: string | null;
  featured: boolean;
  status: "awaiting-assets" | "published";
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
