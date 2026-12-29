export type ServiceId =
  | "starter-website"
  | "full-website"
  | "ai-agents-cloud-crm"
  | "cybersecurity"
  | "data-analytics";

export interface ServicePackage {
  id: ServiceId;
  shortTitle: string;
  title: string;
  badge?: string;
  pricingLabel: string;
  pricingType: "starting" | "custom";
  indicativeUsd: number;
  summary: string;
  features: string[];
  highlighted?: boolean;
  mutuallyExclusiveGroup?: "website";
  idealFor: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & Agents" | "Healthcare AI" | "Security & FinTech" | "Automation & CRM";
  status: "Completed Project" | "Prototype" | "Concept Project";
  description: string;
  features: string[];
  techStack: string[];
  architecture: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  liveDemoLabel: string;
}

export interface PaymentMethod {
  id: "gpay" | "paypal" | "wise" | "stripe" | "payoneer" | "paytm";
  name: string;
  subtitle: string;
  description: string;
  regions: string;
  currencies: string;
  integrationType: "Hosted Checkout" | "Approved Payment Link" | "Merchant Instructions";
  configuredEnvKey: string;
}

export interface PaymentMilestone {
  step: number;
  percentage: number;
  title: string;
  timing: string;
  quote: string;
  process: string[];
  deliverableNote: string;
}

export interface TechCategory {
  title: string;
  subtitle: string;
  items: string[];
}

export type PaymentStatusStage =
  | "Payment Pending"
  | "Advance Received"
  | "Demo Payment Received"
  | "Final Payment Received"
  | "Project Completed";

export interface EnquiryPayload {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  country: string;
  businessWebsite?: string;
  requiredService: string;
  budgetUsd: string;
  deliveryTimeline: string;
  preferredContactMethod: string;
  projectRequirements: string;
  consent: boolean;
}
