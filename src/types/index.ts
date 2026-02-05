// src/types/index.ts
export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  sizes: string[];
  colors: string[];
  images: string[];
  isNew: boolean;
  isSale: boolean;
  rating: number;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export type SortOption = 'newest' | 'price-low-high' | 'price-high-low';