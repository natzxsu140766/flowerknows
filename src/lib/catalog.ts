export interface Collection {
  id: string;
  name: string;
  tagline: string;
  description: string;
  theme: string;
  accent: string;
  bg: string;
  featured: boolean;
  sort_order: number;
}

export interface Product {
  id: string;
  name: string;
  collection_id: string;
  category: string;
  description: string;
  details: string;
  price: number;
  price_verified: boolean;
  badge: string | null;
  popular: boolean;
  sort_order: number;
  image_url: string | null;
}

export const CATEGORIES: { id: string; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'lipstick', label: 'Lipstick' },
  { id: 'lip-gloss', label: 'Lip Gloss' },
  { id: 'blush', label: 'Blush' },
  { id: 'eyeshadow', label: 'Eyeshadow Palettes' },
  { id: 'highlighter', label: 'Highlighter' },
  { id: 'powder', label: 'Powder' },
  { id: 'accessories', label: 'Other Cosmetics' },
];

export function categoryLabel(id: string): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}
