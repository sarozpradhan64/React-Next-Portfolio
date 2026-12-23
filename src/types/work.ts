// work data model
export interface WorkArchitecture {
  backend?: string;
  frontend?: string;
  database?: string;
  infrastructure?: string;
}

export interface Work {
  title: string;
  slug: string;
  type: string;
  year: number;
  href: string | null;
  source: string | null;
  image: string;
  description: string;
  role: string;
  stacks: string[];
  is_featured: boolean;
  company?: string;
  impact_summary?: string;
  overview?: string;
  architecture?: WorkArchitecture;
  keyFeatures?: string[];
}
