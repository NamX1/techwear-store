// src/data/products.ts

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  sizes: string[];
  colors: string[];
  images: string[];
  isNew: boolean;
  // TAMBAHAN BARU: Properti untuk menentukan bentuk grid
  imageShape: 'tall' | 'wide' | 'standard'; 
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Tech Trench Coat',
    price: 1250000,
    category: 'Outerwear',
    sizes: ['M', 'L', 'XL'],
    colors: ['Black'],
    // Gambar TALL (Tinggi), cocok buat portrait full body
    images: ['https://images.unsplash.com/photo-1605908502724-9093a79a1b39?q=80&w=800&auto=format&fit=crop'],
    isNew: true,
    imageShape: 'tall', // <--- SET JADI TALL
  },
  {
    id: '2',
    name: 'Modular Utility Vest',
    price: 450000,
    category: 'Vest',
    sizes: ['All Size'],
    colors: ['Black', 'Olive'],
    // Gambar WIDE (Lebar), cocok buat hero section
    images: ['https://techwear-outfits.com/cdn/shop/products/techwear-coat-techwear-558.webp?v=1674843021&width=600'],
    isNew: false,
    imageShape: 'standard', // <--- SET JADI WIDE
  },
  {
    id: '3',
    name: 'Techwear Jogger Pants',
    price: 185000,
    category: 'T-Shirt',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Grey'],
    images: ['https://techwear-outfits.com/cdn/shop/files/techwear-joggers-techwear-624.webp?v=1696523058&width=600'],
    isNew: false,
    imageShape: 'standard', // Standard box
  },
  {
    id: '4',
    name: 'Techwear Pantskirt',
    price: 550000,
    category: 'Pants',
    sizes: ['30', '32', '34'],
    colors: ['Black'],
    // Gambar TALL lagi
    images: ['https://techwear-outfits.com/cdn/shop/files/techwear-pantskirt-techwear-334.webp?v=1724408553&width=600'],
    isNew: true,
    imageShape: 'tall',
  },
  {
    id: '5',
    name: 'Techwear Backpack',
    price: 850000,
    category: 'Jacket',
    sizes: ['L', 'XL'],
    colors: ['Silver/Black'],
    images: ['https://techwear-outfits.com/cdn/shop/files/black-techwear-backpack-techwear-831.webp?v=1752215068&width=600'],
    isNew: false,
    imageShape: 'standard',
  },
    {
    id: '6',
    name: 'Techwear Cross Cap',
    price: 1200000,
    category: 'Accessories',
    sizes: ['One Size'],
    colors: ['Black'],
    // Gambar WIDE lagi
    images: ['https://techwear-outfits.com/cdn/shop/products/cross-cap-techwear-815.webp?v=1674839846&width=600'],
    isNew: false,
    imageShape: 'standard',
  },
];