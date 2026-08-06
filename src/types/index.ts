export type CursorVariant = 'default' | 'magnetic' | 'view' | 'explore' | 'play' | 'drag' | 'link' | 'hidden';

export interface CursorState {
  variant: CursorVariant;
  text: string | null;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
  metric: string;
  link: string;
  year: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  energyType: 'blue' | 'purple' | 'cyan' | 'indigo' | 'gold';
  energyColor: string;
  features: string[];
  specs: { label: string; value: string }[];
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  deliverables: string[];
}

export interface AiNetworkNode {
  id: string;
  label: string;
  category: string;
  description: string;
  connections: string[];
  metric: string;
  color: string;
}

export interface FlagshipModel {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  stats: { label: string; value: string }[];
  tags: string[];
  color: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  badge: string;
  stats: string;
}
