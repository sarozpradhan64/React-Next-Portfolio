import { LucideIcon } from "lucide-react";

export interface CapabilityPillar {
  title: string;
  description: string;
}

export interface CapabilityCaseStudy {
  title: string;
  slug?: string;
  description: string;
}

export interface Capability {
  title: string;
  slug: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  overview: string;
  pillars: CapabilityPillar[];
  deliverables: string[];
  caseStudies: CapabilityCaseStudy[];
}
