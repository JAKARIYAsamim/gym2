
export interface SocialProfile {
  platform: string;
  url: string;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  code: string;
  image: string;
  specialties: string[];
  stats: {
    exp: string;
    rating: string;
  };
  socials: SocialProfile[];
}

export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  tag: string;
  serial: string;
  specs: { label: string; value: string }[];
}

export interface PricingTier {
  id: string;
  name: string;
  code: string;
  priceMonth: number;
  priceYear: number;
  description: string;
  features: string[];
  highlight: boolean;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: string;
}

export type ReviewItem = Review; // Alias for dashboard templates

export interface ClassProgram {
  id: string;
  title: string;
  subtitle: string;
  trainer: string;
  image: string;
  intensity: number;
  duration: string;
  focus: string;
  description: string;
}

export interface EquipmentItem {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  stats: string[];
}

export interface GalleryItemData {
  src: string;
  title: string;
  meta: string;
}

export interface ScheduleItem {
  day: string;
  hours: string;
  status: string;
}

// --- CMS TYPES ---

export interface Section {
  id: string;
  type: 'Hero' | 'Marquee' | 'About' | 'Equipment' | 'Video' | 'Trainers' | 'Team' | 'Shop' | 'Pricing' | 'Gallery' | 'Location' | 'Reviews' | 'Contact';
  visible: boolean;
  content: any; // Dynamic content based on type
}

export interface NavLink {
  name: string;
  href: string;
}

export interface NavigationConfig {
  logoText: string;
  logoHighlight: string;
  logoSubtext: string;
  links: NavLink[];
}

export interface SiteConfig {
  themeColor: string; // RGB string "226 246 9"
  navigation: NavigationConfig;
  sections: Section[];
}

export interface FormSubmission {
  id: string;
  type: 'contact' | 'order' | 'membership';
  data: any;
  date: string;
}
