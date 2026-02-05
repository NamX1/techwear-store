import { products } from '../data/products';
import { useShop } from '../context/shopContext';
import { BentoCard } from '../components/BentoCard';
import { Heart, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Wishlist = () => {
  const { wishlist } = useShop();
  
  // Filter produk yang ID-nya ada di state wishlist
  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="min-h-screen pt-28 md:pt-36 pb-20 px-4 md:px-8 max-w-400 mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-zinc-800 pb-8">
        <div>
          <Link to="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-4 text-xs font-bold uppercase tracking-widest transition-colors">
            <ArrowLeft size={14} /> Back to Collection
          </Link>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white flex items-center gap-4">
            Archive <span className="text-zinc-700">/</span> Wishlist
          </h1>
        </div>
        <div className="mt-4 md:mt-0">
            <p className="text-neon font-mono text-sm uppercase tracking-widest">
                {wishlistProducts.length} Items Saved
            </p>
        </div>
      </div>

      {/* Grid Layout (Uniform Grid, bukan Bento asimetris) */}
      {wishlistProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlistProducts.map(p => (
            // Kita set tinggi fix (h-[400px]) biar rapi
            <BentoCard key={p.id} product={p} className="h-100 md:h-112.5" />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-24 border border-dashed border-zinc-800 rounded-3xl bg-zinc-900/50">
          <Heart size={64} className="text-zinc-700 mb-6" />
          <h2 className="text-2xl font-bold uppercase text-white mb-2">Your archive is empty</h2>
          <p className="text-zinc-500 max-w-sm text-center mb-8">
            Items added to your wishlist will be saved here for future reference.
          </p>
          <Link 
            to="/" 
            className="px-8 py-3 bg-neon text-black font-bold uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
          >
            Start Exploring
          </Link>
        </div>
      )}
    </div>
  );
};