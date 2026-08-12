export interface ModuleItem {
  id: number;
  title: string;
  description: string;
  iconName?: string;
  badge?: string;
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
  iconName: string;
}

export interface BeliefCardItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ToolItem {
  name: string;
  role: string;
  iconName: string;
  color: string;
}

export interface ComplementaryMaterial {
  title: string;
  description: string;
  badge: string;
  iconName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SalesConfig {
  kiwifyCheckoutUrl: string;
  productTitle: string;
  price: string;
  guaranteeDays: number;
  productBadge: string;
  headline: string;
  subheadline: string;
  brandOwner: string;
  contactEmail: string;
  whatsappSupportUrl?: string;
}
