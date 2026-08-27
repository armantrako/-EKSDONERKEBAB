export type MenuCategory = 'ALL' | 'KEBAB' | 'DURUM' | 'MAXI' | 'DONER_BOX' | 'DRINKS';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  priceNum: number;
  description: string;
  weight?: string;
  tag?: string;
  badge?: string;
  image: string;
  isPopular?: boolean;
}

export interface ComboItem {
  id: string;
  title: string;
  items: string[];
  price: string;
  badge: string;
  savings?: string;
  description: string;
  image: string;
}

export interface LocationItem {
  id: string;
  city: string;
  name: string;
  address: string;
  googleMapsQuery: string;
  korpaUrl?: string;
  hours?: string;
  rating?: number;
  isActive: boolean;
  notes?: string;
}

export interface ReviewItem {
  id: string;
  city: string;
  rating: number;
  source: string;
  highlight: string;
}

export interface StoryTimelineItem {
  year: string;
  title: string;
  description: string;
  highlight: string;
  image?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  message: string;
}
