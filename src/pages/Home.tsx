// src/pages/Home.tsx
import { useState, useMemo } from 'react';
import { products } from '../data/products';
import { BentoCard } from '../components/BentoCard';

export const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = useMemo(() => {
    return selectedCategory === "All" ? products : products.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="min-h-screen pt-28 md:pt-36 pb-20 px-4 md:px-8 max-w-400 mx-auto overflow-hidden">
      
      {/* Header Section (SAMA SEPERTI SEBELUMNYA) */}
      <header className="mb-8 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <p className="text-neon font-mono mb-2 uppercase tracking-widest text-xs md:text-sm">Fall / Winter 2026</p>
          <h1 className="text-5xl md:text-9xl font-black uppercase tracking-tighter leading-[0.9] text-white mb-4">
            Urban<br /><span className="text-transparent bg-clip-text bg-linear-to-r from-neon to-emerald-600">Armour</span>
          </h1>
          <p className="text-zinc-400 text-sm md:text-lg max-w-md leading-relaxed">
            High performance streetwear designed for the concrete jungle.
          </p>
        </div>
        {/* Category Pills (SAMA SEPERTI SEBELUMNYA) */}
        <div className="w-full md:w-auto overflow-x-auto pb-4 md:pb-0 scrollbar-hide">
            <div className="flex gap-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 md:px-6 md:py-3 rounded-full text-xs md:text-sm font-bold uppercase whitespace-nowrap border transition-all 
                        ${selectedCategory === cat 
                            ? 'bg-neon text-black border-neon' 
                            : 'bg-transparent text-zinc-500 border-zinc-800 hover:text-white'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>
      </header>

      {/* --- BENTO GRID DINAMIS BARU --- */}
      {/* Hapus 'auto-rows-...' di sini. Biarkan card yang menentukan tingginya */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-auto md:auto-rows-min">
        {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => {
                // Logic Penentuan Bentuk Card berdasarkan Data
                let gridClass = "";
                // Base height untuk standard card
                const baseHeight = "h-[350px] md:h-[450px]";

                if (p.imageShape === 'tall') {
                    // TALL: Span 4 kolom, tapi TINGGI 2x lipat (Vertical)
                    gridClass = `md:col-span-4 md:row-span-2 h-[716px] md:h-[916px]`; // Tinggi = (baseHeight * 2) + gap(16px)
                } else if (p.imageShape === 'wide') {
                    // WIDE: Span 8 kolom (Melebar), tinggi standard
                    gridClass = `md:col-span-8 md:row-span-1 ${baseHeight}`;
                } else {
                    // STANDARD: Span 4 kolom, tinggi standard
                     gridClass = `md:col-span-4 md:row-span-1 ${baseHeight}`;
                }

                return (
                    <BentoCard 
                        key={p.id} 
                        product={p} 
                        // Tambahkan class 'object-top' biar croppingnya fokus ke atas (kepala/bahu)
                        imageClassName="object-top"
                        className={`${gridClass} animate-in fade-in zoom-in duration-500`} 
                    />
                );
            })
        ) : (
            <div className="col-span-12 py-20 text-center text-zinc-500">
                No products found.
            </div>
        )}
      </div>
    </div>
  );
};