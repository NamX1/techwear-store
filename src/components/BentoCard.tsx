import React from 'react';
import type { Product } from '../data/products';
import { useShop } from '../context/shopContext';
import { Plus, Heart } from 'lucide-react';
import { cn, formatRupiah } from '../lib/utils';

interface BentoProps {
  product: Product;
  className?: string;
  imageClassName?: string; // <--- Prop baru buat custom style gambar
}

export const BentoCard: React.FC<BentoProps> = ({ product, className, imageClassName }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className={cn("group relative overflow-hidden rounded-2xl md:rounded-3xl bg-zinc-900 border border-zinc-800", className)}>
      {/* Update di sini:
         1. Tambah 'imageClassName' ke dalam cn()
         2. Ubah opacity-80 jadi opacity-90 biar gambar lebih terang
         3. Tambah 'object-center' sebagai default kalau gak ada imageClassName
      */}
      <img 
        src={product.images[0]} 
        alt={product.name} 
        className={cn(
          "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-70",
          imageClassName || "object-center" 
        )}
        loading="lazy"
      />
      {/* Gradient overlay sedikit ditipisin */}
      <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent opacity-80" />
      
      {/* ... (Sisa kode tombol wishlist, text, dan tombol add cart SAMA PERSIS kayak sebelumnya) ... */}
      <button 
        onClick={(e) => {
            e.preventDefault(); 
            toggleWishlist(product.id);
        }}
        className="absolute top-4 right-4 z-20 p-2 md:p-3 rounded-full bg-black/20 backdrop-blur-md border border-white/10 hover:bg-neon hover:border-neon hover:text-black transition-all group/heart"
      >
        <Heart 
            size={18} 
            className={cn("transition-colors", isWishlisted ? "fill-neon text-neon group-hover/heart:fill-black group-hover/heart:text-black" : "text-white")} 
        />
      </button>

      <div className="absolute bottom-0 left-0 p-4 md:p-8 w-full flex justify-between items-end">
        <div className="flex-1 mr-4">
          <p className="text-[10px] md:text-xs font-mono text-neon mb-1 md:mb-2 uppercase tracking-widest">{product.category}</p>
          <h3 className="text-lg md:text-3xl font-black uppercase leading-[0.9] text-white mb-1 md:mb-2 truncate">{product.name}</h3>
          <p className="text-sm md:text-lg font-medium text-zinc-300 font-mono">
            {formatRupiah(product.price)}
          </p>
        </div>
        
        <button 
          onClick={() => addToCart(product, product.sizes[0], product.colors[0])}
          className="bg-neon text-black w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full hover:scale-110 hover:bg-white transition-all shadow-[0_0_15px_rgba(204,255,0,0.4)]"
        >
          <Plus size={20} className="md:w-6 md:h-6" />
        </button>
      </div>

      {product.isNew && (
        <div className="absolute top-4 left-4 z-10">
             <span className="px-2 py-1 md:px-3 md:py-1 bg-white text-black text-[10px] md:text-xs font-bold uppercase tracking-wider rounded-sm">
                New Drop
             </span>
        </div>
      )}
    </div>
  );
};