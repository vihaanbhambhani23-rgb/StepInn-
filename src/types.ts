export interface Brand {
  id: string;
  name: string;
  logoUrl?: string;
  imageUrl?: string;
  description: string;
  style: string; // design accents
}

export interface ProductItem {
  id: string;
  name: string;
  category: 'men' | 'women' | 'kids' | 'sports' | 'casual' | 'sandals';
  categoryLabel: string;
  brand: string;
  imageUrl: string;
  priceRange?: string; // Showcase realistic premium rating, e.g. "Premium Range" or "Value Collection"
  description: string;
  tag: string; // e.g. "Trending", "New Arrival", "Bestseller"
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
